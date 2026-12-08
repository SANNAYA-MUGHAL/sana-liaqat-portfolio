import type { Metadata, Viewport } from 'next';
import { content } from '@/data/content';
import { ThemeProvider } from '@/components/ThemeProvider';
import './globals.css';

export const viewport: Viewport = {
  themeColor: '#F8FAFC',
  width: 'device-width',
  initialScale: 1,
};

const { seo } = content;

export const metadata: Metadata = {
  title: seo.title,
  description: seo.description,
  keywords: seo.keywords,
  authors: [{ name: seo.person.name }],
  creator: seo.person.name,
  openGraph: {
    title: seo.title,
    description: seo.description,
    type: 'website',
    locale: 'en_US',
    siteName: seo.siteName,
  },
  twitter: {
    card: 'summary_large_image',
    title: seo.title,
    description: seo.description,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: seo.person.name,
    jobTitle: seo.person.jobTitle,
    email: `mailto:${seo.person.email}`,
    sameAs: [seo.person.linkedInUrl],
    description: seo.description,
    knowsAbout: seo.person.knowsAbout,
  };

  return (
    <html lang="en" data-theme="sapphire" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-[var(--bg-canvas)] text-[var(--text-primary)] font-sans antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
