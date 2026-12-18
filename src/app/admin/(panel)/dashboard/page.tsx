import { createAdminClient } from '@/lib/supabase/admin';
import { Card, CardContent } from '@/components/ui/card';
import { Mail, DollarSign, Eye } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  const supabase = createAdminClient();
  const [{ count: msgCount }, { count: unreadCount }, { count: donationCount }] = await Promise.all([
    supabase.from('messages').select('*', { count: 'exact', head: true }),
    supabase.from('messages').select('*', { count: 'exact', head: true }).eq('is_read', false),
    supabase.from('donations').select('*', { count: 'exact', head: true }).eq('status', 'success'),
  ]);

  const stats = [
    { label: 'Total Messages', value: msgCount ?? 0, icon: Mail, color: 'bg-blue-100 text-blue-600' },
    { label: 'Unread', value: unreadCount ?? 0, icon: Eye, color: 'bg-yellow-100 text-yellow-600' },
    { label: 'Successful Donations', value: donationCount ?? 0, icon: DollarSign, color: 'bg-green-100 text-green-600' },
  ];

  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-birds-green-dark mb-8">Dashboard</h1>
      <div className="grid md:grid-cols-3 gap-6">
        {stats.map((s) => (
          <Card key={s.label}>
            <CardContent className="p-6 flex items-center gap-4">
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${s.color}`}>
                <s.icon size={28} />
              </div>
              <div>
                <div className="text-3xl font-bold">{s.value}</div>
                <div className="text-sm text-gray-600">{s.label}</div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
