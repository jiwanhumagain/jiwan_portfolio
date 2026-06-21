'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Github, ArrowRight } from 'lucide-react';
import type { Project } from '@/lib/types';
import { SectionHeader } from '@/components/site/section-header';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

// const FILTERS = ['All', 'Mobile', 'Web', 'SaaS'];
const FILTERS = [ 'Mobile'];


export function Projects({ data }: { data: Project[] }) {
  const [filter, setFilter] = useState('All');
  const filtered = filter === 'All' ? data : data.filter((p) => p.category === filter);

  return (
    <section id="work" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Featured Work"
          title={<>Products shipped, <span className="gradient-text">problems solved</span></>}
          description="A curated selection of projects across mobile, web, and SaaS — each one built for real users and real impact."
        />

        {/* Filter chips */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-2"
        >
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                'rounded-full px-5 py-1.5 text-sm font-medium transition-all duration-200',
                filter === f
                  ? 'gradient-primary text-white shadow-md shadow-primary/20'
                  : 'glass text-muted-foreground hover:text-foreground hover:border-primary/30',
              )}
            >
              {f}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <motion.div layout className="mt-10 grid gap-5 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3, delay: i * 0.04 }}
                className="group relative overflow-hidden rounded-2xl glass transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10"
              >
                {/* Image */}
                <div className="relative aspect-video overflow-hidden">
                  {project.image_url && (
                    <img
                      src={project.image_url}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
                  <div className="absolute left-3 top-3 flex gap-1.5">
                    <span className="rounded-lg bg-background/80 px-2.5 py-1 text-xs font-semibold backdrop-blur">
                      {project.category}
                    </span>
                    {project.featured && (
                      <span className="rounded-lg bg-primary/90 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur">
                        Featured
                      </span>
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="font-display text-lg font-bold">{project.title}</h3>
                  <p className="mt-1.5 line-clamp-2 text-sm text-muted-foreground">{project.description}</p>

                  {/* Tech stack */}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span key={tech} className="rounded-md border border-border/60 bg-muted/40 px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Results */}
                  {project.results && (
                    <p className="mt-3 text-xs font-medium text-chart-4">{project.results}</p>
                  )}

                  {/* Actions */}
                  <div className="mt-4 flex items-center gap-2">
                    {project.live_url && (
                      <a href={project.live_url} target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg gradient-primary px-3.5 py-1.5 text-xs font-semibold text-white hover:opacity-90 transition-opacity"
                      >
                        Live Demo <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                    {project.github_url && (
                      <a href={project.github_url} target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg glass border-border/60 px-3.5 py-1.5 text-xs font-semibold hover:border-primary/40 transition-colors"
                      >
                        <Github className="h-3 w-3" /> Code
                      </a>
                    )}
                    <Link href={`/projects/${project.slug}`}
                      className="ml-auto text-xs font-semibold text-primary hover:underline underline-offset-4"
                    >
                      Case Study →
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* View all */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mt-10 text-center"
        >
          <Button asChild variant="outline" size="lg" className="glass border-border/60 group">
            <Link href="/projects">
              View All Projects
              <ArrowRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
