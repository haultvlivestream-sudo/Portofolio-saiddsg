-- Jalankan di Supabase: SQL Editor > New query > paste > Run
-- GANTI email di bawah dengan email akun admin yang kamu pakai login ke /admin.

create table if not exists public.vault_items (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  note text,
  ratio text,
  thumb text,
  file_key text not null,
  file_name text,
  file_size bigint,
  created_at timestamptz not null default now()
);

alter table public.vault_items enable row level security;

drop policy if exists "vault admin only" on public.vault_items;
create policy "vault admin only" on public.vault_items
  for all to authenticated
  using ((auth.jwt() ->> 'email') = 'GANTI_DENGAN_EMAIL_ADMIN')
  with check ((auth.jwt() ->> 'email') = 'GANTI_DENGAN_EMAIL_ADMIN');

-- (Opsional) cek aturan tabel konten website: anon sebaiknya hanya boleh SELECT
-- select tablename, policyname, cmd, roles from pg_policies where schemaname='public';
