import { del, put } from '@vercel/blob';
import { randomUUID } from 'node:crypto';
import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getAdminUser } from '@/lib/auth';
import { isTrustedAppOrigin } from '@/lib/admin-origin';
import { createAdminClient } from '@/lib/supabase/admin';

export const dynamic = 'force-dynamic';

const MAX_IMAGE_SIZE = 4 * 1024 * 1024;
const MAX_DOCUMENT_SIZE = 10 * 1024 * 1024;
const ALLOWED_TYPES = {
  gallery: ['image/jpeg', 'image/png', 'image/webp'],
  resource: [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/vnd.ms-powerpoint',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  ],
} as const;
const FILE_EXTENSIONS: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'application/pdf': 'pdf',
  'application/msword': 'doc',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'docx',
  'application/vnd.ms-excel': 'xls',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': 'xlsx',
  'application/vnd.ms-powerpoint': 'ppt',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation': 'pptx',
};
const DOCUMENT_TYPES: ReadonlySet<string> = new Set(ALLOWED_TYPES.resource);

// Purge any cached render/route data for the pages that list public assets so
// newly added or removed files are reflected immediately, without a hard refresh.
function revalidatePublicAssetPages() {
  revalidatePath('/');
  revalidatePath('/gallery');
  revalidatePath('/resources');
}

const uploadSchema = z.object({
  asset_type: z.enum(['gallery', 'resource']),
  title: z.string().trim().min(1).max(120),
  description: z.string().trim().max(500).default(''),
});
const deleteSchema = z.object({ id: z.string().uuid() });
const updateSchema = z.object({
  id: z.string().uuid(),
  title: z.string().trim().min(1).max(120),
  description: z.string().trim().max(500).default(''),
});

function safeFileName(originalName: string, contentType: string): string {
  const baseName = originalName
    .replace(/\\/g, '/')
    .split('/')
    .pop()
    ?.replace(/\.[^.]+$/, '')
    .replace(/[^a-zA-Z0-9_-]/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 100);
  return `${baseName || 'upload'}.${FILE_EXTENSIONS[contentType]}`;
}

async function hasValidSignature(file: File, contentType: string): Promise<boolean> {
  const bytes = new Uint8Array(await file.slice(0, 12).arrayBuffer());
  if (contentType === 'image/jpeg') return bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  if (contentType === 'image/png') {
    return [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a].every((byte, index) => bytes[index] === byte);
  }
  if (contentType === 'image/webp') {
    return bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46 &&
      bytes[8] === 0x57 && bytes[9] === 0x45 && bytes[10] === 0x42 && bytes[11] === 0x50;
  }
  if (contentType === 'application/pdf') {
    return bytes[0] === 0x25 && bytes[1] === 0x50 && bytes[2] === 0x44 && bytes[3] === 0x46 && bytes[4] === 0x2d;
  }
  const isZipContainer = ['docx', 'xlsx', 'pptx'].includes(FILE_EXTENSIONS[contentType] ?? '');
  if (isZipContainer) {
    return bytes[0] === 0x50 && bytes[1] === 0x4b;
  }
  const isOleContainer = ['doc', 'xls', 'ppt'].includes(FILE_EXTENSIONS[contentType] ?? '');
  if (isOleContainer) {
    return bytes[0] === 0xd0 && bytes[1] === 0xcf && bytes[2] === 0x11 && bytes[3] === 0xe0;
  }
  return false;
}

