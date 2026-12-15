alter table public.training_programs add column if not exists archived_at timestamptz;
alter table public.final_exams add column if not exists archived_at timestamptz;

create table if not exists public.training_session_views (
 session_id uuid not null references public.training_sessions(id) on delete cascade,
 student_id uuid not null references auth.users(id) on delete cascade,
 viewed_at timestamptz not null default now(),
 primary key(session_id,student_id)
);
alter table public.training_session_views enable row level security;
do $policies$
begin
 if not exists(select 1 from pg_policies where schemaname='public' and tablename='training_session_views' and policyname='Students and admins read lesson views') then
  create policy "Students and admins read lesson views" on public.training_session_views for select to authenticated using(student_id=auth.uid() or private.is_ifpasp_admin());
 end if;
end
$policies$;

create or replace function private.refresh_ifpasp_program_archives()
returns void language plpgsql security definer set search_path=''
as $function$
declare v_program record;v_eligible integer;v_completed integer;
begin
 for v_program in select p.* from public.training_programs p where p.is_published and p.archived_at is null loop
  select count(*) into v_eligible from public.profiles st where st.role='student' and st.enrollment_status='validated'
   and (v_program.filiere is null or st.filiere=v_program.filiere)
   and (v_program.parcours is null or st.parcours=v_program.parcours)
   and (v_program.study_level is null or st.study_level=v_program.study_level);
  if v_eligible=0 then continue;end if;
  select count(*) into v_completed from public.profiles st where st.role='student' and st.enrollment_status='validated'
   and (v_program.filiere is null or st.filiere=v_program.filiere)
   and (v_program.parcours is null or st.parcours=v_program.parcours)
   and (v_program.study_level is null or st.study_level=v_program.study_level)
   and exists(select 1 from public.training_sessions sx where sx.program_id=v_program.id and sx.is_published)
   and not exists(select 1 from public.training_sessions sx where sx.program_id=v_program.id and sx.is_published
    and (not exists(select 1 from public.training_session_views sv where sv.session_id=sx.id and sv.student_id=st.id)
     or (v_program.evaluation_mode='per_session' and not (
      exists(select 1 from public.training_attempts ta where ta.session_id=sx.id and ta.student_id=st.id)
      or exists(select 1 from public.paper_exam_attempts pa where pa.session_id=sx.id and pa.student_id=st.id and pa.status in ('pending_review','passed','failed','expired'))
     ))))
   and (v_program.evaluation_mode<>'final_only' or exists(select 1 from public.final_exams ex where ex.program_id=v_program.id and ex.is_published
    and (exists(select 1 from public.final_exam_attempts fa where fa.final_exam_id=ex.id and fa.student_id=st.id)
     or exists(select 1 from public.paper_exam_attempts pa where pa.final_exam_id=ex.id and pa.student_id=st.id and pa.status in ('pending_review','passed','failed')))));
  if v_completed>=v_eligible then update public.training_programs set archived_at=now(),updated_at=now() where id=v_program.id and archived_at is null;end if;
 end loop;
end;
$function$;

