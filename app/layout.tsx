import './globals.css';
import type { Metadata } from 'next';
import { Inter, Sora, JetBrains_Mono } from 'next/font/google';
import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/ui/toaster';
import { Navbar } from '@/components/site/navbar';
import { Footer } from '@/components/site/footer';
import { ScrollProgress } from '@/components/site/scroll-progress';
import { CursorEffect } from '@/components/site/cursor-effect';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const sora = Sora({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['300', '400', '600', '700', '800'],
});
const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  weight: ['400', '500'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://jiwanhumagain.com'),
  title: {
    default: 'Jiwan Humagain — Software Engineer & Founder',
    template: '%s | Jiwan Humagain',
  },
  description:
    'Jiwan Humagain builds mobile apps, web platforms, SaaS products, and digital experiences that help businesses grow. Founder of Humain Studios. Flutter Developer & Full Stack Engineer based in Nepal.',
  keywords: [
    'Jiwan Humagain',
    'Flutter Developer Nepal',
    'Software Engineer Nepal',
    'Web Developer Nepal',
    'App Developer Nepal',
    'Full Stack Developer Nepal',
    'Humain Studios',
    'Mobile App Development',
    'SaaS Development',
    'Next.js Developer',
  ],
  authors: [{ name: 'Jiwan Humagain', url: 'https://jiwanhumagain.com' }],
  creator: 'Jiwan Humagain',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://jiwanhumagain.com',
    title: 'Jiwan Humagain — Software Engineer & Founder',
    description:
      'Building digital products that solve real problems. Flutter Developer, Full Stack Engineer, and Founder of Humain Studios.',
    siteName: 'Jiwan Humagain',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jiwan Humagain — Software Engineer & Founder',
    description: 'Building digital products that solve real problems.',
    creator: '@jiwanhumagain',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${sora.variable} ${jetbrains.variable} font-sans`}>
        <ThemeProvider>
          <CursorEffect />
          <ScrollProgress />
          <Navbar />
          <main>{children}</main>
          <Footer />
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
