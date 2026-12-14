alter table public.transcript_templates
  add column if not exists template_image_path text;

drop policy if exists "IFPASP admin manage transcript template image" on storage.objects;
create policy "IFPASP admin manage transcript template image"
on storage.objects for all to authenticated
using (
  bucket_id = 'ifpasp-student-work'
  and (storage.foldername(name))[1] = 'transcript-template'
  and private.is_ifpasp_admin()
)
with check (
  bucket_id = 'ifpasp-student-work'
  and (storage.foldername(name))[1] = 'transcript-template'
  and private.is_ifpasp_admin()
);

drop policy if exists "IFPASP authenticated read transcript template image" on storage.objects;
create policy "IFPASP authenticated read transcript template image"
on storage.objects for select to authenticated
using (
  bucket_id = 'ifpasp-student-work'
  and (storage.foldername(name))[1] = 'transcript-template'
);