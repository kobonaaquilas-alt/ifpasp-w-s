create table if not exists public.ifpasp_enrollment_fees(filiere text primary key,amount_xof bigint not null check(amount_xof>=0),updated_at timestamptz not null default now(),updated_by uuid references auth.users(id));
alter table public.ifpasp_enrollment_fees enable row level security;
drop policy if exists "IFPASP admins manage enrollment fees" on public.ifpasp_enrollment_fees;
create policy "IFPASP admins manage enrollment fees" on public.ifpasp_enrollment_fees for all to authenticated using(private.is_ifpasp_admin()) with check(private.is_ifpasp_admin());
drop policy if exists "IFPASP authenticated read enrollment fees" on public.ifpasp_enrollment_fees;
create policy "IFPASP authenticated read enrollment fees" on public.ifpasp_enrollment_fees for select to authenticated using(true);
alter table public.ifpasp_payment_submissions add column if not exists enrollment_fee_xof bigint not null default 0 check(enrollment_fee_xof>=0);
create or replace function public.submit_ifpasp_payment(p_proof_path text) returns jsonb language plpgsql security definer set search_path=public,private as $$
declare v_uid uuid:=auth.uid();v_profile public.profiles%rowtype;v_count integer;v_subject_total bigint;v_enrollment_fee bigint;v_total bigint;v_snapshot jsonb;v_payment public.ifpasp_payment_submissions%rowtype;
begin
 if v_uid is null then raise exception 'Connexion requise.';end if;
 if p_proof_path is null or p_proof_path !~ ('^payment-proofs/'||v_uid::text||'/[A-Za-z0-9._-]+$') then raise exception 'Justificatif de paiement invalide.';end if;
 select * into v_profile from public.profiles where id=v_uid for update;
 if not found or v_profile.role<>'student' or v_profile.enrollment_status<>'validated' then raise exception 'Votre dossier d’inscription doit être validé avant le paiement.';end if;
 if v_profile.payment_status='paid' then raise exception 'Votre paiement est déjà validé.';end if;
 if exists(select 1 from public.ifpasp_payment_submissions where student_id=v_uid and status='pending') then raise exception 'Un paiement est déjà en attente de validation.';end if;
 select amount_xof into v_enrollment_fee from public.ifpasp_enrollment_fees where filiere=v_profile.filiere;
 if not found then raise exception 'Les frais d’inscription de cette filière ne sont pas encore configurés par l’administration.';end if;
 select count(*),coalesce(sum(f.amount_xof),0),coalesce(jsonb_agg(jsonb_build_object('name',s.name,'semester',s.semester_number,'amount_xof',f.amount_xof,'kind','subject') order by s.semester_number,s.name),'[]'::jsonb) into v_count,v_subject_total,v_snapshot from public.training_subjects s join public.ifpasp_subject_fees f on f.subject_id=s.id where s.is_active=true and s.filiere=v_profile.filiere;
 if v_count=0 then raise exception 'Aucune matière active n’est programmée pour cette filière.';end if;
 if exists(select 1 from public.training_subjects s left join public.ifpasp_subject_fees f on f.subject_id=s.id where s.is_active=true and s.filiere=v_profile.filiere and f.subject_id is null) then raise exception 'Le tarif de toutes les matières doit être configuré avant le paiement.';end if;
 v_total:=v_subject_total+v_enrollment_fee;if v_total<=0 then raise exception 'Le montant total doit être supérieur à zéro.';end if;
 v_snapshot:=jsonb_build_array(jsonb_build_object('name','Frais d’inscription','semester',0,'amount_xof',v_enrollment_fee,'kind','enrollment'))||v_snapshot;
 insert into public.ifpasp_payment_submissions(student_id,filiere,subject_count,enrollment_fee_xof,amount_total_xof,subject_snapshot,proof_path) values(v_uid,v_profile.filiere,v_count,v_enrollment_fee,v_total,v_snapshot,p_proof_path) returning * into v_payment;
 update public.profiles set payment_status='pending' where id=v_uid;
 return jsonb_build_object('id',v_payment.id,'amount_total_xof',v_total,'subject_count',v_count,'enrollment_fee_xof',v_enrollment_fee,'status','pending','submitted_at',v_payment.submitted_at);
end $$;
revoke all on function public.submit_ifpasp_payment(text) from public;
grant execute on function public.submit_ifpasp_payment(text) to authenticated;