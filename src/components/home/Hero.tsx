import Image from 'next/image';
import Link from 'next/link';
import { getSiteSettings } from '@/lib/settings';

export async function Hero() {
  const s = await getSiteSettings();

  return (
    <section className="bg-birds-green-dark text-white">
      <div className="container-custom grid items-center gap-10 py-14 md:grid-cols-2 md:gap-12 md:py-20">
        <div className="max-w-2xl">
          <span className="mb-6 inline-block rounded-full bg-birds-gold/20 px-4 py-1 text-sm font-semibold text-birds-gold">
            {s.hero_badge || 'Grassroots CBO · Est. 2018'}
          </span>
          <h1 className="mb-6 font-display text-4xl font-bold leading-tight text-balance md:text-6xl">
            {s.hero_title ? (
              s.hero_title
            ) : (
              <>Building Lives for a <span className="text-birds-gold">Changed Living</span></>
            )}
          </h1>
          <p className="mb-8 text-lg leading-relaxed text-gray-100 md:text-xl">
            {s.hero_subtitle ||
              'A grassroots Community-Based Organization dedicated to structural transformation, socio-economic empowerment, and child flourishing in rural Ghana.'}
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/donate" className="btn-secondary">Donate Now</Link>
            <Link href="/get-involved" className="rounded-lg border-2 border-white px-6 py-3 font-semibold text-white transition hover:bg-white hover:text-birds-green-dark">
              Partner With Us
            </Link>
          </div>
        </div>
        <div className="relative overflow-hidden rounded-2xl">
          <Image
            src={s.hero_image_url || '/images/community-group.jpg'}
            alt={s.hero_image_caption || 'Community members gathered together outside a local community building'}
            width={1000}
            height={667}
            priority
            unoptimized={Boolean(s.hero_image_url)}
            className="aspect-[4/3] w-full object-cover"
            sizes="(min-width: 768px) 50vw, 100vw"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-5 pb-5 pt-16">
            <p className="text-sm font-medium text-white">{s.hero_image_caption || 'Community-led change across Builsa South'}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
