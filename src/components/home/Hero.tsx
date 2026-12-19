import Image from 'next/image';
import Link from 'next/link';
import { getSiteSettings } from '@/lib/settings';

export async function Hero() {
  const s = await getSiteSettings();
  const background = s.hero_image_url || '/images/community-group.jpg';
  const isRemoteImage = /^https?:\/\//i.test(s.hero_image_url || '');

  return (
    <section className="relative overflow-hidden bg-birds-green-dark text-white">
      <Image
        src={background}
        alt={s.hero_image_caption || 'Community members of Builsa South gathered together'}
        fill
        priority
        unoptimized={isRemoteImage}
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-birds-green-dark/95 via-birds-green-dark/80 to-birds-green-dark/40" />
      <div className="container-custom relative py-24 md:py-36">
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
