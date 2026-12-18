'use client';
import { Fragment, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';

interface Message {
  id: string;
  name: string;
  email: string;
  subject: string | null;
  message_body: string;
  is_read: boolean;
  created_at: string;
}

const messageDateFormatter = new Intl.DateTimeFormat('en-GB', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

export function MessagesTable({ messages }: { messages: Message[] }) {
  const router = useRouter();
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [pendingId, setPendingId] = useState<string | null>(null);

  const markAsRead = async (id: string) => {
    setPendingId(id);
    try {
      const res = await fetch(`/api/admin/messages/${id}`, { method: 'PATCH' });
      if (res.ok) {
        toast.success('Message marked as read.');
        router.refresh();
      } else {
        toast.error('Failed to update message.');
      }
    } finally {
      setPendingId(null);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left p-4 text-sm font-semibold">From</th>
              <th className="text-left p-4 text-sm font-semibold">Subject</th>
              <th className="text-left p-4 text-sm font-semibold">Date</th>
              <th className="text-left p-4 text-sm font-semibold">Status</th>
              <th className="text-left p-4 text-sm font-semibold">Action</th>
            </tr>
          </thead>
          <tbody>
            {messages.map((m) => (
              <Fragment key={m.id}>
                <tr className="border-t hover:bg-gray-50">
                  <td className="p-4">
                    <div className="font-medium">{m.name}</div>
                    <div className="text-sm text-gray-500">{m.email}</div>
                  </td>
                  <td className="p-4 text-sm">
                    <div>{m.subject || '(No subject)'}</div>
                    <div className="mt-1 max-w-xs truncate text-xs text-gray-500">
                      {m.message_body.length > 120 ? `${m.message_body.slice(0, 120)}…` : m.message_body}
                    </div>
                  </td>
                  <td className="p-4 text-sm text-gray-600"><time dateTime={m.created_at}>{messageDateFormatter.format(new Date(m.created_at))}</time></td>
                  <td className="p-4"><Badge variant={m.is_read ? 'default' : 'warning'}>{m.is_read ? 'Read' : 'Unread'}</Badge></td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      {!m.is_read && (
                        <button
                          onClick={() => markAsRead(m.id)}
                          disabled={pendingId === m.id}
                          className="text-birds-green hover:underline text-sm disabled:opacity-50"
                        >
                          {pendingId === m.id ? 'Saving...' : 'Mark read'}
                        </button>
                      )}
                      <button
                        type="button"
                        aria-expanded={expandedId === m.id}
                        onClick={() => setExpandedId(expandedId === m.id ? null : m.id)}
                        className="text-sm font-medium text-birds-green hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                      >
                        {expandedId === m.id ? 'Close' : 'Open'}
                      </button>
                    </div>
                  </td>
                </tr>
                {expandedId === m.id && (
                  <tr className="border-t bg-gray-50">
                    <td colSpan={5} className="p-4">
                      <div className="text-xs font-semibold text-gray-500 mb-1">Message</div>
                      <p className="text-sm text-gray-800 whitespace-pre-wrap">{m.message_body}</p>
                    </td>
                  </tr>
                )}
              </Fragment>
            ))}
            {messages.length === 0 && (
              <tr><td colSpan={5} className="p-8 text-center text-gray-500">No messages yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
