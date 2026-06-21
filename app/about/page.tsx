import type { Metadata } from 'next';
import { getExperiences, getSkills } from '@/lib/queries';
import { SectionHeader } from '@/components/site/section-header';
import { Experience } from '@/components/site/experience';
import { Skills } from '@/components/site/skills';

export const metadata: Metadata = {
  title: 'About',
  description: 'Learn about Jiwan Humagain — software engineer, Flutter developer, and founder of Humain Studios.',
};

export const revalidate = 60;

const VALUES = [
  { icon: '🚀', title: 'Innovation', desc: 'Always pushing boundaries and exploring new approaches to solve problems.' },
  { icon: '🎯', title: 'Integrity', desc: 'Honest communication, transparent work, and delivering what I promise.' },
  { icon: '💎', title: 'Quality', desc: 'No shortcuts. Every line of code and every UI element is crafted with care.' },
  { icon: '📚', title: 'Continuous Learning', desc: 'Technology evolves fast. I invest heavily in staying at the cutting edge.' },
];

const JOURNEY = [
  { year: '2017', title: 'First Line of Code', desc: 'Discovered programming in high school and became obsessed with building things.' },
  { year: '2019', title: 'First Client Project', desc: 'Landed my first freelance project — a simple website — and delivered it on time.' },
  { year: '2020', title: 'Flutter Discovery', desc: 'Discovered Flutter and immediately knew it was the future of mobile development.' },
  { year: '2021', title: 'Going International', desc: 'Started working with international clients on complex mobile and web projects.' },
  { year: '2023', title: 'Founded Humain Studios', desc: 'Turned freelancing into a studio to build bigger, better products at scale.' },
  { year: 'Now', title: 'Building & Scaling', desc: 'Leading development of multiple SaaS products and consulting for growing teams.' },
];

export default async function AboutPage() {
  const [experiences, skills] = await Promise.all([getExperiences(), getSkills()]);

  return (
    <div className="pt-28">
      {/* Hero */}
      <section className="py-16 sm:py-24 relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,hsl(var(--primary)/0.12),transparent)]" />
        <div className="absolute inset-0 -z-10 bg-grid mask-fade-b opacity-30" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block rounded-full border border-primary/30 bg-primary/8 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-primary">
              About
            </span>
            <h1 className="mt-4 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Engineer, Founder, <span className="gradient-text">Product Builder</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              I'm Jiwan Humagain — a software engineer and entrepreneur based in Nepal. I build mobile apps,
              web platforms, and SaaS products that help businesses grow. Founder of Humain Studios.
            </p>
          </div>
        </div>
      </section>

      {/* Bio */}
      <section className="py-16 bg-muted/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1fr_1fr] items-start">
            <div>
              <img
                src="https://images.pexels.com/photos/4348404/pexels-photo-4348404.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Jiwan Humagain"
                className="w-full rounded-3xl object-cover aspect-[4/5] shadow-2xl"
              />
            </div>
            <div className="space-y-5 text-muted-foreground leading-relaxed">
              <h2 className="font-display text-2xl font-bold text-foreground">My Story</h2>
              <p>I started programming in high school out of pure curiosity. What began as tinkering with HTML turned into a passion for building real products that solve real problems.</p>
              <p>Over the years I became deeply specialized in Flutter — building production apps for iOS and Android that millions of users interact with daily. That mobile-first mindset carried into web development, where I embraced Next.js and the modern full-stack JavaScript ecosystem.</p>
              <p>In 2023 I founded Humain Studios to bring together the best of product thinking, engineering excellence, and startup methodology. Today I work with founders and growing teams to build the software infrastructure that drives their business.</p>
              <p>Based in Kathmandu, Nepal — building for the world.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Journey timeline */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="Journey" title={<>The path <span className="gradient-text">so far</span></>} />
          <div className="relative mx-auto mt-12 max-w-2xl">
            <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-primary/50 to-transparent" />
            <div className="space-y-8">
              {JOURNEY.map((item, i) => (
                <div key={item.year} className="relative flex gap-6 pl-12">
                  <div className="absolute left-0 top-1 flex h-8 w-8 items-center justify-center rounded-full gradient-primary text-white text-xs font-bold shadow">
                    {i + 1}
                  </div>
                  <div className="rounded-2xl glass p-4 flex-1">
                    <p className="text-xs font-bold text-primary">{item.year}</p>
                    <h3 className="mt-1 font-display text-sm font-bold">{item.title}</h3>
                    <p className="mt-1 text-xs text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-muted/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="Values" title={<>What I <span className="gradient-text">stand for</span></>} />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v) => (
              <div key={v.title} className="rounded-2xl glass p-5 text-center">
                <div className="text-3xl">{v.icon}</div>
                <h3 className="mt-3 font-display text-base font-bold">{v.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <Experience data={experiences} />

      {/* Skills */}
      <Skills data={skills} />
    </div>
  );
}
