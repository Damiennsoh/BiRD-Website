import type { User } from '@supabase/supabase-js';

export function isAdminUser(user: User | null): boolean {
  if (!user) return false;
  if (user.app_metadata?.role === 'admin') return true;
  if (user.user_metadata?.role === 'admin') return true;
  const admins = (process.env.ADMIN_EMAILS ?? '')
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  return admins.includes((user.email ?? '').toLowerCase());
}
