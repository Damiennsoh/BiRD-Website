'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { CheckCircle2, Circle, ImageIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { FEATURED_PROJECTS_KEY, HERO_CAROUSEL_KEY } from '@/lib/homepage';
import type { PublicAsset } from '@/lib/public-assets';

interface ProjectOption {
  slug: string;
  title: string;
  focus: string;
}

interface HomepageFeatureManagerProps {
  assets: PublicAsset[];
  projects: ProjectOption[];
  initialCarouselIds: string[];
  initialFeaturedSlugs: string[];
}

function toggleValue(list: string[], value: string): string[] {
  return list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
}

export function HomepageFeatureManager({
  assets,
  projects,
  initialCarouselIds,
  initialFeaturedSlugs,
}: HomepageFeatureManagerProps) {
  const [carouselIds, setCarouselIds] = useState<string[]>(initialCarouselIds);
  const [featuredSlugs, setFeaturedSlugs] = useState<string[]>(initialFeaturedSlugs);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      // Persist the carousel ids in the order the photos are listed for a stable rotation.
      const orderedIds = assets.filter((asset) => carouselIds.includes(asset.id)).map((asset) => asset.id);
      const response = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          settings: {
            [HERO_CAROUSEL_KEY]: JSON.stringify(orderedIds),
            [FEATURED_PROJECTS_KEY]: JSON.stringify(featuredSlugs),
          },
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Failed to save homepage features.');
      toast.success('Homepage features saved.');
    } catch (saveError) {
      const message = saveError instanceof Error ? saveError.message : 'Failed to save homepage features.';
      toast.error(message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-display text-3xl font-bold text-birds-green-dark">Homepage features</h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-gray-600">
          Choose the photos that rotate in the hero banner and tick the executed projects shown in the homepage
          Featured Projects section. Leave a list empty to use the site defaults.
        </p>
      </div>

      <section className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm md:p-6" aria-labelledby="carousel-title">
        <div className="mb-5">
          <h2 id="carousel-title" className="font-display text-xl font-bold text-birds-green-dark">
            Hero carousel photos
          </h2>
          <p className="mt-1 text-sm text-gray-600">
            Tick photos from the gallery. They rotate in the order shown below (up to 6). With none ticked, the
            hero uses the Hero Image setting plus the newest gallery photos.
          </p>
        </div>

        {assets.length > 0 ? (
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {assets.map((asset) => {
              const selected = carouselIds.includes(asset.id);
              return (
                <li key={asset.id}>
                  <button
                    type="button"
                    onClick={() => setCarouselIds((current) => toggleValue(current, asset.id))}
                    aria-pressed={selected}
                    className={cn(
                      'group w-full overflow-hidden rounded-lg border text-left transition',
                      selected ? 'border-birds-green ring-2 ring-birds-green/40' : 'border-gray-200 hover:border-gray-300'
                    )}
                  >
                    <span className="relative block aspect-[4/3] w-full bg-birds-cream">
                      <Image src={asset.url} alt="" fill sizes="200px" className="object-cover" />
                      <span className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-white/90">
                        {selected ? (
                          <CheckCircle2 size={18} className="text-birds-green" aria-hidden="true" />
                        ) : (
                          <Circle size={18} className="text-gray-400" aria-hidden="true" />
                        )}
                      </span>
                    </span>
                    <span className="block truncate px-3 py-2 text-sm font-medium text-gray-800">{asset.title}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="flex items-center gap-2 rounded-lg bg-gray-50 p-5 text-sm text-gray-600">
            <ImageIcon size={18} aria-hidden="true" />
            No gallery photos yet. Add photos in{' '}
            <Link href="/admin/assets" className="font-semibold text-birds-green-dark underline">
              Gallery &amp; resources
            </Link>{' '}
            first.
          </p>
        )}
      </section>

      <section className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm md:p-6" aria-labelledby="projects-title">
        <div className="mb-5">
          <h2 id="projects-title" className="font-display text-xl font-bold text-birds-green-dark">
            Featured projects
          </h2>
          <p className="mt-1 text-sm text-gray-600">
            Tick the executed projects to show in the homepage Featured Projects section. With none ticked, all
            executed projects are shown.
          </p>
        </div>

        <ul className="flex flex-col divide-y divide-gray-100">
          {projects.map((project) => {
            const selected = featuredSlugs.includes(project.slug);
            return (
              <li key={project.slug}>
                <label className="flex cursor-pointer items-center gap-3 py-3">
                  <input
                    type="checkbox"
                    checked={selected}
                    onChange={() => setFeaturedSlugs((current) => toggleValue(current, project.slug))}
                    className="h-4 w-4 rounded border-gray-300 text-birds-green focus:ring-birds-green"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold text-gray-900">{project.title}</span>
                    <span className="block text-xs text-gray-500">{project.focus}</span>
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      </section>

      <div className="flex items-center gap-4">
        <Button onClick={handleSave} disabled={saving}>
          {saving ? 'Saving…' : 'Save homepage features'}
        </Button>
      </div>
    </div>
  );
}
