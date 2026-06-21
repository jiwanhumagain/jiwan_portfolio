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
import type { Experience } from '@/lib/types';

const EMPTY: Partial<Experience> = { role: '', company: '', period: '', description: '', current: false, sort_order: 0 };

export default function AdminExperiencePage() {
  const [items, setItems] = useState<Experience[]>([]);
  const [editing, setEditing] = useState<Partial<Experience> | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const fetch = async () => {
    const { data } = await supabase.from('experiences').select('*').order('sort_order');
    setItems((data as Experience[]) ?? []);
  };
  useEffect(() => { fetch(); }, []);

  const save = async () => {
    if (!editing) return;
    setLoading(true);
    const { id, created_at, ...body } = editing as any;
    const q = id ? supabase.from('experiences').update(body).eq('id', id) : supabase.from('experiences').insert(body);
    const { error } = await q;
    setLoading(false);
    if (error) { toast({ title: 'Error', description: error.message, variant: 'destructive' }); return; }
    toast({ title: id ? 'Updated' : 'Created' });
    setEditing(null);
    fetch();
  };

  const remove = async (id: string) => {
    if (!confirm('Delete?')) return;
    await supabase.from('experiences').delete().eq('id', id);
    fetch();
  };

  const set = (k: string, v: any) => setEditing((e) => ({ ...e, [k]: v }));

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="font-display text-2xl font-bold">Experience</h2>
        <Button onClick={() => setEditing(EMPTY)} className="gradient-primary text-white border-0"><Plus className="mr-1 h-4 w-4" /> Add</Button>
      </div>

      {editing && (
        <div className="mb-6 rounded-2xl glass p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div><Label>Role *</Label><Input value={editing.role ?? ''} onChange={(e) => set('role', e.target.value)} /></div>
            <div><Label>Company *</Label><Input value={editing.company ?? ''} onChange={(e) => set('company', e.target.value)} /></div>
            <div><Label>Period</Label><Input value={editing.period ?? ''} onChange={(e) => set('period', e.target.value)} placeholder="2021 – Present" /></div>
            <div><Label>Sort Order</Label><Input type="number" value={editing.sort_order ?? 0} onChange={(e) => set('sort_order', parseInt(e.target.value))} /></div>
            <div className="sm:col-span-2"><Label>Description</Label><Textarea value={editing.description ?? ''} onChange={(e) => set('description', e.target.value)} rows={3} /></div>
            <div className="flex items-center gap-2"><Switch checked={editing.current ?? false} onCheckedChange={(v) => set('current', v)} id="cur" /><Label htmlFor="cur">Current Position</Label></div>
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
            <th className="px-4 py-3 text-left font-semibold text-muted-foreground">Role</th>
            <th className="px-4 py-3 text-left font-semibold text-muted-foreground hidden sm:table-cell">Company</th>
            <th className="px-4 py-3 text-left font-semibold text-muted-foreground hidden md:table-cell">Period</th>
            <th className="px-4 py-3" />
          </tr></thead>
          <tbody className="divide-y divide-border">
            {items.map((item) => (
              <tr key={item.id} className="hover:bg-muted/30">
                <td className="px-4 py-3"><p className="font-medium">{item.role}</p>{item.current && <span className="text-xs text-chart-4">Current</span>}</td>
                <td className="px-4 py-3 hidden sm:table-cell text-muted-foreground">{item.company}</td>
                <td className="px-4 py-3 hidden md:table-cell text-muted-foreground">{item.period}</td>
                <td className="px-4 py-3 text-right"><div className="flex items-center justify-end gap-1">
                  <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setEditing(item)}><Pencil className="h-3.5 w-3.5" /></Button>
                  <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive" onClick={() => remove(item.id)}><Trash2 className="h-3.5 w-3.5" /></Button>
                </div></td>
              </tr>
            ))}
            {items.length === 0 && <tr><td colSpan={4} className="px-4 py-8 text-center text-sm text-muted-foreground">No experience entries.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
