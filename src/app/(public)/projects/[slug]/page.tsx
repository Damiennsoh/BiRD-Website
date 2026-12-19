import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { getProjectBySlug, formatExecutedOn } from '@/lib/projects';
import { getPublishedAssets } from '@/lib/public-assets';
import { cardImage } from '@/lib/images';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const project = await getProjectBySlug(params.slug);
  if (!project) return { title: 'Project not found' };
  return { title: `${project.title} | BiRDS`, description: project.summary };
}

export default async function ProjectPage({ params }: { params: { slug: string } }) {
  const project = await getProjectBySlug(params.slug);
  if (!project) notFound();

  const assets = await getPublishedAssets('gallery');
  const images = assets.map((asset) => asset.url);
  const featureImage = project.imageUrl ?? cardImage(images, 0);
  const executedLabel = project.status === 'Executed' ? formatExecutedOn(project.executedOn) : null;

  return (
    <>
      <section className="relative flex min-h-[440px] items-center overflow-hidden bg-birds-green-dark py-24 text-white md:min-h-[560px] md:py-32">
        <Image
          src={featureImage}
          alt={project.title}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-birds-green-dark/90 via-birds-green-dark/70 to-birds-green-dark/30" />
        <div className="container-custom relative w-full">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1 text-sm text-white/80 transition hover:text-white"
          >
            <ArrowLeft size={16} aria-hidden="true" /> All projects
          </Link>
          {project.focus && (
            <span className="mt-6 block text-sm font-semibold uppercase tracking-wide text-birds-amber">
              {project.focus}
            </span>
          )}
          <h1 className="mt-2 font-display text-4xl font-bold md:text-5xl">{project.title}</h1>
          {project.summary && (
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-gray-100">{project.summary}</p>
          )}
          <span className="mt-6 inline-block rounded-full bg-white/15 px-4 py-1 text-sm font-semibold capitalize">
            {project.status}
          </span>
          {executedLabel && (
            <span className="ml-3 mt-6 inline-block rounded-full bg-white/15 px-4 py-1 text-sm font-semibold">
              Executed {executedLabel}
            </span>
          )}
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom grid gap-12 lg:grid-cols-[2fr_1fr]">
          <article className="space-y-10">
            {project.sections.map((section) => (
              <div key={section.heading}>
                <h2 className="font-display text-2xl font-bold text-birds-green-dark">{section.heading}</h2>
                <p className="mt-3 leading-relaxed text-gray-600">{section.body}</p>
              </div>
            ))}
          </article>

          <aside className="space-y-6">
            {project.highlights.length > 0 && (
              <div className="rounded-2xl border border-gray-100 bg-birds-cream p-6 shadow-sm">
                <h2 className="font-display text-lg font-bold text-birds-green-dark">At a glance</h2>
                <ul className="mt-4 space-y-3">
                  {project.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2 text-sm text-gray-700">
                      <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-birds-green" aria-hidden="true" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div className="rounded-2xl bg-birds-green-dark p-6 text-white shadow-sm">
              <h2 className="font-display text-lg font-bold">Support this work</h2>
              <p className="mt-2 text-sm text-gray-100">
                Your contribution helps us reach more communities in Builsa South.
              </p>
              <Link href="/donate" className="btn-gold mt-4">Donate now</Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
