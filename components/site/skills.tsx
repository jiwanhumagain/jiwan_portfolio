'use client';

import { motion } from 'framer-motion';
import type { Skill } from '@/lib/types';
import { SectionHeader } from '@/components/site/section-header';

const CATEGORY_COLORS: Record<string, string> = {
  Frontend: 'text-blue-500 bg-blue-500/10 border-blue-500/20',
  Mobile: 'text-cyan-500 bg-cyan-500/10 border-cyan-500/20',
  Backend: 'text-green-500 bg-green-500/10 border-green-500/20',
  Database: 'text-orange-500 bg-orange-500/10 border-orange-500/20',
  DevOps: 'text-violet-500 bg-violet-500/10 border-violet-500/20',
  Cloud: 'text-sky-500 bg-sky-500/10 border-sky-500/20',
};

const BAR_COLORS: Record<string, string> = {
  Frontend: 'from-blue-500 to-cyan-500',
  Mobile: 'from-cyan-500 to-teal-500',
  Backend: 'from-green-500 to-emerald-500',
  Database: 'from-orange-500 to-amber-500',
  DevOps: 'from-violet-500 to-purple-500',
  Cloud: 'from-sky-500 to-blue-500',
};

export function Skills({ data }: { data: Skill[] }) {
  // Group by category
  const groups = data.reduce<Record<string, Skill[]>>((acc, skill) => {
    if (!acc[skill.category]) acc[skill.category] = [];
    acc[skill.category].push(skill);
    return acc;
  }, {});

  return (
    <section id="skills" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Skills"
          title={<>A full-stack toolkit, <span className="gradient-text">end to end</span></>}
          description="From pixel-perfect mobile UIs to scalable backend systems and the infrastructure that runs them."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Object.entries(groups).map(([category, skills], gi) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: gi * 0.07 }}
              className="rounded-2xl glass p-5"
            >
              <span className={`inline-block rounded-lg border px-3 py-1 text-xs font-bold uppercase tracking-wider ${CATEGORY_COLORS[category] ?? 'text-primary bg-primary/10 border-primary/20'}`}>
                {category}
              </span>
              <div className="mt-4 space-y-3">
                {skills.map((skill, si) => (
                  <motion.div
                    key={skill.id}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: gi * 0.07 + si * 0.06 + 0.2 }}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium">{skill.name}</span>
                      <span className="text-xs text-muted-foreground">{skill.proficiency}%</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.proficiency}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: gi * 0.07 + si * 0.06 + 0.3, ease: 'easeOut' }}
                        className={`h-full rounded-full bg-gradient-to-r ${BAR_COLORS[category] ?? 'from-primary to-secondary'}`}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
