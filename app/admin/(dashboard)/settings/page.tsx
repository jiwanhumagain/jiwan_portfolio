'use client';

import { useState, useEffect } from 'react';
import { Check, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

const SETTING_FIELDS = [
  { key: 'site_name', label: 'Your Name', type: 'text' },
  { key: 'site_email', label: 'Email', type: 'email' },
  { key: 'site_phone', label: 'Phone', type: 'text' },
  { key: 'site_tagline', label: 'Tagline', type: 'text' },
  { key: 'site_description', label: 'Description', type: 'textarea' },
  { key: 'github_url', label: 'GitHub URL', type: 'url' },
  { key: 'linkedin_url', label: 'LinkedIn URL', type: 'url' },
  { key: 'twitter_url', label: 'Twitter/X URL', type: 'url' },
  { key: 'facebook_url', label: 'Facebook URL', type: 'url' },
  { key: 'instagram_url', label: 'Instagram URL', type: 'url' },
  { key: 'whatsapp_number', label: 'WhatsApp Number', type: 'text' },
  { key: 'resume_url', label: 'Resume PDF URL', type: 'url' },
  { key: 'seo_keywords', label: 'SEO Keywords (comma-separated)', type: 'textarea' },
];

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    supabase.from('site_settings').select('key, value').then(({ data }) => {
      if (data) setSettings(Object.fromEntries(data.map((d: any) => [d.key, d.value ?? ''])));
    });
  }, []);

  const save = async () => {
    setLoading(true);
    const ops = Object.entries(settings).map(([key, value]) =>
      supabase.from('site_settings').upsert({ key, value }, { onConflict: 'key' })
    );
    await Promise.all(ops);
    setLoading(false);
    toast({ title: 'Settings saved' });
  };

  const set = (key: string, value: string) => setSettings((s) => ({ ...s, [key]: value }));

  return (
    <div>
      <div className="mb-6">
        <h2 className="font-display text-2xl font-bold">Site Settings</h2>
        <p className="text-sm text-muted-foreground">Configure your portfolio details and social links.</p>
      </div>

      <div className="rounded-2xl glass p-6">
        <div className="grid gap-5 sm:grid-cols-2">
          {SETTING_FIELDS.map((field) => (
            <div key={field.key} className={field.type === 'textarea' ? 'sm:col-span-2' : ''}>
              <Label className="text-sm font-medium">{field.label}</Label>
              {field.type === 'textarea' ? (
                <Textarea
                  className="mt-1.5"
                  value={settings[field.key] ?? ''}
                  onChange={(e) => set(field.key, e.target.value)}
                  rows={3}
                />
              ) : (
                <Input
                  className="mt-1.5"
                  type={field.type}
                  value={settings[field.key] ?? ''}
                  onChange={(e) => set(field.key, e.target.value)}
                />
              )}
            </div>
          ))}
        </div>
        <div className="mt-6 flex justify-end">
          <Button onClick={save} disabled={loading} className="gradient-primary text-white border-0 px-6">
            {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Check className="mr-2 h-4 w-4" />}
            Save Settings
          </Button>
        </div>
      </div>
    </div>
  );
}
