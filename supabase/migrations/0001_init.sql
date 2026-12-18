-- BiRDS website schema
-- Run in Supabase Dashboard → SQL Editor

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text,
  message_body text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.donations (
  id uuid primary key default gen_random_uuid(),
  paystack_reference text not null unique,
  amount numeric(12, 2) not null,
  currency text not null default 'GHS',
  donor_name text,
  donor_email text,
  status text not null default 'success',
  created_at timestamptz not null default now()
);

create table if not exists public.site_settings (
  key text primary key,
  value text not null default '',
  updated_at timestamptz not null default now()
);

create index if not exists messages_created_at_idx on public.messages (created_at desc);

alter table public.messages enable row level security;
alter table public.donations enable row level security;
alter table public.site_settings enable row level security;

-- All access is via the service role key server-side; no public policies.
-- If you later want public read of site_settings, add:
--   create policy "public read settings" on public.site_settings
--     for select using (true);
