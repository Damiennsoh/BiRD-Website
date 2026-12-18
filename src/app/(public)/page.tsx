import { Hero } from '@/components/home/Hero';
import { Stats } from '@/components/home/Stats';
import { Pillars } from '@/components/home/Pillars';
import { GallerySection } from '@/components/home/GallerySection';
import { CTASection } from '@/components/home/CTASection';
import { getPublishedAssets } from '@/lib/public-assets';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const galleryAssets = await getPublishedAssets('gallery');

  return (
    <>
      <Hero />
      <Stats />
      <Pillars />
      <GallerySection assets={galleryAssets} />
      <CTASection />
    </>
  );
}
