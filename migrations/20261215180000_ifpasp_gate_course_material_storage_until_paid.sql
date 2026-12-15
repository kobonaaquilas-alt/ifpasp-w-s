drop policy if exists "IFPASP students read published course materials" on storage.objects;
create policy "IFPASP students read published course materials" on storage.objects
for select to authenticated using (
 bucket_id='ifpasp-student-work'
 and (storage.foldername(name))[1]='course-materials'
 and exists(
  select 1 from public.training_sessions s join public.training_programs p on p.id=s.program_id
  where p.id::text=(storage.foldername(objects.name))[2]
   and s.id::text=(storage.foldername(objects.name))[3]
   and p.is_published=true and s.is_published=true
   and private.can_access_training_session(s.id,(select auth.uid()))
 )
);