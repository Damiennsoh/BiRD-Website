-- Editable projects managed via /admin/featured.
-- Featured projects (`is_featured`) appear on the homepage; every project is
-- listed on the public /projects page regardless of the featured flag.

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  focus text not null default '',
  status text not null default 'Executed' check (status in ('Executed', 'Planned')),
  executed_on date,
  caption text not null default '',
  summary text not null default '',
  image_url text,
  image_pathname text,
  highlights jsonb not null default '[]'::jsonb,
  sections jsonb not null default '[]'::jsonb,
  is_featured boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists projects_featured_idx on public.projects (is_featured, sort_order);
create index if not exists projects_status_idx on public.projects (status, sort_order);

-- Safe to re-run against a table created by an earlier version of this migration.
alter table public.projects add column if not exists executed_on date;

alter table public.projects enable row level security;

-- All reads/writes go through the service role in server code; no public policies.

-- Seed the projects that were previously defined in src/lib/projects.ts.
insert into public.projects (slug, title, focus, status, caption, summary, highlights, sections, is_featured, sort_order)
values
  (
    's4t-group-training',
    'S4T Group Training',
    'Community Banking & Savings',
    'Executed',
    'Village savings groups giving rural women access to capital and financial confidence.',
    'Savings for Transformation (S4T) mobilises rural women into village savings and loan groups, turning modest weekly contributions into capital for small businesses, school fees and household resilience.',
    '["500+ individuals mobilized", "70% women representation", "800+ groups formed", "DreamSave digital tools"]'::jsonb,
    '[{"heading":"How it works","body":"Groups of between 15 and 25 members meet weekly to save together, lend from a common fund and share the interest earned. Members set their own rules, elect their own leaders and build a track record of trust that mirrors a community-owned bank."},{"heading":"Digital tools","body":"DreamSave and other simple digital tools record contributions and loans, bringing transparency and financial literacy to each group. Members can see their savings grow in real time and gain confidence with formal finance."},{"heading":"Why it matters","body":"With accessible capital, women start and grow small enterprises, pay school fees and cushion their households against shocks. The savings habit spreads, strengthening the wider local economy of Builsa South."}]'::jsonb,
    true,
    0
  ),
  (
    'youth-impact-yeic',
    'Youth Impact (YEIC)',
    'Entrepreneurship & Fintech',
    'Executed',
    'Equipping young people with entrepreneurship and digital-finance skills to build businesses at home.',
    'Youth Impact (YEIC) works with young people in Builsa South on entrepreneurship, financial literacy and fintech so they can start and grow enterprises without leaving their communities.',
    '["Entrepreneurship training", "Fintech & digital literacy", "Business mentorship"]'::jsonb,
    '[{"heading":"The challenge","body":"Many young people in rural Builsa South see migration as their only route to opportunity. Youth Impact meets that challenge by making the skills and support they need available locally."},{"heading":"What we do","body":"Participants work through practical entrepreneurship training, learn to use digital and fintech tools for payments and record-keeping, and are matched with mentors who walk with them as their businesses take shape."},{"heading":"Looking ahead","body":"The goal is a growing cohort of youth-led enterprises that create jobs and keep skills and talent rooted in the district."}]'::jsonb,
    true,
    1
  ),
  (
    'child-school-clubs',
    'Child/School Clubs',
    'Reading & Extra-Curricular',
    'Executed',
    'Child and school clubs that keep children reading, learning and protected.',
    'Child/School Clubs bring reading and extra-curricular activities into schools while Community Child Protection Committees (CCPCs) work to prevent dropout and child labour.',
    '["CCPC training", "Reading & school clubs", "Dropout advocacy", "Child rights protection"]'::jsonb,
    '[{"heading":"Why clubs","body":"Child and school clubs make reading and extra-curricular activities part of the school week, keeping children engaged and motivated to stay in class."},{"heading":"Community Child Protection Committees","body":"CCPCs are trained to identify and respond to risks facing children, advocate for school retention and speak up for child rights within their own communities."},{"heading":"Impact","body":"Together the clubs and committees work to reduce school dropout and child labour, giving children in Builsa South a safer, more consistent path through education."}]'::jsonb,
    true,
    2
  ),
  (
    'community-dialogue',
    'Community Dialogue',
    'Environment & Land Equity',
    'Planned',
    '',
    '',
    '[]'::jsonb,
    '[]'::jsonb,
    false,
    3
  ),
  (
    'green-flame-builsa',
    'Green Flame Builsa',
    'Energy Efficient Stoves',
    'Planned',
    '',
    '',
    '[]'::jsonb,
    '[]'::jsonb,
    false,
    4
  ),
  (
    'vocational-excellence',
    'Vocational Excellence',
    'Certified TVET Skills',
    'Planned',
    '',
    '',
    '[]'::jsonb,
    '[]'::jsonb,
    false,
    5
  )
on conflict (slug) do nothing;
