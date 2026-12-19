import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { getProjects, formatExecutedOn, type Project } from '@/lib/projects';
import { getPublishedAssets } from '@/lib/public-assets';
import { cardImage } from '@/lib/images';

export const dynamic = 'force-dynamic';

function ProjectCard({ project, image }: { project: Project; image: string }) {
  const executedOn = project.status === 'Executed' ? formatExecutedOn(project.executedOn) : null;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-100 transition hover:shadow-md">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={project.imageUrl ?? image}
          alt={project.title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute left-4 top-4">
          <Badge variant={project.status === 'Executed' ? 'success' : 'warning'}>{project.status}</Badge>
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        {project.focus && (
          <span className="text-xs font-semibold uppercase tracking-wide text-birds-green">{project.focus}</span>
        )}
        <h3 className="mt-2 font-display text-lg font-bold text-birds-green-dark">{project.title}</h3>
        {executedOn && <p className="mt-1 text-xs font-medium text-gray-500">Executed {executedOn}</p>}
        <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">
          {project.summary || project.caption}
        </p>
        {project.highlights.length > 0 && (
          <ul className="mt-4 space-y-1.5">
            {project.highlights.slice(0, 3).map((highlight) => (
              <li key={highlight} className="flex items-start gap-2 text-xs text-gray-600">
                <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-birds-green" aria-hidden="true" />
                {highlight}
              </li>
            ))}
          </ul>
        )}
        <Link
          href={`/projects/${project.slug}`}
          className="mt-5 inline-flex items-center gap-1 font-semibold text-birds-green-dark transition hover:text-birds-green"
        >
          Read more <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export default async function ProjectsPage() {
  const [projects, galleryAssets] = await Promise.all([getProjects(), getPublishedAssets('gallery')]);
  const images = galleryAssets.map((asset) => asset.url);

  const executed = projects.filter((project) => project.status === 'Executed');
  const planned = projects.filter((project) => project.status === 'Planned');
  const groups = [
    { key: 'executed', title: 'Executed projects', items: executed },
    { key: 'planned', title: 'Planned & pipeline projects', items: planned },
  ].filter((group) => group.items.length > 0);

  return (
    <>
      <section className="bg-birds-cream py-16">
        <div className="container-custom">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-birds-green-dark mb-4">Projects & Impact</h1>
          <p className="text-lg text-gray-700 max-w-2xl">Our portfolio of executed and planned interventions.</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom space-y-16">
          {groups.length > 0 ? (
            groups.map((group) => (
              <div key={group.key}>
                <h2 className="mb-8 font-display text-2xl font-bold text-birds-green-dark md:text-3xl">
                  {group.title}
                </h2>
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                  {group.items.map((project, index) => (
                    <ProjectCard key={project.id} project={project} image={cardImage(images, index)} />
                  ))}
                </div>
              </div>
            ))
          ) : (
            <p className="rounded-2xl bg-gray-50 p-8 text-center text-gray-600">
              Projects will appear here once they are added in the admin dashboard.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
