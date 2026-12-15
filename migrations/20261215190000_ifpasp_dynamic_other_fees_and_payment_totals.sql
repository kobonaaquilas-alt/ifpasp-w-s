create table if not exists public.ifpasp_other_fees (
 id uuid primary key default gen_random_uuid(),
 filiere text not null,
 label text not null check(length(btrim(label)) between 2 and 160),
 amount_xof bigint not null check(amount_xof>=0),
 is_active boolean not null default true,
 sort_order integer not null default 0,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now(),
 updated_by uuid references auth.users(id)
);
create index if not exists ifpasp_other_fees_filiere_idx on public.ifpasp_other_fees(filiere,sort_order,created_at);
alter table public.ifpasp_other_fees enable row level security;
drop policy if exists "IFPASP admins manage other fees" on public.ifpasp_other_fees;
create policy "IFPASP admins manage other fees" on public.ifpasp_other_fees for all to authenticated using(private.is_ifpasp_admin()) with check(private.is_ifpasp_admin());
drop policy if exists "IFPASP authenticated read other fees" on public.ifpasp_other_fees;
create policy "IFPASP authenticated read other fees" on public.ifpasp_other_fees for select to authenticated using(true);

create or replace function public.submit_ifpasp_payment(p_proof_path text) returns jsonb
language plpgsql security definer set search_path=public,private,storage as $$
declare
 v_uid uuid:=auth.uid(); v_profile public.profiles%rowtype;
 v_count integer:=0; v_priced_count integer:=0; v_subject_total bigint:=0;
 v_enrollment_fee bigint:=0; v_enrollment_configured boolean:=false;
 v_other_total bigint:=0; v_total bigint:=0; v_snapshot jsonb:='[]'::jsonb;
 v_payment public.ifpasp_payment_submissions%rowtype;
begin
 if v_uid is null then raise exception 'Connexion requise.'; end if;
 if p_proof_path is null or p_proof_path !~ ('^payment-proofs/'||v_uid::text||'/[A-Za-z0-9._-]+$') then raise exception 'Justificatif de paiement invalide.'; end if;
 if not exists(select 1 from storage.objects where bucket_id='ifpasp-student-work' and name=p_proof_path) then raise exception 'Le justificatif téléversé est introuvable.'; end if;
 select * into v_profile from public.profiles where id=v_uid for update;
 if not found or v_profile.role<>'student' or v_profile.enrollment_status<>'validated' then raise exception 'Votre dossier d’inscription doit être validé avant le paiement.'; end if;
 if v_profile.payment_status='paid' then raise exception 'Votre paiement est déjà validé.'; end if;
 if exists(select 1 from public.ifpasp_payment_submissions where student_id=v_uid and status='pending') then raise exception 'Un paiement est déjà en attente de validation.'; end if;
 select count(*) into v_count from public.training_subjects s where s.is_active=true and (s.filiere=v_profile.filiere or s.filiere is null);
 select count(f.subject_id),coalesce(sum(f.amount_xof),0) into v_priced_count,v_subject_total
 from public.training_subjects s left join public.ifpasp_subject_fees f on f.subject_id=s.id
 where s.is_active=true and (s.filiere=v_profile.filiere or s.filiere is null);
 if v_count=0 or v_priced_count<>v_count then raise exception 'La programmation des matières et leurs tarifs doivent être entièrement configurés avant le paiement.'; end if;
 select amount_xof,true into v_enrollment_fee,v_enrollment_configured from public.ifpasp_enrollment_fees where filiere=v_profile.filiere;
 if not coalesce(v_enrollment_configured,false) then raise exception 'Les frais d’inscription de votre filière ne sont pas encore configurés.'; end if;
 v_enrollment_fee:=coalesce(v_enrollment_fee,0);
 select coalesce(sum(amount_xof),0) into v_other_total from public.ifpasp_other_fees where filiere=v_profile.filiere and is_active=true;
 v_snapshot:=jsonb_build_array(jsonb_build_object('kind','enrollment','name','Frais d’inscription','semester','—','amount_xof',v_enrollment_fee))
  || coalesce((select jsonb_agg(jsonb_build_object('kind','subject','name',s.name,'semester',s.semester_number,'amount_xof',f.amount_xof) order by s.semester_number,s.name)
   from public.training_subjects s join public.ifpasp_subject_fees f on f.subject_id=s.id
   where s.is_active=true and (s.filiere=v_profile.filiere or s.filiere is null)),'[]'::jsonb)
  || coalesce((select jsonb_agg(jsonb_build_object('kind','other_fee','name',label,'semester','—','amount_xof',amount_xof) order by sort_order,created_at)
   from public.ifpasp_other_fees where filiere=v_profile.filiere and is_active=true),'[]'::jsonb);
 v_total:=v_subject_total+v_enrollment_fee+v_other_total;
 if v_total<=0 then raise exception 'Le montant total des frais doit être supérieur à zéro.'; end if;
 insert into public.ifpasp_payment_submissions(student_id,filiere,subject_count,amount_total_xof,subject_snapshot,proof_path)
 values(v_uid,v_profile.filiere,v_count,v_total,v_snapshot,p_proof_path) returning * into v_payment;
 update public.profiles set payment_status='pending' where id=v_uid;
 return jsonb_build_object('id',v_payment.id,'amount_total_xof',v_total,'subject_count',v_count,'status','pending','submitted_at',v_payment.submitted_at);
end $$;
revoke all on function public.submit_ifpasp_payment(text) from public;
grant execute on function public.submit_ifpasp_payment(text) to authenticated;
