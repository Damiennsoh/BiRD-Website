import { Hero } from '@/components/home/Hero';
import { AboutSection } from '@/components/home/AboutSection';
import { Pillars } from '@/components/home/Pillars';
import { GetInvolvedSection } from '@/components/home/GetInvolvedSection';
import { Stats } from '@/components/home/Stats';
import { ProjectsSection } from '@/components/home/ProjectsSection';
import { PipelineSection } from '@/components/home/PipelineSection';
import { GallerySection } from '@/components/home/GallerySection';
import { CTASection } from '@/components/home/CTASection';
import { getPublishedAssets } from '@/lib/public-assets';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const galleryAssets = await getPublishedAssets('gallery');
  const galleryImages = galleryAssets.map((asset) => asset.url);

  return (
    <>
      <Hero assets={galleryAssets} />
      <AboutSection />
      <Pillars images={galleryImages.slice(0, 3)} />
      <GetInvolvedSection />
      <Stats />
      <ProjectsSection images={galleryImages} />
      <PipelineSection />
      <GallerySection assets={galleryAssets} />
      <CTASection />
    </>
  );
}
