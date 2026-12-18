-- Campaigns: targeted giving (e.g. "Fund a S4T Group")
-- Donations can optionally be attributed to a campaign via donations.campaign_id.

create table if not exists public.campaigns (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  description text,
  target_amount numeric(12,2),
  current_amount numeric(12,2) not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.donations
  add column if not exists campaign_id uuid references public.campaigns(id) on delete set null;

create index if not exists donations_campaign_idx on public.donations (campaign_id);

alter table public.campaigns enable row level security;

-- All access goes through the service role in server code; no public policies.

-- Atomically add a confirmed donation to a campaign's running total.
create or replace function public.increment_campaign_amount(
  campaign_uuid uuid,
  donation_amount numeric
)
returns void
language sql
security definer
set search_path = public
as $$
  update public.campaigns
  set current_amount = current_amount + donation_amount
  where id = campaign_uuid;
$$;

revoke all on function public.increment_campaign_amount(uuid, numeric) from public;
revoke all on function public.increment_campaign_amount(uuid, numeric) from anon;
revoke all on function public.increment_campaign_amount(uuid, numeric) from authenticated;
grant execute on function public.increment_campaign_amount(uuid, numeric) to service_role;
