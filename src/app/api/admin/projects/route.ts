import { del } from '@vercel/blob';
import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getAdminUser } from '@/lib/auth';
import { isTrustedAppOrigin } from '@/lib/admin-origin';
import { createAdminClient } from '@/lib/supabase/admin';

export const dynamic = 'force-dynamic';

const sectionSchema = z.object({
  heading: z.string().trim().min(1).max(160),
  body: z.string().trim().min(1).max(4000),
});

const optionalText = (max: number) =>
  z.preprocess((value) => (value === '' || value === undefined ? null : value), z.string().max(max).nullable());

const optionalDate = z.preprocess(
  (value) => (value === '' || value === undefined ? null : value),
  z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Use a YYYY-MM-DD date.')
    .nullable()
);

const projectSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(1)
    .max(120)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Use lowercase letters, numbers and hyphens only.'),
  title: z.string().trim().min(1).max(160),
  focus: z.string().trim().max(160).default(''),
  status: z.enum(['Executed', 'Planned']),
  executedOn: optionalDate.default(null),
  caption: z.string().trim().max(400).default(''),
  summary: z.string().trim().max(1200).default(''),
  imageUrl: optionalText(1000),
  imagePathname: optionalText(500),
  highlights: z.array(z.string().trim().min(1).max(200)).max(12).default([]),
  sections: z.array(sectionSchema).max(12).default([]),
  isFeatured: z.boolean().default(false),
});

const updateSchema = projectSchema.extend({ id: z.string().uuid() });
const deleteSchema = z.object({ id: z.string().uuid() });

type ProjectInput = z.infer<typeof projectSchema>;

function toRow(input: ProjectInput) {
  return {
    slug: input.slug,
    title: input.title,
    focus: input.focus,
    status: input.status,
    executed_on: input.executedOn,
    caption: input.caption,
    summary: input.summary,
    image_url: input.imageUrl,
    image_pathname: input.imagePathname,
    highlights: input.highlights,
    sections: input.sections,
    is_featured: input.isFeatured,
  };
}

function revalidateProjectPages(slug?: string) {
  revalidatePath('/');
  revalidatePath('/projects');
  if (slug) revalidatePath(`/projects/${slug}`);
}

function isUniqueViolation(error: { code?: string } | null): boolean {
  return error?.code === '23505';
}

export async function POST(request: Request) {
  const user = await getAdminUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  if (!isTrustedAppOrigin(request)) return NextResponse.json({ error: 'Untrusted request origin' }, { status: 403 });

  const parsed = projectSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: 'Check the project details and try again.' }, { status: 400 });
  }

  const supabase = createAdminClient();
  const { data: last } = await supabase
    .from('projects')
    .select('sort_order')
    .order('sort_order', { ascending: false })
    .limit(1)
    .maybeSingle();
  const sortOrder = typeof last?.sort_order === 'number' ? last.sort_order + 1 : 0;

  const { error } = await supabase.from('projects').insert({ ...toRow(parsed.data), sort_order: sortOrder });
  if (error) {
    if (isUniqueViolation(error)) {
      return NextResponse.json({ error: 'A project with this link (slug) already exists.' }, { status: 409 });
    }
    console.error('[projects] Failed to create project:', error);
    return NextResponse.json({ error: 'The project could not be saved.' }, { status: 500 });
  }

  revalidateProjectPages(parsed.data.slug);
  return NextResponse.json({ success: true }, { status: 201 });
}

export async function PUT(request: Request) {
  const user = await getAdminUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  if (!isTrustedAppOrigin(request)) return NextResponse.json({ error: 'Untrusted request origin' }, { status: 403 });

  const parsed = updateSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: 'Check the project details and try again.' }, { status: 400 });
  }

  const { id } = parsed.data;
  const supabase = createAdminClient();
  const { data: existing } = await supabase
    .from('projects')
    .select('image_pathname')
    .eq('id', id)
    .maybeSingle();

  if (!existing) return NextResponse.json({ error: 'Project not found' }, { status: 404 });

  const { error } = await supabase.from('projects').update(toRow(parsed.data)).eq('id', id);
  if (error) {
    if (isUniqueViolation(error)) {
      return NextResponse.json({ error: 'A project with this link (slug) already exists.' }, { status: 409 });
    }
    console.error('[projects] Failed to update project:', error);
    return NextResponse.json({ error: 'The project could not be saved.' }, { status: 500 });
  }

  const previousPathname = existing.image_pathname as string | null;
  if (previousPathname && previousPathname.startsWith('projects/') && previousPathname !== parsed.data.imagePathname) {
    await del(previousPathname).catch((cleanupError) => {
      console.error('[projects] Failed to clean up a replaced image:', cleanupError);
    });
  }

  revalidateProjectPages(parsed.data.slug);
  return NextResponse.json({ success: true });
}

export async function DELETE(request: Request) {
  const user = await getAdminUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  if (!isTrustedAppOrigin(request)) return NextResponse.json({ error: 'Untrusted request origin' }, { status: 403 });

  const parsed = deleteSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: 'Invalid project identifier' }, { status: 400 });

  const supabase = createAdminClient();
  const { data: project } = await supabase
    .from('projects')
    .select('image_pathname, slug')
    .eq('id', parsed.data.id)
    .maybeSingle();

  if (!project) return NextResponse.json({ error: 'Project not found' }, { status: 404 });

  const { error } = await supabase.from('projects').delete().eq('id', parsed.data.id);
  if (error) {
    console.error('[projects] Failed to delete project:', error);
    return NextResponse.json({ error: 'The project could not be deleted.' }, { status: 500 });
  }

  const pathname = project.image_pathname as string | null;
  if (pathname && pathname.startsWith('projects/')) {
    await del(pathname).catch((cleanupError) => {
      console.error('[projects] Failed to clean up a deleted project image:', cleanupError);
    });
  }

  revalidateProjectPages(project.slug as string);
  return NextResponse.json({ success: true });
}
