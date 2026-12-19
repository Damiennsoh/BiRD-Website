import { createAdminClient } from '@/lib/supabase/admin';
import { HomepageFeatureManager } from '@/components/admin/HomepageFeatureManager';
import { getPublishedAssets } from '@/lib/public-assets';
import { FEATURED_PROJECTS_KEY, HERO_CAROUSEL_KEY, parseStringList } from '@/lib/homepage';
import { projects } from '@/lib/projects';

export const dynamic = 'force-dynamic';

export default async function AdminFeaturedPage() {
  const assets = await getPublishedAssets('gallery');

  const supabase = createAdminClient();
  const { data } = await supabase.from('site_settings').select('key, value');
  const settings = Object.fromEntries((data ?? []).map((s: { key: string; value: string }) => [s.key, s.value]));

  const carouselIds = parseStringList(settings[HERO_CAROUSEL_KEY]) ?? [];
  const featuredSlugs = parseStringList(settings[FEATURED_PROJECTS_KEY]) ?? [];

  const projectOptions = projects
    .filter((project) => project.status === 'Executed')
    .map((project) => ({ slug: project.slug, title: project.title, focus: project.focus }));

  return (
    <HomepageFeatureManager
      assets={assets}
      projects={projectOptions}
      initialCarouselIds={carouselIds}
      initialFeaturedSlugs={featuredSlugs}
    />
  );
}
