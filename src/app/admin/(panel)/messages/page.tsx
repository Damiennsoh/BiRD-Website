import { createAdminClient } from '@/lib/supabase/admin';
import { MessagesTable } from '@/components/admin/MessagesTable';

export const dynamic = 'force-dynamic';

export default async function MessagesPage() {
  const supabase = createAdminClient();
  const { data } = await supabase.from('messages').select('*').order('created_at', { ascending: false });
  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-birds-green-dark mb-8">Messages</h1>
      <MessagesTable messages={data ?? []} />
    </div>
  );
}
