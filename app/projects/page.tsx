import type { Metadata } from 'next';
import { getProjects } from '@/lib/queries';
import { ProjectsGrid } from './projects-grid';

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Portfolio of mobile apps, web applications, and SaaS products built by Jiwan Humagain.',
};
export const revalidate = 60;

export default async function ProjectsPage() {
  const projects = await getProjects();
  return (
    <div className="pt-28">
      <section className="py-16 sm:py-20 relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,hsl(var(--primary)/0.12),transparent)]" />
        <div className="absolute inset-0 -z-10 bg-grid mask-fade-b opacity-30" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full border border-primary/30 bg-primary/8 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-primary">Projects</span>
            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
              Work that <span className="gradient-text">speaks for itself</span>
            </h1>
            <p className="mt-5 text-lg text-muted-foreground">
              {projects.length} projects across mobile, web, and SaaS — each one built to solve a real problem.
            </p>
          </div>
        </div>
      </section>
      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ProjectsGrid data={projects} />
        </div>
      </section>
    </div>
  );
}
