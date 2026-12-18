-- Public assets (gallery images + PDF resources) managed via /admin/assets
-- Files live in Vercel Blob; this table stores their metadata.

create table if not exists public.public_assets (
  id uuid primary key default gen_random_uuid(),
  asset_type text not null check (asset_type in ('gallery', 'resource')),
  title text not null,
  description text not null default '',
  url text not null,
  pathname text,
  file_name text not null,
  content_type text not null,
  size_bytes bigint not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists public_assets_type_published_idx
  on public.public_assets (asset_type, is_published, created_at desc);

alter table public.public_assets enable row level security;

-- All reads/writes go through the service role in server code; no public policies.
