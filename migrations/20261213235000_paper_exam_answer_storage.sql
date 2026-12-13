-- Store structured answers submitted alongside a required PDF copy.
alter table public.paper_exam_attempts
 add column if not exists answers jsonb not null default '{}'::jsonb;

create or replace function private.submit_paper_exam_with_answers(
 p_attempt_id uuid,p_submission_path text,p_answers jsonb default '{}'::jsonb
) returns jsonb language plpgsql security definer set search_path=''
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

revoke all on function private.submit_paper_exam_with_answers(uuid,text,jsonb) from public;
grant execute on function private.submit_paper_exam_with_answers(uuid,text,jsonb) to authenticated;

create or replace function public.submit_paper_exam_with_answers(
 p_attempt_id uuid,p_submission_path text,p_answers jsonb default '{}'::jsonb
) returns jsonb language sql security invoker set search_path=''
as $$ select private.submit_paper_exam_with_answers(p_attempt_id,p_submission_path,p_answers) $$;
revoke all on function public.submit_paper_exam_with_answers(uuid,text,jsonb) from public;
grant execute on function public.submit_paper_exam_with_answers(uuid,text,jsonb) to authenticated;