export async function POST(request: Request) {
  const user = await getAdminUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  if (!isTrustedAppOrigin(request)) return NextResponse.json({ error: 'Untrusted request origin' }, { status: 403 });

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: 'Invalid upload request' }, { status: 400 });
  }

  const parsed = uploadSchema.safeParse({
    asset_type: formData.get('asset_type'),
    title: formData.get('title'),
    description: formData.get('description') ?? '',
  });
  const file = formData.get('file');

  if (!parsed.success || !(file instanceof File)) {
    return NextResponse.json({ error: 'Add a title and choose a supported file.' }, { status: 400 });
  }

  const { asset_type: assetType, title, description } = parsed.data;
  const allowedTypes = ALLOWED_TYPES[assetType] as readonly string[];
  const maxSize = DOCUMENT_TYPES.has(file.type) ? MAX_DOCUMENT_SIZE : MAX_IMAGE_SIZE;
  if (!allowedTypes.includes(file.type) || file.size === 0 || file.size > maxSize) {
    return NextResponse.json({
      error: assetType === 'gallery'
        ? 'Gallery photos must be JPEG, PNG, or WebP images no larger than 4 MiB.'
        : 'Resources must be PDF, Word, Excel, or PowerPoint files no larger than 10 MiB.',
    }, { status: 400 });
  }
  if (!(await hasValidSignature(file, file.type))) {
    return NextResponse.json({ error: 'The selected file content does not match its file type.' }, { status: 400 });
  }

  const fileName = safeFileName(file.name, file.type);
  const pathname = `${assetType === 'gallery' ? 'gallery' : 'resources'}/${randomUUID()}-${fileName}`;

  try {
    const blob = await put(pathname, file, {
      access: 'public',
      addRandomSuffix: false,
      allowOverwrite: false,
      contentType: file.type,
      maximumSizeInBytes: maxSize,
    });

    const supabase = createAdminClient();
    const { error } = await supabase.from('public_assets').insert({
      asset_type: assetType,
      title,
      description,
      url: blob.url,
      pathname: blob.pathname,
      file_name: fileName,
      content_type: file.type,
      size_bytes: file.size,
      is_published: true,
    });

    if (error) {
      await del(blob.pathname).catch((cleanupError) => {
        console.error('[assets] Failed to clean up an unlisted upload:', cleanupError);
      });
      console.error('[assets] Failed to save uploaded asset metadata:', error);
      return NextResponse.json({ error: 'The upload could not be added to the library.' }, { status: 500 });
    }

    revalidatePublicAssetPages();
    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    console.error('[assets] Upload failed:', error);
    return NextResponse.json({ error: 'The upload could not be completed.' }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  const user = await getAdminUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  if (!isTrustedAppOrigin(request)) return NextResponse.json({ error: 'Untrusted request origin' }, { status: 403 });

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: 'Invalid update request' }, { status: 400 });
  }

  const parsed = updateSchema.safeParse({
    id: formData.get('id'),
    title: formData.get('title'),
    description: formData.get('description') ?? '',
  });
  if (!parsed.success) return NextResponse.json({ error: 'Add a title before saving your changes.' }, { status: 400 });

  const { id, title, description } = parsed.data;
  const supabase = createAdminClient();
  const { data: asset, error: lookupError } = await supabase
    .from('public_assets')
    .select('id, asset_type, pathname')
    .eq('id', id)
    .maybeSingle();

  if (lookupError) {
    console.error('[assets] Failed to find asset for update:', lookupError);
    return NextResponse.json({ error: 'The file could not be updated.' }, { status: 500 });
  }
  if (!asset) return NextResponse.json({ error: 'Asset not found' }, { status: 404 });

  const assetType = asset.asset_type === 'gallery' ? 'gallery' : 'resource';
  const updates: Record<string, unknown> = { title, description };
  let replacedPathname: string | null = null;

  const file = formData.get('file');
  if (file instanceof File && file.size > 0) {
    const allowedTypes = ALLOWED_TYPES[assetType] as readonly string[];
    const maxSize = DOCUMENT_TYPES.has(file.type) ? MAX_DOCUMENT_SIZE : MAX_IMAGE_SIZE;
    if (!allowedTypes.includes(file.type) || file.size > maxSize) {
      return NextResponse.json({
        error: assetType === 'gallery'
          ? 'Gallery photos must be JPEG, PNG, or WebP images no larger than 4 MiB.'
          : 'Resources must be PDF, Word, Excel, or PowerPoint files no larger than 10 MiB.',
      }, { status: 400 });
    }
    if (!(await hasValidSignature(file, file.type))) {
      return NextResponse.json({ error: 'The selected file content does not match its file type.' }, { status: 400 });
    }

    const fileName = safeFileName(file.name, file.type);
    const pathname = `${assetType === 'gallery' ? 'gallery' : 'resources'}/${randomUUID()}-${fileName}`;

    let blob;
    try {
      blob = await put(pathname, file, {
        access: 'public',
        addRandomSuffix: false,
        allowOverwrite: false,
        contentType: file.type,
        maximumSizeInBytes: maxSize,
      });
    } catch (error) {
      console.error('[assets] Replacement upload failed:', error);
      return NextResponse.json({ error: 'The replacement file could not be uploaded.' }, { status: 500 });
    }

    updates.url = blob.url;
    updates.pathname = blob.pathname;
    updates.file_name = fileName;
    updates.content_type = file.type;
    updates.size_bytes = file.size;
    replacedPathname = asset.pathname;
  }

  const { error: updateError } = await supabase.from('public_assets').update(updates).eq('id', id);
  if (updateError) {
    if (typeof updates.pathname === 'string') {
      await del(updates.pathname).catch((cleanupError) => {
        console.error('[assets] Failed to clean up an orphaned replacement upload:', cleanupError);
      });
    }
    console.error('[assets] Failed to update asset metadata:', updateError);
    return NextResponse.json({ error: 'The file could not be updated.' }, { status: 500 });
  }

  if (replacedPathname && replacedPathname !== updates.pathname) {
    const expectedPrefix = assetType === 'gallery' ? 'gallery/' : 'resources/';
    if (replacedPathname.startsWith(expectedPrefix)) {
      await del(replacedPathname).catch((error) => {
        console.error('[assets] Failed to delete a replaced file from storage:', error);
      });
    }
  }

  revalidatePublicAssetPages();
  return NextResponse.json({ success: true });
}

