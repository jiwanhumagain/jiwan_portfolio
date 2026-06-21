import type { Metadata } from 'next';
import { getServices } from '@/lib/queries';
import { SectionHeader } from '@/components/site/section-header';
import { Contact } from '@/components/site/contact';
import { Compass, Smartphone, Globe, Layers, TrendingUp, PenTool, Server, Zap, type LucideIcon } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Services',
  description: 'Software engineering services by Jiwan Humagain — mobile apps, web development, SaaS, SEO, and consulting.',
};
export const revalidate = 60;

const ICON_MAP: Record<string, LucideIcon> = { smartphone: Smartphone, globe: Globe, layers: Layers, 'trending-up': TrendingUp, 'pen-tool': PenTool, compass: Compass, server: Server, zap: Zap };
const PROCESS = ['Discovery & Strategy', 'Architecture & Design', 'Development & Testing', 'Launch & Iteration'];

export default async function ServicesPage() {
  const services = await getServices();
  return (
    <div className="pt-28">
      <section className="py-16 sm:py-20 relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,hsl(var(--primary)/0.12),transparent)]" />
        <div className="absolute inset-0 -z-10 bg-grid mask-fade-b opacity-30" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full border border-primary/30 bg-primary/8 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-primary">Services</span>
            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">What I can <span className="gradient-text">help you build</span></h1>
            <p className="mt-5 text-lg text-muted-foreground">End-to-end software engineering — mobile apps, web platforms, SaaS products, and growth optimization.</p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-muted/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => {
              const Icon = ICON_MAP[service.icon ?? ''] ?? Compass;
              return (
                <div key={service.id} className="rounded-2xl glass p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold">{service.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{service.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="Process" title={<>How I <span className="gradient-text">work</span></>} description="A clear, collaborative process from idea to launch." />
          <div className="mt-10 grid gap-4 sm:grid-cols-4">
            {PROCESS.map((step, i) => (
              <div key={step} className="rounded-2xl glass p-5 text-center">
                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full gradient-primary text-white text-sm font-bold">{i + 1}</div>
                <p className="mt-3 text-sm font-semibold">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Contact />
    </div>
  );
}
