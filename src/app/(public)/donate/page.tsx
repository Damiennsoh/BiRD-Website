import { DonationForm } from '@/components/donate/DonationForm';

export default function DonatePage({
  searchParams,
}: {
  searchParams: { payment?: string };
}) {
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
      <section className="section-padding">
        <div className="container-custom max-w-xl">
          <DonationForm />
        </div>
      </section>
    </>
  );
}
