import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { createAdminClient } from '@/lib/supabase/admin';

export async function POST(req: Request) {
  try {
    const body = await req.text();
    const signature = req.headers.get('x-paystack-signature') || '';
    const secret = process.env.PAYSTACK_SECRET_KEY!;
    const hash = crypto.createHash('sha512').update(secret + body).digest('hex');

    const signatureBuffer = Buffer.from(signature, 'utf8');
    const hashBuffer = Buffer.from(hash, 'utf8');
    if (
      signatureBuffer.length !== hashBuffer.length ||
      !crypto.timingSafeEqual(signatureBuffer, hashBuffer)
    ) {
      return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
    }

    const event = JSON.parse(body);
    if (event.event === 'charge.success') {
      const data = event.data;
      const supabase = createAdminClient();

      const { data: existing } = await supabase
        .from('donations')
        .select('id')
        .eq('paystack_reference', data.reference)
        .maybeSingle();
      if (existing) {
        return NextResponse.json({ received: true, duplicate: true });
      }

      const { error } = await supabase.from('donations').insert({
        paystack_reference: data.reference,
        amount: data.amount / 100,
        currency: data.currency,
        donor_name: data.metadata?.donor_name || data.customer?.email,
        donor_email: data.customer?.email,
        status: 'success',
      });
      if (error) throw error;
    }
    return NextResponse.json({ received: true });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
