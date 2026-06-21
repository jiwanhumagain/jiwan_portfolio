import { createClient } from '@supabase/supabase-js';
import type {
  Project,
  Post,
  Testimonial,
  Experience,
  Service,
  Skill,
  Job,
  SiteSetting,
} from '@/lib/types';

function createServerClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
  return createClient(url, key, { auth: { persistSession: false } });
}

export async function getProjects(category?: string): Promise<Project[]> {
  const db = createServerClient();
  let q = db.from('projects').select('*').eq('published', true).order('sort_order');
  if (category && category !== 'All') q = q.eq('category', category);
  const { data } = await q;
  return (data as Project[]) ?? [];
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const db = createServerClient();
  const { data } = await db.from('projects').select('*').eq('slug', slug).maybeSingle();
  return (data as Project) ?? null;
}

export async function getPosts(limit?: number): Promise<Post[]> {
  const db = createServerClient();
  const { data } = await db
    .from('posts')
    .select('*')
    .eq('published', true)
    .order('published_at', { ascending: false })
    .limit(limit ?? 10);
  return (data as Post[]) ?? [];
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const db = createServerClient();
  const { data } = await db.from('posts').select('*').eq('slug', slug).maybeSingle();
  return (data as Post) ?? null;
}

export async function getTestimonials(): Promise<Testimonial[]> {
  const db = createServerClient();
  const { data } = await db.from('testimonials').select('*').eq('published', true).order('sort_order');
  return (data as Testimonial[]) ?? [];
}

export async function getExperiences(): Promise<Experience[]> {
  const db = createServerClient();
  const { data } = await db.from('experiences').select('*').order('sort_order');
  return (data as Experience[]) ?? [];
}

export async function getServices(): Promise<Service[]> {
  const db = createServerClient();
  const { data } = await db.from('services').select('*').order('sort_order');
  return (data as Service[]) ?? [];
}

export async function getSkills(): Promise<Skill[]> {
  const db = createServerClient();
  const { data } = await db.from('skills').select('*').order('sort_order');
  return (data as Skill[]) ?? [];
}

export async function getJobs(): Promise<Job[]> {
  const db = createServerClient();
  const { data } = await db.from('jobs').select('*').eq('published', true).order('created_at', { ascending: false });
  return (data as Job[]) ?? [];
}

export async function getSiteSettings(): Promise<Record<string, string>> {
  const db = createServerClient();
  const { data } = await db.from('site_settings').select('key, value');
  if (!data) return {};
  return Object.fromEntries((data as SiteSetting[]).map((s) => [s.key, s.value ?? '']));
}

export async function getDashboardStats() {
  const db = createServerClient();
  const [projects, posts, testimonials, services, contacts, jobs] = await Promise.all([
    db.from('projects').select('id', { count: 'exact', head: true }),
    db.from('posts').select('id', { count: 'exact', head: true }),
    db.from('testimonials').select('id', { count: 'exact', head: true }),
    db.from('services').select('id', { count: 'exact', head: true }),
    db.from('contact_messages').select('id', { count: 'exact', head: true }),
    db.from('jobs').select('id', { count: 'exact', head: true }),
  ]);
  return {
    projects: projects.count ?? 0,
    posts: posts.count ?? 0,
    testimonials: testimonials.count ?? 0,
    services: services.count ?? 0,
    contacts: contacts.count ?? 0,
    jobs: jobs.count ?? 0,
  };
}
