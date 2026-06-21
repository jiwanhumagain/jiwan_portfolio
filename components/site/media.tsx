'use client';

import { motion } from 'framer-motion';
import { Mic, Newspaper, Podcast, Video } from 'lucide-react';
import { SectionHeader } from '@/components/site/section-header';

const ITEMS = [
  { icon: Mic, title: 'Scaling Flutter to Production', venue: 'Flutter Forward Meetup', year: '2024', type: 'Talk' },
  { icon: Podcast, title: 'From Freelance to Studio Founder', venue: 'The Builder Podcast', year: '2024', type: 'Podcast' },
  { icon: Video, title: 'Building SaaS with Next.js & Supabase', venue: 'DevYouTube Live', year: '2023', type: 'Interview' },
  { icon: Newspaper, title: 'The State of Cross-Platform in 2024', venue: 'Mobile Dev Weekly', year: '2023', type: 'Article' },
];

export function Media() {
  return (
    <section id="media" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Media & Speaking" title={<>Talks, interviews, <span className="gradient-text">and writing</span></>} description="Sharing what I've learned with the wider engineering community." />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ITEMS.map((item, i) => (
            <motion.div key={item.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }} whileHover={{ y: -4, transition: { duration: 0.2 } }} className="rounded-2xl glass p-5 cursor-default">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary"><item.icon className="h-5 w-5" /></div>
              <span className="mt-3 inline-block text-xs font-semibold uppercase tracking-wider text-muted-foreground">{item.type} · {item.year}</span>
              <h3 className="mt-1 font-display text-sm font-bold leading-snug">{item.title}</h3>
              <p className="mt-1 text-xs text-muted-foreground">{item.venue}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
