#!/usr/bin/env node
// Creates (or upgrades) a Supabase admin user for the BiRDS admin panel.
// Usage: node scripts/create-admin.mjs [email] [password]
// Reads NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY from .env.local.

import { readFileSync } from 'node:fs';
import { createClient } from '@supabase/supabase-js';

const env = Object.fromEntries(
  readFileSync(new URL('../.env.local', import.meta.url), 'utf8')
    .split(/\r?\n/)
    .filter((line) => line.includes('=') && !line.trim().startsWith('#'))
    .map((line) => {
      const i = line.indexOf('=');
      return [line.slice(0, i).trim(), line.slice(i + 1).trim()];
    })
);

const url = env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !serviceKey) {
  console.error('Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local');
  process.exit(1);
}

const email = process.argv[2] || 'admin@birds.org';
const password = process.argv[3] || 'Admin@2026!';

const supabase = createClient(url, serviceKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const { data: created, error: createError } = await supabase.auth.admin.createUser({
  email,
  password,
  email_confirm: true,
  app_metadata: { role: 'admin' },
});

if (createError) {
  if (!/already|exists|registered/i.test(createError.message)) {
    console.error('Failed to create user:', createError.message);
    process.exit(1);
  }

  // User exists — look them up and promote to admin.
  const { data: list, error: listError } = await supabase.auth.admin.listUsers({ perPage: 1000 });
  if (listError) {
    console.error('Failed to list users:', listError.message);
    process.exit(1);
  }
  const existing = list.users.find((u) => u.email?.toLowerCase() === email.toLowerCase());
  if (!existing) {
    console.error(`User ${email} reported as existing but could not be found.`);
    process.exit(1);
  }

  const { error: updateError } = await supabase.auth.admin.updateUserById(existing.id, {
    password,
    app_metadata: { ...existing.app_metadata, role: 'admin' },
    email_confirm: true,
  });
  if (updateError) {
    console.error('Failed to update user:', updateError.message);
    process.exit(1);
  }
  console.log(`Updated existing user ${email} — password reset and admin role granted.`);
  process.exit(0);
}

console.log(`Created admin user ${email} (id: ${created.user.id}) with role=admin.`);
console.log('You can now sign in at /admin/login.');
