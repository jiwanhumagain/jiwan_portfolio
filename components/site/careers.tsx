'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Briefcase, Clock, CheckCircle2, ChevronDown, ChevronUp, Loader2 } from 'lucide-react';
import type { Job } from '@/lib/types';
import { supabase } from '@/lib/supabase';
import { SectionHeader } from '@/components/site/section-header';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

export function Careers({ data }: { data: Job[] }) {
  return (
    <section id="careers" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Careers"
          title={<>Join <span className="gradient-text">Humain Studios</span></>}
          description="Open roles, internships, and remote opportunities. We move fast, learn constantly, and build things that matter."
        />
        <div className="mx-auto mt-12 max-w-3xl space-y-3">
          {data.map((job, i) => <JobCard key={job.id} job={job} index={i} />)}
          {data.length === 0 && (
            <div className="rounded-2xl glass p-8 text-center">
              <p className="text-muted-foreground text-sm">No open positions right now, but we're always interested in talented people.</p>
              <Button asChild className="mt-4 gradient-primary text-white border-0">
                <a href="mailto:hello@humainstudios.com">Send Your Resume</a>
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function JobCard({ job, index }: { job: Job; index: number }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="rounded-2xl glass overflow-hidden"
    >
      <div className="flex items-start justify-between gap-4 p-5 cursor-pointer" onClick={() => setExpanded((v) => !v)}>
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-display text-base font-bold">{job.title}</h3>
            <span className="rounded-md bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary">{job.type}</span>
          </div>
          <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
            {job.department && <span className="flex items-center gap-1"><Briefcase className="h-3 w-3" />{job.department}</span>}
            {job.location && <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{job.location}</span>}
            {job.salary && <span>{job.salary}</span>}
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <ApplyDialog job={job} />
          <button className="text-muted-foreground hover:text-foreground transition-colors">
            {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {expanded && (
        <div className="border-t border-border bg-muted/20 p-5">
          <p className="text-sm text-muted-foreground">{job.description}</p>
          {job.requirements.length > 0 && (
            <div className="mt-4">
              <p className="text-xs font-bold uppercase tracking-wide mb-2">Requirements</p>
              <ul className="space-y-1.5">
                {job.requirements.map((r) => (
                  <li key={r} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="h-3.5 w-3.5 mt-0.5 shrink-0 text-chart-4" />{r}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {job.benefits.length > 0 && (
            <div className="mt-4">
              <p className="text-xs font-bold uppercase tracking-wide mb-2">Benefits</p>
              <div className="flex flex-wrap gap-1.5">
                {job.benefits.map((b) => <span key={b} className="rounded-md bg-chart-4/10 text-chart-4 px-2.5 py-1 text-xs font-medium">{b}</span>)}
              </div>
            </div>
          )}
        </div>
      )}
    </motion.div>
  );
}

function ApplyDialog({ job }: { job: Job }) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', cover_letter: '', resume_url: '' });
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.from('job_applications').insert({ ...form, job_id: job.id });
    setLoading(false);
    if (error) { toast({ title: 'Error', description: error.message, variant: 'destructive' }); return; }
    toast({ title: 'Application submitted!', description: "We'll review and be in touch." });
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" className="h-8 gradient-primary text-white border-0 text-xs">Apply</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Apply for {job.title}</DialogTitle>
          <DialogDescription>{job.department} · {job.location}</DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="grid gap-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <div><Label>Full Name *</Label><Input value={form.name} onChange={(e) => set('name', e.target.value)} required /></div>
            <div><Label>Email *</Label><Input type="email" value={form.email} onChange={(e) => set('email', e.target.value)} required /></div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div><Label>Phone</Label><Input value={form.phone} onChange={(e) => set('phone', e.target.value)} /></div>
            <div><Label>Resume URL</Label><Input value={form.resume_url} onChange={(e) => set('resume_url', e.target.value)} placeholder="https://..." /></div>
          </div>
          <div><Label>Cover Letter</Label><Textarea rows={4} value={form.cover_letter} onChange={(e) => set('cover_letter', e.target.value)} /></div>
          <Button type="submit" disabled={loading} className="gradient-primary text-white border-0">
            {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
            Submit Application
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
