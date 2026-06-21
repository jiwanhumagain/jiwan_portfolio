'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import type { Testimonial } from '@/lib/types';
import { SectionHeader } from '@/components/site/section-header';

export function Testimonials({ data }: { data: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  if (!data.length) return null;
  const active = data[index];
  const prev = () => setIndex((i) => (i - 1 + data.length) % data.length);
  const next = () => setIndex((i) => (i + 1) % data.length);

  return (
    <section className="py-20 sm:py-28 relative">
      <div className="absolute inset-0 -z-10 bg-muted/20" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Testimonials"
          title={<>What clients <span className="gradient-text">say about me</span></>}
          description="Kind words from founders and teams I've had the pleasure of working with."
        />

        <div className="relative mx-auto mt-12 max-w-3xl">
          {/* Cards stack effect */}
          <div className="relative">
            <div className="absolute inset-0 translate-y-2 rounded-2xl glass opacity-40 scale-[0.97]" />
            <div className="absolute inset-0 translate-y-1 rounded-2xl glass opacity-60 scale-[0.98]" />

            <div className="relative rounded-2xl glass p-8 sm:p-10">
              <Quote className="absolute right-6 top-6 h-16 w-16 text-primary/5" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex gap-1">
                    {Array.from({ length: active.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <blockquote className="mt-4 text-lg leading-relaxed text-foreground/90 sm:text-xl">
                    "{active.review}"
                  </blockquote>
                  <div className="mt-6 flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full gradient-primary text-white text-sm font-bold shadow-md">
                      {active.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-display text-sm font-bold">{active.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {[active.position, active.company].filter(Boolean).join(' · ')}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Controls */}
          {data.length > 1 && (
            <div className="mt-6 flex items-center justify-center gap-3">
              <button onClick={prev} aria-label="Previous"
                className="grid h-9 w-9 place-items-center rounded-full glass transition-all hover:scale-105 hover:border-primary/40">
                <ChevronLeft className="h-4 w-4" />
              </button>
              <div className="flex gap-2">
                {data.map((_, i) => (
                  <button key={i} onClick={() => setIndex(i)} aria-label={`Testimonial ${i + 1}`}
                    className={`rounded-full transition-all duration-300 ${i === index ? 'w-6 h-1.5 gradient-primary' : 'w-1.5 h-1.5 bg-muted-foreground/30'}`}
                  />
                ))}
              </div>
              <button onClick={next} aria-label="Next"
                className="grid h-9 w-9 place-items-center rounded-full glass transition-all hover:scale-105 hover:border-primary/40">
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
