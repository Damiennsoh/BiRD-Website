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

function firstHeaderValue(request: Request, name: string): string | undefined {
  return request.headers.get(name)?.split(',')[0]?.trim() || undefined;
}

// The origin this deployment is actually being reached on, derived from the
// request itself (honouring proxy headers) so it works on localhost, LAN IPs,
// preview URLs, custom domains and tunnels alike.
function getRequestSelfOrigin(request: Request): string | null {
  let requestUrl: URL | null = null;
  try {
    requestUrl = new URL(request.url);
  } catch {
    requestUrl = null;
  }

  const host = firstHeaderValue(request, 'x-forwarded-host') ?? request.headers.get('host') ?? requestUrl?.host;
  if (!host) return null;

  const protocol =
    firstHeaderValue(request, 'x-forwarded-proto') ?? requestUrl?.protocol.replace(':', '') ?? 'https';

  return normalizeOrigin(`${protocol}://${host}`);
}

export function isTrustedAppOrigin(request: Request): boolean {
  const requestOrigin = request.headers.get('origin');
  if (!requestOrigin || requestOrigin === 'null') return false;

  const origin = normalizeOrigin(requestOrigin);
  if (!origin) return false;

  // Same-origin request: the browser's Origin matches the host this request was
  // served on. This is the definitive CSRF check and does not depend on any
  // environment configuration.
  const selfOrigin = getRequestSelfOrigin(request);
  if (selfOrigin && selfOrigin === origin) return true;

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
