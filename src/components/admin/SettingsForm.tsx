'use client';
import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

const fields = [
  { key: 'hero_badge', label: 'Hero Badge Text', type: 'text' },
  { key: 'hero_title', label: 'Hero Title', type: 'text' },
  { key: 'hero_subtitle', label: 'Hero Subtitle', type: 'textarea' },
  { key: 'hero_image_url', label: 'Hero Image URL', type: 'text' },
  { key: 'hero_image_caption', label: 'Hero Image Caption', type: 'text' },
  { key: 'mission_statement', label: 'Mission Statement', type: 'textarea' },
  { key: 'vision_statement', label: 'Vision Statement', type: 'textarea' },
  { key: 'contact_email', label: 'Contact Email', type: 'email' },
  { key: 'contact_phone', label: 'Contact Phone', type: 'text' },
  { key: 'address', label: 'Address', type: 'textarea' },
];

export function SettingsForm({ initialSettings }: { initialSettings: Record<string, string> }) {
  const [values, setValues] = useState(initialSettings);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ settings: values }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Failed to save settings');
      toast.success('Settings saved successfully.');
    } catch (e: any) {
      toast.error(e?.message || 'Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 space-y-6 max-w-2xl">
      {fields.map((f) => (
        <div key={f.key}>
          <label className="block text-sm font-medium mb-2">{f.label}</label>
          {f.type === 'textarea' ? (
            <Textarea rows={3} value={values[f.key] || ''} onChange={(e) => setValues({ ...values, [f.key]: e.target.value })} />
          ) : (
            <Input type={f.type} value={values[f.key] || ''} onChange={(e) => setValues({ ...values, [f.key]: e.target.value })} />
          )}
        </div>
      ))}
      <div className="flex items-center gap-4">
        <Button onClick={handleSave} disabled={saving}>{saving ? 'Saving...' : 'Save Changes'}</Button>
      </div>
    </div>
  );
}
