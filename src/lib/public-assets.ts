import 'server-only';
import { unstable_noStore as noStore } from 'next/cache';
import { createAdminClient } from '@/lib/supabase/admin';

export type AssetType = 'gallery' | 'resource';

export interface PublicAsset {
  id: string;
  asset_type: AssetType;
  title: string;
  description: string;
  url: string;
  pathname: string | null;
  file_name: string;
  content_type: string;
  size_bytes: number;
  is_published: boolean;
  created_at: string;
}

const ASSET_FIELDS =
  'id, asset_type, title, description, url, pathname, file_name, content_type, size_bytes, is_published, created_at';

export async function getPublishedAssets(type: AssetType): Promise<PublicAsset[]> {
  noStore();
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from('public_assets')
    .select(ASSET_FIELDS)
    .eq('asset_type', type)
    .eq('is_published', true)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('[assets] Failed to load public assets:', error);
    throw new Error('Unable to load public assets.');
  }

  return (data ?? []) as PublicAsset[];
}

export async function getAllAssets(): Promise<PublicAsset[]> {
  noStore();
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from('public_assets')
    .select(ASSET_FIELDS)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('[assets] Failed to load the admin asset list:', error);
    throw new Error('Unable to load the asset library.');
  }

  return (data ?? []) as PublicAsset[];
}
