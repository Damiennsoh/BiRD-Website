import { put } from '@vercel/blob';
import { randomUUID } from 'node:crypto';
import { NextResponse } from 'next/server';
import { getAdminUser } from '@/lib/auth';
import { isTrustedAppOrigin } from '@/lib/admin-origin';

export const dynamic = 'force-dynamic';

const MAX_IMAGE_SIZE = 4 * 1024 * 1024;
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const FILE_EXTENSIONS: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
};

function safeFileName(originalName: string, contentType: string): string {
  const baseName = originalName
    .replace(/\\/g, '/')
    .split('/')
    .pop()
    ?.replace(/\.[^.]+$/, '')
    .replace(/[^a-zA-Z0-9_-]/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 100);
  return `${baseName || 'project'}.${FILE_EXTENSIONS[contentType]}`;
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

  const file = formData.get('file');
  if (!(file instanceof File)) {
    return NextResponse.json({ error: 'Choose a project image to upload.' }, { status: 400 });
  }
  if (!ALLOWED_TYPES.includes(file.type) || file.size === 0 || file.size > MAX_IMAGE_SIZE) {
    return NextResponse.json(
      { error: 'Project images must be JPEG, PNG, or WebP and no larger than 4 MiB.' },
      { status: 400 }
    );
  }
  if (!(await hasValidSignature(file, file.type))) {
    return NextResponse.json({ error: 'The selected file content does not match its file type.' }, { status: 400 });
  }

  const fileName = safeFileName(file.name, file.type);
  const pathname = `projects/${randomUUID()}-${fileName}`;

  try {
    const blob = await put(pathname, file, {
      access: 'public',
      addRandomSuffix: false,
      allowOverwrite: false,
      contentType: file.type,
      maximumSizeInBytes: MAX_IMAGE_SIZE,
    });
    return NextResponse.json({ url: blob.url, pathname: blob.pathname }, { status: 201 });
  } catch (error) {
    console.error('[projects] Image upload failed:', error);
    return NextResponse.json({ error: 'The image could not be uploaded.' }, { status: 500 });
  }
}
