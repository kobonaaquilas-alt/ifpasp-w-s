alter table public.final_exam_subjects
 add column if not exists scheduled_at timestamptz,
 add column if not exists duration_minutes integer,
 add column if not exists instructions text;
alter table public.final_exam_subjects
 drop constraint if exists final_exam_subjects_duration_minutes_check;
alter table public.final_exam_subjects
 add constraint final_exam_subjects_duration_minutes_check
 check(duration_minutes is null or duration_minutes > 0);
