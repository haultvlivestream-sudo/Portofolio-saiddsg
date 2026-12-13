-- Tabel isi website
create table if not exists public.site_content (
  id text primary key,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
insert into public.site_content (id) values ('main') on conflict (id) do nothing;

-- Semua orang boleh membaca, hanya email admin yang boleh mengubah
alter table public.site_content enable row level security;
grant select on public.site_content to anon, authenticated;
grant insert, update on public.site_content to authenticated;

create policy "baca publik" on public.site_content
  for select using (true);
create policy "admin tambah" on public.site_content
  for insert to authenticated
  with check ((auth.jwt() ->> 'email') = 'muhammadsaidromadhon77@gmail.com');
create policy "admin ubah" on public.site_content
  for update to authenticated
  using ((auth.jwt() ->> 'email') = 'muhammadsaidromadhon77@gmail.com')
  with check ((auth.jwt() ->> 'email') = 'muhammadsaidromadhon77@gmail.com');

-- Tempat penyimpanan foto
insert into storage.buckets (id, name, public)
values ('portfolio', 'portfolio', true) on conflict (id) do nothing;

create policy "admin kelola foto" on storage.objects
  for all to authenticated
  using (bucket_id = 'portfolio' and (auth.jwt() ->> 'email') = 'muhammadsaidromadhon77@gmail.com')
  with check (bucket_id = 'portfolio' and (auth.jwt() ->> 'email') = 'muhammadsaidromadhon77@gmail.com');
