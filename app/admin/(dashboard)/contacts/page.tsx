'use client';

import { useState, useEffect } from 'react';
import { Mail, Eye, EyeOff, Download } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';
import type { ContactMessage } from '@/lib/types';

export default function AdminContactsPage() {
  const [items, setItems] = useState<ContactMessage[]>([]);
  const [filter, setFilter] = useState<'all' | 'unread' | 'read'>('all');
  const [expanded, setExpanded] = useState<string | null>(null);
  const { toast } = useToast();

  const fetch = async () => {
    const { data } = await supabase.from('contact_messages').select('*').order('created_at', { ascending: false });
    setItems((data as ContactMessage[]) ?? []);
  };
  useEffect(() => { fetch(); }, []);

  const markRead = async (id: string, read: boolean) => {
    await supabase.from('contact_messages').update({ read }).eq('id', id);
    fetch();
  };

  const exportCSV = () => {
    const headers = ['Name', 'Email', 'Company', 'Project Type', 'Budget', 'Message', 'Date'];
    const rows = items.map((m) => [m.name, m.email, m.company ?? '', m.project_type ?? '', m.budget ?? '', m.message.replace(/,/g, ' '), format(new Date(m.created_at), 'yyyy-MM-dd')]);
    const csv = [headers, ...rows].map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'contacts.csv'; a.click();
  };

  const filtered = filter === 'all' ? items : filter === 'unread' ? items.filter((m) => !m.read) : items.filter((m) => m.read);
  const unreadCount = items.filter((m) => !m.read).length;

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold">Contact Messages</h2>
          <p className="text-sm text-muted-foreground">{unreadCount} unread · {items.length} total</p>
        </div>
        <Button variant="outline" size="sm" onClick={exportCSV}><Download className="mr-1 h-3.5 w-3.5" /> Export CSV</Button>
      </div>

      <div className="mb-4 flex gap-2">
        {(['all', 'unread', 'read'] as const).map((f) => (
          <button key={f} onClick={() => setFilter(f)}
            className={`rounded-full px-3.5 py-1 text-xs font-medium capitalize transition-all ${filter === f ? 'gradient-primary text-white' : 'glass text-muted-foreground hover:text-foreground'}`}>
            {f}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.map((msg) => (
          <div key={msg.id} className={`rounded-2xl glass overflow-hidden transition-all ${!msg.read ? 'border-l-2 border-primary' : ''}`}>
            <div className="flex items-start justify-between gap-4 p-4 cursor-pointer" onClick={() => setExpanded(expanded === msg.id ? null : msg.id)}>
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full gradient-primary text-white text-sm font-bold">
                  {msg.name.charAt(0)}
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-semibold text-sm">{msg.name}</p>
                    {msg.company && <span className="text-xs text-muted-foreground">{msg.company}</span>}
                    {msg.budget && <span className="rounded-md bg-primary/10 text-primary px-1.5 py-0.5 text-xs font-medium">{msg.budget}</span>}
                    {msg.project_type && <span className="text-xs text-muted-foreground">{msg.project_type}</span>}
                  </div>
                  <a href={`mailto:${msg.email}`} className="text-xs text-primary hover:underline">{msg.email}</a>
                  <p className="text-xs text-muted-foreground mt-0.5 truncate">{msg.message}</p>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                <span className="text-xs text-muted-foreground hidden sm:block">{format(new Date(msg.created_at), 'MMM d')}</span>
                <button onClick={(e) => { e.stopPropagation(); markRead(msg.id, !msg.read); }}
                  className="grid h-7 w-7 place-items-center rounded-full glass hover:bg-accent transition-colors" title={msg.read ? 'Mark unread' : 'Mark read'}>
                  {msg.read ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5 text-primary" />}
                </button>
              </div>
            </div>
            {expanded === msg.id && (
              <div className="border-t border-border bg-muted/20 px-4 py-3">
                <p className="text-sm leading-relaxed text-foreground/80">{msg.message}</p>
                <div className="mt-3 flex gap-2">
                  <a href={`mailto:${msg.email}`} className="inline-flex items-center gap-1.5 rounded-lg gradient-primary px-3 py-1.5 text-xs font-semibold text-white hover:opacity-90">
                    <Mail className="h-3.5 w-3.5" /> Reply
                  </a>
                </div>
              </div>
            )}
          </div>
        ))}
        {filtered.length === 0 && <div className="py-12 text-center text-sm text-muted-foreground">No messages.</div>}
      </div>
    </div>
  );
}
