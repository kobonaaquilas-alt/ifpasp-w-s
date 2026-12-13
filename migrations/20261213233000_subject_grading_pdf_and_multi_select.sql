-- Keep multiple-answer QCM supported in both training and final exams.
alter table public.final_exam_questions drop constraint if exists final_exam_questions_question_type_check;
alter table public.final_exam_questions add constraint final_exam_questions_question_type_check
 check (question_type = any (array['multiple_choice','multiple_select','true_false','short_answer','file_upload']::text[]));
alter table public.training_questions drop constraint if exists training_questions_question_type_check;
alter table public.training_questions add constraint training_questions_question_type_check
 check (question_type = any (array['multiple_choice','multiple_select','true_false','short_answer','file_upload']::text[]));

create or replace function private.admin_upsert_training_question(
 p_question_id uuid,p_session_id uuid,p_prompt text,p_question_type text,p_options jsonb,p_points numeric,p_correct_answer jsonb,p_explanation text default null
) returns uuid language plpgsql security definer set search_path=''
as $$
declare v_id uuid;
begin
 if not private.is_ifpasp_admin() then raise exception 'Accès administrateur requis'; end if;
 if p_question_type not in ('multiple_choice','multiple_select','true_false','short_answer','file_upload') then raise exception 'Type de question invalide'; end if;
 if p_question_type in ('multiple_choice','multiple_select') and jsonb_array_length(coalesce(p_options,'[]'::jsonb))<2 then raise exception 'Au moins deux propositions sont requises'; end if;
 if p_points<=0 then raise exception 'Le nombre de points doit être positif'; end if;
 if p_question_id is null then
  insert into public.training_questions(session_id,prompt,question_type,options,points)
  values(p_session_id,p_prompt,p_question_type,coalesce(p_options,'[]'::jsonb),p_points) returning id into v_id;
 else
  update public.training_questions set prompt=p_prompt,question_type=p_question_type,options=coalesce(p_options,'[]'::jsonb),points=p_points
   where id=p_question_id and session_id=p_session_id returning id into v_id;
  if v_id is null then raise exception 'Question introuvable'; end if;
 end if;
 insert into private.training_answer_keys(question_id,correct_answer,explanation)
 values(v_id,p_correct_answer,p_explanation)
 on conflict(question_id) do update set correct_answer=excluded.correct_answer,explanation=excluded.explanation;
 return v_id;
end; $$;

-- The student diploma status must evaluate every active subject, including per-subject
-- scores from a multi-subject semester paper even when another subject was failed.
create or replace function public.get_student_diploma_status()
returns jsonb language sql security invoker set search_path=''
as $$ select private.get_student_diploma_status() $$;
grant execute on function public.get_student_diploma_status() to authenticated;

create or replace function private.get_student_diploma_status()
returns jsonb language plpgsql security definer set search_path=''
as $$
declare v_uid uuid:=auth.uid();v_filiere text;v_total integer:=0;v_validated integer:=0;
begin
 if v_uid is null then raise exception 'Authentification requise';end if;
 select filiere into v_filiere from public.profiles where id=v_uid and role='student' and enrollment_status='validated';
 if v_filiere is null then return jsonb_build_object('eligible',false,'total_subjects',0,'validated_subjects',0,'filiere',null);end if;
 select count(*) into v_total from public.training_subjects s where s.is_active and (s.filiere is null or s.filiere=v_filiere);
 select count(*) into v_validated
 from public.training_subjects s
 where s.is_active and (s.filiere is null or s.filiere=v_filiere)
 and (
  exists(select 1 from public.training_programs p where p.subject_id=s.id and p.is_published and (p.filiere is null or p.filiere=v_filiere))
  or exists(select 1 from public.final_exams e where e.program_id is null and e.is_published and (e.subject_id=s.id or exists(select 1 from public.final_exam_subjects es where es.final_exam_id=e.id and es.subject_id=s.id)))
 )
 and not exists(
  select 1 from public.training_programs p
  where p.subject_id=s.id and p.is_published and (p.filiere is null or p.filiere=v_filiere)
   and not exists(select 1 from public.training_programs newer where newer.subject_id=s.id and newer.is_published and newer.created_at>p.created_at)
   and (
    (p.evaluation_mode='per_session' and (
      not exists(select 1 from public.training_sessions ts where ts.program_id=p.id)
      or exists(select 1 from public.training_sessions ts where ts.program_id=p.id
       and not (exists(select 1 from public.training_attempts ta where ta.session_id=ts.id and ta.student_id=v_uid and ta.passed)
        or exists(select 1 from public.paper_exam_attempts pa where pa.session_id=ts.id and pa.student_id=v_uid and pa.status='passed')))))
    or (p.evaluation_mode='final_only' and (
      not exists(select 1 from public.final_exams fe where fe.program_id=p.id and fe.is_published)
      or exists(select 1 from public.final_exams fe where fe.program_id=p.id and fe.is_published
       and not (exists(select 1 from public.final_exam_attempts fa where fa.final_exam_id=fe.id and fa.student_id=v_uid and fa.passed)
        or exists(select 1 from public.paper_exam_attempts pa where pa.final_exam_id=fe.id and pa.student_id=v_uid and pa.status='passed')))))
   )
 )
 and not exists(
  select 1 from public.final_exams e
  where e.program_id is null and e.is_published and (e.subject_id=s.id or exists(select 1 from public.final_exam_subjects es where es.final_exam_id=e.id and es.subject_id=s.id))
   and not (
    exists(select 1 from public.final_exam_attempts fa where fa.final_exam_id=e.id and fa.student_id=v_uid
      and coalesce((fa.subject_scores->s.id::text->>'passed')::boolean,fa.passed)=true)
    or exists(select 1 from public.paper_exam_attempts pa where pa.final_exam_id=e.id and pa.student_id=v_uid
      and pa.status in ('passed','failed')
      and coalesce((pa.subject_scores->s.id::text->>'passed')::boolean,pa.status='passed')=true)
   )
 );
 return jsonb_build_object('eligible',v_total>0 and v_validated=v_total,'total_subjects',v_total,'validated_subjects',v_validated,'filiere',v_filiere);
