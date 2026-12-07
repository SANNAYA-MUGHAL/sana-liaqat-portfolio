import type { Metadata, Viewport } from 'next';
import { content } from '@/data/content';
import './globals.css';

export const viewport: Viewport = {
  themeColor: '#F7F8FC',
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
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-background text-[#172033] font-sans antialiased selection:bg-[#6C5CE7]/20 selection:text-[#172033]">
        {children}
      </body>
    </html>
  );
}
