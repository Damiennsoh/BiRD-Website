const configuredOrigins = [
  process.env.NEXT_PUBLIC_SITE_URL,
  process.env.NEXT_PUBLIC_APP_URL,
  process.env.VERCEL_URL,
  process.env.VERCEL_BRANCH_URL,
  process.env.VERCEL_PROJECT_PRODUCTION_URL,
];

function normalizeOrigin(value: string): string | null {
  try {
    const url = new URL(/^https?:\/\//i.test(value) ? value : `https://${value}`);
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return null;
    return url.origin;
  } catch {
    return null;
  }
}

export function isTrustedAppOrigin(request: Request): boolean {
  const requestOrigin = request.headers.get('origin');
  if (!requestOrigin || requestOrigin === 'null') return false;

  const origin = normalizeOrigin(requestOrigin);
  if (!origin) return false;

  const allowedOrigins = new Set(
    configuredOrigins
      .filter((value): value is string => Boolean(value))
      .map(normalizeOrigin)
      .filter((value): value is string => Boolean(value))
  );

  if (allowedOrigins.has(origin)) return true;

  return (
    process.env.NODE_ENV !== 'production' &&
    request.headers.get('sec-fetch-site') === 'same-origin'
  );
}
