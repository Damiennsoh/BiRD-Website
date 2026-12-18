import 'server-only';
import { createAdminClient } from '@/lib/supabase/admin';

export interface Campaign {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  target_amount: number | null;
  current_amount: number;
  is_active: boolean;
  created_at: string;
}

const FIELDS = 'id, title, slug, description, target_amount, current_amount, is_active, created_at';

export async function getActiveCampaigns(): Promise<Campaign[]> {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from('campaigns')
    .select(FIELDS)
    .eq('is_active', true)
    .order('created_at', { ascending: false });
  if (error) {
    console.error('[campaigns] Failed to load active campaigns:', error);
    return [];
  }
  return (data ?? []) as Campaign[];
}

export async function getAllCampaigns(): Promise<Campaign[]> {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from('campaigns')
    .select(FIELDS)
    .order('created_at', { ascending: false });
  if (error) {
    console.error('[campaigns] Failed to load campaigns:', error);
    throw new Error('Unable to load campaigns.');
  }
  return (data ?? []) as Campaign[];
}
