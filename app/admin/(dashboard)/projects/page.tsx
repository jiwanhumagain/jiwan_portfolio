'use client';

import { useState, useEffect } from 'react';
import { Pencil, Trash2, Plus, Check, X, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import type { Project } from '@/lib/types';

const EMPTY: Partial<Project> = { title: '', slug: '', description: '', technologies: [], category: 'Web', image_url: '', live_url: '', github_url: '', featured: false, published: true };

export default function AdminProjectsPage() {
  const [items, setItems] = useState<Project[]>([]);
  const [editing, setEditing] = useState<Partial<Project> | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const fetch = async () => {
    const { data } = await supabase.from('projects').select('*').order('sort_order');
    setItems((data as Project[]) ?? []);
  };

  useEffect(() => { fetch(); }, []);

  const save = async () => {
    if (!editing) return;
    setLoading(true);
    const { id, created_at, updated_at, ...body } = editing as any;
    const q = id ? supabase.from('projects').update(body).eq('id', id) : supabase.from('projects').insert({ ...body, slug: body.slug || body.title?.toLowerCase().replace(/\s+/g, '-') });
    const { error } = await q;
    setLoading(false);
    if (error) { toast({ title: 'Error', description: error.message, variant: 'destructive' }); return; }
    toast({ title: id ? 'Updated' : 'Created' });
    setEditing(null);
    fetch();
  };

  const remove = async (id: string) => {
    if (!confirm('Delete this project?')) return;
    await supabase.from('projects').delete().eq('id', id);
    toast({ title: 'Deleted' });
    fetch();
  };

  const toggle = async (id: string, field: string, val: boolean) => {
    await supabase.from('projects').update({ [field]: val }).eq('id', id);
    fetch();
  };

  const set = (k: string, v: any) => setEditing((e) => ({ ...e, [k]: v }));

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold">Projects</h2>
          <p className="text-sm text-muted-foreground">{items.length} project{items.length !== 1 ? 's' : ''}</p>
        </div>
        <Button onClick={() => setEditing(EMPTY)} className="gradient-primary text-white border-0">
          <Plus className="mr-1 h-4 w-4" /> Add Project
        </Button>
      </div>

      {/* Form */}
      {editing && (
        <div className="mb-6 rounded-2xl glass p-6 shadow-lg">
          <h3 className="font-bold mb-4">{(editing as any).id ? 'Edit Project' : 'New Project'}</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <div><Label>Title *</Label><Input value={editing.title ?? ''} onChange={(e) => set('title', e.target.value)} /></div>
            <div><Label>Slug</Label><Input value={editing.slug ?? ''} onChange={(e) => set('slug', e.target.value)} /></div>
            <div className="sm:col-span-2"><Label>Description *</Label><Textarea value={editing.description ?? ''} onChange={(e) => set('description', e.target.value)} rows={2} /></div>
            <div><Label>Category</Label>
              <select className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm" value={editing.category ?? 'Web'} onChange={(e) => set('category', e.target.value)}>
                {['Web', 'Mobile', 'SaaS', 'Dashboard', 'Startup'].map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div><Label>Image URL</Label><Input value={editing.image_url ?? ''} onChange={(e) => set('image_url', e.target.value)} /></div>
            <div><Label>Live URL</Label><Input value={editing.live_url ?? ''} onChange={(e) => set('live_url', e.target.value)} /></div>
            <div><Label>GitHub URL</Label><Input value={editing.github_url ?? ''} onChange={(e) => set('github_url', e.target.value)} /></div>
            <div><Label>Technologies (comma-separated)</Label><Input value={(editing.technologies ?? []).join(', ')} onChange={(e) => set('technologies', e.target.value.split(',').map((s) => s.trim()).filter(Boolean))} /></div>
            <div><Label>Results</Label><Input value={(editing as any).results ?? ''} onChange={(e) => set('results', e.target.value)} /></div>
            <div className="sm:col-span-2"><Label>Problem Solved</Label><Textarea value={(editing as any).problem_solved ?? ''} onChange={(e) => set('problem_solved', e.target.value)} rows={2} /></div>
            <div className="flex items-center gap-2">
              <Switch checked={editing.featured ?? false} onCheckedChange={(v) => set('featured', v)} id="featured" />
              <Label htmlFor="featured">Featured</Label>
            </div>
            <div className="flex items-center gap-2">
              <Switch checked={editing.published ?? true} onCheckedChange={(v) => set('published', v)} id="published" />
              <Label htmlFor="published">Published</Label>
            </div>
          </div>
          <div className="mt-4 flex gap-2">
            <Button onClick={save} disabled={loading} className="gradient-primary text-white border-0">
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <><Check className="mr-1 h-4 w-4" /> Save</>}
            </Button>
            <Button variant="outline" onClick={() => setEditing(null)}><X className="mr-1 h-4 w-4" /> Cancel</Button>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="rounded-2xl glass overflow-hidden">
        <table className="w-full text-sm">
          <thead className="border-b border-border">
            <tr className="text-left">
              <th className="px-4 py-3 font-semibold text-muted-foreground">Project</th>
              <th className="px-4 py-3 font-semibold text-muted-foreground hidden sm:table-cell">Category</th>
              <th className="px-4 py-3 font-semibold text-muted-foreground hidden md:table-cell">Featured</th>
              <th className="px-4 py-3 font-semibold text-muted-foreground hidden md:table-cell">Published</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {items.map((item) => (
              <tr key={item.id} className="hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3">
                  <p className="font-medium">{item.title}</p>
                  <p className="text-xs text-muted-foreground truncate max-w-[200px]">{item.description}</p>
                </td>
                <td className="px-4 py-3 hidden sm:table-cell text-muted-foreground">{item.category}</td>
                <td className="px-4 py-3 hidden md:table-cell">
                  <Switch checked={item.featured} onCheckedChange={(v) => toggle(item.id, 'featured', v)} />
                </td>
                <td className="px-4 py-3 hidden md:table-cell">
                  <Switch checked={item.published} onCheckedChange={(v) => toggle(item.id, 'published', v)} />
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="flex items-center justify-end gap-1">
                    <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setEditing(item)}>
                      <Pencil className="h-3.5 w-3.5" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive hover:text-destructive" onClick={() => remove(item.id)}>
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr><td colSpan={5} className="px-4 py-8 text-center text-sm text-muted-foreground">No projects yet. Add one above.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
