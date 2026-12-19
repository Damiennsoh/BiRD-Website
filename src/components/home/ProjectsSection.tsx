import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { cardImage } from '@/lib/images';
import { getHomepageProjects, formatExecutedOn } from '@/lib/projects';

export async function ProjectsSection({ images = [] }: { images?: string[] }) {
  const featured = await getHomepageProjects();

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="eyebrow"><Sparkles size={14} aria-hidden="true" /> Featured projects</p>
          <h2 className="mt-4 font-display text-3xl font-bold text-birds-green-dark md:text-4xl">
            Projects already delivering change
          </h2>
          <p className="mt-4 text-gray-600">
            Selected projects we have executed with communities across Builsa South.
          </p>
        </div>
        {featured.length > 0 ? (
          <div className="grid gap-8 md:grid-cols-3">
            {featured.map((project, index) => (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-100 transition hover:shadow-md"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={project.imageUrl ?? cardImage(images, index + 3)}
                    alt={project.title}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-xs font-semibold uppercase tracking-wide text-birds-green">
                    {project.focus}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-birds-green-dark">{project.title}</h3>
                  {project.status === 'Executed' && formatExecutedOn(project.executedOn) && (
                    <p className="mt-1 text-xs font-medium text-gray-500">
                      Executed {formatExecutedOn(project.executedOn)}
                    </p>
                  )}
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">{project.caption}</p>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="mt-5 inline-flex items-center gap-1 font-semibold text-birds-green-dark transition hover:text-birds-green"
                  >
                    Read more <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-600">
            Project stories are on the way. Explore our work on the{' '}
            <Link href="/projects" className="font-semibold text-birds-green-dark underline">
              projects page
            </Link>
            .
          </p>
        )}
      </div>
    </section>
  );
}
