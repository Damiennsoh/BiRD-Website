import Image from 'next/image';
import { Sparkles } from 'lucide-react';
import { cardImage } from '@/lib/images';

const impacts = [
  {
    title: 'Economic resilience',
    description: 'Savings groups, DreamSave and women-led micro-enterprises.',
  },
  {
    title: 'Child well-being',
    description: 'Child Protection Committees and school retention.',
  },
  {
    title: 'Climate and WASH',
    description: 'Conservation farming and safe drinking water.',
  },
];

export function Pillars({ images = [] }: { images?: string[] }) {
  return (
    <section className="section-padding bg-birds-cream">
      <div className="container-custom">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="eyebrow"><Sparkles size={14} aria-hidden="true" /> What we do</p>
          <h2 className="mt-4 font-display text-3xl font-bold text-birds-green-dark md:text-4xl">
            Our impact: changing lives together
          </h2>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {impacts.map((item, index) => (
            <article key={item.title} className="overflow-hidden rounded-2xl bg-white shadow-sm">
              <Image
                src={cardImage(images, index)}
                alt={item.title}
                width={800}
                height={600}
                sizes="(min-width: 768px) 33vw, 100vw"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="p-6 text-center">
                <h3 className="font-display text-lg font-bold text-birds-green-dark">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
