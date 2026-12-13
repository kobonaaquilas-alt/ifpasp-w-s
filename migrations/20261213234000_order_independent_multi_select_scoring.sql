-- Compare multiple-select answers as sets, independent of checkbox order.
create or replace function private.submit_training_assessment(p_session_id uuid,p_answers jsonb)
returns jsonb language plpgsql security definer set search_path=''
as $$
declare q record;v_uid uuid:=auth.uid();v_auto numeric:=0;v_max numeric:=0;v_manual boolean:=false;v_answer jsonb;v_attempt uuid;v_score numeric;v_pass boolean;v_threshold numeric;
begin
 if v_uid is null then raise exception 'Authentification requise';end if;
 perform pg_advisory_xact_lock(hashtextextended(p_session_id::text||':'||v_uid::text,0));
 if not private.can_access_training_session(p_session_id,v_uid) then raise exception 'Cette séance est verrouillée ou inaccessible';end if;
 if exists(select 1 from public.training_attempts where session_id=p_session_id and student_id=v_uid)
 or exists(select 1 from public.paper_exam_attempts where session_id=p_session_id and student_id=v_uid) then
  raise exception 'Une seule tentative est autorisée pour cette séance. Votre réponse a déjà été enregistrée.';
 end if;
 if exists(select 1 from public.training_sessions s join public.training_programs p on p.id=s.program_id where s.id=p_session_id and p.evaluation_mode='final_only') then raise exception 'Cette formation prévoit une évaluation finale uniquement.';end if;
 if jsonb_typeof(p_answers)<>'object' then raise exception 'Réponses invalides';end if;
 for q in select tq.id,tq.question_type,tq.points,k.correct_answer from public.training_questions tq left join private.training_answer_keys k on k.question_id=tq.id where tq.session_id=p_session_id order by tq.order_index loop
  v_answer:=p_answers->q.id::text;if v_answer is null then raise exception 'Toutes les questions doivent recevoir une réponse';end if;v_max:=v_max+q.points;
  if q.question_type in ('short_answer','file_upload') then v_manual:=true;
  elsif q.question_type='multiple_select' then
   if (select array_agg(x.value order by x.value) from jsonb_array_elements_text(v_answer) x(value)) is not distinct from
      (select array_agg(x.value order by x.value) from jsonb_array_elements_text(q.correct_answer) x(value)) then v_auto:=v_auto+q.points;end if;
  elsif v_answer=q.correct_answer then v_auto:=v_auto+q.points;end if;
 end loop;
 if v_max=0 then raise exception 'Cette évaluation ne contient aucune question';end if;
 select min_score into v_threshold from public.training_sessions where id=p_session_id;
 if v_manual then
  insert into public.training_attempts(session_id,student_id,answers,auto_points,max_points,status) values(p_session_id,v_uid,p_answers,v_auto,v_max,'pending_review') returning id into v_attempt;
  return jsonb_build_object('attempt_id',v_attempt,'status','pending_review','message','Réponses enregistrées. La correction manuelle est en attente.');
 end if;
 v_score:=round((v_auto/v_max)*20,2);v_pass:=v_score>=v_threshold;
 insert into public.training_attempts(session_id,student_id,answers,auto_points,manual_points,max_points,score,passed,status)
 values(p_session_id,v_uid,p_answers,v_auto,0,v_max,v_score,v_pass,case when v_pass then 'passed' else 'failed' end) returning id into v_attempt;
 return jsonb_build_object('attempt_id',v_attempt,'status',case when v_pass then 'passed' else 'failed' end,'score',v_score,'passed',v_pass,'min_score',v_threshold);
