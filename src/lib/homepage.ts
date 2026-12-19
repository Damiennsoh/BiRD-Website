/** site_settings key holding the ordered list of gallery asset ids shown in the hero carousel. */
export const HERO_CAROUSEL_KEY = 'hero_carousel_asset_ids';

/** Parses a site setting that holds a JSON array of strings. Returns null when absent or malformed. */
export function parseStringList(value: string | undefined): string[] | null {
  if (!value) return null;
  try {
    const parsed: unknown = JSON.parse(value);
    if (Array.isArray(parsed) && parsed.every((item) => typeof item === 'string')) return parsed;
  } catch {
    // Malformed value — fall through to the default selection.
  }
  return null;
}
