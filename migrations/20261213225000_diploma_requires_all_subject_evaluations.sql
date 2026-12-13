-- Admissibilité au diplôme : toutes les évaluations programmées pour chaque matière doivent être validées.
create or replace function private.get_student_diploma_status()
returns jsonb language plpgsql security definer set search_path=''
as $$
declare
 v_uid uuid:=auth.uid();
 v_filiere text;
 v_total integer:=0;
 v_validated integer:=0;
begin
 if v_uid is null then raise exception 'Authentification requise'; end if;
 select filiere into v_filiere from public.profiles
 where id=v_uid and role='student' and enrollment_status='validated';
 if v_filiere is null then
  return jsonb_build_object('eligible',false,'total_subjects',0,'validated_subjects',0,'filiere',null);
 end if;
 select count(*) into v_total from public.training_subjects s
 where s.is_active and (s.filiere is null or s.filiere=v_filiere);
 select count(*) into v_validated from public.training_subjects s
 where s.is_active and (s.filiere is null or s.filiere=v_filiere)
 and (exists(select 1 from public.training_programs p where p.subject_id=s.id and p.is_published and (p.filiere is null or p.filiere=v_filiere))
   or exists(select 1 from public.final_exams fe where fe.subject_id=s.id and fe.program_id is null and fe.is_published))
 and (
  not exists(select 1 from public.training_programs p where p.subject_id=s.id and p.is_published and (p.filiere is null or p.filiere=v_filiere))
  or exists (
   select 1 from public.training_programs p
   where p.subject_id=s.id and p.is_published and (p.filiere is null or p.filiere=v_filiere)
    and not exists(select 1 from public.training_programs newer where newer.subject_id=p.subject_id and newer.is_published and newer.created_at>p.created_at)
    and (
     (p.evaluation_mode='per_session'
      and exists(select 1 from public.training_sessions ts where ts.program_id=p.id)
      and not exists(select 1 from public.training_sessions ts where ts.program_id=p.id
       and not (exists(select 1 from public.training_attempts ta where ta.session_id=ts.id and ta.student_id=v_uid and ta.passed)
        or exists(select 1 from public.paper_exam_attempts pa where pa.session_id=ts.id and pa.student_id=v_uid and pa.status='passed'))))
     or
     (p.evaluation_mode='final_only'
      and exists(select 1 from public.final_exams fe where fe.program_id=p.id and fe.is_published
       and (exists(select 1 from public.final_exam_attempts fa where fa.final_exam_id=fe.id and fa.student_id=v_uid and fa.passed)
        or exists(select 1 from public.paper_exam_attempts pa where pa.final_exam_id=fe.id and pa.student_id=v_uid and pa.status='passed'))))
    )
  )
 )
 and (
  not exists(select 1 from public.final_exams fe where fe.subject_id=s.id and fe.program_id is null and fe.is_published)
  or exists(select 1 from public.final_exams fe where fe.subject_id=s.id and fe.program_id is null and fe.is_published
   and (exists(select 1 from public.final_exam_attempts fa where fa.final_exam_id=fe.id and fa.student_id=v_uid and fa.passed)
    or exists(select 1 from public.paper_exam_attempts pa where pa.final_exam_id=fe.id and pa.student_id=v_uid and pa.status='passed')))
 );
 return jsonb_build_object('eligible',v_total>0 and v_validated=v_total,
  'total_subjects',v_total,'validated_subjects',v_validated,'filiere',v_filiere);
end;
$$;
revoke all on function private.get_student_diploma_status() from public;
grant execute on function private.get_student_diploma_status() to authenticated;
