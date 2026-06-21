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
import type { Job } from '@/lib/types';

const EMPTY: Partial<Job> = { title: '', department: '', type: 'Full-time', location: 'Remote', salary: 'Competitive', description: '', requirements: [], benefits: [], published: true };

export default function AdminJobsPage() {
  const [items, setItems] = useState<Job[]>([]);
  const [editing, setEditing] = useState<Partial<Job> | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const fetch = async () => {
    const { data } = await supabase.from('jobs').select('*').order('created_at', { ascending: false });
    setItems((data as Job[]) ?? []);
  };
  useEffect(() => { fetch(); }, []);

  const save = async () => {
    if (!editing) return;
    setLoading(true);
    const { id, created_at, ...body } = editing as any;
    const q = id ? supabase.from('jobs').update(body).eq('id', id) : supabase.from('jobs').insert(body);
    const { error } = await q;
    setLoading(false);
    if (error) { toast({ title: 'Error', description: error.message, variant: 'destructive' }); return; }
    toast({ title: id ? 'Updated' : 'Created' });
    setEditing(null);
    fetch();
  };

  const remove = async (id: string) => {
    if (!confirm('Delete?')) return;
    await supabase.from('jobs').delete().eq('id', id);
    fetch();
  };

  const set = (k: string, v: any) => setEditing((e) => ({ ...e, [k]: v }));

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="font-display text-2xl font-bold">Job Postings</h2>
        <Button onClick={() => setEditing(EMPTY)} className="gradient-primary text-white border-0"><Plus className="mr-1 h-4 w-4" /> Add Job</Button>
      </div>

      {editing && (
        <div className="mb-6 rounded-2xl glass p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div><Label>Title *</Label><Input value={editing.title ?? ''} onChange={(e) => set('title', e.target.value)} /></div>
            <div><Label>Department</Label><Input value={editing.department ?? ''} onChange={(e) => set('department', e.target.value)} /></div>
            <div><Label>Type</Label>
              <select className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm" value={editing.type ?? 'Full-time'} onChange={(e) => set('type', e.target.value)}>
                {['Full-time', 'Part-time', 'Internship', 'Contract'].map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div><Label>Location</Label><Input value={editing.location ?? ''} onChange={(e) => set('location', e.target.value)} /></div>
            <div><Label>Salary</Label><Input value={editing.salary ?? ''} onChange={(e) => set('salary', e.target.value)} /></div>
            <div><Label>Deadline</Label><Input type="date" value={editing.deadline ?? ''} onChange={(e) => set('deadline', e.target.value)} /></div>
            <div className="sm:col-span-2"><Label>Description *</Label><Textarea value={editing.description ?? ''} onChange={(e) => set('description', e.target.value)} rows={3} /></div>
            <div><Label>Requirements (one per line)</Label><Textarea value={(editing.requirements ?? []).join('\n')} onChange={(e) => set('requirements', e.target.value.split('\n').filter(Boolean))} rows={4} /></div>
            <div><Label>Benefits (one per line)</Label><Textarea value={(editing.benefits ?? []).join('\n')} onChange={(e) => set('benefits', e.target.value.split('\n').filter(Boolean))} rows={4} /></div>
            <div className="flex items-center gap-2"><Switch checked={editing.published ?? true} onCheckedChange={(v) => set('published', v)} id="jpub" /><Label htmlFor="jpub">Published</Label></div>
          </div>
          <div className="mt-4 flex gap-2">
            <Button onClick={save} disabled={loading} className="gradient-primary text-white border-0">{loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <><Check className="mr-1 h-4 w-4" /> Save</>}</Button>
            <Button variant="outline" onClick={() => setEditing(null)}><X className="mr-1 h-4 w-4" /> Cancel</Button>
          </div>
        </div>
      )}

      <div className="rounded-2xl glass overflow-hidden">
        <table className="w-full text-sm">
          <thead className="border-b border-border"><tr>
            <th className="px-4 py-3 text-left font-semibold text-muted-foreground">Job</th>
            <th className="px-4 py-3 text-left font-semibold text-muted-foreground hidden sm:table-cell">Type</th>
            <th className="px-4 py-3 text-left font-semibold text-muted-foreground hidden md:table-cell">Published</th>
            <th className="px-4 py-3" />
          </tr></thead>
          <tbody className="divide-y divide-border">
            {items.map((item) => (
              <tr key={item.id} className="hover:bg-muted/30">
                <td className="px-4 py-3"><p className="font-medium">{item.title}</p><p className="text-xs text-muted-foreground">{item.department} · {item.location}</p></td>
                <td className="px-4 py-3 hidden sm:table-cell text-muted-foreground">{item.type}</td>
                <td className="px-4 py-3 hidden md:table-cell"><span className={`rounded-full px-2 py-0.5 text-xs font-medium ${item.published ? 'bg-chart-4/15 text-chart-4' : 'bg-muted text-muted-foreground'}`}>{item.published ? 'Active' : 'Closed'}</span></td>
                <td className="px-4 py-3 text-right"><div className="flex items-center justify-end gap-1">
                  <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setEditing(item)}><Pencil className="h-3.5 w-3.5" /></Button>
                  <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive" onClick={() => remove(item.id)}><Trash2 className="h-3.5 w-3.5" /></Button>
                </div></td>
              </tr>
            ))}
            {items.length === 0 && <tr><td colSpan={4} className="px-4 py-8 text-center text-sm text-muted-foreground">No jobs.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
