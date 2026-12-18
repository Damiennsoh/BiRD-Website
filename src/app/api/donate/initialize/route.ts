import { NextResponse } from 'next/server';
import axios from 'axios';
import { z } from 'zod';

const schema = z.object({
  name: z.string().trim().min(2).max(200),
  email: z.string().trim().email().max(320),
  amount: z.coerce.number().positive().max(1_000_000),
  currency: z.enum(['GHS', 'USD']).default('GHS'),
  campaign_id: z.string().uuid().optional(),
});

export async function POST(req: Request) {
  try {
    const parsed = schema.safeParse(await req.json());
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid donation details' }, { status: 400 });
    }

    const { name, email, amount, currency, campaign_id } = parsed.data;
    const reference = `BIRDS_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? '';

    const response = await axios.post(
      'https://api.paystack.co/transaction/initialize',
      {
        email,
        amount: Math.round(amount * 100),
        currency,
        reference,
        callback_url: `${siteUrl}/donate?payment=success&reference=${reference}`,
        metadata: { donor_name: name, campaign_id: campaign_id ?? null, cancel_action: `${siteUrl}/donate?payment=cancelled` },
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
          'Content-Type': 'application/json',
        },
      }
    );

    return NextResponse.json({
      authorization_url: response.data.data.authorization_url,
      reference,
    });
  } catch (e: any) {
    return NextResponse.json(
      { error: e.response?.data?.message || e.message },
      { status: 500 }
    );
  }
}
