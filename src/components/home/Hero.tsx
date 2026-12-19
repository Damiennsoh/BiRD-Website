import Link from 'next/link';
import { getSiteSettings } from '@/lib/settings';
import { FALLBACK_PHOTOS } from '@/lib/images';
import { HERO_CAROUSEL_KEY, parseStringList } from '@/lib/homepage';
import type { PublicAsset } from '@/lib/public-assets';
import { HeroCarousel, type HeroSlide } from './HeroCarousel';

const DEFAULT_CAPTION = 'BiRDS community programme in Builsa South';

function toSlide(asset: PublicAsset): HeroSlide {
  return { src: asset.url, caption: asset.title || asset.description || DEFAULT_CAPTION };
}

/**
 * Slides chosen in the admin panel take priority. Otherwise the editable hero
 * image leads, followed by the newest published gallery photos.
 */
function buildSlides(assets: PublicAsset[], settings: Record<string, string>): HeroSlide[] {
  const selectedIds = parseStringList(settings[HERO_CAROUSEL_KEY]) ?? [];
  const selected = selectedIds
    .map((id) => assets.find((asset) => asset.id === id))
    .filter((asset): asset is PublicAsset => Boolean(asset));

  if (selected.length > 0) return selected.slice(0, 6).map(toSlide);

  const slides: HeroSlide[] = [];
  const seen = new Set<string>();
  const push = (src: string | undefined, caption: string | undefined) => {
    if (!src || seen.has(src)) return;
    seen.add(src);
    slides.push({ src, caption: caption || DEFAULT_CAPTION });
  };

  push(settings.hero_image_url || '/images/community-group.jpg', settings.hero_image_caption);
  assets.forEach((asset) => push(asset.url, asset.title || asset.description));

  if (slides.length === 0) {
    FALLBACK_PHOTOS.forEach((photo) => push(photo, undefined));
  }

  return slides.slice(0, 4);
}

export async function Hero({ assets = [] }: { assets?: PublicAsset[] }) {
  const s = await getSiteSettings();
  const slides = buildSlides(assets, s);

  return (
    <section className="relative overflow-hidden bg-birds-green-dark text-white">
      <HeroCarousel slides={slides} />

      <div className="container-custom relative z-10 py-24 md:py-36">
        <div className="max-w-2xl">
          <span className="mb-6 inline-block rounded-full bg-birds-amber/20 px-4 py-1 text-sm font-semibold text-birds-amber">
            {s.hero_badge || 'Grassroots CBO · Est. 2018'}
          </span>
          <h1 className="font-display text-4xl font-bold leading-tight text-balance md:text-6xl">
            {s.hero_title || 'Together, we build lives in rural Ghana'}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-100 md:text-xl">
            {s.hero_subtitle ||
              'Community-led savings, child protection and care for the land, rooted in Fumbisi, Builsa South.'}
          </p>
          <div className="mt-8">
            <Link href="/projects" className="btn-gold">Explore our work</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
