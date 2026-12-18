import Link from 'next/link';
import { Sparkles } from 'lucide-react';
import { getSiteSettings } from '@/lib/settings';

export async function CTASection() {
  const s = await getSiteSettings();
  const primaryEmail = s.contact_email || 'info@birdsghana.org';

  return (
    <section className="section-padding bg-white">
      <div className="container-custom max-w-3xl text-center">
        <p className="eyebrow"><Sparkles size={14} aria-hidden="true" /> Send us a message</p>
        <h2 className="mt-4 font-display text-3xl font-bold text-birds-green-dark md:text-4xl">
          We&apos;re just a message away
        </h2>
        <p className="mt-6 text-gray-600">
          <a href={`mailto:${primaryEmail}`} className="font-medium hover:text-birds-green-dark">{primaryEmail}</a>
          <span className="mx-2 text-gray-400">|</span>
          <a href="mailto:birds.builsasouth@gmail.com" className="font-medium hover:text-birds-green-dark">
            birds.builsasouth@gmail.com
          </a>
        </p>
        <div className="mt-8">
          <Link href="/contact" className="btn-gold">Contact us</Link>
        </div>
      </div>
    </section>
  );
}
