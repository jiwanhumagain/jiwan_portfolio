'use client';

import { motion } from 'framer-motion';
import type { Experience } from '@/lib/types';
import { SectionHeader } from '@/components/site/section-header';
import { cn } from '@/lib/utils';

export function Experience({ data }: { data: Experience[] }) {
  return (
    <section id="experience" className="py-20 sm:py-28 relative">
      <div className="absolute inset-0 -z-10 bg-muted/20" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Experience"
          title={<>Professional <span className="gradient-text">journey</span></>}
          description="The path from curious programmer to founder — building products across freelance, startups, and my own studio."
        />

        <div className="relative mx-auto mt-14 max-w-3xl">
          {/* Vertical line */}
          <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-primary/40 via-border to-transparent sm:left-1/2" />

          <div className="space-y-8">
            {data.map((exp, i) => {
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, x: isLeft ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: i * 0.06 }}
                  className={cn(
                    'relative pl-12 sm:w-[calc(50%-1.5rem)] sm:pl-0',
                    isLeft ? 'sm:pr-8' : 'sm:ml-[calc(50%+1.5rem)]',
                  )}
                >
                  {/* Dot */}
                  <span
                    className={cn(
                      'absolute top-3 flex h-7 w-7 items-center justify-center rounded-full gradient-primary text-white text-xs font-bold shadow-lg',
                      'left-0 sm:left-auto',
                      isLeft ? 'sm:-right-[calc(1.5rem+0.875rem)]' : 'sm:-left-[calc(1.5rem+0.875rem)]',
                    )}
                  >
                    {i + 1}
                  </span>

                  <div className="rounded-2xl glass p-5 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className={cn(
                        'rounded-full px-2.5 py-0.5 text-xs font-semibold',
                        exp.current ? 'bg-chart-4/15 text-chart-4' : 'bg-muted text-muted-foreground',
                      )}>
                        {exp.period}
                      </span>
                      {exp.current && (
                        <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-chart-4" />
                          Current
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2 font-display text-base font-bold">{exp.role}</h3>
                    <p className="text-sm font-medium text-primary">{exp.company}</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{exp.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
