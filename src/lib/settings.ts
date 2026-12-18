import { createAdminClient } from '@/lib/supabase/admin';

export async function getSiteSettings(): Promise<Record<string, string>> {
  try {
    const supabase = createAdminClient();
    const { data, error } = await supabase.from('site_settings').select('key, value');
    if (error || !data) return {};
    return Object.fromEntries(data.map((s: { key: string; value: string }) => [s.key, s.value]));
  } catch {
    return {};
  }
}
