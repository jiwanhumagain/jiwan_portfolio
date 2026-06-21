'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Rocket, Download, Users, Star } from 'lucide-react';
import { SectionHeader } from '@/components/site/section-header';

const METRICS = [
  { icon: Rocket, label: 'Projects Launched', value: 6, suffix: '+', color: 'text-blue-500 bg-blue-500/10' },
  { icon: Download, label: 'App Downloads', value: 5, suffix: 'K+', color: 'text-violet-500 bg-violet-500/10' },
  // { icon: Users, label: 'Happy Clients', value: 35, suffix: '+', color: 'text-emerald-500 bg-emerald-500/10' },
  // { icon: Star, label: 'Average Rating', value: 4.9, suffix: '', color: 'text-amber-500 bg-amber-500/10' },
];

function AnimatedCounter({ value, suffix, inView }: { value: number; suffix: string; inView: boolean }) {
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const isDecimal = value % 1 !== 0;
    const duration = 1400;
    const steps = 60;
    const increment = value / steps;
    let count = 0;
    const timer = setInterval(() => {
      count += increment;
      if (count >= value) {
        setDisplay(value);
        clearInterval(timer);
      } else {
        setDisplay(isDecimal ? Math.round(count * 10) / 10 : Math.floor(count));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [inView, value]);

  return <>{display}{suffix}</>;
}

export function Achievements() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" ref={ref}>
        <SectionHeader
          eyebrow="Impact"
          title={<>Numbers that <span className="gradient-text">tell the story</span></>}
          description="Real metrics behind the products shipped and the people served."
        />
        <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-2">
          {METRICS.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.07 }}
              className="rounded-2xl glass p-6 text-center group hover:shadow-lg transition-all duration-300"
            >
              <div className={`mx-auto flex h-12 w-12 items-center justify-center rounded-2xl ${m.color}`}>
                <m.icon className="h-5 w-5" />
              </div>
              <p className="mt-4 font-display text-3xl font-bold sm:text-4xl gradient-text">
                <AnimatedCounter value={m.value} suffix={m.suffix} inView={inView} />
              </p>
              <p className="mt-1 text-xs font-medium text-muted-foreground">{m.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
