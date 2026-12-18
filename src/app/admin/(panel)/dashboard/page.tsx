import Link from 'next/link';
import { ArrowUpRight, CircleDollarSign, Mail, UsersRound } from 'lucide-react';
import { requireAdmin } from '@/lib/auth';
import { createAdminClient } from '@/lib/supabase/admin';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

export const dynamic = 'force-dynamic';

const DONATION_PAGE_SIZE = 1000;

async function getDonationTotals(supabase: ReturnType<typeof createAdminClient>) {
  const totalsInMinorUnits = new Map<string, number>();

  for (let from = 0; ; from += DONATION_PAGE_SIZE) {
    const { data, error } = await supabase
      .from('donations')
      .select('amount, currency')
      .eq('status', 'success')
      .order('created_at', { ascending: true })
      .order('id', { ascending: true })
      .range(from, from + DONATION_PAGE_SIZE - 1);

    if (error) throw error;

    for (const donation of data ?? []) {
      const currency = donation.currency.toUpperCase();
      const amount = Number(donation.amount);
      if (!Number.isFinite(amount)) continue;

      totalsInMinorUnits.set(
        currency,
        (totalsInMinorUnits.get(currency) ?? 0) + Math.round(amount * 100)
      );
    }

    if (!data || data.length < DONATION_PAGE_SIZE) break;
  }

  return Array.from(totalsInMinorUnits, ([currency, minorUnits]) => ({
    currency,
    amount: minorUnits / 100,
  }));
}

function formatCurrency(amount: number, currency: string) {
  try {
    return new Intl.NumberFormat('en', {
      style: 'currency',
      currency,
      currencyDisplay: 'code',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
  } catch {
    return `${currency} ${amount.toFixed(2)}`;
  }
}

export default async function DashboardPage() {
  await requireAdmin();

  const supabase = createAdminClient();
  const [messagesResult, usersResult, donationTotals] = await Promise.all([
    supabase.from('messages').select('id', { count: 'exact', head: true }),
    supabase.auth.admin.listUsers({ page: 1, perPage: 1 }),
    getDonationTotals(supabase),
  ]);

  if (messagesResult.error) throw messagesResult.error;
  if (usersResult.error) throw usersResult.error;

  const totalMessages = messagesResult.count ?? 0;
  const totalUsers = usersResult.data.total ?? usersResult.data.users.length;
  const displayedDonationTotals = donationTotals.length
    ? donationTotals
    : [
        { currency: 'GHS', amount: 0 },
        { currency: 'USD', amount: 0 },
      ];

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-display text-3xl font-bold text-birds-green-dark">Dashboard</h1>
        <p className="mt-2 text-sm text-gray-600">A current overview of donations, accounts, and incoming messages.</p>
      </div>

      <section aria-label="Website overview" className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-start justify-between gap-4">
            <div>
              <h2 className="font-semibold text-gray-900">Total donated</h2>
              <p className="mt-1 text-sm text-gray-600">Successful website donations</p>
            </div>
            <CircleDollarSign aria-hidden="true" className="shrink-0 text-birds-green" />
          </CardHeader>
          <CardContent className="flex flex-col gap-2">
            {displayedDonationTotals.map(({ currency, amount }) => (
              <p key={currency} className="text-2xl font-bold text-gray-900">
                {formatCurrency(amount, currency)}
              </p>
            ))}
            <p className="text-xs text-gray-500">Totals are separated by currency.</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-start justify-between gap-4">
            <div>
              <h2 className="font-semibold text-gray-900">Total users</h2>
              <p className="mt-1 text-sm text-gray-600">Accounts in Supabase Auth</p>
            </div>
            <UsersRound aria-hidden="true" className="shrink-0 text-birds-green" />
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-gray-900">{totalUsers.toLocaleString('en')}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-start justify-between gap-4">
            <div>
              <h2 className="font-semibold text-gray-900">Messages received</h2>
              <p className="mt-1 text-sm text-gray-600">All contact form submissions</p>
            </div>
            <Mail aria-hidden="true" className="shrink-0 text-birds-green" />
          </CardHeader>
          <CardContent className="flex items-end justify-between gap-4">
            <p className="text-3xl font-bold text-gray-900">{totalMessages.toLocaleString('en')}</p>
            <Link
              href="/admin/messages"
              className="inline-flex items-center gap-1 rounded-md font-semibold text-birds-green hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              Open messages
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
