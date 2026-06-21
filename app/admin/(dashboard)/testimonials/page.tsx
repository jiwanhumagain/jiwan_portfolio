'use client';

import { useState, useEffect } from 'react';
import { Pencil, Trash2, Plus, Check, X, Loader2, Star } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import type { Testimonial } from '@/lib/types';

const EMPTY: Partial<Testimonial> = { name: '', company: '', position: '', review: '', rating: 5, published: true, sort_order: 0 };

export default function AdminTestimonialsPage() {
  const [items, setItems] = useState<Testimonial[]>([]);
  const [editing, setEditing] = useState<Partial<Testimonial> | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const fetch = async () => {
    const { data } = await supabase.from('testimonials').select('*').order('sort_order');
    setItems((data as Testimonial[]) ?? []);
  };
  useEffect(() => { fetch(); }, []);

  const save = async () => {
    if (!editing) return;
    setLoading(true);
    const { id, created_at, ...body } = editing as any;
    const q = id ? supabase.from('testimonials').update(body).eq('id', id) : supabase.from('testimonials').insert(body);
    const { error } = await q;
    setLoading(false);
    if (error) { toast({ title: 'Error', description: error.message, variant: 'destructive' }); return; }
    toast({ title: id ? 'Updated' : 'Created' });
    setEditing(null);
    fetch();
  };

  const remove = async (id: string) => {
    if (!confirm('Delete?')) return;
    await supabase.from('testimonials').delete().eq('id', id);
    fetch();
  };

  const toggle = async (id: string, val: boolean) => {
    await supabase.from('testimonials').update({ published: val }).eq('id', id);
    fetch();
  };

  const set = (k: string, v: any) => setEditing((e) => ({ ...e, [k]: v }));

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="font-display text-2xl font-bold">Testimonials</h2>
        <Button onClick={() => setEditing(EMPTY)} className="gradient-primary text-white border-0"><Plus className="mr-1 h-4 w-4" /> Add</Button>
      </div>

      {editing && (
        <div className="mb-6 rounded-2xl glass p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div><Label>Name *</Label><Input value={editing.name ?? ''} onChange={(e) => set('name', e.target.value)} /></div>
            <div><Label>Company</Label><Input value={editing.company ?? ''} onChange={(e) => set('company', e.target.value)} /></div>
            <div><Label>Position</Label><Input value={editing.position ?? ''} onChange={(e) => set('position', e.target.value)} /></div>
            <div><Label>Rating (1-5)</Label><Input type="number" min={1} max={5} value={editing.rating ?? 5} onChange={(e) => set('rating', parseInt(e.target.value))} /></div>
            <div className="sm:col-span-2"><Label>Review *</Label><Textarea value={editing.review ?? ''} onChange={(e) => set('review', e.target.value)} rows={3} /></div>
            <div><Label>Photo URL</Label><Input value={editing.photo_url ?? ''} onChange={(e) => set('photo_url', e.target.value)} /></div>
            <div><Label>Sort Order</Label><Input type="number" value={editing.sort_order ?? 0} onChange={(e) => set('sort_order', parseInt(e.target.value))} /></div>
            <div className="flex items-center gap-2"><Switch checked={editing.published ?? true} onCheckedChange={(v) => set('published', v)} id="tpub" /><Label htmlFor="tpub">Published</Label></div>
          </div>
          <div className="mt-4 flex gap-2">
            <Button onClick={save} disabled={loading} className="gradient-primary text-white border-0">{loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <><Check className="mr-1 h-4 w-4" /> Save</>}</Button>
            <Button variant="outline" onClick={() => setEditing(null)}><X className="mr-1 h-4 w-4" /> Cancel</Button>
          </div>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <div key={item.id} className="rounded-2xl glass p-5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-bold text-sm">{item.name}</p>
                <p className="text-xs text-muted-foreground">{[item.position, item.company].filter(Boolean).join(' · ')}</p>
              </div>
              <div className="flex gap-1">
                <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setEditing(item)}><Pencil className="h-3.5 w-3.5" /></Button>
                <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive" onClick={() => remove(item.id)}><Trash2 className="h-3.5 w-3.5" /></Button>
              </div>
            </div>
            <div className="mt-2 flex gap-0.5">{Array.from({ length: item.rating }).map((_, i) => <Star key={i} className="h-3 w-3 fill-amber-400 text-amber-400" />)}</div>
            <p className="mt-2 text-xs text-muted-foreground line-clamp-3">"{item.review}"</p>
            <div className="mt-3 flex items-center gap-2">
              <Switch checked={item.published} onCheckedChange={(v) => toggle(item.id, v)} />
              <span className="text-xs text-muted-foreground">{item.published ? 'Visible' : 'Hidden'}</span>
            </div>
          </div>
        ))}
        {items.length === 0 && <div className="sm:col-span-3 py-8 text-center text-sm text-muted-foreground">No testimonials yet.</div>}
      </div>
    </div>
  );
}
