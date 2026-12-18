import Link from 'next/link';
import { Sparkles } from 'lucide-react';

const cards = [
  { title: 'Partner', description: 'Plan, fund and deliver programmes with us.' },
  { title: 'Volunteer', description: 'Share your time and skills with our communities.' },
  { title: 'Spread the word', description: 'Tell others about the work in Builsa South.' },
];

export function GetInvolvedSection() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="eyebrow"><Sparkles size={14} aria-hidden="true" /> Get involved</p>
          <h2 className="mt-4 font-display text-3xl font-bold text-birds-green-dark md:text-4xl">
            Join us in making a difference
          </h2>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {cards.map((card) => (
            <div key={card.title} className="rounded-2xl border border-gray-100 bg-white p-8 text-center shadow-sm">
              <h3 className="font-display text-lg font-bold text-birds-green-dark">{card.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-gray-600">{card.description}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link href="/get-involved" className="btn-gold">Get involved</Link>
        </div>
      </div>
    </section>
  );
}
