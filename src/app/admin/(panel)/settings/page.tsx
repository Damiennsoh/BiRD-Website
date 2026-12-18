import { createAdminClient } from '@/lib/supabase/admin';
import { SettingsForm } from '@/components/admin/SettingsForm';

export const dynamic = 'force-dynamic';

export default async function SettingsPage() {
  const supabase = createAdminClient();
  const { data } = await supabase.from('site_settings').select('*');
  const settingsMap = Object.fromEntries((data ?? []).map((s: any) => [s.key, s.value]));
  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-birds-green-dark mb-8">Site Settings</h1>
      <SettingsForm initialSettings={settingsMap} />
    </div>
  );
}
