import Link from 'next/link';
import { getSiteSettings } from '@/lib/settings';

export async function Hero() {
  const s = await getSiteSettings();

  return (
    <section className="relative bg-gradient-to-br from-birds-green-dark via-birds-green to-birds-green-light text-white overflow-hidden">
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 25% 25%, white 2px, transparent 2px)', backgroundSize: '50px 50px' }} />
      <div className="container-custom relative py-24 md:py-32">
        <div className="max-w-3xl">
          <span className="inline-block bg-birds-gold/20 text-birds-gold px-4 py-1 rounded-full text-sm font-semibold mb-6">
            Grassroots CBO • Est. 2018
          </span>
          <h1 className="font-display text-4xl md:text-6xl font-bold leading-tight mb-6">
            {s.hero_title ? (
              s.hero_title
            ) : (
              <>Building Lives for a <span className="text-birds-gold">Changed Living</span></>
            )}
          </h1>
          <p className="text-lg md:text-xl text-gray-100 mb-8 leading-relaxed">
            {s.hero_subtitle ||
              'A grassroots Community-Based Organization dedicated to structural transformation, socio-economic empowerment, and child flourishing in rural Ghana.'}
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/donate" className="btn-secondary">Donate Now</Link>
            <Link href="/get-involved" className="bg-white/10 backdrop-blur border-2 border-white text-white hover:bg-white hover:text-birds-green-dark font-semibold px-6 py-3 rounded-lg transition">
              Partner With Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
