'use client';

import Image from 'next/image';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { FileText, ImagePlus, Pencil, Trash2, Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import type { AssetType, PublicAsset } from '@/lib/public-assets';

const dateFormatter = new Intl.DateTimeFormat('en-GB', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

function formatFileSize(size: number) {
  if (size <= 0) return 'Site image';
  if (size < 1024 * 1024) return `${Math.max(1, Math.round(size / 1024))} KB`;
  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
}

const FILE_ACCEPT: Record<AssetType, string> = {
  gallery: 'image/jpeg,image/png,image/webp',
  resource:
    '.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-powerpoint,application/vnd.openxmlformats-officedocument.presentationml.presentation',
};

export function AssetManager({ initialAssets }: { initialAssets: PublicAsset[] }) {
  const router = useRouter();
  const [assetType, setAssetType] = useState<AssetType>('gallery');
  const [uploading, setUploading] = useState(false);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [savingEdit, setSavingEdit] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const galleryAssets = initialAssets.filter((asset) => asset.asset_type === 'gallery');
  const resourceAssets = initialAssets.filter((asset) => asset.asset_type === 'resource');

  const handleUpload = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    setError('');
    setNotice('');
    setUploading(true);

    try {
      const formData = new FormData(event.currentTarget);
      formData.set('asset_type', assetType);
      const response = await fetch('/api/admin/assets', { method: 'POST', body: formData });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Upload failed.');

      form.reset();
      setAssetType('gallery');
      setNotice('File added to the public library.');
      toast.success('File added to the public library.');
      router.refresh();
    } catch (uploadError) {
      const message = uploadError instanceof Error ? uploadError.message : 'Upload failed. Please try again.';
      setError(message);
      toast.error(message);
    } finally {
      setUploading(false);
    }
  };

  const handleRemove = async (asset: PublicAsset) => {
    if (!window.confirm(`Remove “${asset.title}” from the public ${asset.asset_type === 'gallery' ? 'gallery' : 'resources'}?`)) return;

    setError('');
    setNotice('');
    setPendingDeleteId(asset.id);
    try {
      const response = await fetch('/api/admin/assets', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: asset.id }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Removal failed.');
      setNotice('File removed from the public library.');
      toast.success('File removed from the public library.');
      router.refresh();
    } catch (removeError) {
      const message = removeError instanceof Error ? removeError.message : 'Removal failed. Please try again.';
      setError(message);
      toast.error(message);
    } finally {
      setPendingDeleteId(null);
    }
  };

  const handleEditSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const file = formData.get('file');
    if (file instanceof File && file.size === 0) formData.delete('file');

    setError('');
    setNotice('');
    setSavingEdit(true);

    try {
      const response = await fetch('/api/admin/assets', { method: 'PATCH', body: formData });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Update failed.');

      setEditingId(null);
      setNotice('Gallery item updated.');
      toast.success('Gallery item updated.');
      router.refresh();
    } catch (updateError) {
      const message = updateError instanceof Error ? updateError.message : 'Update failed. Please try again.';
      setError(message);
      toast.error(message);
    } finally {
      setSavingEdit(false);
    }
  };

  const renderAssetList = (assets: PublicAsset[], type: AssetType) => (
    <section className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm md:p-6" aria-labelledby={`${type}-assets-title`}>
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <h2 id={`${type}-assets-title`} className="font-display text-xl font-bold text-birds-green-dark">
            {type === 'gallery' ? 'Gallery photos' : 'Public documents'}
          </h2>
          <p className="mt-1 text-sm text-gray-600">{assets.length} {assets.length === 1 ? 'file' : 'files'}</p>
        </div>
        {type === 'gallery' ? <ImagePlus aria-hidden="true" className="text-birds-green" /> : <FileText aria-hidden="true" className="text-birds-green" />}
      </div>

      {assets.length > 0 ? (
        <ul className="flex flex-col divide-y divide-gray-100">
          {assets.map((asset) => {
            const isEditing = editingId === asset.id;
            const thumbnail = type === 'gallery' ? (
              <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-md bg-birds-cream">
                <Image src={asset.url} alt="" fill sizes="80px" className="object-cover" />
              </div>
            ) : (
              <span className="rounded-md bg-birds-cream p-3 text-birds-green-dark" aria-hidden="true"><FileText size={20} /></span>
            );

            return (
              <li key={asset.id} className="py-4 first:pt-0 last:pb-0">
                {isEditing ? (
                  <form onSubmit={handleEditSubmit} className="flex flex-col gap-4 rounded-lg bg-gray-50 p-4">
                    <input type="hidden" name="id" value={asset.id} />
                    <div className="flex items-start gap-4">
                      {thumbnail}
                      <div className="grid min-w-0 flex-1 gap-3">
                        <div>
                          <label htmlFor={`edit-title-${asset.id}`} className="mb-1 block text-sm font-semibold text-gray-800">Title</label>
                          <input
                            id={`edit-title-${asset.id}`}
                            name="title"
                            defaultValue={asset.title}
                            required
                            maxLength={120}
                            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-birds-green"
                          />
                        </div>
                        <div>
                          <label htmlFor={`edit-description-${asset.id}`} className="mb-1 block text-sm font-semibold text-gray-800">Caption <span className="font-normal text-gray-500">(optional)</span></label>
                          <textarea
                            id={`edit-description-${asset.id}`}
                            name="description"
                            defaultValue={asset.description}
                            maxLength={500}
                            rows={2}
                            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-birds-green"
                          />
                        </div>
                        <div>
                          <label htmlFor={`edit-file-${asset.id}`} className="mb-1 block text-sm font-semibold text-gray-800">Replace file <span className="font-normal text-gray-500">(optional)</span></label>
                          <input
                            id={`edit-file-${asset.id}`}
                            name="file"
                            type="file"
                            accept={FILE_ACCEPT[type]}
                            className="block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 file:mr-3 file:rounded-md file:border-0 file:bg-birds-cream file:px-3 file:py-1.5 file:font-semibold file:text-birds-green-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-birds-green"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button type="submit" size="sm" disabled={savingEdit}>{savingEdit ? 'Saving…' : 'Save changes'}</Button>
                      <Button type="button" size="sm" variant="ghost" onClick={() => setEditingId(null)} disabled={savingEdit}>Cancel</Button>
                    </div>
                  </form>
                ) : (
                  <div className="flex items-start gap-4">
                    {thumbnail}
                    <div className="min-w-0 flex-1">
                      <p className="break-words font-semibold text-gray-900">{asset.title}</p>
                      {asset.description && <p className="mt-0.5 break-words text-sm text-gray-600">{asset.description}</p>}
                      <p className="mt-1 text-xs text-gray-500">{asset.file_name} · {formatFileSize(asset.size_bytes)} · {dateFormatter.format(new Date(asset.created_at))}</p>
                      {!asset.is_published && <p className="mt-1 text-xs font-semibold text-gray-600">Hidden from public</p>}
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => { setEditingId(asset.id); setError(''); setNotice(''); }}
                        aria-label={`Edit ${asset.title}`}
                        className="text-birds-green-dark hover:bg-birds-cream"
                      >
                        <Pencil aria-hidden="true" size={17} />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemove(asset)}
                        disabled={pendingDeleteId === asset.id}
                        aria-label={`Remove ${asset.title}`}
                        className="text-birds-green-dark hover:bg-birds-cream"
                      >
                        <Trash2 aria-hidden="true" size={17} />
                      </Button>
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="rounded-lg bg-gray-50 p-5 text-sm text-gray-600">No {type === 'gallery' ? 'photos' : 'documents'} have been added yet.</p>
      )}
    </section>
  );

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-display text-3xl font-bold text-birds-green-dark">Gallery & resources</h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-gray-600">Add photos to the homepage gallery or publish PDF documents for partners to download. Files are public as soon as they are added.</p>
      </div>

      <section className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm md:p-6" aria-labelledby="upload-title">
        <div className="mb-5">
          <h2 id="upload-title" className="font-display text-xl font-bold text-birds-green-dark">Add a public file</h2>
          <p className="mt-1 text-sm text-gray-600">Gallery accepts JPEG, PNG, and WebP images. Resources accept PDF, Word, Excel, and PowerPoint files. Maximum size is 4 MiB for images and 10 MiB for documents.</p>
        </div>
        <form onSubmit={handleUpload} className="grid gap-4 md:grid-cols-2">
          <div>
            <label htmlFor="asset-type" className="mb-1.5 block text-sm font-semibold text-gray-800">Library</label>
            <select
              id="asset-type"
              value={assetType}
              onChange={(event) => setAssetType(event.target.value as AssetType)}
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-gray-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-birds-green"
            >
              <option value="gallery">Gallery photo</option>
              <option value="resource">Partner resource (document)</option>
            </select>
          </div>
          <div>
            <label htmlFor="asset-title" className="mb-1.5 block text-sm font-semibold text-gray-800">Title</label>
            <input
              id="asset-title"
              name="title"
              required
              maxLength={120}
              className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-gray-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-birds-green"
              placeholder="Give this file a clear title"
            />
          </div>
          <div className="md:col-span-2">
            <label htmlFor="asset-description" className="mb-1.5 block text-sm font-semibold text-gray-800">Description <span className="font-normal text-gray-500">(optional)</span></label>
            <textarea
              id="asset-description"
              name="description"
              maxLength={500}
              rows={3}
              className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-gray-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-birds-green"
              placeholder="Add a short explanation for visitors"
            />
          </div>
          <div>
            <label htmlFor="asset-file" className="mb-1.5 block text-sm font-semibold text-gray-800">Choose file</label>
            <input
              key={assetType}
              id="asset-file"
              name="file"
              type="file"
              accept={FILE_ACCEPT[assetType]}
              required
              className="block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 file:mr-3 file:rounded-md file:border-0 file:bg-birds-cream file:px-3 file:py-2 file:font-semibold file:text-birds-green-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-birds-green"
            />
          </div>
          <div className="flex items-end">
            <Button type="submit" disabled={uploading} className="inline-flex items-center gap-2">
              <Upload aria-hidden="true" size={18} /> {uploading ? 'Uploading…' : 'Upload and publish'}
            </Button>
          </div>
        </form>
        {error && <p role="alert" className="mt-4 rounded-lg bg-birds-cream p-3 text-sm font-medium text-birds-green-dark">{error}</p>}
        {notice && <p role="status" className="mt-4 rounded-lg bg-birds-cream p-3 text-sm font-medium text-birds-green-dark">{notice}</p>}
        <p className="mt-4 text-xs leading-relaxed text-gray-500">Uploaded files are publicly accessible. Only add photos and documents approved for public sharing. Use the edit button on any listed item to change its title or caption, or to replace the file. Removing a built-in photo removes it from the gallery listing; uploaded files are also deleted from Blob storage.</p>
      </section>

      <div className="grid gap-6 xl:grid-cols-2">
        {renderAssetList(galleryAssets, 'gallery')}
        {renderAssetList(resourceAssets, 'resource')}
      </div>
    </div>
  );
}
