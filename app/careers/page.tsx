import type { Metadata } from 'next';
import { getJobs } from '@/lib/queries';
import { Careers } from '@/components/site/careers';

export const metadata: Metadata = {
  title: 'Careers',
  description: 'Open positions and opportunities at Humain Studios.',
};
export const revalidate = 60;

export default async function CareersPage() {
  const jobs = await getJobs();
  return (
    <div className="pt-28">
      <section className="py-16 relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,hsl(var(--primary)/0.12),transparent)]" />
        <div className="absolute inset-0 -z-10 bg-grid mask-fade-b opacity-30" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full border border-primary/30 bg-primary/8 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-primary">Careers</span>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">Join <span className="gradient-text">Humain Studios</span></h1>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground">We're building ambitious products. Come build with us — remote-first, equity-backed, learning-obsessed.</p>
        </div>
      </section>
      <Careers data={jobs} />
    </div>
  );
}
