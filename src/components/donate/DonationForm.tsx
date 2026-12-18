'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { toast } from 'sonner';

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  amount: z.coerce.number().min(1, 'Enter a valid amount'),
  campaign_id: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

interface CampaignOption {
  id: string;
  title: string;
}

const presets = [50, 100, 250, 500];

export function DonationForm({ campaigns = [] }: { campaigns?: CampaignOption[] }) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const { register, handleSubmit, setValue, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { amount: 100, campaign_id: '' },
  });

  const onSubmit = async (data: FormData) => {
    setStatus('loading');
    setErrorMsg('');
    try {
      const res = await fetch('/api/donate/initialize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          amount: data.amount,
          currency: 'GHS',
          ...(data.campaign_id ? { campaign_id: data.campaign_id } : {}),
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.authorization_url) {
        throw new Error(json.error || 'Failed to initialize payment');
      }
      window.location.href = json.authorization_url;
    } catch (e: any) {
      setStatus('error');
      const message = e?.message || 'Failed to initialize payment. Please try again.';
      setErrorMsg(message);
      toast.error(message);
    }
  };

  return (
    <Card>
      <CardContent className="p-8">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {campaigns.length > 0 && (
            <div>
              <label className="block text-sm font-medium mb-2">Designation (optional)</label>
              <select
                {...register('campaign_id')}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-birds-green"
              >
                <option value="">General fund</option>
                {campaigns.map((c) => (
                  <option key={c.id} value={c.id}>{c.title}</option>
                ))}
              </select>
            </div>
          )}
          <div>
            <label className="block text-sm font-medium mb-2">Your Name</label>
            <Input {...register('name')} placeholder="John Doe" />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Email</label>
            <Input type="email" {...register('email')} placeholder="you@example.com" />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Amount (GHS)</label>
            <div className="flex gap-2 mb-2">
              {presets.map((p) => (
                <button key={p} type="button" onClick={() => setValue('amount', p)} className="flex-1 py-2 border border-birds-green text-birds-green rounded-lg hover:bg-birds-green hover:text-white transition text-sm font-semibold">
                  ₵{p}
                </button>
              ))}
            </div>
            <Input type="number" {...register('amount')} />
            {errors.amount && <p className="text-red-500 text-sm mt-1">{errors.amount.message}</p>}
          </div>
          <Button type="submit" disabled={status === 'loading'} className="w-full">
            {status === 'loading' ? 'Redirecting to Paystack...' : 'Donate Securely via Paystack'}
          </Button>
          {status === 'error' && <p className="text-red-500 text-sm text-center">{errorMsg}</p>}
          <p className="text-xs text-gray-500 text-center">Payments are securely processed by Paystack.</p>
        </form>
      </CardContent>
    </Card>
  );
}
