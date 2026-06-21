'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function CTA() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="relative overflow-hidden rounded-3xl gradient-primary p-1 shadow-2xl shadow-primary/30"
        >
          <div className="relative overflow-hidden rounded-[calc(1.5rem-4px)] bg-background/95 p-10 sm:p-14 text-center">
            {/* Background effect */}
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,hsl(var(--primary)/0.1),transparent)]" />
            <div className="absolute left-[10%] top-[20%] h-40 w-40 rounded-full bg-primary/10 blur-[60px]" />
            <div className="absolute right-[10%] bottom-[10%] h-40 w-40 rounded-full bg-secondary/10 blur-[60px]" />

            <div className="relative">
              <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-semibold text-primary mb-6">
                <Sparkles className="h-3.5 w-3.5" />
                Ready to build something great?
              </div>

              <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                Let's Build Something{' '}
                <span className="gradient-text">Amazing Together</span>
              </h2>

              <p className="mx-auto mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">
                Whether you need a mobile app, web platform, or SaaS product — I bring the technical
                skill and product thinking to help you ship.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Button asChild size="lg" className="h-12 px-8 gradient-primary text-white border-0 shadow-lg hover:opacity-90 transition-opacity group">
                  <Link href="/contact">
                    Start a Project
                    <ArrowRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="h-12 px-8 glass border-border/60 hover:border-primary/40">
                  <a href="mailto:hello@humainstudios.com">Schedule a Call</a>
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
