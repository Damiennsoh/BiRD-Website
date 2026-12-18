import type { Metadata } from 'next';
import { GalleryCard } from '@/components/gallery/GalleryCard';
import { getPublishedAssets } from '@/lib/public-assets';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Gallery | BiRDS Ghana',
  description: 'Photos from BiRDS community programs, workshops, and rural development partnerships.',
};

export default async function GalleryPage() {
  const assets = await getPublishedAssets('gallery');

  return (
    <>
      <section className="bg-birds-cream py-16 md:py-20">
        <div className="container-custom">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-birds-green">Community in action</p>
          <h1 className="mt-3 font-display text-4xl font-bold text-birds-green-dark md:text-5xl">Our Gallery</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-gray-700">Moments from the people, programs, and partnerships shaping community-led development.</p>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-custom">
          {assets.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {assets.map((asset) => <GalleryCard key={asset.id} asset={asset} />)}
            </div>
          ) : (
            <p className="rounded-xl border border-gray-200 bg-white p-10 text-center text-gray-600">New community photos will be shared here soon.</p>
          )}
        </div>
      </section>
    </>
  );
}
