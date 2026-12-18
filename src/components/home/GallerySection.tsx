import Image from 'next/image';
import Link from 'next/link';
import { Sparkles } from 'lucide-react';
import type { PublicAsset } from '@/lib/public-assets';

export function GallerySection({ assets }: { assets: PublicAsset[] }) {
  const featuredAssets = assets.slice(0, 3);

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="eyebrow"><Sparkles size={14} aria-hidden="true" /> Gallery</p>
          <h2 className="mt-4 font-display text-3xl font-bold text-birds-green-dark md:text-4xl">
            Activities in pictures
          </h2>
        </div>

        {featuredAssets.length > 0 ? (
          <div className="grid gap-8 md:grid-cols-3">
            {featuredAssets.map((asset) => (
              <figure key={asset.id} className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-100">
                <div className="relative aspect-[4/3] overflow-hidden bg-birds-cream">
                  <Image
                    src={asset.url}
                    alt={asset.title}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="p-6 text-center">
                  <h3 className="font-display text-lg font-bold text-birds-green-dark">{asset.title}</h3>
                  {asset.description && (
                    <p className="mt-2 text-sm leading-relaxed text-gray-600">{asset.description}</p>
                  )}
                </figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <p className="rounded-xl border border-gray-200 bg-birds-cream p-8 text-center text-gray-600">
            New community photos will be shared here soon.
          </p>
        )}

        <div className="mt-10 text-center">
          <Link href="/gallery" className="btn-outline">View all photos</Link>
        </div>
      </div>
    </section>
  );
}
