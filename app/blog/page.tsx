import type { Metadata } from 'next';
import { getPosts } from '@/lib/queries';
import Link from 'next/link';
import { Clock, Tag, ArrowRight } from 'lucide-react';
import type { Post } from '@/lib/types';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Articles on Flutter, Next.js, SaaS development, and entrepreneurship by Jiwan Humagain.',
};
export const revalidate = 60;

export default async function BlogPage() {
  const posts = await getPosts(20);
  const [featured, ...rest] = posts;

  return (
    <div className="pt-28">
      <section className="py-16 relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,hsl(var(--primary)/0.12),transparent)]" />
        <div className="absolute inset-0 -z-10 bg-grid mask-fade-b opacity-30" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full border border-primary/30 bg-primary/8 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-primary">Writing</span>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">Notes on <span className="gradient-text">building & shipping</span></h1>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground">Practical lessons from Flutter, Next.js, SaaS, and the craft of building products people love.</p>
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Featured */}
          {featured && <FeaturedPost post={featured} />}

          {/* Grid */}
          {rest.length > 0 && (
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {rest.map((post) => <PostCard key={post.id} post={post} />)}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

function FeaturedPost({ post }: { post: Post }) {
  return (
    <Link href={`/blog/${post.slug}`} className="group mt-4 grid overflow-hidden rounded-2xl glass transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/10 lg:grid-cols-[1.2fr_1fr]">
      {post.cover_image && (
        <div className="relative aspect-video overflow-hidden lg:aspect-auto">
          <img src={post.cover_image} alt={post.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-background/20" />
        </div>
      )}
      <div className="p-6 flex flex-col justify-center">
        {post.category && <span className="mb-3 inline-block text-xs font-bold uppercase tracking-wider text-primary">{post.category}</span>}
        <h2 className="font-display text-xl font-bold leading-snug sm:text-2xl">{post.title}</h2>
        <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{post.excerpt}</p>
        <div className="mt-4 flex items-center gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {post.reading_time} min</span>
          {post.tags.slice(0, 2).map((t) => <span key={t} className="flex items-center gap-1"><Tag className="h-3 w-3" />{t}</span>)}
        </div>
        <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary transition-transform group-hover:translate-x-0.5">
          Read Article <ArrowRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </Link>
  );
}

function PostCard({ post }: { post: Post }) {
  return (
    <Link href={`/blog/${post.slug}`} className="group overflow-hidden rounded-2xl glass transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10">
      {post.cover_image && (
        <div className="relative aspect-video overflow-hidden">
          <img src={post.cover_image} alt={post.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
          {post.category && <span className="absolute left-3 top-3 rounded-lg bg-background/80 px-2.5 py-1 text-xs font-semibold backdrop-blur">{post.category}</span>}
        </div>
      )}
      <div className="p-5">
        <h3 className="font-display text-base font-bold leading-snug">{post.title}</h3>
        <p className="mt-1.5 line-clamp-2 text-sm text-muted-foreground">{post.excerpt}</p>
        <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
          <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {post.reading_time} min</span>
          <span className="inline-flex items-center gap-1 font-semibold text-primary group-hover:translate-x-0.5 transition-transform">Read <ArrowRight className="h-3 w-3" /></span>
        </div>
      </div>
    </Link>
  );
}
