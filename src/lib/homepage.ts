import { projects, type Project } from '@/lib/projects';

/** site_settings key holding the ordered list of gallery asset ids shown in the hero carousel. */
export const HERO_CAROUSEL_KEY = 'hero_carousel_asset_ids';
/** site_settings key holding the slugs of projects featured on the homepage. */
export const FEATURED_PROJECTS_KEY = 'featured_project_slugs';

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

/**
 * Resolves the projects to feature on the homepage. Falls back to every executed
 * project when nothing has been chosen, or when the chosen slugs no longer match.
 */
export function resolveFeaturedProjects(slugs: string[] | null): Project[] {
  const executed = projects.filter((project) => project.status === 'Executed');
  if (!slugs) return executed;

  const bySlug = new Map(executed.map((project) => [project.slug, project]));
  const selected = slugs
    .map((slug) => bySlug.get(slug))
    .filter((project): project is Project => Boolean(project));

  return selected.length > 0 ? selected : executed;
}
