import { getDashboardStats } from '@/lib/queries';
import { FolderOpen, FileText, Award, MessageSquare, Wrench, Users } from 'lucide-react';

export const revalidate = 0;

export default async function AdminOverviewPage() {
  const stats = await getDashboardStats();

  const cards = [
    { icon: FolderOpen, label: 'Projects', value: stats.projects, color: 'text-blue-500 bg-blue-500/10', href: '/admin/projects' },
    { icon: FileText, label: 'Blog Posts', value: stats.posts, color: 'text-violet-500 bg-violet-500/10', href: '/admin/blog' },
    { icon: Award, label: 'Testimonials', value: stats.testimonials, color: 'text-amber-500 bg-amber-500/10', href: '/admin/testimonials' },
    { icon: Wrench, label: 'Services', value: stats.services, color: 'text-emerald-500 bg-emerald-500/10', href: '/admin/services' },
    { icon: MessageSquare, label: 'Messages', value: stats.contacts, color: 'text-rose-500 bg-rose-500/10', href: '/admin/contacts' },
    { icon: Users, label: 'Job Posts', value: stats.jobs, color: 'text-sky-500 bg-sky-500/10', href: '/admin/jobs' },
  ];

  return (
    <div>
      <div className="mb-6">
        <h2 className="font-display text-2xl font-bold">Dashboard Overview</h2>
        <p className="text-sm text-muted-foreground mt-1">Manage all content for your portfolio.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c) => (
          <a key={c.label} href={c.href} className="group rounded-2xl glass p-5 transition-all hover:shadow-lg hover:border-primary/30 hover:-translate-y-0.5">
            <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${c.color}`}>
              <c.icon className="h-5 w-5" />
            </div>
            <p className="mt-3 font-display text-3xl font-bold">{c.value}</p>
            <p className="text-sm text-muted-foreground">{c.label}</p>
          </a>
        ))}
      </div>

      <div className="mt-8 rounded-2xl glass p-6">
        <h3 className="font-display text-base font-bold mb-4">Quick Actions</h3>
        <div className="flex flex-wrap gap-2">
          {[
            { label: '+ New Project', href: '/admin/projects' },
            { label: '+ New Post', href: '/admin/blog' },
            { label: '+ New Job', href: '/admin/jobs' },
            { label: 'View Messages', href: '/admin/contacts' },
            { label: 'Site Settings', href: '/admin/settings' },
          ].map((a) => (
            <a key={a.label} href={a.href} className="rounded-lg border border-border px-3.5 py-1.5 text-xs font-medium hover:bg-accent hover:text-foreground transition-colors">
              {a.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
