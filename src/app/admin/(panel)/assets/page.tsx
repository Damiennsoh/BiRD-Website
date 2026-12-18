import { AssetManager } from '@/components/admin/AssetManager';
import { getAllAssets } from '@/lib/public-assets';

export const dynamic = 'force-dynamic';

export default async function AdminAssetsPage() {
  const assets = await getAllAssets();
  return <AssetManager initialAssets={assets} />;
}
