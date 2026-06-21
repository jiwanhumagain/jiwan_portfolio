import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Clock, Tag, Calendar } from 'lucide-react';
import { getPostBySlug, getPosts } from '@/lib/queries';
import { Button } from '@/components/ui/button';
import { format } from 'date-fns';

export const revalidate = 60;

export async function generateStaticParams() {
  const posts = await getPosts(50);
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = await getPostBySlug(params.slug);
  if (!post) return { title: 'Post Not Found' };
  return {
    title: post.seo_title ?? post.title,
    description: post.seo_description ?? post.excerpt,
    openGraph: { title: post.title, description: post.excerpt, images: post.og_image ? [post.og_image] : undefined },
  };
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = await getPostBySlug(params.slug);
  if (!post) notFound();

  return (
    <div className="pt-28 pb-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Button asChild variant="ghost" size="sm" className="mb-8 -ml-2 text-muted-foreground hover:text-foreground">
          <Link href="/blog"><ArrowLeft className="mr-1 h-3.5 w-3.5" /> All Posts</Link>
        </Button>

        {/* Category */}
        {post.category && (
          <span className="inline-block rounded-full border border-primary/30 bg-primary/8 px-3 py-1 text-xs font-bold uppercase tracking-widest text-primary">
            {post.category}
          </span>
        )}

        {/* Title */}
        <h1 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">{post.title}</h1>

        {/* Meta */}
        <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {format(new Date(post.published_at), 'MMMM d, yyyy')}</span>
          <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {post.reading_time} min read</span>
          {post.tags.slice(0, 3).map((t) => <span key={t} className="flex items-center gap-1 rounded-md bg-muted/60 px-2 py-0.5"><Tag className="h-3 w-3" />{t}</span>)}
        </div>

        {/* Cover */}
        {post.cover_image && (
          <div className="mt-8 overflow-hidden rounded-2xl">
            <img src={post.cover_image} alt={post.title} className="w-full aspect-video object-cover" />
          </div>
        )}

        {/* Excerpt */}
        <p className="mt-8 text-lg font-medium text-muted-foreground leading-relaxed border-l-4 border-primary pl-5">{post.excerpt}</p>

        {/* Content */}
        <div
          className="mt-8 prose prose-neutral dark:prose-invert max-w-none prose-headings:font-display prose-headings:font-bold prose-a:text-primary prose-pre:bg-muted prose-code:text-primary"
          dangerouslySetInnerHTML={{ __html: post.content.replace(/\n/g, '<br />') }}
        />
      </div>
    </div>
  );
}
