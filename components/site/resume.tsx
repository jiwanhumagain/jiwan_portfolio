'use client';

import { motion } from 'framer-motion';
import { Download, Briefcase, GraduationCap, Award } from 'lucide-react';
import { SectionHeader } from '@/components/site/section-header';
import { Button } from '@/components/ui/button';

const EXP = [
  { role: 'Founder & Lead Engineer', org: 'Humain Studios', period: 'Present' },
  { role: 'Flutter Developer', org: 'Freelance', period: '2021–2023' },
  { role: 'Full Stack Developer', org: 'Remote', period: '2019–2021' },
];
const EDU = [{ role: 'B.Sc. Computer Science', org: 'Tribhuvan University', period: '2015–2019' }];
const CERTS = ['Google Associate Flutter Developer', 'Meta Front-End Professional', 'Supabase Founding Builder'];

export function Resume() {
  return (
    <section id="resume" className="py-20 sm:py-28 relative">
      <div className="absolute inset-0 -z-10 bg-muted/20" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Resume" title={<>The full <span className="gradient-text">picture</span></>} description="A snapshot of experience, education, and certifications." />
        <div className="mt-6 flex justify-center">
          <Button asChild size="lg" className="gradient-primary text-white border-0 shadow-md">
            <a href="#" download><Download className="mr-2 h-4 w-4" /> Download PDF Resume</a>
          </Button>
        </div>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          <Block icon={Briefcase} title="Experience" items={EXP} />
          <Block icon={GraduationCap} title="Education" items={EDU} />
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45 }} className="rounded-2xl glass p-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary"><Award className="h-5 w-5" /></div>
            <h3 className="mt-3 font-display text-base font-bold">Certifications</h3>
            <ul className="mt-3 space-y-2">
              {CERTS.map((c) => (
                <li key={c} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full gradient-primary" />{c}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Block({ icon: Icon, title, items }: { icon: typeof Briefcase; title: string; items: { role: string; org: string; period: string }[] }) {
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45 }} className="rounded-2xl glass p-6">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary"><Icon className="h-5 w-5" /></div>
      <h3 className="mt-3 font-display text-base font-bold">{title}</h3>
      <ul className="mt-3 space-y-4">
        {items.map((item) => (
          <li key={item.role} className="border-l-2 border-primary/30 pl-4">
            <div className="flex items-start justify-between gap-2">
              <p className="text-sm font-semibold">{item.role}</p>
              <span className="text-xs text-muted-foreground shrink-0">{item.period}</span>
            </div>
            <p className="text-xs text-muted-foreground">{item.org}</p>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
