alter table public.profiles add column if not exists payment_status text not null default 'unpaid';
alter table public.profiles drop constraint if exists profiles_payment_status_check;
alter table public.profiles add constraint profiles_payment_status_check check (payment_status in ('unpaid','pending','paid'));
create table if not exists public.ifpasp_subject_fees (subject_id uuid primary key references public.training_subjects(id) on delete cascade,amount_xof bigint not null check(amount_xof>=0),updated_at timestamptz not null default now(),updated_by uuid references auth.users(id));
alter table public.ifpasp_subject_fees enable row level security;
drop policy if exists "IFPASP admins manage subject fees" on public.ifpasp_subject_fees;
create policy "IFPASP admins manage subject fees" on public.ifpasp_subject_fees for all to authenticated using(private.is_ifpasp_admin()) with check(private.is_ifpasp_admin());
drop policy if exists "IFPASP authenticated read subject fees" on public.ifpasp_subject_fees;
create policy "IFPASP authenticated read subject fees" on public.ifpasp_subject_fees for select to authenticated using(true);
create table if not exists public.ifpasp_payment_submissions (
 id uuid primary key default gen_random_uuid(),student_id uuid not null references auth.users(id) on delete cascade,filiere text not null,
 subject_count integer not null check(subject_count>0),amount_total_xof bigint not null check(amount_total_xof>0),
 subject_snapshot jsonb not null default '[]'::jsonb,method text not null default 'direct_number' check(method='direct_number'),
 payment_number text not null default '+228 90 00 54 72',proof_path text not null,
 status text not null default 'pending' check(status in ('pending','approved','rejected')),rejection_reason text,
 receipt_number text unique,submitted_at timestamptz not null default now(),reviewed_at timestamptz,reviewed_by uuid references auth.users(id)
);
create index if not exists ifpasp_payment_submissions_student_idx on public.ifpasp_payment_submissions(student_id,submitted_at desc);
create index if not exists ifpasp_payment_submissions_status_idx on public.ifpasp_payment_submissions(status,submitted_at desc);
alter table public.ifpasp_payment_submissions enable row level security;
drop policy if exists "Students read own payment submissions" on public.ifpasp_payment_submissions;
create policy "Students read own payment submissions" on public.ifpasp_payment_submissions for select to authenticated using(student_id=auth.uid() or private.is_ifpasp_admin());
drop policy if exists "Admins manage payment submissions" on public.ifpasp_payment_submissions;
create policy "Admins manage payment submissions" on public.ifpasp_payment_submissions for all to authenticated using(private.is_ifpasp_admin()) with check(private.is_ifpasp_admin());
create or replace function public.submit_ifpasp_payment(p_proof_path text) returns jsonb language plpgsql security definer set search_path=public,private as $$
declare v_uid uuid:=auth.uid();v_profile public.profiles%rowtype;v_count integer;v_total bigint;v_snapshot jsonb;v_payment public.ifpasp_payment_submissions%rowtype;
begin
 if v_uid is null then raise exception 'Connexion requise.';end if;
 if p_proof_path is null or p_proof_path !~ ('^payment-proofs/'||v_uid::text||'/[A-Za-z0-9._-]+$') then raise exception 'Justificatif de paiement invalide.';end if;
 select * into v_profile from public.profiles where id=v_uid for update;
 if not found or v_profile.role<>'student' or v_profile.enrollment_status<>'validated' then raise exception 'Votre dossier d’inscription doit être validé avant le paiement.';end if;
 if v_profile.payment_status='paid' then raise exception 'Votre paiement est déjà validé.';end if;
 if exists(select 1 from public.ifpasp_payment_submissions where student_id=v_uid and status='pending') then raise exception 'Un paiement est déjà en attente de validation.';end if;
 select count(*),coalesce(sum(f.amount_xof),0),coalesce(jsonb_agg(jsonb_build_object('name',s.name,'semester',s.semester_number,'amount_xof',f.amount_xof) order by s.semester_number,s.name),'[]'::jsonb)
 into v_count,v_total,v_snapshot from public.training_subjects s join public.ifpasp_subject_fees f on f.subject_id=s.id where s.is_active=true and s.filiere=v_profile.filiere;
 if v_count=0 or v_total<=0 then raise exception 'Les frais de cette filière ne sont pas encore configurés par l’administration.';end if;
 insert into public.ifpasp_payment_submissions(student_id,filiere,subject_count,amount_total_xof,subject_snapshot,proof_path) values(v_uid,v_profile.filiere,v_count,v_total,v_snapshot,p_proof_path) returning * into v_payment;
 update public.profiles set payment_status='pending' where id=v_uid;
 return jsonb_build_object('id',v_payment.id,'amount_total_xof',v_total,'subject_count',v_count,'status','pending','submitted_at',v_payment.submitted_at);
end $$;
revoke all on function public.submit_ifpasp_payment(text) from public;
grant execute on function public.submit_ifpasp_payment(text) to authenticated;
create or replace function private.sync_ifpasp_payment_status() returns trigger language plpgsql security definer set search_path=public,private as $$
begin
 if new.status='approved' and old.status is distinct from 'approved' then
  new.reviewed_at:=coalesce(new.reviewed_at,now());new.receipt_number:=coalesce(new.receipt_number,'IFPASP-'||to_char(now(),'YYYY')||'-'||upper(substr(replace(gen_random_uuid()::text,'-',''),1,8)));
  update public.profiles set payment_status='paid' where id=new.student_id;
 elsif new.status='rejected' and old.status is distinct from 'rejected' then
  new.reviewed_at:=coalesce(new.reviewed_at,now());update public.profiles set payment_status='unpaid' where id=new.student_id;
 end if;return new;
end $$;
drop trigger if exists ifpasp_payment_status_sync on public.ifpasp_payment_submissions;
create trigger ifpasp_payment_status_sync before update of status on public.ifpasp_payment_submissions for each row execute function private.sync_ifpasp_payment_status();
drop policy if exists "IFPASP students upload payment proofs" on storage.objects;
create policy "IFPASP students upload payment proofs" on storage.objects for insert to authenticated with check(bucket_id='ifpasp-student-work' and (storage.foldername(name))[1]='payment-proofs' and (storage.foldername(name))[2]=(select auth.uid())::text);
drop policy if exists "IFPASP students and admins read payment proofs" on storage.objects;
create policy "IFPASP students and admins read payment proofs" on storage.objects for select to authenticated using(bucket_id='ifpasp-student-work' and (storage.foldername(name))[1]='payment-proofs' and ((storage.foldername(name))[2]=(select auth.uid())::text or private.is_ifpasp_admin()));