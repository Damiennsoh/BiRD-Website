import Link from 'next/link';
import { Sparkles } from 'lucide-react';

const pipeline = [
  { title: 'Green Flame Builsa', description: 'Energy-efficient stoves.' },
  { title: 'Vocational Excellence', description: 'Certified TVET skills.' },
  { title: 'Community Dialogue', description: 'Environment and land equity.' },
];

export function PipelineSection() {
  return (
    <section className="section-padding bg-birds-cream">
      <div className="container-custom">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="eyebrow"><Sparkles size={14} aria-hidden="true" /> Coming next</p>
          <h2 className="mt-4 font-display text-3xl font-bold text-birds-green-dark md:text-4xl">
            Projects in the pipeline
          </h2>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {pipeline.map((item) => (
            <div key={item.title} className="rounded-2xl bg-white p-8 text-center shadow-sm">
              <h3 className="font-display text-lg font-bold text-birds-green-dark">{item.title}</h3>
              <p className="mt-2 text-sm text-gray-600">{item.description}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link href="/projects" className="btn-gold">See all projects</Link>
        </div>
      </div>
    </section>
  );
}
