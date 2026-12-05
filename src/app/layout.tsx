import type { Metadata } from 'next';
import { Inter, JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/sonner';
import CursorAnimation from '@/components/ui/cursor/CursorAnimation';

const inter = Inter({ subsets: ['latin'] });
const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500'],
  variable: '--space-grotesk',
});
const JetBrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--jetbrains-mono',
  weight: ['500', '600'],
});

const siteUrl = 'https://virenishere.vercel.app';
const seoTitle =
  'Virender Prasad | AI & Full-Stack Engineer (Python, FastAPI, Node.js)';
const seoDescription =
  'AI & Full-Stack Engineer with 1.5+ years of experience building AI-powered applications, SaaS platforms, and event-driven backend systems using Python, FastAPI, Node.js, TypeScript, React, Next.js, LangChain, OpenAI, Docker, and AWS.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: seoTitle,
    template: '%s | Virender Prasad',
  },
  description: seoDescription,
  keywords: [
    'Virender Prasad',
    'virenishere',
    'AI & Full-Stack Engineer',
    'AI Engineer',
    'Full-Stack Engineer',
    'Python Developer',
    'FastAPI',
    'Node.js',
    'TypeScript',
    'React',
    'Next.js',
    'Express.js',
    'LangChain',
    'OpenAI API',
    'Hugging Face Transformers.js',
    'PostgreSQL',
    'MongoDB',
    'Redis',
    'BullMQ',
    'Convex',
    'Docker',
    'AWS',
    'GitHub Actions',
    'Software Engineer Portfolio',
    'Resume',
  ],
  authors: [{ name: 'Virender Prasad', url: siteUrl }],
  creator: 'Virender Prasad',
  publisher: 'Virender Prasad',
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: 'Virender Prasad — Portfolio & Resume',
    title: seoTitle,
    description: seoDescription,
  },
  twitter: {
    card: 'summary_large_image',
    title: seoTitle,
    description: seoDescription,
    creator: '@virenishere',
  },
};

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Virender Prasad',
  alternateName: 'virenishere',
  jobTitle: 'AI & Full-Stack Engineer',
  description: seoDescription,
  url: siteUrl,
  email: 'mailto:virender288@gmail.com',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Delhi',
    addressCountry: 'IN',
  },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'Govind Ballabh Pant Institute of Engineering and Technology',
  },
  sameAs: [
    'https://linkedin.com/in/virenderprasad',
    'https://github.com/Virenishere',
    'https://x.com/virenishere',
  ],
  knowsAbout: [
    'Python',
    'FastAPI',
    'Node.js',
    'Express.js',
    'TypeScript',
    'JavaScript',
    'React',
    'Next.js',
    'OpenAI API',
    'Gemini API',
    'LangChain',
    'Hugging Face Transformers.js',
    'PostgreSQL',
    'MongoDB',
    'Redis',
    'BullMQ',
    'Convex',
    'Docker',
    'AWS',
    'GitHub Actions',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={cn(
          inter.className,
          spaceGrotesk.variable,
          JetBrainsMono.variable
        )}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <CursorAnimation />
        <Toaster />
        {children}
      </body>
    </html>
  );
}
