-- Execute uma vez no SQL Editor do projeto Supabase dedicado a dados fictícios.
create table if not exists public.mock_estado (
  id text primary key,
  dados jsonb not null
);
alter table public.mock_estado enable row level security;
revoke all on table public.mock_estado from public, anon, authenticated;
grant select, insert, update on table public.mock_estado to service_role;