end; $$;

-- Automatically score objective semester exams per linked subject, never by a single
-- overall average that could incorrectly validate all subjects at once.
create or replace function private.submit_final_assessment(p_final_exam_id uuid,p_answers jsonb)
returns jsonb language plpgsql security definer set search_path=''
as $$
declare
 q record; v_subject record; v_uid uuid:=auth.uid(); v_auto numeric:=0; v_max numeric:=0;
 v_manual boolean:=false; v_answer jsonb; v_attempt uuid; v_score numeric; v_pass boolean;
 v_threshold numeric; v_start timestamptz; v_end timestamptz; v_exam_subject uuid;
 v_subject_auto numeric; v_subject_max numeric; v_subject_score numeric; v_subject_pass boolean;
 v_subject_scores jsonb:='{}'::jsonb; v_subject_count integer:=0; v_all_subjects_pass boolean:=true;
begin
 if v_uid is null then raise exception 'Authentification requise'; end if;
 perform pg_advisory_xact_lock(hashtextextended(p_final_exam_id::text||':'||v_uid::text,0));
 if not private.can_access_final_exam(p_final_exam_id,v_uid) then raise exception 'Examen verrouillé ou inaccessible'; end if;
 if exists(select 1 from public.final_exam_attempts where final_exam_id=p_final_exam_id and student_id=v_uid)
 or exists(select 1 from public.paper_exam_attempts where final_exam_id=p_final_exam_id and student_id=v_uid) then
  raise exception 'Une seule tentative est autorisée pour cet examen. Votre réponse a déjà été enregistrée.';
 end if;
 select scheduled_at,ends_at,min_score,subject_id into v_start,v_end,v_threshold,v_exam_subject
 from public.final_exams where id=p_final_exam_id and is_published;
 if not found then raise exception 'Examen indisponible'; end if;
 if v_start is not null and now()<v_start then raise exception 'Cet examen n’est pas encore ouvert.'; end if;
 if v_end is not null and now()>=v_end then raise exception 'La période de soumission est terminée.'; end if;
 if jsonb_typeof(p_answers)<>'object' then raise exception 'Réponses invalides'; end if;
 for q in
  select fq.id,fq.question_type,fq.points,k.correct_answer
  from public.final_exam_questions fq
  left join private.final_exam_answer_keys k on k.question_id=fq.id
  where fq.final_exam_id=p_final_exam_id order by fq.order_index
 loop
  v_answer:=p_answers->q.id::text;
  if v_answer is null then raise exception 'Toutes les questions doivent recevoir une réponse'; end if;
  v_max:=v_max+q.points;
  if q.question_type in ('short_answer','file_upload') then v_manual:=true;
  elsif v_answer=q.correct_answer then v_auto:=v_auto+q.points; end if;
 end loop;
 if v_max=0 then raise exception 'Cet examen ne contient aucune question'; end if;
 if v_manual then
  insert into public.final_exam_attempts(final_exam_id,student_id,answers,auto_points,max_points,status)
  values(p_final_exam_id,v_uid,p_answers,v_auto,v_max,'pending_review') returning id into v_attempt;
  return jsonb_build_object('attempt_id',v_attempt,'status','pending_review','message','Examen soumis. Correction manuelle en attente.');
 end if;
 for v_subject in select subject_id,min_score from public.final_exam_subjects where final_exam_id=p_final_exam_id loop
  select coalesce(sum(fq.points),0),
         coalesce(sum(case when p_answers->fq.id::text=k.correct_answer then fq.points else 0 end),0)
  into v_subject_max,v_subject_auto
  from public.final_exam_questions fq
  left join private.final_exam_answer_keys k on k.question_id=fq.id
  where fq.final_exam_id=p_final_exam_id and coalesce(fq.subject_id,v_exam_subject)=v_subject.subject_id;
  v_subject_score:=case when v_subject_max>0 then round((v_subject_auto/v_subject_max)*20,2) else 0 end;
  v_subject_pass:=v_subject_max>0 and v_subject_score>=v_subject.min_score;
  v_subject_scores:=v_subject_scores||jsonb_build_object(v_subject.subject_id::text,jsonb_build_object('score',v_subject_score,'passed',v_subject_pass));
  v_subject_count:=v_subject_count+1;
  if not v_subject_pass then v_all_subjects_pass:=false; end if;
 end loop;
 v_score:=round((v_auto/v_max)*20,2);
 v_pass:=case when v_subject_count>0 then v_all_subjects_pass else v_score>=v_threshold end;
 insert into public.final_exam_attempts(final_exam_id,student_id,answers,auto_points,manual_points,max_points,score,passed,status,subject_scores)
 values(p_final_exam_id,v_uid,p_answers,v_auto,0,v_max,v_score,v_pass,case when v_pass then 'passed' else 'failed' end,v_subject_scores)
 returning id into v_attempt;
 return jsonb_build_object('attempt_id',v_attempt,'status',case when v_pass then 'passed' else 'failed' end,'score',v_score,'passed',v_pass,'min_score',v_threshold,'subject_scores',v_subject_scores);
