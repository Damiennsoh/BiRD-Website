'use client';

import Image from 'next/image';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ImagePlus, Pencil, Plus, Trash2, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import type { Project, ProjectSection } from '@/lib/projects';

interface ProjectFormState {
  title: string;
  slug: string;
  focus: string;
  status: 'Executed' | 'Planned';
  executedOn: string;
  caption: string;
  summary: string;
  highlights: string;
  sections: ProjectSection[];
  isFeatured: boolean;
  imageUrl: string | null;
  imagePathname: string | null;
}

const EMPTY_FORM: ProjectFormState = {
  title: '',
  slug: '',
  focus: '',
  status: 'Executed',
  executedOn: '',
  caption: '',
  summary: '',
  highlights: '',
  sections: [],
  isFeatured: false,
  imageUrl: null,
  imagePathname: null,
};

const dateFormatter = new Intl.DateTimeFormat('en-GB', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

function formatExecutedOn(value: string | null): string | null {
  if (!value) return null;
  const date = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return null;
  return dateFormatter.format(date);
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 120);
}

async function uploadProjectImage(file: File): Promise<{ url: string; pathname: string }> {
  const formData = new FormData();
  formData.append('file', file);
  const response = await fetch('/api/admin/projects/upload', { method: 'POST', body: formData });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || 'The image could not be uploaded.');
  return result as { url: string; pathname: string };
}

