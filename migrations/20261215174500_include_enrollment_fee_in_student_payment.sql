create or replace function public.submit_ifpasp_payment(p_proof_path text)
returns jsonb
language plpgsql
security definer
set search_path=public,private,storage
as $$
declare
 v_uid uuid:=auth.uid();
 v_profile public.profiles%rowtype;
 v_count integer;
 v_subject_total bigint;
 v_enrollment_fee bigint:=0;
 v_total bigint;
 v_snapshot jsonb;
 v_payment public.ifpasp_payment_submissions%rowtype;
begin
 if v_uid is null then raise exception 'Connexion requise.'; end if;
 if p_proof_path is null or p_proof_path !~ ('^payment-proofs/'||v_uid::text||'/[A-Za-z0-9._-]+$') then
  raise exception 'Justificatif de paiement invalide.';
 end if;
 if not exists(select 1 from storage.objects where bucket_id='ifpasp-student-work' and name=p_proof_path) then
  raise exception 'Le justificatif téléversé est introuvable.';
 end if;
 select * into v_profile from public.profiles where id=v_uid for update;
 if not found or v_profile.role<>'student' or v_profile.enrollment_status<>'validated' then
  raise exception 'Votre dossier d’inscription doit être validé avant le paiement.';
 end if;
 if v_profile.payment_status='paid' then raise exception 'Votre paiement est déjà validé.'; end if;
 if exists(select 1 from public.ifpasp_payment_submissions where student_id=v_uid and status='pending') then
  raise exception 'Un paiement est déjà en attente de validation.';
 end if;
 select coalesce(amount_xof,0) into v_enrollment_fee
 from public.ifpasp_enrollment_fees where filiere=v_profile.filiere;
 v_enrollment_fee:=coalesce(v_enrollment_fee,0);
 select count(*),coalesce(sum(f.amount_xof),0),
  coalesce(jsonb_agg(jsonb_build_object('name',s.name,'semester',s.semester_number,'amount_xof',f.amount_xof) order by s.semester_number,s.name),'[]'::jsonb)
 into v_count,v_subject_total,v_snapshot
 from public.training_subjects s
 join public.ifpasp_subject_fees f on f.subject_id=s.id
 where s.is_active=true and s.filiere=v_profile.filiere;
 v_total:=v_subject_total+v_enrollment_fee;
 if v_count=0 or v_subject_total<=0 or v_total<=0 then
  raise exception 'Les frais des matières de cette filière ne sont pas encore entièrement configurés par l’administration.';
 end if;
 if v_enrollment_fee>0 then
  v_snapshot:=jsonb_build_array(jsonb_build_object('name','Frais d’inscription','semester','—','amount_xof',v_enrollment_fee))||v_snapshot;
 end if;
 insert into public.ifpasp_payment_submissions(student_id,filiere,subject_count,amount_total_xof,subject_snapshot,proof_path)
 values(v_uid,v_profile.filiere,v_count,v_total,v_snapshot,p_proof_path)
 returning * into v_payment;
 update public.profiles set payment_status='pending' where id=v_uid;
 return jsonb_build_object('id',v_payment.id,'amount_total_xof',v_total,'subject_count',v_count,'status','pending','submitted_at',v_payment.submitted_at);
end $$;
revoke all on function public.submit_ifpasp_payment(text) from public;
grant execute on function public.submit_ifpasp_payment(text) to authenticated;