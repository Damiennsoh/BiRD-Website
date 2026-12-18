import type { Metadata } from 'next';
import { getDownloadUrl } from '@vercel/blob';
import { Download, FileText } from 'lucide-react';
import { getPublishedAssets, type PublicAsset } from '@/lib/public-assets';

const TYPE_LABELS: Record<string, string> = {
  'application/pdf': 'PDF document',
  'application/msword': 'Word document',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'Word document',
  'application/vnd.ms-excel': 'Excel spreadsheet',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': 'Excel spreadsheet',
  'application/vnd.ms-powerpoint': 'PowerPoint presentation',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation': 'PowerPoint presentation',
};

function typeLabel(asset: PublicAsset) {
  return TYPE_LABELS[asset.content_type] ?? 'Document';
}

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Resources | BiRDS Ghana',
  description: 'Download public-facing documents and resources from BiRDS Ghana.',
};

export default async function ResourcesPage() {
  const resources = await getPublishedAssets('resource');

  return (
    <>
      <section className="bg-birds-cream py-16 md:py-20">
        <div className="container-custom">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-birds-green">For partners and communities</p>
          <h1 className="mt-3 font-display text-4xl font-bold text-birds-green-dark md:text-5xl">Resources</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-gray-700">Public documents shared by BiRDS for partners, supporters, and community stakeholders.</p>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-custom max-w-5xl">
          {resources.length > 0 ? (
            <ul className="flex flex-col gap-4">
              {resources.map((resource) => (
                <li key={resource.id} className="flex flex-col gap-5 rounded-xl border border-gray-100 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between md:p-6">
                  <div className="flex items-start gap-4">
                    <span className="rounded-lg bg-birds-cream p-3 text-birds-green-dark" aria-hidden="true">
                      <FileText size={22} />
                    </span>
                    <div>
                      <h2 className="font-display text-xl font-semibold text-birds-green-dark">{resource.title}</h2>
                      {resource.description && <p className="mt-2 max-w-2xl text-sm leading-relaxed text-gray-600">{resource.description}</p>}
                      <p className="mt-2 text-xs font-medium uppercase tracking-wide text-gray-500">{typeLabel(resource)}</p>
                    </div>
                  </div>
                  <a
                    href={getDownloadUrl(resource.url)}
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-birds-green px-5 py-3 font-semibold text-white transition hover:bg-birds-green-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                    aria-label={`Download ${resource.title}`}
                  >
                    Download <Download aria-hidden="true" size={18} />
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <div className="rounded-xl border border-gray-200 bg-white p-10 text-center">
              <h2 className="font-display text-xl font-semibold text-birds-green-dark">Resources coming soon</h2>
              <p className="mt-2 text-gray-600">Public documents will appear here when they are ready to share.</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
