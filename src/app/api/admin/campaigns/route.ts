import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createAdminClient } from '@/lib/supabase/admin';
import { getAdminUser } from '@/lib/auth';
import { getAllCampaigns } from '@/lib/campaigns';

export const dynamic = 'force-dynamic';

export async function GET() {
  const user = await getAdminUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    return NextResponse.json(await getAllCampaigns());
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}

function slugify(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

const schema = z.object({
  title: z.string().trim().min(2).max(200),
  slug: z.string().trim().max(100).optional(),
  description: z.string().trim().max(5000).optional(),
  target_amount: z.coerce.number().positive().max(1_000_000_000).nullable().optional(),
  is_active: z.boolean().optional(),
});

export async function POST(req: Request) {
  const user = await getAdminUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const parsed = schema.safeParse(await req.json());
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid campaign details' }, { status: 400 });
  }

  const { title, slug, description, target_amount, is_active } = parsed.data;
  const finalSlug = slug?.toLowerCase() || slugify(title);
  if (!finalSlug) {
    return NextResponse.json({ error: 'Could not derive a slug from the title' }, { status: 400 });
  }

  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from('campaigns')
    .insert({
      title,
      slug: finalSlug,
      description: description || null,
      target_amount: target_amount ?? null,
      is_active: is_active ?? true,
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json(
      { error: error.code === '23505' ? 'A campaign with this slug already exists' : error.message },
      { status: error.code === '23505' ? 409 : 500 }
    );
  }
  return NextResponse.json(data, { status: 201 });
}
