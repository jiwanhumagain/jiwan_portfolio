import type { Metadata } from 'next';
import { getSkills } from '@/lib/queries';
import { Skills } from '@/components/site/skills';

export const metadata: Metadata = {
  title: 'Skills',
  description: 'Technical skills and expertise of Jiwan Humagain across mobile, web, backend, and DevOps.',
};
export const revalidate = 60;

export default async function SkillsPage() {
  const skills = await getSkills();
  return (
    <div className="pt-28">
      <section className="py-16 relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,hsl(var(--primary)/0.12),transparent)]" />
        <div className="absolute inset-0 -z-10 bg-grid mask-fade-b opacity-30" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full border border-primary/30 bg-primary/8 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-primary">Skills</span>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            A full-stack toolkit, <span className="gradient-text">end to end</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
            From mobile apps to cloud infrastructure — the technologies I reach for every day.
          </p>
        </div>
      </section>
      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Skills data={skills} />
        </div>
      </section>
    </div>
  );
}
