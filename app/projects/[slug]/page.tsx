import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, Github } from 'lucide-react';
import { getProjectBySlug, getProjects } from '@/lib/queries';
import { Button } from '@/components/ui/button';

export const revalidate = 60;

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const project = await getProjectBySlug(params.slug);
  if (!project) return { title: 'Project Not Found' };
  return {
    title: project.title,
    description: project.description,
  };
}

export default async function ProjectDetailPage({ params }: { params: { slug: string } }) {
  const project = await getProjectBySlug(params.slug);
  if (!project) notFound();

  return (
    <div className="pt-28 pb-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Back */}
        <Button asChild variant="ghost" size="sm" className="mb-6 -ml-2 text-muted-foreground hover:text-foreground">
          <Link href="/projects"><ArrowLeft className="mr-1 h-3.5 w-3.5" /> All Projects</Link>
        </Button>

        {/* Header */}
        <div className="relative overflow-hidden rounded-3xl">
          {project.image_url && (
            <img src={project.image_url} alt={project.title} className="w-full aspect-video object-cover" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
          <div className="absolute left-6 bottom-6 flex gap-2">
            <span className="rounded-lg bg-background/80 px-3 py-1 text-xs font-semibold backdrop-blur">{project.category}</span>
            {project.featured && <span className="rounded-lg bg-primary/90 px-3 py-1 text-xs font-semibold text-white">Featured</span>}
          </div>
        </div>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_280px]">
          {/* Main */}
          <div>
            <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">{project.title}</h1>
            <p className="mt-4 text-lg text-muted-foreground">{project.description}</p>

            {project.problem_solved && (
              <div className="mt-8">
                <h2 className="font-display text-xl font-bold">The Problem</h2>
                <p className="mt-3 text-muted-foreground leading-relaxed">{project.problem_solved}</p>
              </div>
            )}
            {project.challenge && (
              <div className="mt-6">
                <h2 className="font-display text-xl font-bold">Challenges</h2>
                <p className="mt-3 text-muted-foreground leading-relaxed">{project.challenge}</p>
              </div>
            )}
            {project.solution && (
              <div className="mt-6">
                <h2 className="font-display text-xl font-bold">The Solution</h2>
                <p className="mt-3 text-muted-foreground leading-relaxed">{project.solution}</p>
              </div>
            )}
            {project.results && (
              <div className="mt-6 rounded-2xl bg-chart-4/10 border border-chart-4/20 p-5">
                <h2 className="font-display text-base font-bold text-chart-4">Results</h2>
                <p className="mt-2 text-sm text-foreground/80">{project.results}</p>
              </div>
            )}
            {project.features.length > 0 && (
              <div className="mt-8">
                <h2 className="font-display text-xl font-bold">Key Features</h2>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {project.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full gradient-primary" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            <div className="rounded-2xl glass p-5">
              <h3 className="text-sm font-bold mb-3">Technologies</h3>
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((t) => (
                  <span key={t} className="rounded-md border border-border/60 bg-muted/40 px-2.5 py-1 text-xs font-medium">{t}</span>
                ))}
              </div>
            </div>
            <div className="rounded-2xl glass p-5 space-y-2">
              {project.live_url && (
                <a href={project.live_url} target="_blank" rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-1.5 rounded-xl gradient-primary px-4 py-2.5 text-sm font-semibold text-white hover:opacity-90">
                  Live Demo <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              {project.github_url && (
                <a href={project.github_url} target="_blank" rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-1.5 rounded-xl glass border-border/60 px-4 py-2.5 text-sm font-semibold hover:border-primary/40">
                  <Github className="h-3.5 w-3.5" /> View Code
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
