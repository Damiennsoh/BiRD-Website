'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import type { Campaign } from '@/lib/campaigns';

export function CampaignManager({ initialCampaigns }: { initialCampaigns: Campaign[] }) {
  const router = useRouter();
  const [campaigns, setCampaigns] = useState(initialCampaigns);
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [description, setDescription] = useState('');
  const [target, setTarget] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const create = async () => {
    setBusy(true);
    setError('');
    try {
      const res = await fetch('/api/admin/campaigns', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          slug: slug || undefined,
          description: description || undefined,
          target_amount: target ? Number(target) : null,
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Failed to create campaign');
      toast.success(`Campaign "${title}" created.`);
      setTitle(''); setSlug(''); setDescription(''); setTarget('');
      router.refresh();
    } catch (e: any) {
      toast.error(e?.message || 'Failed to create campaign');
    } finally {
      setBusy(false);
    }
  };

  const patch = async (id: string, updates: Partial<Campaign>) => {
    const res = await fetch(`/api/admin/campaigns/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates),
    });
    if (res.ok) {
      toast.success(updates.is_active === false ? 'Campaign deactivated.' : updates.is_active === true ? 'Campaign activated.' : 'Campaign updated.');
      router.refresh();
    } else {
      toast.error('Failed to update campaign.');
    }
  };

  const remove = async (id: string) => {
    if (!confirm('Delete this campaign? Linked donations will be kept but unlinked.')) return;
    const res = await fetch(`/api/admin/campaigns/${id}`, { method: 'DELETE' });
    if (res.ok) {
      toast.success('Campaign deleted.');
      router.refresh();
    } else {
      toast.error('Failed to delete campaign.');
    }
  };

  return (
    <div className="space-y-8 max-w-4xl">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 space-y-4">
        <h2 className="font-semibold text-gray-900">New campaign</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Title</label>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Fund a S4T Women's Group" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Slug (optional)</label>
            <Input value={slug} onChange={(e) => setSlug(e.target.value)} placeholder="auto-generated from title" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Description</label>
          <Textarea rows={2} value={description} onChange={(e) => setDescription(e.target.value)} />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Target amount (GHS, optional)</label>
          <Input type="number" value={target} onChange={(e) => setTarget(e.target.value)} placeholder="5000" />
        </div>
        {error && <p className="text-red-500 text-sm">{error}</p>}
        <Button onClick={create} disabled={busy || title.trim().length < 2}>
          {busy ? 'Creating...' : 'Create Campaign'}
        </Button>
      </div>

      <div className="space-y-4">
        {campaigns.map((c) => {
          const pct = c.target_amount
            ? Math.min(100, Math.round((c.current_amount / c.target_amount) * 100))
            : null;
          return (
            <div key={c.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-gray-900">{c.title}</h3>
                    <Badge variant={c.is_active ? 'success' : 'default'}>{c.is_active ? 'Active' : 'Inactive'}</Badge>
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5">/{c.slug}</p>
                  {c.description && <p className="text-sm text-gray-600 mt-2">{c.description}</p>}
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => patch(c.id, { is_active: !c.is_active })}>
                    {c.is_active ? 'Deactivate' : 'Activate'}
                  </Button>
                  <Button variant="outline" onClick={() => remove(c.id)} className="text-red-600 border-red-200 hover:bg-red-50">
                    Delete
                  </Button>
                </div>
              </div>
              {c.target_amount != null && (
                <div className="mt-4">
                  <div className="flex justify-between text-xs text-gray-500 mb-1">
                    <span>₵{c.current_amount.toLocaleString()} raised</span>
                    <span>of ₵{c.target_amount.toLocaleString()} ({pct}%)</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-birds-green rounded-full" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              )}
            </div>
          );
        })}
        {campaigns.length === 0 && (
          <p className="text-gray-500 text-sm">No campaigns yet. Create one above to enable designated giving.</p>
        )}
      </div>
    </div>
  );
}
