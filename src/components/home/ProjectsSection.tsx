import Image from 'next/image';
import Link from 'next/link';
import { Sparkles } from 'lucide-react';
import { cardImage } from '@/lib/images';

const projects = [
  {
    title: 'S4T group training',
    description: 'Community banking and savings.',
  },
  {
    title: 'Child and school clubs',
    description: 'Reading and extra-curricular activities.',
  },
  {
    title: 'Youth Impact (YEIC)',
    description: 'Entrepreneurship and fintech.',
  },
];

export function ProjectsSection({ images = [] }: { images?: string[] }) {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="eyebrow"><Sparkles size={14} aria-hidden="true" /> Projects</p>
          <h2 className="mt-4 font-display text-3xl font-bold text-birds-green-dark md:text-4xl">
            Help us build a better future
          </h2>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {projects.map((project, index) => (
            <article key={project.title} className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-100">
              <Image
                src={cardImage(images, index)}
                alt={project.title}
                width={800}
                height={600}
                sizes="(min-width: 768px) 33vw, 100vw"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="p-6 text-center">
                <h3 className="font-display text-lg font-bold text-birds-green-dark">{project.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {project.description}{' '}
                  <span className="font-semibold text-birds-green-dark">Executed.</span>
                </p>
                <div className="mt-5">
                  <Link href="/donate" className="btn-gold">Support this work</Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