create or replace function private.refresh_ifpasp_exam_archive(p_exam_id uuid)
returns void language plpgsql security definer set search_path=''
as $function$
declare v_exam public.final_exams%rowtype;v_program public.training_programs%rowtype;v_subject_filiere text;v_eligible integer;v_submitted integer;
begin
 select * into v_exam from public.final_exams where id=p_exam_id;
 if not found or v_exam.archived_at is not null or not v_exam.is_published then return;end if;
 if v_exam.program_id is not null then select * into v_program from public.training_programs where id=v_exam.program_id;end if;
 select ts.filiere into v_subject_filiere from public.final_exam_subjects fes join public.training_subjects ts on ts.id=fes.subject_id where fes.final_exam_id=p_exam_id limit 1;
 select count(*) into v_eligible from public.profiles st where st.role='student' and st.enrollment_status='validated'
  and (coalesce(v_exam.filiere,v_program.filiere,v_subject_filiere) is null or st.filiere=coalesce(v_exam.filiere,v_program.filiere,v_subject_filiere))
  and (coalesce(v_exam.parcours,v_program.parcours) is null or st.parcours=coalesce(v_exam.parcours,v_program.parcours))
  and (coalesce(v_exam.study_level,v_program.study_level) is null or st.study_level=coalesce(v_exam.study_level,v_program.study_level));
 if v_eligible=0 then return;end if;
 select count(*) into v_submitted from public.profiles st where st.role='student' and st.enrollment_status='validated'
  and (coalesce(v_exam.filiere,v_program.filiere,v_subject_filiere) is null or st.filiere=coalesce(v_exam.filiere,v_program.filiere,v_subject_filiere))
  and (coalesce(v_exam.parcours,v_program.parcours) is null or st.parcours=coalesce(v_exam.parcours,v_program.parcours))
  and (coalesce(v_exam.study_level,v_program.study_level) is null or st.study_level=coalesce(v_exam.study_level,v_program.study_level))
  and (exists(select 1 from public.final_exam_attempts fa where fa.final_exam_id=p_exam_id and fa.student_id=st.id)
   or exists(select 1 from public.paper_exam_attempts pa where pa.final_exam_id=p_exam_id and pa.student_id=st.id and pa.status in ('pending_review','passed','failed')));
 if v_submitted>=v_eligible then update public.final_exams set archived_at=now(),updated_at=now() where id=p_exam_id and archived_at is null;end if;
end;
$function$;

create or replace function private.ifpasp_refresh_archives_after_submission()
returns trigger language plpgsql security definer set search_path=''
as $function$
begin
 if tg_table_name='final_exam_attempts' then perform private.refresh_ifpasp_exam_archive(new.final_exam_id);
 elsif tg_table_name='paper_exam_attempts' and new.final_exam_id is not null then perform private.refresh_ifpasp_exam_archive(new.final_exam_id);
 end if;
 perform private.refresh_ifpasp_program_archives();
 return new;
end;
$function$;

drop trigger if exists ifpasp_refresh_archive_final_attempt on public.final_exam_attempts;
create trigger ifpasp_refresh_archive_final_attempt after insert or update of status on public.final_exam_attempts for each row execute function private.ifpasp_refresh_archives_after_submission();
drop trigger if exists ifpasp_refresh_archive_paper_attempt on public.paper_exam_attempts;
create trigger ifpasp_refresh_archive_paper_attempt after insert or update of status on public.paper_exam_attempts for each row execute function private.ifpasp_refresh_archives_after_submission();

create or replace function private.ifpasp_refresh_program_archive_after_training_attempt()
returns trigger language plpgsql security definer set search_path=''
as $function$
begin perform private.refresh_ifpasp_program_archives();return new;end;
$function$;
drop trigger if exists ifpasp_refresh_program_archive_training_attempt on public.training_attempts;
create trigger ifpasp_refresh_program_archive_training_attempt after insert or update of status on public.training_attempts for each row execute function private.ifpasp_refresh_program_archive_after_training_attempt();

create or replace function public.mark_training_session_viewed(p_session_id uuid)
returns jsonb language plpgsql security definer set search_path=''
as $function$
declare v_uid uuid:=auth.uid();
begin
 if v_uid is null then raise exception 'Authentification requise';end if;
 if not exists(select 1 from public.profiles p where p.id=v_uid and p.role='student' and p.enrollment_status='validated') then raise exception 'Accès étudiant requis';end if;
 if not exists(select 1 from public.training_sessions s where s.id=p_session_id and s.is_published and private.can_access_training_session(s.id,v_uid)) then raise exception 'Cette leçon n’est pas accessible';end if;
 insert into public.training_session_views(session_id,student_id) values(p_session_id,v_uid) on conflict(session_id,student_id) do nothing;
 perform private.refresh_ifpasp_program_archives();
 return jsonb_build_object('viewed',true);
end;
$function$;
grant execute on function public.mark_training_session_viewed(uuid) to authenticated;

create or replace function private.ifpasp_refresh_program_archive_after_view()
returns trigger language plpgsql security definer set search_path=''
as $function$
begin perform private.refresh_ifpasp_program_archives();return new;end;
$function$;
drop trigger if exists ifpasp_refresh_program_archive_view on public.training_session_views;
create trigger ifpasp_refresh_program_archive_view after insert on public.training_session_views for each row execute function private.ifpasp_refresh_program_archive_after_view();