export async function DELETE(request: Request) {
  const user = await getAdminUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  if (!isTrustedAppOrigin(request)) return NextResponse.json({ error: 'Untrusted request origin' }, { status: 403 });

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid removal request' }, { status: 400 });
  }

  const parsed = deleteSchema.safeParse(payload);
  if (!parsed.success) return NextResponse.json({ error: 'Invalid asset identifier' }, { status: 400 });

  const supabase = createAdminClient();
  const { data: asset, error: lookupError } = await supabase
    .from('public_assets')
    .select('id, asset_type, pathname')
    .eq('id', parsed.data.id)
    .maybeSingle();

  if (lookupError) {
    console.error('[assets] Failed to find asset for removal:', lookupError);
    return NextResponse.json({ error: 'The asset could not be removed.' }, { status: 500 });
  }
  if (!asset) return NextResponse.json({ error: 'Asset not found' }, { status: 404 });

  const expectedPrefix = asset.asset_type === 'gallery' ? 'gallery/' : 'resources/';
  if (asset.pathname && !asset.pathname.startsWith(expectedPrefix)) {
    return NextResponse.json({ error: 'Asset storage path is invalid.' }, { status: 409 });
  }

  const { error: hideError } = await supabase
    .from('public_assets')
    .update({ is_published: false })
    .eq('id', asset.id);
  if (hideError) {
    console.error('[assets] Failed to unpublish asset before removal:', hideError);
    return NextResponse.json({ error: 'The asset could not be removed.' }, { status: 500 });
  }

  if (asset.pathname) {
    try {
      await del(asset.pathname);
    } catch (error) {
      console.error('[assets] Blob deletion failed after unpublishing:', error);
      return NextResponse.json({ error: 'The asset is no longer public, but storage cleanup could not be completed. Try removing it again.' }, { status: 502 });
    }
  }

  const { error: deleteError } = await supabase.from('public_assets').delete().eq('id', asset.id);
  if (deleteError) {
    console.error('[assets] Failed to remove asset metadata:', deleteError);
    return NextResponse.json({ error: 'The asset is no longer public, but its library entry could not be removed.' }, { status: 500 });
  }

  revalidatePublicAssetPages();
  return NextResponse.json({ success: true });
}
