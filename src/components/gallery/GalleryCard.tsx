import Image from 'next/image';
import type { PublicAsset } from '@/lib/public-assets';

export function GalleryCard({ asset }: { asset: PublicAsset }) {
  return (
    <figure className="group overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
      <div className="relative aspect-[4/3] overflow-hidden bg-birds-cream">
        <Image
          src={asset.url}
          alt={asset.title}
          fill
          sizes="(max-width: 640px) 100vw, 50vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </div>
      <figcaption className="p-4">
        <h3 className="font-display text-lg font-semibold text-birds-green-dark">{asset.title}</h3>
        {asset.description && <p className="mt-2 text-sm leading-relaxed text-gray-600">{asset.description}</p>}
      </figcaption>
    </figure>
  );
}
