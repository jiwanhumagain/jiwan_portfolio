'use client';

import { motion } from 'framer-motion';
import { Star, GitFork, Download, Users } from 'lucide-react';
import { SectionHeader } from '@/components/site/section-header';
import { Button } from '@/components/ui/button';

const REPOS = [
  { name: 'flutter_starter', desc: 'Production-ready Flutter starter with Riverpod, theming, and CI baked in.', stars: 2400, forks: 320 },
  { name: 'next-saas-kit', desc: 'An opinionated SaaS boilerplate with auth, billing, and admin.', stars: 5100, forks: 880 },
  { name: 'supabase_rls_patterns', desc: 'Battle-tested RLS policy snippets for production apps.', stars: 1200, forks: 180 },
];

const STATS = [
  { icon: Star, label: 'GitHub Stars', value: '12K+', color: 'text-amber-500 bg-amber-500/10' },
  { icon: Download, label: 'Monthly Downloads', value: '180K', color: 'text-blue-500 bg-blue-500/10' },
  { icon: GitFork, label: 'Total Forks', value: '1.4K+', color: 'text-violet-500 bg-violet-500/10' },
  { icon: Users, label: 'Contributors', value: '210+', color: 'text-emerald-500 bg-emerald-500/10' },
];

export function OpenSource() {
  return (
    <section id="open-source" className="py-20 sm:py-28 relative">
      <div className="absolute inset-0 -z-10 bg-muted/20" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Open Source" title={<>Giving back to the <span className="gradient-text">community</span></>} description="Tools, starters, and packages built in the open — used by thousands of developers." />

        <div className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="rounded-2xl glass p-4 text-center">
              <div className={`mx-auto flex h-10 w-10 items-center justify-center rounded-xl ${s.color}`}><s.icon className="h-5 w-5" /></div>
              <p className="mt-3 font-display text-2xl font-bold gradient-text">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {REPOS.map((repo, i) => (
            <motion.div key={repo.name} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }} className="rounded-2xl glass p-5">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-sm font-bold text-primary">{repo.name}</h3>
                <div className="flex gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><Star className="h-3 w-3" />{repo.stars.toLocaleString()}</span>
                  <span className="flex items-center gap-1"><GitFork className="h-3 w-3" />{repo.forks}</span>
                </div>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{repo.desc}</p>
              <Button asChild variant="outline" size="sm" className="mt-4 w-full text-xs glass border-border/60 hover:border-primary/40">
                <a href="https://github.com" target="_blank" rel="noopener noreferrer">View on GitHub</a>
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