end; $$;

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
 select scheduled_at,ends_at,min_score,subject_id into v_start,v_end,v_threshold,v_exam_subject from public.final_exams where id=p_final_exam_id and is_published;
 if not found then raise exception 'Examen indisponible'; end if;
 if v_start is not null and now()<v_start then raise exception 'Cet examen n’est pas encore ouvert.'; end if;
 if v_end is not null and now()>=v_end then raise exception 'La période de soumission est terminée.'; end if;
 if jsonb_typeof(p_answers)<>'object' then raise exception 'Réponses invalides'; end if;
 for q in select fq.id,fq.question_type,fq.points,k.correct_answer from public.final_exam_questions fq left join private.final_exam_answer_keys k on k.question_id=fq.id where fq.final_exam_id=p_final_exam_id order by fq.order_index loop
  v_answer:=p_answers->q.id::text;if v_answer is null then raise exception 'Toutes les questions doivent recevoir une réponse';end if;v_max:=v_max+q.points;
  if q.question_type in ('short_answer','file_upload') then v_manual:=true;
  elsif q.question_type='multiple_select' then
   if (select array_agg(x.value order by x.value) from jsonb_array_elements_text(v_answer) x(value)) is not distinct from
      (select array_agg(x.value order by x.value) from jsonb_array_elements_text(q.correct_answer) x(value)) then v_auto:=v_auto+q.points;end if;
  elsif v_answer=q.correct_answer then v_auto:=v_auto+q.points;end if;
 end loop;
 if v_max=0 then raise exception 'Cet examen ne contient aucune question';end if;
 if v_manual then
  insert into public.final_exam_attempts(final_exam_id,student_id,answers,auto_points,max_points,status) values(p_final_exam_id,v_uid,p_answers,v_auto,v_max,'pending_review') returning id into v_attempt;
  return jsonb_build_object('attempt_id',v_attempt,'status','pending_review','message','Examen soumis. Correction manuelle en attente.');
 end if;
 for v_subject in select subject_id,min_score from public.final_exam_subjects where final_exam_id=p_final_exam_id loop
  select coalesce(sum(fq.points),0),
   coalesce(sum(case
    when fq.question_type='multiple_select'
     and (select array_agg(x.value order by x.value) from jsonb_array_elements_text(p_answers->fq.id::text) x(value))
       is not distinct from
       (select array_agg(x.value order by x.value) from jsonb_array_elements_text(k.correct_answer) x(value))
    then fq.points
    when fq.question_type<>'multiple_select' and p_answers->fq.id::text=k.correct_answer then fq.points
    else 0 end),0)
  into v_subject_max,v_subject_auto
  from public.final_exam_questions fq left join private.final_exam_answer_keys k on k.question_id=fq.id
  where fq.final_exam_id=p_final_exam_id and coalesce(fq.subject_id,v_exam_subject)=v_subject.subject_id;
  v_subject_score:=case when v_subject_max>0 then round((v_subject_auto/v_subject_max)*20,2) else 0 end;
  v_subject_pass:=v_subject_max>0 and v_subject_score>=v_subject.min_score;
  v_subject_scores:=v_subject_scores||jsonb_build_object(v_subject.subject_id::text,jsonb_build_object('score',v_subject_score,'passed',v_subject_pass));
  v_subject_count:=v_subject_count+1;if not v_subject_pass then v_all_subjects_pass:=false;end if;
 end loop;
 v_score:=round((v_auto/v_max)*20,2);v_pass:=case when v_subject_count>0 then v_all_subjects_pass else v_score>=v_threshold end;
 insert into public.final_exam_attempts(final_exam_id,student_id,answers,auto_points,manual_points,max_points,score,passed,status,subject_scores)
 values(p_final_exam_id,v_uid,p_answers,v_auto,0,v_max,v_score,v_pass,case when v_pass then 'passed' else 'failed' end,v_subject_scores) returning id into v_attempt;
 return jsonb_build_object('attempt_id',v_attempt,'status',case when v_pass then 'passed' else 'failed' end,'score',v_score,'passed',v_pass,'min_score',v_threshold,'subject_scores',v_subject_scores);
end; $$;
