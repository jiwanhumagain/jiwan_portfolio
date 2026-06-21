'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard, FolderOpen, FileText, Award, Briefcase, Wrench, MessageSquare, Users, Settings, LogOut, ChevronLeft, Code2, Menu, X,
} from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: 'Overview', href: '/admin/overview' },
  { icon: FolderOpen, label: 'Projects', href: '/admin/projects' },
  { icon: FileText, label: 'Blog', href: '/admin/blog' },
  { icon: Briefcase, label: 'Experience', href: '/admin/experience' },
  { icon: Code2, label: 'Skills', href: '/admin/skills' },
  { icon: Award, label: 'Testimonials', href: '/admin/testimonials' },
  { icon: Wrench, label: 'Services', href: '/admin/services' },
  { icon: MessageSquare, label: 'Contacts', href: '/admin/contacts' },
  { icon: Users, label: 'Jobs', href: '/admin/jobs' },
  { icon: Settings, label: 'Settings', href: '/admin/settings' },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const pathname = usePathname();
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (!data.session && pathname !== '/admin/login') {
        router.replace('/admin/login');
      }
      setUser(data.session?.user ?? null);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_, session) => {
      setUser(session?.user ?? null);
      if (!session && pathname !== '/admin/login') router.replace('/admin/login');
    });
    return () => subscription.unsubscribe();
  }, [pathname, router]);

  if (pathname === '/admin/login') return <>{children}</>;

  const signOut = async () => {
    await supabase.auth.signOut();
    toast({ title: 'Signed out' });
    router.push('/admin/login');
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className={cn(
        'fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-border bg-card transition-transform duration-300 lg:translate-x-0',
        open ? 'translate-x-0' : '-translate-x-full',
      )}>
        <div className="flex items-center gap-2.5 border-b border-border p-4">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg gradient-primary text-white text-sm font-bold">J</div>
          <div>
            <p className="text-sm font-bold">Admin Panel</p>
            <p className="text-[11px] text-muted-foreground truncate max-w-[150px]">{user?.email ?? ''}</p>
          </div>
        </div>
        <nav className="flex-1 overflow-y-auto p-3 space-y-0.5">
          {NAV_ITEMS.map(({ icon: Icon, label, href }) => (
            <Link key={href} href={href} onClick={() => setOpen(false)}
              className={cn('flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
                pathname.startsWith(href) ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-accent hover:text-foreground')}>
              <Icon className="h-4 w-4 shrink-0" />
              {label}
            </Link>
          ))}
        </nav>
        <div className="border-t border-border p-3 space-y-1">
          <Link href="/" className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs text-muted-foreground hover:bg-accent hover:text-foreground transition-colors">
            <ChevronLeft className="h-3.5 w-3.5" /> View Site
          </Link>
          <button onClick={signOut} className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs text-destructive hover:bg-destructive/10 transition-colors">
            <LogOut className="h-3.5 w-3.5" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Mobile overlay */}
      {open && <div className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm lg:hidden" onClick={() => setOpen(false)} />}

      {/* Main */}
      <div className="flex-1 lg:pl-64">
        {/* Top bar */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-border bg-card px-4 py-3">
          <button className="lg:hidden" onClick={() => setOpen((v) => !v)}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
          <div className="hidden lg:block">
            <h1 className="text-sm font-semibold">
              {NAV_ITEMS.find((n) => pathname.startsWith(n.href))?.label ?? 'Admin'}
            </h1>
          </div>
          <Button asChild variant="ghost" size="sm" className="text-xs">
            <Link href="/" target="_blank">View Site ↗</Link>
          </Button>
        </header>
        <main className="p-6">{children}</main>
      </div>
    </div>
  );
}
