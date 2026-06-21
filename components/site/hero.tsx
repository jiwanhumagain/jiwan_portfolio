'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Github, Linkedin, Twitter, Mail, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

const ROLES = [
  'Flutter Developer',
  'Full Stack Engineer',
  // 'SaaS Builder',
  // 'Startup Founder',
  'Mobile App Specialist',
  'Web Developer',
];

const TECH_CHIPS = [
  { label: 'Flutter', color: 'from-blue-500/20 to-cyan-500/20 border-blue-500/30', delay: 0 },
  { label: 'Next.js', color: 'from-slate-500/20 to-slate-600/20 border-slate-500/30', delay: 0.8 },
  { label: 'TypeScript', color: 'from-blue-600/20 to-blue-700/20 border-blue-600/30', delay: 1.6 },
  { label: 'Node.js', color: 'from-green-500/20 to-emerald-500/20 border-green-500/30', delay: 1.2 },
  { label: 'MySQL', color: 'from-indigo-500/20 to-blue-500/20 border-indigo-500/30', delay: 0.4 },
  { label: 'Dart', color: 'from-cyan-500/20 to-teal-500/20 border-cyan-500/30', delay: 2.0 },
  { label: 'Firebase', color: 'from-emerald-500/20 to-green-500/20 border-emerald-500/30', delay: 1.4 },
  { label: 'Tailwind', color: 'from-sky-500/20 to-cyan-500/20 border-sky-500/30', delay: 0.6 },
];

function useTypingEffect(words: string[], speed = 80, pause = 2000) {
  const [text, setText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const word = words[wordIndex % words.length];
    const timeout = setTimeout(
      () => {
        if (!isDeleting && text === word) {
          setTimeout(() => setIsDeleting(true), pause);
          return;
        }
        if (isDeleting && text === '') {
          setIsDeleting(false);
          setWordIndex((i) => i + 1);
          return;
        }
        setText(isDeleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1));
      },
      isDeleting ? speed / 2 : speed,
    );
    return () => clearTimeout(timeout);
  }, [text, wordIndex, isDeleting, words, speed, pause]);

  return text;
}

const STATS = [
  { value: '3+', label: 'Years Experience' },
  // { value: '5+', label: 'Projects Delivered' },
  // { value: '35+', label: 'Happy Clients' },
  { value: '6', label: 'Apps Published' },
];

