'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Clock, Tag } from 'lucide-react';
import type { Post } from '@/lib/types';
import { SectionHeader } from '@/components/site/section-header';
import { Button } from '@/components/ui/button';

export function Blog({ data }: { data: Post[] }) {
  if (!data.length) return null;
  return (
    <section id="blog" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Writing"
          title={<>Notes on <span className="gradient-text">building & shipping</span></>}
          description="Practical insights from Flutter, Next.js, SaaS, and the craft of building products."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {data.map((post, i) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: i * 0.07 }}
              className="group overflow-hidden rounded-2xl glass transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10"
            >
              {post.cover_image && (
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={post.cover_image}
                    alt={post.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
                  {post.category && (
                    <span className="absolute left-3 top-3 rounded-lg bg-background/80 px-2.5 py-1 text-xs font-semibold backdrop-blur">
                      {post.category}
                    </span>
                  )}
                </div>
              )}
              <div className="p-5">
                <h3 className="font-display text-base font-bold leading-snug">{post.title}</h3>
                <p className="mt-1.5 line-clamp-2 text-sm text-muted-foreground">{post.excerpt}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {post.tags.slice(0, 2).map((tag) => (
                    <span key={tag} className="flex items-center gap-1 rounded-md bg-muted/60 px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
                      <Tag className="h-2.5 w-2.5" /> {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {post.reading_time} min read</span>
                  <Link href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1 font-semibold text-primary transition-transform group-hover:translate-x-0.5">
                    Read <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mt-10 text-center"
        >
          <Button asChild variant="outline" size="lg" className="glass border-border/60 group">
            <Link href="/blog">
              View All Posts
              <ArrowRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
