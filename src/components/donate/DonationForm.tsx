'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  amount: z.coerce.number().min(1, 'Enter a valid amount'),
});

type FormData = z.infer<typeof schema>;

const presets = [50, 100, 250, 500];

export function DonationForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const { register, handleSubmit, setValue, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { amount: 100 },
  });

  const onSubmit = async (data: FormData) => {
    setStatus('loading');
    setErrorMsg('');
    try {
      const res = await fetch('/api/donate/initialize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, currency: 'GHS' }),
      });
      const json = await res.json();
      if (!res.ok || !json.authorization_url) {
        throw new Error(json.error || 'Failed to initialize payment');
      }
      window.location.href = json.authorization_url;
    } catch (e: any) {
      setStatus('error');
      setErrorMsg(e?.message || 'Failed to initialize payment. Please try again.');
    }
  };

  return (
    <Card>
      <CardContent className="p-8">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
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