export function Hero() {
  const role = useTypingEffect(ROLES);
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 0.3], [0, 80]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  return (
    <section className="relative min-h-screen overflow-hidden flex items-center">
      {/* Animated gradient background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,hsl(var(--primary)/0.15),transparent)]" />
        <div className="absolute left-[10%] top-[20%] h-72 w-72 rounded-full bg-primary/10 blur-[100px] animate-float" />
        <div className="absolute right-[10%] top-[40%] h-56 w-56 rounded-full bg-secondary/10 blur-[80px] animate-float-delayed" />
        <div className="absolute bottom-[10%] left-[30%] h-64 w-64 rounded-full bg-chart-3/10 blur-[90px] animate-float-slow" />
        <div className="absolute inset-0 bg-grid mask-fade-b opacity-40" />
      </div>

      <div className="relative mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <motion.div style={{ y, opacity }}>
          <div className="grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
            {/* Left: Content */}
            <div>
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium mb-6"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-chart-4 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-chart-4" />
                </span>
                <span className="text-muted-foreground">Available for freelance &amp; consulting</span>
              </motion.div>

              {/* Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.5rem] xl:text-6xl"
              >
                Hi, I'm{' '}
                <span className="gradient-text">Jiwan Humagain</span>
              </motion.h1>

              {/* Typing role */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mt-3 flex items-center gap-2 font-display text-xl font-semibold text-muted-foreground sm:text-2xl"
              >
                <span>{role}</span>
                <span className="animate-blink inline-block h-[1.2em] w-0.5 bg-primary" />
              </motion.div>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
              >
                Diligent and passionate Flutter developer with hands-on experience building and publishing cross-platform mobile
                apps for both Android and iOS. Skilled in state management, local storage, notifications, background tasks, and
                Firebase-based backend services. I strive to build clean, user-centric applications with smooth UI/UX, strong
                performance, and maintainable architecture. My entrepreneurial mindset motivates continuous learning,
                innovation, and building impactful digital products.
              </motion.p>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="mt-8 flex flex-wrap items-center gap-3"
              >
                <Button asChild size="lg" className="h-12 px-6 gradient-primary text-white border-0 shadow-lg hover:shadow-primary/30 hover:opacity-90 transition-all group">
                  <Link href="/projects">
                    View Projects
                    <ArrowRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="h-12 px-6 glass border-border/60 hover:border-primary/40 hover:bg-primary/5">
                  <Link href="/contact">Hire Me</Link>
                </Button>
              </motion.div>

              {/* Socials */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="mt-8 flex items-center gap-3"
              >
                {[
                  { icon: Github, href: 'https://github.com/jiwanhumagain', label: 'GitHub' },
                  { icon: Linkedin, href: 'https://www.linkedin.com/in/jiwan-humagain-89aa8b205/', label: 'LinkedIn' },
                  // { icon: Twitter, href: 'https://x.com', label: 'X' },
                  { icon: Mail, href: 'mailto:jeevanhumagain@gmail.com', label: 'Email' },
                ].map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="grid h-9 w-9 place-items-center rounded-full glass text-muted-foreground transition-all hover:scale-110 hover:text-primary hover:shadow-md"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </motion.div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4"
              >
                {STATS.map((s) => (
                  <div key={s.label} className="rounded-2xl glass p-4 text-center group hover:border-primary/30 transition-colors">
                    <p className="font-display text-2xl font-bold tracking-tight sm:text-3xl gradient-text">
                      {s.value}
                    </p>
                    <p className="mt-1 text-[11px] font-medium text-muted-foreground leading-tight">
                      {s.label}
                    </p>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right: Image + chips */}
            <div className="relative hidden lg:block">
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="relative mx-auto max-w-sm"
              >
                {/* Glow rings */}
                <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-tr from-primary/20 via-secondary/15 to-chart-3/15 blur-3xl" />
                <div className="absolute inset-[10%] animate-pulse-ring rounded-full border border-primary/20" />

                {/* Photo card */}
                <div className="relative overflow-hidden rounded-[2.5rem] gradient-border shadow-2xl">
                  <div className="aspect-[4/5] overflow-hidden rounded-[2.5rem]">
                    <img
                      // src="https://images.pexels.com/photos/4348404/pexels-photo-4348404.jpeg?auto=compress&cs=tinysrgb&w=900"
                      src='/hero.png'
                      alt="Jiwan Humagain"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                  </div>

                  {/* Name tag */}
                  <div className="absolute bottom-4 left-4 right-4 rounded-2xl glass-strong p-3">
                    <p className="font-display text-sm font-bold">Jiwan Humagain</p>
                    {/* <p className="text-xs text-muted-foreground">Founder, Humain Studios · Nepal</p> */}
                  </div>
                </div>

                {/* Floating tech chips */}
                {TECH_CHIPS.map((chip, i) => {
                  const positions = [
                    '-left-14 top-[12%]',
                    '-right-12 top-[8%]',
                    '-left-16 top-[35%]',
                    '-right-14 top-[30%]',
                    '-left-12 bottom-[30%]',
                    '-right-16 bottom-[25%]',
                    '-left-14 bottom-[10%]',
                    '-right-12 bottom-[8%]',
                  ];
                  const animations = ['animate-float', 'animate-float-delayed', 'animate-float-slow', 'animate-float', 'animate-float-delayed', 'animate-float-slow', 'animate-float', 'animate-float-delayed'];
                  return (
                    <motion.div
                      key={chip.label}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.5 + chip.delay, duration: 0.4 }}
                      className={`absolute ${positions[i]} ${animations[i]}`}
                    >
                      <span className={`inline-flex items-center rounded-xl bg-gradient-to-r ${chip.color} border px-3 py-1.5 text-xs font-semibold glass shadow-sm`}>
                        {chip.label}
                      </span>
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
        >
          <span className="text-[11px] text-muted-foreground/60 tracking-wider uppercase">Scroll</span>
          <ChevronDown className="h-4 w-4 text-muted-foreground/40 animate-bounce" />
        </motion.div>
      </div>
    </section>
  );
}
