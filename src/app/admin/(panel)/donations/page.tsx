import { createAdminClient } from '@/lib/supabase/admin';
import { requireAdmin } from '@/lib/auth';
import { Badge } from '@/components/ui/badge';

export const dynamic = 'force-dynamic';

export default async function DonationsPage() {
  await requireAdmin();
  const supabase = createAdminClient();
  const { data: donations } = await supabase
    .from('donations')
    .select('id, paystack_reference, amount, currency, donor_name, donor_email, status, campaign_id, created_at, campaigns(title)')
    .order('created_at', { ascending: false })
    .limit(200);

  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-birds-green-dark mb-2">Donations</h1>
      <p className="text-sm text-gray-600 mb-8">Confirmed Paystack donations (most recent 200).</p>
      <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-4 text-sm font-semibold">Date</th>
                <th className="text-left p-4 text-sm font-semibold">Donor</th>
                <th className="text-left p-4 text-sm font-semibold">Amount</th>
                <th className="text-left p-4 text-sm font-semibold">Campaign</th>
                <th className="text-left p-4 text-sm font-semibold">Status</th>
                <th className="text-left p-4 text-sm font-semibold">Reference</th>
              </tr>
            </thead>
            <tbody>
              {(donations ?? []).map((d: any) => (
                <tr key={d.id} className="border-t hover:bg-gray-50">
                  <td className="p-4 text-sm text-gray-600 whitespace-nowrap">
                    {new Date(d.created_at).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' })}
                  </td>
                  <td className="p-4">
                    <div className="font-medium text-sm">{d.donor_name || '—'}</div>
                    <div className="text-xs text-gray-500">{d.donor_email}</div>
                  </td>
                  <td className="p-4 text-sm font-semibold whitespace-nowrap">
                    {d.currency} {Number(d.amount).toLocaleString()}
                  </td>
                  <td className="p-4 text-sm text-gray-600">{d.campaigns?.title || 'General'}</td>
                  <td className="p-4">
                    <Badge variant={d.status === 'success' ? 'success' : 'warning'}>{d.status}</Badge>
                  </td>
                  <td className="p-4 text-xs text-gray-400 font-mono">{d.paystack_reference}</td>
                </tr>
              ))}
              {(donations ?? []).length === 0 && (
                <tr><td colSpan={6} className="p-8 text-center text-gray-500">No donations yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
