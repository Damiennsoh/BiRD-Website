import 'server-only';
import { unstable_noStore as noStore } from 'next/cache';
import { createAdminClient } from '@/lib/supabase/admin';

export type ProjectStatus = 'Executed' | 'Planned';

export interface ProjectSection {
  heading: string;
  body: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  focus: string;
  status: ProjectStatus;
  /** Short caption shown on the homepage feature card. */
  caption: string;
  /** One or two sentence introduction shown at the top of the project page. */
  summary: string;
  /** Public URL of the project's feature image, or null to fall back to gallery photos. */
  imageUrl: string | null;
  /** Blob pathname of the feature image, used to clean up storage when it is replaced. */
  imagePathname: string | null;
  highlights: string[];
  sections: ProjectSection[];
  /** When true the project is shown in the homepage Featured Projects section. */
  isFeatured: boolean;
  sortOrder: number;
  createdAt: string;
}

const PROJECT_FIELDS =
  'id, slug, title, focus, status, caption, summary, image_url, image_pathname, highlights, sections, is_featured, sort_order, created_at';

interface ProjectRow {
  id: string;
  slug: string;
  title: string;
  focus: string;
  status: ProjectStatus;
  caption: string;
  summary: string;
  image_url: string | null;
  image_pathname: string | null;
  highlights: string[] | null;
  sections: ProjectSection[] | null;
  is_featured: boolean;
  sort_order: number;
  created_at: string;
}

function mapProject(row: ProjectRow): Project {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    focus: row.focus,
    status: row.status,
    caption: row.caption,
    summary: row.summary,
    imageUrl: row.image_url,
    imagePathname: row.image_pathname,
    highlights: Array.isArray(row.highlights) ? row.highlights : [],
    sections: Array.isArray(row.sections) ? row.sections : [],
    isFeatured: row.is_featured,
    sortOrder: row.sort_order,
    createdAt: row.created_at,
  };
}

/** Loads every project, ordered for display. Used by the public listing and the admin manager. */
export async function getProjects(): Promise<Project[]> {
  noStore();
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from('projects')
    .select(PROJECT_FIELDS)
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: true });

  if (error) {
    console.error('[projects] Failed to load projects:', error);
    return [];
  }

  return ((data ?? []) as ProjectRow[]).map(mapProject);
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  noStore();
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from('projects')
    .select(PROJECT_FIELDS)
    .eq('slug', slug)
    .maybeSingle();

  if (error) {
    console.error('[projects] Failed to load project:', error);
    return null;
  }

  return data ? mapProject(data as ProjectRow) : null;
}

/**
 * Projects to show in the homepage Featured Projects section: those explicitly
 * marked as featured. When none are marked, falls back to every executed project.
 */
export async function getHomepageProjects(): Promise<Project[]> {
  const all = await getProjects();
  const featured = all.filter((project) => project.isFeatured);
  if (featured.length > 0) return featured;
  return all.filter((project) => project.status === 'Executed');
}
