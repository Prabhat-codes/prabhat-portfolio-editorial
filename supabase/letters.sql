-- Letters to the editor (V1 contact form).
-- Visitors can only INSERT. Only portfolio admins can read or delete.
-- Run once in Supabase: SQL editor > New query > paste > Run. Safe to re-run.
create table if not exists public.v1_editorial_letters (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 1 and 80),
  email text check (email is null or (char_length(email) <= 120 and email like '%_@_%._%')),
  body text not null check (char_length(body) between 10 and 2000),
  read boolean not null default false
);
alter table public.v1_editorial_letters enable row level security;

drop policy if exists "anyone can send" on public.v1_editorial_letters;
create policy "anyone can send" on public.v1_editorial_letters
  for insert to anon, authenticated with check (read = false);

drop policy if exists "admin read" on public.v1_editorial_letters;
create policy "admin read" on public.v1_editorial_letters
  for select using (public.is_portfolio_admin());

drop policy if exists "admin update" on public.v1_editorial_letters;
create policy "admin update" on public.v1_editorial_letters
  for update using (public.is_portfolio_admin()) with check (public.is_portfolio_admin());

drop policy if exists "admin delete" on public.v1_editorial_letters;
create policy "admin delete" on public.v1_editorial_letters
  for delete using (public.is_portfolio_admin());

grant insert on public.v1_editorial_letters to anon, authenticated;
grant select, update, delete on public.v1_editorial_letters to authenticated;