export function ProjectManager({ initialProjects }: { initialProjects: Project[] }) {
  const router = useRouter();
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ProjectFormState>(EMPTY_FORM);
  const [slugTouched, setSlugTouched] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setSlugTouched(false);
    setImageFile(null);
    setImagePreview(null);
    setEditorOpen(true);
  };

  const openEdit = (project: Project) => {
    setEditingId(project.id);
    setForm({
      title: project.title,
      slug: project.slug,
      focus: project.focus,
      status: project.status,
      executedOn: project.executedOn ?? '',
      caption: project.caption,
      summary: project.summary,
      highlights: project.highlights.join('\n'),
      sections: project.sections.map((section) => ({ ...section })),
      isFeatured: project.isFeatured,
      imageUrl: project.imageUrl,
      imagePathname: project.imagePathname,
    });
    setSlugTouched(true);
    setImageFile(null);
    setImagePreview(project.imageUrl);
    setEditorOpen(true);
  };

  const closeEditor = () => {
    setEditorOpen(false);
    setEditingId(null);
    setImageFile(null);
    setImagePreview(null);
  };

  const handleTitleChange = (value: string) => {
    setForm((current) => ({ ...current, title: value, slug: slugTouched ? current.slug : slugify(value) }));
  };

  const handleFileChange = (file: File | null) => {
    setImageFile(file);
    setImagePreview(file ? URL.createObjectURL(file) : form.imageUrl);
  };

  const clearImage = () => {
    setImageFile(null);
    setImagePreview(null);
    setForm((current) => ({ ...current, imageUrl: null, imagePathname: null }));
  };

  const updateSection = (index: number, key: keyof ProjectSection, value: string) => {
    setForm((current) => ({
      ...current,
      sections: current.sections.map((section, i) => (i === index ? { ...section, [key]: value } : section)),
    }));
  };

  const addSection = () => setForm((current) => ({ ...current, sections: [...current.sections, { heading: '', body: '' }] }));

  const removeSection = (index: number) =>
    setForm((current) => ({ ...current, sections: current.sections.filter((_, i) => i !== index) }));

  const buildPayload = (imageUrl: string | null, imagePathname: string | null) => ({
    slug: form.slug.trim(),
    title: form.title.trim(),
    focus: form.focus.trim(),
    status: form.status,
    executedOn: form.executedOn.trim() ? form.executedOn.trim() : null,
    caption: form.caption.trim(),
    summary: form.summary.trim(),
    imageUrl,
    imagePathname,
    highlights: form.highlights
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean),
    sections: form.sections
      .map((section) => ({ heading: section.heading.trim(), body: section.body.trim() }))
      .filter((section) => section.heading && section.body),
    isFeatured: form.isFeatured,
  });

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setSaving(true);
    try {
      let imageUrl = form.imageUrl;
      let imagePathname = form.imagePathname;
      if (imageFile) {
        const uploaded = await uploadProjectImage(imageFile);
        imageUrl = uploaded.url;
        imagePathname = uploaded.pathname;
      }

      const payload = buildPayload(imageUrl, imagePathname);
      const response = await fetch('/api/admin/projects', {
        method: editingId ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingId ? { ...payload, id: editingId } : payload),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'The project could not be saved.');

      toast.success(editingId ? 'Project updated.' : 'Project added.');
      closeEditor();
      router.refresh();
    } catch (submitError) {
      const message = submitError instanceof Error ? submitError.message : 'The project could not be saved.';
      toast.error(message);
    } finally {
      setSaving(false);
    }
  };

  const toggleFeatured = async (project: Project) => {
    setBusyId(project.id);
    try {
      const response = await fetch('/api/admin/projects', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: project.id,
          slug: project.slug,
          title: project.title,
          focus: project.focus,
          status: project.status,
          executedOn: project.executedOn,
          caption: project.caption,
          summary: project.summary,
          imageUrl: project.imageUrl,
          imagePathname: project.imagePathname,
          highlights: project.highlights,
          sections: project.sections,
          isFeatured: !project.isFeatured,
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'The project could not be updated.');
      toast.success(project.isFeatured ? 'Removed from the homepage.' : 'Added to the homepage.');
      router.refresh();
    } catch (toggleError) {
      const message = toggleError instanceof Error ? toggleError.message : 'The project could not be updated.';
      toast.error(message);
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (project: Project) => {
    if (!window.confirm(`Delete “${project.title}”? This also removes it from the projects page and the homepage.`)) return;
    setBusyId(project.id);
    try {
      const response = await fetch('/api/admin/projects', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: project.id }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'The project could not be deleted.');
      toast.success('Project deleted.');
      router.refresh();
    } catch (deleteError) {
      const message = deleteError instanceof Error ? deleteError.message : 'The project could not be deleted.';
      toast.error(message);
    } finally {
      setBusyId(null);
    }
  };

  return (
    <section className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm md:p-6" aria-labelledby="projects-title">
      <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 id="projects-title" className="font-display text-xl font-bold text-birds-green-dark">
            Featured projects
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-gray-600">
            Add executed projects with their image and write-up. Tick <strong>Show on homepage</strong> to feature a
            project on the homepage; unticked projects still appear on the public projects page.
          </p>
        </div>
        <Button type="button" onClick={openCreate} className="inline-flex items-center gap-2">
          <Plus aria-hidden="true" size={18} /> Add project
        </Button>
      </div>

      {editorOpen && (
        <form onSubmit={handleSubmit} className="mb-6 rounded-xl border border-gray-200 bg-birds-cream/40 p-4 md:p-5">
          <div className="mb-4 flex items-center justify-between gap-4">
            <h3 className="font-display text-lg font-bold text-birds-green-dark">
              {editingId ? 'Edit project' : 'New project'}
            </h3>
            <Button type="button" variant="ghost" size="sm" onClick={closeEditor} aria-label="Close editor">
              <X aria-hidden="true" size={18} />
            </Button>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label htmlFor="project-title" className="mb-1.5 block text-sm font-semibold text-gray-800">
                Title
              </label>
              <Input
                id="project-title"
                value={form.title}
                maxLength={160}
                required
                onChange={(event) => handleTitleChange(event.target.value)}
                placeholder="e.g. S4T Group Training"
              />
            </div>
            <div>
              <label htmlFor="project-focus" className="mb-1.5 block text-sm font-semibold text-gray-800">
                Focus area
              </label>
              <Input
                id="project-focus"
                value={form.focus}
                maxLength={160}
                onChange={(event) => setForm((current) => ({ ...current, focus: event.target.value }))}
                placeholder="e.g. Community Banking & Savings"
              />
            </div>
            <div>
              <label htmlFor="project-slug" className="mb-1.5 block text-sm font-semibold text-gray-800">
                Page link (slug)
              </label>
              <Input
                id="project-slug"
                value={form.slug}
                maxLength={120}
                required
                pattern="[a-z0-9]+(?:-[a-z0-9]+)*"
                title="Lowercase letters, numbers and hyphens only."
                onChange={(event) => {
                  setSlugTouched(true);
                  setForm((current) => ({ ...current, slug: event.target.value }));
                }}
                placeholder="s4t-group-training"
              />
            </div>
            <div>
              <label htmlFor="project-status" className="mb-1.5 block text-sm font-semibold text-gray-800">
                Status
              </label>
              <select
                id="project-status"
                value={form.status}
                onChange={(event) =>
                  setForm((current) => ({ ...current, status: event.target.value as 'Executed' | 'Planned' }))
                }
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-birds-green"
              >
                <option value="Executed">Executed</option>
                <option value="Planned">Planned</option>
              </select>
            </div>
            <div>
              <label htmlFor="project-executed-on" className="mb-1.5 block text-sm font-semibold text-gray-800">
                Date executed <span className="font-normal text-gray-500">(optional)</span>
              </label>
              <Input
                id="project-executed-on"
                type="date"
                value={form.executedOn}
                onChange={(event) => setForm((current) => ({ ...current, executedOn: event.target.value }))}
              />
            </div>
            <div className="md:col-span-2">
              <label htmlFor="project-caption" className="mb-1.5 block text-sm font-semibold text-gray-800">
                Caption <span className="font-normal text-gray-500">(short line shown on the homepage card)</span>
              </label>
              <Textarea
                id="project-caption"
                value={form.caption}
                maxLength={400}
                rows={2}
                onChange={(event) => setForm((current) => ({ ...current, caption: event.target.value }))}
                placeholder="One sentence summarising the project."
              />
            </div>
            <div className="md:col-span-2">
              <label htmlFor="project-summary" className="mb-1.5 block text-sm font-semibold text-gray-800">
                Summary <span className="font-normal text-gray-500">(introduction on the project page)</span>
              </label>
              <Textarea
                id="project-summary"
                value={form.summary}
                maxLength={1200}
                rows={3}
                onChange={(event) => setForm((current) => ({ ...current, summary: event.target.value }))}
                placeholder="Where the project works and what it does."
              />
            </div>
            <div className="md:col-span-2">
              <label htmlFor="project-highlights" className="mb-1.5 block text-sm font-semibold text-gray-800">
                At a glance <span className="font-normal text-gray-500">(one per line)</span>
              </label>
              <Textarea
                id="project-highlights"
                value={form.highlights}
                rows={3}
                onChange={(event) => setForm((current) => ({ ...current, highlights: event.target.value }))}
                placeholder={'500+ individuals mobilized\n70% women representation'}
              />
            </div>

            <div className="md:col-span-2">
              <span className="mb-1.5 block text-sm font-semibold text-gray-800">Contextual write-up</span>
              <div className="flex flex-col gap-3">
                {form.sections.map((section, index) => (
                  <div key={index} className="rounded-lg border border-gray-200 bg-white p-3">
                    <div className="flex items-start gap-3">
                      <div className="min-w-0 flex-1 space-y-2">
                        <Input
                          value={section.heading}
                          maxLength={160}
                          onChange={(event) => updateSection(index, 'heading', event.target.value)}
                          placeholder="Section heading"
                        />
                        <Textarea
                          value={section.body}
                          maxLength={4000}
                          rows={3}
                          onChange={(event) => updateSection(index, 'body', event.target.value)}
                          placeholder="Section text"
                        />
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeSection(index)}
                        aria-label="Remove section"
                        className="shrink-0 text-birds-green-dark hover:bg-birds-cream"
                      >
                        <Trash2 aria-hidden="true" size={17} />
                      </Button>
                    </div>
                  </div>
                ))}
                <Button type="button" variant="outline" size="sm" onClick={addSection} className="self-start">
                  <Plus aria-hidden="true" size={16} /> Add section
                </Button>
              </div>
            </div>

            <div>
              <span className="mb-1.5 block text-sm font-semibold text-gray-800">Project image</span>
              <div className="relative h-32 w-full overflow-hidden rounded-lg border border-gray-200 bg-birds-cream">
                {imagePreview ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={imagePreview} alt="" className="h-full w-full object-cover" />
                ) : (
                  <span className="flex h-full items-center justify-center text-gray-400">
                    <ImagePlus aria-hidden="true" size={24} />
                  </span>
                )}
              </div>
              <div className="mt-2 flex items-center gap-3">
                <input
                  id="project-image"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={(event) => handleFileChange(event.target.files?.[0] ?? null)}
                  className="block w-full text-sm text-gray-700 file:mr-3 file:rounded-md file:border-0 file:bg-birds-cream file:px-3 file:py-2 file:font-semibold file:text-birds-green-dark"
                />
                {imagePreview && (
                  <Button type="button" variant="ghost" size="sm" onClick={clearImage} aria-label="Remove image">
                    <Trash2 aria-hidden="true" size={17} />
                  </Button>
                )}
              </div>
              <p className="mt-2 text-xs text-gray-500">JPEG, PNG or WebP up to 4 MiB. Leave empty to use a gallery photo.</p>
            </div>

            <div className="flex items-start md:items-center">
              <label className="flex cursor-pointer items-center gap-3">
                <input
                  type="checkbox"
                  checked={form.isFeatured}
                  onChange={(event) => setForm((current) => ({ ...current, isFeatured: event.target.checked }))}
                  className="h-4 w-4 rounded border-gray-300 text-birds-green focus:ring-birds-green"
                />
                <span className="text-sm font-semibold text-gray-800">Show on homepage</span>
              </label>
            </div>
          </div>

          <div className="mt-5 flex items-center gap-3">
            <Button type="submit" disabled={saving}>
              {saving ? 'Saving…' : editingId ? 'Save project' : 'Add project'}
            </Button>
            <Button type="button" variant="ghost" onClick={closeEditor} disabled={saving}>
              Cancel
            </Button>
          </div>
        </form>
      )}

      {initialProjects.length > 0 ? (
        <ul className="flex flex-col gap-3">
          {initialProjects.map((project) => (
            <li
              key={project.id}
              className="flex flex-col gap-4 rounded-xl border border-gray-100 p-4 sm:flex-row sm:items-center"
            >
              <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-lg bg-birds-cream">
                {project.imageUrl ? (
                  <Image src={project.imageUrl} alt="" fill sizes="112px" className="object-cover" />
                ) : (
                  <span className="flex h-full items-center justify-center text-gray-400">
                    <ImagePlus aria-hidden="true" size={20} />
                  </span>
                )}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-semibold text-gray-900">{project.title}</h3>
                  <span
                    className={cn(
                      'rounded-full px-2 py-0.5 text-xs font-semibold',
                      project.status === 'Executed' ? 'bg-birds-green/10 text-birds-green-dark' : 'bg-amber-100 text-amber-800'
                    )}
                  >
                    {project.status}
                  </span>
                  {project.isFeatured && (
                    <span className="rounded-full bg-birds-amber/20 px-2 py-0.5 text-xs font-semibold text-birds-green-dark">
                      On homepage
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs text-gray-500">
                  {project.focus || 'No focus area'}
                  {formatExecutedOn(project.executedOn) ? ` · Executed ${formatExecutedOn(project.executedOn)}` : ''} · /projects/{project.slug}
                </p>
                <p className="mt-1 line-clamp-2 text-sm text-gray-600">{project.caption || project.summary}</p>
              </div>
              <div className="flex flex-wrap items-center gap-3 sm:justify-end">
                <label className="flex cursor-pointer items-center gap-2 text-sm font-medium text-gray-700">
                  <input
                    type="checkbox"
                    checked={project.isFeatured}
                    disabled={busyId === project.id}
                    onChange={() => toggleFeatured(project)}
                    className="h-4 w-4 rounded border-gray-300 text-birds-green focus:ring-birds-green"
                  />
                  Show on homepage
                </label>
                <Button type="button" variant="ghost" size="sm" onClick={() => openEdit(project)} aria-label={`Edit ${project.title}`}>
                  <Pencil aria-hidden="true" size={17} />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => handleDelete(project)}
                  disabled={busyId === project.id}
                  aria-label={`Delete ${project.title}`}
                  className="text-birds-green-dark hover:bg-birds-cream"
                >
                  <Trash2 aria-hidden="true" size={17} />
                </Button>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-lg bg-gray-50 p-5 text-sm text-gray-600">
          No projects yet. Use <strong>Add project</strong> to create the first one.
        </p>
      )}
    </section>
  );
}
