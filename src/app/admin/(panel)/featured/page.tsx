import { createAdminClient } from '@/lib/supabase/admin';
import { HomepageFeatureManager } from '@/components/admin/HomepageFeatureManager';
import { ProjectManager } from '@/components/admin/ProjectManager';
import { getPublishedAssets } from '@/lib/public-assets';
import { HERO_CAROUSEL_KEY, parseStringList } from '@/lib/homepage';
import { getProjects } from '@/lib/projects';

export const dynamic = 'force-dynamic';

export default async function AdminFeaturedPage() {
  const [assets, projects] = await Promise.all([getPublishedAssets('gallery'), getProjects()]);

  const supabase = createAdminClient();
  const { data } = await supabase.from('site_settings').select('key, value');
  const settings = Object.fromEntries((data ?? []).map((s: { key: string; value: string }) => [s.key, s.value]));

  const carouselIds = parseStringList(settings[HERO_CAROUSEL_KEY]) ?? [];

  return (
    <div className="flex flex-col gap-8">
      <HomepageFeatureManager assets={assets} initialCarouselIds={carouselIds} />
      <ProjectManager initialProjects={projects} />
    </div>
  );
}
