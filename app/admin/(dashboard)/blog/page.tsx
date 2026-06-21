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
import type { Post } from '@/lib/types';

const EMPTY: Partial<Post> = { title: '', slug: '', excerpt: '', content: '', tags: [], category: '', cover_image: '', reading_time: 5, published: false, status: 'draft' };

export default function AdminBlogPage() {
  const [items, setItems] = useState<Post[]>([]);
  const [editing, setEditing] = useState<Partial<Post> | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const fetch = async () => {
    const { data } = await supabase.from('posts').select('*').order('created_at', { ascending: false });
    setItems((data as Post[]) ?? []);
  };

  useEffect(() => { fetch(); }, []);

  const save = async () => {
    if (!editing) return;
    setLoading(true);
    const { id, created_at, updated_at, ...body } = editing as any;
    const slug = body.slug || body.title?.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
    const q = id
      ? supabase.from('posts').update({ ...body, slug }).eq('id', id)
      : supabase.from('posts').insert({ ...body, slug, published_at: new Date().toISOString() });
    const { error } = await q;
    setLoading(false);
    if (error) { toast({ title: 'Error', description: error.message, variant: 'destructive' }); return; }
    toast({ title: id ? 'Updated' : 'Created' });
    setEditing(null);
    fetch();
  };

  const remove = async (id: string) => {
    if (!confirm('Delete this post?')) return;
    await supabase.from('posts').delete().eq('id', id);
    toast({ title: 'Deleted' });
    fetch();
  };

  const set = (k: string, v: any) => setEditing((e) => ({ ...e, [k]: v }));

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold">Blog Posts</h2>
          <p className="text-sm text-muted-foreground">{items.length} post{items.length !== 1 ? 's' : ''}</p>
        </div>
        <Button onClick={() => setEditing(EMPTY)} className="gradient-primary text-white border-0">
          <Plus className="mr-1 h-4 w-4" /> New Post
        </Button>
      </div>

      {editing && (
        <div className="mb-6 rounded-2xl glass p-6 shadow-lg">
          <h3 className="font-bold mb-4">{(editing as any).id ? 'Edit Post' : 'New Post'}</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <div><Label>Title *</Label><Input value={editing.title ?? ''} onChange={(e) => set('title', e.target.value)} /></div>
            <div><Label>Slug</Label><Input value={editing.slug ?? ''} onChange={(e) => set('slug', e.target.value)} /></div>
            <div><Label>Category</Label><Input value={editing.category ?? ''} onChange={(e) => set('category', e.target.value)} placeholder="Flutter, Next.js, SaaS..." /></div>
            <div><Label>Tags (comma-separated)</Label><Input value={(editing.tags ?? []).join(', ')} onChange={(e) => set('tags', e.target.value.split(',').map((s) => s.trim()).filter(Boolean))} /></div>
            <div><Label>Cover Image URL</Label><Input value={editing.cover_image ?? ''} onChange={(e) => set('cover_image', e.target.value)} /></div>
            <div><Label>Reading Time (min)</Label><Input type="number" value={editing.reading_time ?? 5} onChange={(e) => set('reading_time', parseInt(e.target.value))} /></div>
            <div className="sm:col-span-2"><Label>Excerpt *</Label><Textarea value={editing.excerpt ?? ''} onChange={(e) => set('excerpt', e.target.value)} rows={2} /></div>
            <div className="sm:col-span-2"><Label>Content (HTML / Markdown)</Label><Textarea value={editing.content ?? ''} onChange={(e) => set('content', e.target.value)} rows={8} className="font-mono text-xs" /></div>
            <div><Label>SEO Title</Label><Input value={(editing as any).seo_title ?? ''} onChange={(e) => set('seo_title', e.target.value)} /></div>
            <div><Label>SEO Description</Label><Input value={(editing as any).seo_description ?? ''} onChange={(e) => set('seo_description', e.target.value)} /></div>
            <div className="flex items-center gap-2">
              <Switch checked={editing.published ?? false} onCheckedChange={(v) => set('published', v)} id="pub" />
              <Label htmlFor="pub">Published</Label>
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

      <div className="rounded-2xl glass overflow-hidden">
        <table className="w-full text-sm">
          <thead className="border-b border-border">
            <tr>
              <th className="px-4 py-3 text-left font-semibold text-muted-foreground">Post</th>
              <th className="px-4 py-3 text-left font-semibold text-muted-foreground hidden sm:table-cell">Category</th>
              <th className="px-4 py-3 text-left font-semibold text-muted-foreground hidden md:table-cell">Published</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {items.map((item) => (
              <tr key={item.id} className="hover:bg-muted/30">
                <td className="px-4 py-3">
                  <p className="font-medium">{item.title}</p>
                  <p className="text-xs text-muted-foreground truncate max-w-[200px]">{item.excerpt}</p>
                </td>
                <td className="px-4 py-3 hidden sm:table-cell text-muted-foreground">{item.category}</td>
                <td className="px-4 py-3 hidden md:table-cell">
                  <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${item.published ? 'bg-chart-4/15 text-chart-4' : 'bg-muted text-muted-foreground'}`}>
                    {item.published ? 'Published' : 'Draft'}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="flex items-center justify-end gap-1">
                    <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setEditing(item)}><Pencil className="h-3.5 w-3.5" /></Button>
                    <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive" onClick={() => remove(item.id)}><Trash2 className="h-3.5 w-3.5" /></Button>
                  </div>
                </td>
              </tr>
            ))}
            {items.length === 0 && <tr><td colSpan={4} className="px-4 py-8 text-center text-sm text-muted-foreground">No posts yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
