# BiRDS Website

The BiRDS website presents the organization’s work in Builsa South, Ghana, and provides public contact, donation, and resource pages alongside a protected administration area.

## Features

- Public home, About, Programs, Projects, Gallery, Resources, Get Involved, Contact, and Donate pages.
- A homepage gallery and full gallery backed by Supabase asset metadata and public Vercel Blob files.
- An admin dashboard with Supabase Auth user count, successful donation totals by currency, and incoming message count.
- Admin tools for reviewing contact messages, editing site settings, and managing approved gallery photos and resource PDFs.
- Paystack donation checkout and signed webhook handling.
- Responsive Next.js 14 interface with Tailwind CSS.

## Requirements

- Node.js 18.17 or newer
- npm
- Connected Supabase and Vercel Blob projects
- Paystack credentials for live donation processing

## Local development

```bash
npm install
cp .env.local.example .env.local
```

Fill in the values in `.env.local`, then run:

```bash
npm run dev
```

Open `http://localhost:3000`. Use `npm run lint` for linting and `npm run build` to create a production build.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public Supabase client key |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only Supabase access for protected admin operations; never expose it to the browser |
| `BLOB_READ_WRITE_TOKEN` | Server-side Vercel Blob access for public media uploads and removal |
| `NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY` | Paystack checkout key used by the donation form |
| `PAYSTACK_SECRET_KEY` | Server-only Paystack API and webhook verification key |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL used for payment callbacks and trusted-origin checks |
| `ADMIN_EMAILS` | Optional comma-separated admin email allowlist |

Copy `.env.local.example` for the full template. In Vercel, connect the Supabase and Blob integrations and configure the Paystack and app URL values for each environment. Keep service-role, Blob, and Paystack secret keys server-side.

## Supabase and media setup

Apply `supabase/migrations/0001_init.sql` through your team’s database migration workflow. It creates the `messages`, `donations`, and `site_settings` tables with row-level security enabled.

Apply `supabase/migrations/0004_projects.sql` to create the `projects` table and seed the initial projects. It powers the editable projects in **Admin → Homepage Features** (`/admin/featured`): projects ticked as featured appear on the homepage, while every project is listed on the public `/projects` page.

The gallery and resources features also require a `public_assets` table with the fields used in `src/lib/public-assets.ts` (`id`, `asset_type`, `title`, `description`, `url`, `pathname`, `file_name`, `content_type`, `size_bytes`, `is_published`, and `created_at`). The app currently relies on this table, but its creation is not represented in the repository’s migration files. Before using these features with a separate Supabase project, provision the table, enable RLS, and limit access to trusted server-side operations.

Uploaded gallery files must be JPEG, PNG, or WebP; resource files must be PDFs. Uploads are limited to 4 MiB and are publicly accessible, so only publish approved materials.

## Admin access

Open `/admin/login` to sign in with an existing Supabase Auth account. There is no public registration page. An account is authorized when its server-managed `app_metadata.role` is `admin` or its email is listed in `ADMIN_EMAILS`. Do not use user-editable metadata for admin permissions.

## Donations

Configure the Paystack public and secret keys and set `NEXT_PUBLIC_SITE_URL` to the deployed site origin. Configure Paystack to send transaction events to `/api/webhooks/paystack`; successful signed events are recorded in Supabase and summarized by currency in the admin dashboard.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run lint` | Run Next.js ESLint checks |
| `npm run build` | Build the production application |
| `npm run start` | Serve a production build |
