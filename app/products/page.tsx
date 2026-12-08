import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, Bot, ShieldCheck } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ProductExternalLinks } from '@/components/ProductExternalLinks';
import { content } from '@/data/content';

export const metadata: Metadata = {
  title: 'Products I Built | Sana Liaqat',
  description:
    'AI and web products built from zero to production: SupportSwarm, JPilot, FBR Agent, SocialDesk AI, FinanceFlow and Bienvenue.',
};

export default function ProductsPage() {
  const { builtProducts } = content;

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] flex flex-col">
      <Navbar />

      <main className="flex-grow pt-28 pb-20 lg:pt-36 lg:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent-text)] text-xs font-mono font-semibold tracking-wider uppercase mb-3">
              PRODUCTS I BUILT
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[var(--text-primary)] tracking-tight leading-tight">
              6 AI and Web Products From Zero to Production
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
              Every multi-agent system and workflow product is designed around an explicit problem, clear operational outputs and strict human-in-the-loop control.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {builtProducts.map((product) => (
              <div
                key={product.slug}
                className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-subtle)] hover:border-[var(--accent)] p-6 sm:p-7 flex flex-col justify-between transition-colors shadow-xs"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[11px] font-mono font-semibold text-[var(--accent-text)] uppercase tracking-wider">
                        {product.category}
                      </span>
                      <h2 className="text-xl font-bold text-[var(--text-primary)] mt-1">
                        <Link href={`/products/${product.slug}`} className="hover:text-[var(--accent-text)] transition-colors">
                          {product.name}
                        </Link>
                      </h2>
                      <p className="text-xs font-medium text-[var(--text-muted)] mt-0.5">
                        {product.tagline}
                      </p>
                    </div>
                    <div className="p-2 rounded-lg bg-[var(--accent-soft)] text-[var(--accent-text)]">
                      <Bot className="w-4 h-4" />
                    </div>
                  </div>

                  <div className="space-y-2.5 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    <p>
                      <strong className="text-[var(--text-primary)]">Problem: </strong>
                      {product.problem}
                    </p>
                    <p>
                      <strong className="text-[var(--text-primary)]">What it does: </strong>
                      {product.whatItDoes}
                    </p>
                    <div className="p-3 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] flex items-start gap-2">
                      <ShieldCheck className="w-4 h-4 text-[var(--positive-text)] mt-0.5 flex-shrink-0" />
                      <div className="text-xs text-[var(--text-primary)]">
                        <strong>Human control: </strong>
                        <span className="text-[var(--text-secondary)]">{product.humanControl}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-5 mt-6 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
                  <ProductExternalLinks
                    liveUrl={product.liveUrl}
                    githubUrl={product.githubUrl}
                    productName={product.name}
                  />
                  <Link
                    href={`/products/${product.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[var(--accent-text)] hover:underline"
                  >
                    <span>Open Page</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
