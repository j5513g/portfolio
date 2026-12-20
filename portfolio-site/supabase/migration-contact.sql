-- Run in Supabase SQL Editor

create table contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  created_at timestamptz not null default now()
);

alter table contact_messages enable row level security;

create policy "public insert contact_messages" on contact_messages
  for insert to anon, authenticated with check (true);

create policy "auth read contact_messages" on contact_messages
  for select to authenticated using (true);

create policy "auth delete contact_messages" on contact_messages
  for delete to authenticated using (true);
