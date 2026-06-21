import type { Metadata } from 'next';
import { Resume } from '@/components/site/resume';

export const metadata: Metadata = {
  title: 'Resume',
  description: "Jiwan Humagain's professional resume — experience, education, skills, and certifications.",
};

export default function ResumePage() {
  return (
    <div className="pt-28">
      <section className="py-16 relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,hsl(var(--primary)/0.12),transparent)]" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full border border-primary/30 bg-primary/8 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-primary">Resume</span>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">Professional <span className="gradient-text">Resume</span></h1>
        </div>
      </section>
      <Resume />
    </div>
  );
}
