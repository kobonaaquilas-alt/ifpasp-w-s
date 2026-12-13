-- Correction administrative : saisie directe de la note définitive sur 20.
create or replace function private.review_training_attempt_score(p_attempt_id uuid,p_score numeric)
returns jsonb language plpgsql security definer set search_path=''
as $$
declare a public.training_attempts%rowtype; v_min numeric; v_pass boolean;
begin
 if not private.is_ifpasp_admin() then raise exception 'Accès administrateur requis'; end if;
 select * into a from public.training_attempts where id=p_attempt_id for update;
 if not found or a.status<>'pending_review' then raise exception 'Copie introuvable ou déjà corrigée'; end if;
 if p_score<0 or p_score>20 then raise exception 'La note doit être comprise entre 0 et 20'; end if;
 select min_score into v_min from public.training_sessions where id=a.session_id;
 v_pass:=p_score>=v_min;
 update public.training_attempts set score=p_score,passed=v_pass,status=case when v_pass then 'passed' else 'failed' end,
  reviewed_by=auth.uid(),reviewed_at=now() where id=p_attempt_id;
 return jsonb_build_object('score',p_score,'passed',v_pass,'status',case when v_pass then 'passed' else 'failed' end);
end;
$$;

create or replace function private.review_final_exam_attempt_score(p_attempt_id uuid,p_score numeric)
returns jsonb language plpgsql security definer set search_path=''
as $$
declare a public.final_exam_attempts%rowtype; v_min numeric; v_pass boolean;
begin
 if not private.is_ifpasp_admin() then raise exception 'Accès administrateur requis'; end if;
 select * into a from public.final_exam_attempts where id=p_attempt_id for update;
 if not found or a.status<>'pending_review' then raise exception 'Copie introuvable ou déjà corrigée'; end if;
 if p_score<0 or p_score>20 then raise exception 'La note doit être comprise entre 0 et 20'; end if;
 select min_score into v_min from public.final_exams where id=a.final_exam_id;
 v_pass:=p_score>=v_min;
 update public.final_exam_attempts set manual_points=null,score=p_score,passed=v_pass,status=case when v_pass then 'passed' else 'failed' end,
  reviewed_by=auth.uid(),reviewed_at=now() where id=p_attempt_id;
 return jsonb_build_object('score',p_score,'passed',v_pass,'status',case when v_pass then 'passed' else 'failed' end);
end;
$$;

revoke all on function private.review_training_attempt_score(uuid,numeric) from public;
revoke all on function private.review_final_exam_attempt_score(uuid,numeric) from public;
grant execute on function private.review_training_attempt_score(uuid,numeric) to authenticated;
grant execute on function private.review_final_exam_attempt_score(uuid,numeric) to authenticated;
