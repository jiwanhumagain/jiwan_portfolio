'use client';

import { motion } from 'framer-motion';
import { SectionHeader } from '@/components/site/section-header';

const GROUPS = [
  { title: 'Frontend', items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Vite'] },
  { title: 'Mobile', items: ['Flutter', 'Dart', 'Riverpod', 'Firebase', 'RevenueCat', 'Codemagic'] },
  { title: 'Backend', items: ['Node.js', 'NestJS', 'Express', 'GraphQL', 'tRPC', 'REST APIs'] },
  { title: 'Database', items: ['PostgreSQL', 'Supabase', 'MySQL', 'Firebase', 'Prisma', 'Drizzle'] },
  { title: 'DevOps', items: ['Docker', 'Linux', 'Nginx', 'GitHub Actions', 'CI/CD', 'Cloudflare'] },
  { title: 'Cloud', items: ['AWS', 'Vercel', 'Netlify', 'Railway', 'Fly.io', 'Cloudflare Workers'] },
];

const CATEGORY_COLORS: Record<string, string> = {
  Frontend: 'text-blue-500 bg-blue-500/10 border-blue-500/30',
  Mobile: 'text-cyan-500 bg-cyan-500/10 border-cyan-500/30',
  Backend: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/30',
  Database: 'text-orange-500 bg-orange-500/10 border-orange-500/30',
  DevOps: 'text-violet-500 bg-violet-500/10 border-violet-500/30',
  Cloud: 'text-sky-500 bg-sky-500/10 border-sky-500/30',
};

export function TechStack() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Tech Stack"
          title={<>The tools I <span className="gradient-text">reach for</span></>}
          description="An interactive map of technologies powering the work — grouped by domain."
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {GROUPS.map((group, gi) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: gi * 0.06 }}
              className="rounded-2xl glass p-5"
            >
              <span className={`inline-block rounded-lg border px-3 py-1 text-xs font-bold uppercase tracking-wider ${CATEGORY_COLORS[group.title] ?? 'text-primary bg-primary/10 border-primary/20'}`}>
                {group.title}
              </span>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <motion.span
                    key={item}
                    whileHover={{ y: -2, scale: 1.05 }}
                    transition={{ duration: 0.15 }}
                    className="cursor-default rounded-lg border border-border/60 bg-background/60 px-3 py-1.5 text-sm font-medium transition-colors hover:border-primary/40 hover:text-primary"
                  >
                    {item}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
