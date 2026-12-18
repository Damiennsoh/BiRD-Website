import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { GalleryCard } from '@/components/gallery/GalleryCard';
import type { PublicAsset } from '@/lib/public-assets';

export function GallerySection({ assets }: { assets: PublicAsset[] }) {
  const featuredAssets = assets.slice(0, 4);

  return (
    <section className="section-padding bg-birds-cream">
      <div className="container-custom">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-birds-green">Community in action</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-birds-green-dark md:text-4xl">Stories from our work</h2>
            <p className="mt-3 max-w-2xl text-gray-600">A closer look at the people and partnerships moving rural communities forward.</p>
          </div>
          {assets.length > 4 && (
            <Link
              href="/gallery"
              className="inline-flex w-fit items-center gap-2 rounded-lg border-2 border-birds-green px-5 py-3 font-semibold text-birds-green transition hover:bg-birds-green hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              View more photos <ArrowRight aria-hidden="true" size={18} />
            </Link>
          )}
        </div>

        {featuredAssets.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {featuredAssets.map((asset) => <GalleryCard key={asset.id} asset={asset} />)}
          </div>
        ) : (
          <p className="rounded-xl border border-gray-200 bg-white p-8 text-center text-gray-600">New community photos will be shared here soon.</p>
        )}
      </div>
    </section>
  );
}
