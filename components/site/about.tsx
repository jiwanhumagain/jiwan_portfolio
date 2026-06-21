'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SectionHeader } from '@/components/site/section-header';
import { Button } from '@/components/ui/button';

const CARDS = [
  {
    emoji: '📱',
    title: 'Mobile Development',
    subtitle: 'Flutter & Dart',
    description: 'Building high-performance, cross-platform mobile applications for iOS and Android from a single, maintainable codebase.',
  },
  {
    emoji: '🌐',
    title: 'Web Development',
    subtitle: 'Next.js & TypeScript',
    description: 'Modern, SEO-optimized web applications and SaaS platforms built for performance, scalability, and excellent UX.',
  },
  // {
  //   emoji: '🚀',
  //   title: 'Product Building',
  //   subtitle: 'SaaS & Startups',
  //   description: 'End-to-end product development from concept to launch — architecture, development, and growth strategy.',
  // },
  // {
  //   emoji: '💼',
  //   title: 'Entrepreneurship',
  //   subtitle: 'Humain Studios',
  //   description: 'Founder of Humain Studios, building and scaling digital products that solve real-world problems for real users.',
  // },
];

export function About() {
  return (
    <section id="about" className="py-20 sm:py-28 relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-muted/20" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-14 lg:grid-cols-[1fr_1.1fr]">
          {/* Left: header + bio */}
          <div>
            <SectionHeader
              align="left"
              eyebrow="About Me"
              // title={<>Engineer, Founder, <span className="gradient-text">Product Builder</span></>}
              title={<>Engineer, <span className="gradient-text">Product Builder</span></>}

              // description="I started programming out of curiosity and never looked back. What began as side projects grew into a craft — building Flutter apps for clients worldwide, scaling to full-stack web, and eventually founding Humain Studios to bring it all together under one roof."

              description="I started programming out of curiosity and never looked back. What began as side projects grew into a craft — building Flutter apps for clients worldwide."

            />

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="mt-5 text-sm leading-relaxed text-muted-foreground"
            >
              {/* Based in Nepal, I work with founders, startups, and product teams globally to build
              software that's not just technically excellent but genuinely moves the needle for their
              business. From a simple MVP to a production SaaS with thousands of users — I've been
              through the full journey. */}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="mt-8"
            >
              <Button asChild className="gradient-primary text-white border-0 group">
                <Link href="/about">
                  Read Full Story
                  <ArrowRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </Button>
            </motion.div>
          </div>

          {/* Right: cards grid */}
          <div className="grid gap-3 sm:grid-cols-2">
            {CARDS.map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: i * 0.07 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="group relative overflow-hidden rounded-2xl glass p-5 cursor-default"
              >
                <div className="text-2xl">{card.emoji}</div>
                <h3 className="mt-3 font-display text-sm font-bold">{card.title}</h3>
                <p className="text-xs font-medium text-primary">{card.subtitle}</p>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{card.description}</p>
                <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-gradient-to-br from-primary/5 to-secondary/5" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
