import { DonationForm } from '@/components/donate/DonationForm';
import { getActiveCampaigns } from '@/lib/campaigns';

export const dynamic = 'force-dynamic';

export default async function DonatePage({
  searchParams,
}: {
  searchParams: { payment?: string };
}) {
  const campaigns = await getActiveCampaigns();

  return (
    <>
      <section className="bg-birds-cream py-16">
        <div className="container-custom max-w-3xl">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-birds-green-dark mb-4">Support Our Work</h1>
          <p className="text-lg text-gray-700">Your donation directly empowers rural communities in Builsa South.</p>
        </div>
      </section>
      {searchParams.payment === 'success' && (
        <section className="section-padding pt-0">
          <div className="container-custom max-w-xl">
            <div className="bg-green-50 border border-green-200 text-green-800 rounded-xl p-4 mb-6 text-sm">
              Thank you! If your payment went through, it will be confirmed shortly.
            </div>
          </div>
        </section>
      )}
      {searchParams.payment === 'cancelled' && (
        <section className="section-padding pt-0">
          <div className="container-custom max-w-xl">
            <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 rounded-xl p-4 mb-6 text-sm">
              Your payment was cancelled. No amount was charged — feel free to try again.
            </div>
          </div>
        </section>
      )}
      {campaigns.length > 0 && (
        <section className="section-padding pb-0">
          <div className="container-custom max-w-xl">
            <h2 className="font-display text-2xl font-bold text-birds-green-dark mb-4">Current Campaigns</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {campaigns.map((c) => {
                const pct = c.target_amount
                  ? Math.min(100, Math.round((c.current_amount / c.target_amount) * 100))
                  : null;
                return (
                  <div key={c.id} className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
                    <h3 className="font-semibold text-birds-green-dark">{c.title}</h3>
                    {c.description && <p className="text-sm text-gray-600 mt-1">{c.description}</p>}
                    {c.target_amount != null && (
                      <div className="mt-3">
                        <div className="flex justify-between text-xs text-gray-500 mb-1">
                          <span>₵{c.current_amount.toLocaleString()} raised</span>
                          <span>of ₵{c.target_amount.toLocaleString()}</span>
                        </div>
                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div className="h-full bg-birds-green rounded-full" style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}
      <section className="section-padding">
        <div className="container-custom max-w-xl">
          <DonationForm campaigns={campaigns} />
        </div>
      </section>
    </>
  );
}