end; $$;

-- Paper examinations and session evaluations accept PDF copies only.
create or replace function private.submit_paper_exam(p_attempt_id uuid,p_submission_path text)
returns jsonb language plpgsql security definer set search_path=''
as $$
declare a public.paper_exam_attempts%rowtype;v_uid uuid:=auth.uid();
begin
 if v_uid is null then raise exception 'Authentification requise';end if;
 select * into a from public.paper_exam_attempts where id=p_attempt_id and student_id=v_uid for update;
 if not found then raise exception 'Tentative introuvable';end if;
 if a.status<>'started' then raise exception 'Cette épreuve a déjà été soumise ou son délai est expiré.';end if;
 if now()>=a.deadline_at then update public.paper_exam_attempts set status='expired' where id=a.id;raise exception 'Le délai est écoulé. Votre épreuve est considérée comme non validée.';end if;
 if p_submission_path is null or p_submission_path not like 'paper-submissions/'||v_uid::text||'/'||a.id::text||'/%' or p_submission_path not ilike '%.pdf' then raise exception 'La copie doit obligatoirement être un fichier PDF.';end if;
 if not exists(select 1 from storage.objects where bucket_id='ifpasp-student-work' and name=p_submission_path and lower(coalesce(metadata->>'mimetype','application/pdf'))='application/pdf') then raise exception 'La copie PDF déposée est introuvable ou son format est invalide.';end if;
 update public.paper_exam_attempts set submission_path=p_submission_path,submitted_at=now(),status='pending_review' where id=a.id;
 return jsonb_build_object('attempt_id',a.id,'status','pending_review','submitted_at',now());
end; $$;

create or replace function private.submit_paper_exam_with_answers(p_attempt_id uuid,p_submission_path text,p_answers jsonb default '{}'::jsonb)
returns jsonb language plpgsql security definer set search_path=''
as $$
declare a public.paper_exam_attempts%rowtype;v_uid uuid:=auth.uid();q record;v_answer jsonb;
begin
 if v_uid is null then raise exception 'Authentification requise';end if;
 select * into a from public.paper_exam_attempts where id=p_attempt_id and student_id=v_uid for update;
 if not found then raise exception 'Tentative introuvable';end if;
 if a.status<>'started' then raise exception 'Cette épreuve a déjà été soumise ou son délai est expiré.';end if;
 if now()>=a.deadline_at then update public.paper_exam_attempts set status='expired' where id=a.id;raise exception 'Le délai est écoulé. Votre épreuve est considérée comme non validée.';end if;
 if p_submission_path is null or p_submission_path not like 'paper-submissions/'||v_uid::text||'/'||a.id::text||'/%' or p_submission_path not ilike '%.pdf' then raise exception 'La copie doit obligatoirement être un fichier PDF.';end if;
 if not exists(select 1 from storage.objects where bucket_id='ifpasp-student-work' and name=p_submission_path and lower(coalesce(metadata->>'mimetype','application/pdf'))='application/pdf') then raise exception 'La copie PDF déposée est introuvable ou son format est invalide.';end if;
 if jsonb_typeof(coalesce(p_answers,'{}'::jsonb))<>'object' then raise exception 'Réponses invalides';end if;
 if a.final_exam_id is not null then
  for q in select id,question_type from public.final_exam_questions where final_exam_id=a.final_exam_id loop
   if q.question_type in ('multiple_choice','multiple_select','true_false','short_answer') then
    v_answer:=p_answers->q.id::text;
    if v_answer is null or (q.question_type='multiple_select' and (jsonb_typeof(v_answer)<>'array' or jsonb_array_length(v_answer)=0)) then raise exception 'Répondez à toutes les questions';end if;
   end if;
  end loop;
 end if;
 update public.paper_exam_attempts set submission_path=p_submission_path,answers=coalesce(p_answers,'{}'::jsonb),submitted_at=now(),status='pending_review' where id=a.id;
 return jsonb_build_object('attempt_id',a.id,'status','pending_review','submitted_at',now());
end; $$;
