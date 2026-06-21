'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Smartphone, Globe, Layers, TrendingUp, PenTool, Compass, Server, Zap, type LucideIcon } from 'lucide-react';
import type { Service } from '@/lib/types';
import { SectionHeader } from '@/components/site/section-header';
import { Button } from '@/components/ui/button';

const ICON_MAP: Record<string, LucideIcon> = {
  smartphone: Smartphone,
  globe: Globe,
  layers: Layers,
  'trending-up': TrendingUp,
  'pen-tool': PenTool,
  compass: Compass,
  server: Server,
  zap: Zap,
};

// Fallback colors per index
const GRADIENT_CLASSES = [
  'from-blue-500/10 to-cyan-500/10 group-hover:from-blue-500/20 group-hover:to-cyan-500/20',
  'from-violet-500/10 to-purple-500/10 group-hover:from-violet-500/20 group-hover:to-purple-500/20',
  'from-emerald-500/10 to-teal-500/10 group-hover:from-emerald-500/20 group-hover:to-teal-500/20',
  'from-orange-500/10 to-amber-500/10 group-hover:from-orange-500/20 group-hover:to-amber-500/20',
  'from-rose-500/10 to-pink-500/10 group-hover:from-rose-500/20 group-hover:to-pink-500/20',
  'from-indigo-500/10 to-blue-500/10 group-hover:from-indigo-500/20 group-hover:to-blue-500/20',
];

const ICON_COLORS = ['text-blue-500', 'text-violet-500', 'text-emerald-500', 'text-orange-500', 'text-rose-500', 'text-indigo-500'];

export function Services({ data }: { data: Service[] }) {
  return (
    <section id="services" className="py-20 sm:py-28 relative">
      <div className="absolute inset-0 -z-10 bg-muted/20" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Services"
          title={<>What I can <span className="gradient-text">help you build</span></>}
          description="End-to-end software engineering — from the first wireframe to production launch and beyond."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.map((service, i) => {
            const Icon = ICON_MAP[service.icon ?? ''] ?? Compass;
            const gradientClass = GRADIENT_CLASSES[i % GRADIENT_CLASSES.length];
            const iconColor = ICON_COLORS[i % ICON_COLORS.length];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className={`group relative overflow-hidden rounded-2xl glass p-6 cursor-default transition-all duration-300`}
              >
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${gradientClass} transition-all duration-300`} />
                <div className="relative">
                  <div className={`flex h-11 w-11 items-center justify-center rounded-xl bg-background/60 ${iconColor} ring-1 ring-border/60`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold">{service.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{service.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mt-10 text-center"
        >
          <Button asChild variant="outline" size="lg" className="glass border-border/60 group">
            <Link href="/services">
              View All Services
              <ArrowRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
