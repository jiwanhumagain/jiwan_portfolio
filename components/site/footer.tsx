'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Github, Linkedin, Twitter, Mail, MessageCircle, ArrowRight, Facebook, Instagram } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/lib/supabase';

const LINKS = [
  { heading: 'Pages', items: [{ label: 'Home', href: '/' }, { label: 'About', href: '/about' }, { label: 'Projects', href: '/projects' }, { label: 'Services', href: '/services' }, { label: 'Blog', href: '/blog' }] },
  { heading: 'More', items: [{ label: 'Skills', href: '/skills' }, { label: 'Experience', href: '/about#experience' }, { label: 'Testimonials', href: '/#testimonials' }, { label: 'Careers', href: '/careers' }, { label: 'Contact', href: '/contact' }] },
];

const SOCIALS = [
  { icon: Github, href: 'https://github.com', label: 'GitHub' },
  { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
  { icon: Twitter, href: 'https://x.com', label: 'X' },
  { icon: Facebook, href: 'https://facebook.com', label: 'Facebook' },
  { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
  { icon: Mail, href: 'mailto:hello@humainstudios.com', label: 'Email' },
];

export function Footer() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const subscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    const { error } = await supabase.from('contact_messages').insert({
      name: 'Newsletter Subscriber', email, message: 'Newsletter subscription request', project_type: 'Newsletter',
    });
    setLoading(false);
    if (error) { toast({ title: 'Failed', description: error.message, variant: 'destructive' }); return; }
    toast({ title: 'Subscribed!', description: "You're on the list." });
    setEmail('');
  };

  return (
    <footer className="border-t border-border/50 bg-muted/10">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr_1fr_1.4fr]">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2.5 font-display text-base font-bold">
              <div className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-lg gradient-primary text-white text-sm font-bold">J</div>
              Jiwan Humagain
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Software engineer and founder of Humain Studios. Building mobile apps, web platforms, and SaaS products from Nepal.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              {SOCIALS.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                  className="grid h-8 w-8 place-items-center rounded-full glass text-muted-foreground transition-all hover:scale-110 hover:text-primary">
                  <s.icon className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {LINKS.map((col) => (
            <div key={col.heading}>
              <h4 className="text-sm font-bold text-foreground">{col.heading}</h4>
              <ul className="mt-4 space-y-2.5">
                {col.items.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter */}
          <div>
            <h4 className="text-sm font-bold text-foreground">Newsletter</h4>
            <p className="mt-3 text-sm text-muted-foreground">Get occasional updates on new projects, articles, and opportunities.</p>
            <form onSubmit={subscribe} className="mt-4 flex gap-2">
              <Input type="email" placeholder="your@email.com" value={email} onChange={(e) => setEmail(e.target.value)} required className="h-9 text-sm" />
              <Button type="submit" size="sm" disabled={loading} className="h-9 w-9 p-0 gradient-primary text-white border-0 shrink-0" aria-label="Subscribe">
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </form>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-border/50 pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Jiwan Humagain. All rights reserved.</p>
          <p>Designed &amp; built by <span className="text-primary">Humain Studios</span></p>
        </div>
      </div>
    </footer>
  );
}
