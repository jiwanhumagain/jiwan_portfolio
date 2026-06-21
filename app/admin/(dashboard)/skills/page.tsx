'use client';

import { useState, useEffect } from 'react';
import { Pencil, Trash2, Plus, Check, X, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import type { Skill } from '@/lib/types';

const CATEGORIES = ['Frontend', 'Mobile', 'Backend', 'Database', 'DevOps', 'Cloud'];
const EMPTY: Partial<Skill> = { name: '', category: 'Frontend', proficiency: 85, sort_order: 0 };

export default function AdminSkillsPage() {
  const [items, setItems] = useState<Skill[]>([]);
  const [editing, setEditing] = useState<Partial<Skill> | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const fetch = async () => {
    const { data } = await supabase.from('skills').select('*').order('category').order('sort_order');
    setItems((data as Skill[]) ?? []);
  };
  useEffect(() => { fetch(); }, []);

  const save = async () => {
    if (!editing) return;
    setLoading(true);
    const { id, created_at, ...body } = editing as any;
    const q = id ? supabase.from('skills').update(body).eq('id', id) : supabase.from('skills').insert(body);
    const { error } = await q;
    setLoading(false);
    if (error) { toast({ title: 'Error', description: error.message, variant: 'destructive' }); return; }
    toast({ title: id ? 'Updated' : 'Created' });
    setEditing(null);
    fetch();
  };

  const remove = async (id: string) => {
    if (!confirm('Delete?')) return;
    await supabase.from('skills').delete().eq('id', id);
    fetch();
  };

  const set = (k: string, v: any) => setEditing((e) => ({ ...e, [k]: v }));

  const groups = items.reduce<Record<string, Skill[]>>((a, s) => { (a[s.category] ??= []).push(s); return a; }, {});

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="font-display text-2xl font-bold">Skills</h2>
        <Button onClick={() => setEditing(EMPTY)} className="gradient-primary text-white border-0"><Plus className="mr-1 h-4 w-4" /> Add Skill</Button>
      </div>

      {editing && (
        <div className="mb-6 rounded-2xl glass p-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div><Label>Name *</Label><Input value={editing.name ?? ''} onChange={(e) => set('name', e.target.value)} /></div>
            <div><Label>Category</Label>
              <select className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm" value={editing.category ?? 'Frontend'} onChange={(e) => set('category', e.target.value)}>
                {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div><Label>Proficiency (0-100)</Label><Input type="number" min={0} max={100} value={editing.proficiency ?? 85} onChange={(e) => set('proficiency', parseInt(e.target.value))} /></div>
            <div><Label>Sort Order</Label><Input type="number" value={editing.sort_order ?? 0} onChange={(e) => set('sort_order', parseInt(e.target.value))} /></div>
          </div>
          <div className="mt-4 flex gap-2">
            <Button onClick={save} disabled={loading} className="gradient-primary text-white border-0">{loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <><Check className="mr-1 h-4 w-4" /> Save</>}</Button>
            <Button variant="outline" onClick={() => setEditing(null)}><X className="mr-1 h-4 w-4" /> Cancel</Button>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {Object.entries(groups).map(([cat, skills]) => (
          <div key={cat} className="rounded-2xl glass overflow-hidden">
            <div className="border-b border-border px-4 py-2.5 flex items-center justify-between">
              <h3 className="text-sm font-bold text-primary">{cat}</h3>
              <span className="text-xs text-muted-foreground">{skills.length} skills</span>
            </div>
            <table className="w-full text-sm">
              <tbody className="divide-y divide-border">
                {skills.map((s) => (
                  <tr key={s.id} className="hover:bg-muted/30">
                    <td className="px-4 py-2.5">
                      <div className="flex items-center gap-3">
                        <span className="font-medium">{s.name}</span>
                        <div className="flex-1 max-w-32 h-1.5 rounded-full bg-muted overflow-hidden">
                          <div className="h-full rounded-full gradient-primary" style={{ width: `${s.proficiency}%` }} />
                        </div>
                        <span className="text-xs text-muted-foreground">{s.proficiency}%</span>
                      </div>
                    </td>
                    <td className="px-4 py-2.5 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setEditing(s)}><Pencil className="h-3.5 w-3.5" /></Button>
                        <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive" onClick={() => remove(s.id)}><Trash2 className="h-3.5 w-3.5" /></Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </div>
    </div>
  );
}
