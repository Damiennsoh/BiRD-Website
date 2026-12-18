import { CampaignManager } from '@/components/admin/CampaignManager';
import { getAllCampaigns } from '@/lib/campaigns';

export const dynamic = 'force-dynamic';

export default async function AdminCampaignsPage() {
  const campaigns = await getAllCampaigns();
  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-birds-green-dark mb-2">Campaigns</h1>
      <p className="text-sm text-gray-600 mb-8">Create and manage designated giving campaigns.</p>
      <CampaignManager initialCampaigns={campaigns} />
    </div>
  );
}
