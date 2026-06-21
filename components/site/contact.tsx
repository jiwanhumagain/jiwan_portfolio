'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, MapPin, MessageCircle } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { SectionHeader } from '@/components/site/section-header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

const PROJECT_TYPES = ['Mobile App', 'Website', 'SaaS Product', 'SEO', 'UI/UX', 'Consulting', 'Other'];
const BUDGETS = ['< $5,000', '$5k – $15k', '$15k – $50k', '$50k+', 'Not sure yet'];

const CONTACT_INFO = [
  { icon: Mail, label: 'Email', value: 'hello@humainstudios.com', href: 'mailto:hello@humainstudios.com' },
  { icon: MessageCircle, label: 'WhatsApp', value: '+977 980-000-0000', href: 'https://wa.me/977980000000' },
  { icon: MapPin, label: 'Location', value: 'Kathmandu, Nepal', href: null },
];

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '', budget: '', project_type: '', message: '' });
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setLoading(true);
    const { error } = await supabase.from('contact_messages').insert(form);
    setLoading(false);
    if (error) {
      toast({ title: 'Error sending message', description: error.message, variant: 'destructive' });
      return;
    }
    toast({ title: 'Message sent!', description: "Thanks — I'll reply within 24 hours." });
    setForm({ name: '', email: '', phone: '', company: '', budget: '', project_type: '', message: '' });
  };

  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          {/* Left: info */}
          <div>
            <SectionHeader
              align="left"
              eyebrow="Contact"
              title={<>Let's <span className="gradient-text">work together</span></>}
              description="Have a project in mind? I'd love to hear about it. Tell me what you're building and I'll be in touch within a business day."
            />
            <div className="mt-8 space-y-4">
              {CONTACT_INFO.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">{label}</p>
                    {href ? (
                      <a href={href} className="text-sm font-medium hover:text-primary transition-colors">{value}</a>
                    ) : (
                      <p className="text-sm font-medium">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl glass p-6 sm:p-8"
          >
            <form onSubmit={submit} className="grid gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="c_name">Full Name *</Label>
                  <Input id="c_name" value={form.name} onChange={(e) => set('name', e.target.value)} required />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="c_email">Email *</Label>
                  <Input id="c_email" type="email" value={form.email} onChange={(e) => set('email', e.target.value)} required />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="c_phone">Phone</Label>
                  <Input id="c_phone" value={form.phone} onChange={(e) => set('phone', e.target.value)} />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="c_company">Company</Label>
                  <Input id="c_company" value={form.company} onChange={(e) => set('company', e.target.value)} />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label>Project Type</Label>
                  <Select value={form.project_type} onValueChange={(v) => set('project_type', v)}>
                    <SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger>
                    <SelectContent>{PROJECT_TYPES.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label>Budget Range</Label>
                  <Select value={form.budget} onValueChange={(v) => set('budget', v)}>
                    <SelectTrigger><SelectValue placeholder="Select budget" /></SelectTrigger>
                    <SelectContent>{BUDGETS.map((b) => <SelectItem key={b} value={b}>{b}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="c_message">Message *</Label>
                <Textarea id="c_message" rows={4} value={form.message} onChange={(e) => set('message', e.target.value)} required placeholder="Tell me about your project..." />
              </div>
              <Button type="submit" size="lg" disabled={loading} className="gradient-primary text-white border-0 shadow-md hover:opacity-90 group">
                {loading ? 'Sending...' : 'Send Message'}
                <Send className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
