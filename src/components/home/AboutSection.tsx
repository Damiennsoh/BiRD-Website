import Image from 'next/image';
import Link from 'next/link';
import { Check, Sparkles } from 'lucide-react';

const values = [
  'Community ownership',
  'Integrity and accountability',
  'Inclusivity and equity',
  'Stewardship and synergy',
];

export function AboutSection() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom grid items-center gap-12 md:grid-cols-2">
        <div className="overflow-hidden rounded-[2rem] rounded-t-[8rem] shadow-sm">
          <Image
            src="/images/team-workshop.jpg"
            alt="BiRDS community members gathered together in Builsa South"
            width={1000}
            height={1000}
            sizes="(min-width: 768px) 50vw, 100vw"
            className="h-full w-full object-cover"
          />
        </div>
        <div>
          <p className="eyebrow"><Sparkles size={14} aria-hidden="true" /> About us</p>
          <h2 className="mt-4 font-display text-3xl font-bold text-birds-green-dark md:text-4xl">
            Local households leading their own growth
          </h2>
          <p className="mt-6 font-semibold text-birds-green-dark">Our mission</p>
          <p className="mt-2 leading-relaxed text-gray-600">
            Driving community-led development through sustainable programmes and interventions.
          </p>
          <ul className="mt-6 space-y-2">
            {values.map((value) => (
              <li key={value} className="flex items-start gap-2 text-gray-700">
                <Check size={18} className="mt-0.5 shrink-0 text-birds-amber" aria-hidden="true" />
                <span>{value}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Link href="/about" className="btn-gold">Learn more</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
