-- Run once in the Supabase SQL editor.
create table if not exists public.service_requests (
  id uuid primary key default gen_random_uuid(),
  service text not null,
  name text not null,
  phone text not null,
  created_at timestamptz not null default now()
);

-- Only the server (service role key) writes to this table; block anonymous access.
alter table public.service_requests enable row level security;
