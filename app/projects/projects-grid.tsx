'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Github, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import type { Project } from '@/lib/types';
import { cn } from '@/lib/utils';

const FILTERS = ['All', 'Mobile', 'Web', 'SaaS'];

export function ProjectsGrid({ data }: { data: Project[] }) {
  const [filter, setFilter] = useState('All');
  const filtered = filter === 'All' ? data : data.filter((p) => p.category === filter);

  return (
    <>
      <div className="flex flex-wrap items-center justify-center gap-2">
        {FILTERS.map((f) => (
          <button key={f} onClick={() => setFilter(f)}
            className={cn('rounded-full px-5 py-1.5 text-sm font-medium transition-all',
              filter === f ? 'gradient-primary text-white shadow-md shadow-primary/20' : 'glass text-muted-foreground hover:text-foreground')}>
            {f}
          </button>
        ))}
      </div>
      <motion.div layout className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((p, i) => (
            <motion.article key={p.id} layout
              initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, delay: i * 0.04 }}
              className="group overflow-hidden rounded-2xl glass transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10"
            >
              <div className="relative aspect-video overflow-hidden">
                {p.image_url && <img src={p.image_url} alt={p.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />}
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
                <div className="absolute left-3 top-3 flex gap-1.5">
                  <span className="rounded-lg bg-background/80 px-2.5 py-1 text-xs font-semibold backdrop-blur">{p.category}</span>
                  {p.featured && <span className="rounded-lg bg-primary/90 px-2.5 py-1 text-xs font-semibold text-white">Featured</span>}
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-display text-base font-bold">{p.title}</h3>
                <p className="mt-1.5 line-clamp-2 text-sm text-muted-foreground">{p.description}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {p.technologies.slice(0, 4).map((t) => (
                    <span key={t} className="rounded-md border border-border/60 bg-muted/40 px-2 py-0.5 text-[11px] font-medium text-muted-foreground">{t}</span>
                  ))}
                </div>
                {p.results && <p className="mt-2 text-xs font-medium text-chart-4">{p.results}</p>}
                <div className="mt-4 flex items-center gap-2">
                  {p.live_url && <a href={p.live_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-lg gradient-primary px-3 py-1.5 text-xs font-semibold text-white hover:opacity-90">Live <ArrowUpRight className="h-3 w-3" /></a>}
                  {p.github_url && <a href={p.github_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-lg glass px-3 py-1.5 text-xs font-semibold"><Github className="h-3 w-3" /> Code</a>}
                  <Link href={`/projects/${p.slug}`} className="ml-auto text-xs font-semibold text-primary hover:underline underline-offset-4">Case Study →</Link>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
