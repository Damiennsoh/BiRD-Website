import Link from 'next/link';
import { HandHeart, Users, Building2 } from 'lucide-react';

const ways = [
  { icon: HandHeart, title: 'Donate', desc: 'Support our programs with a one-time or recurring gift.', link: '/donate', cta: 'Donate Now' },
  { icon: Users, title: 'Volunteer', desc: 'Share your skills in agriculture, health, education, or tech.', link: '/contact', cta: 'Join Us' },
  { icon: Building2, title: 'Partner', desc: 'Institutional partnership for donors, NGOs, and government.', link: '/contact', cta: 'Partner With Us' },
];

export default function GetInvolvedPage() {
  return (
    <>
      <section className="bg-birds-cream py-16">
        <div className="container-custom">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-birds-green-dark mb-4">Get Involved</h1>
          <p className="text-lg text-gray-700 max-w-2xl">Many ways to support our mission in Builsa South.</p>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-custom grid md:grid-cols-3 gap-8">
          {ways.map((w) => (
            <div key={w.title} className="bg-white p-8 rounded-2xl border border-gray-100 text-center">
              <div className="w-16 h-16 bg-birds-green/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <w.icon className="text-birds-green" size={32} />
              </div>
              <h3 className="font-display text-2xl font-bold text-birds-green-dark mb-3">{w.title}</h3>
              <p className="text-gray-600 mb-6">{w.desc}</p>
              <Link href={w.link} className="btn-primary inline-block">{w.cta}</Link>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
