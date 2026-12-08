import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowLeft, ArrowRight, Bot, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ProductExternalLinks } from '@/components/ProductExternalLinks';
import { content, getBuiltProductBySlug } from '@/data/content';

interface ProductPageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return content.builtProducts.map((product) => ({
    slug: product.slug,
  }));
}

export function generateMetadata({ params }: ProductPageProps): Metadata {
  const product = getBuiltProductBySlug(params.slug);
  if (!product) {
    return { title: 'Built Product | Sana Liaqat' };
  }
  return {
    title: `${product.name} | Sana Liaqat`,
    description: `${product.tagline}. ${product.whatItDoes}`,
  };
}

export default function BuiltProductDetailPage({ params }: ProductPageProps) {
  const index = content.builtProducts.findIndex((p) => p.slug === params.slug);
  if (index === -1) {
    notFound();
  }

  const product = content.builtProducts[index];
  const prevProduct =
    index > 0 ? content.builtProducts[index - 1] : content.builtProducts[content.builtProducts.length - 1];
  const nextProduct =
    index < content.builtProducts.length - 1 ? content.builtProducts[index + 1] : content.builtProducts[0];

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] flex flex-col">
      <Navbar />

      <main className="flex-grow pt-28 pb-20 lg:pt-36 lg:pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[var(--text-secondary)] hover:text-[var(--accent-text)] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Built Products</span>
          </Link>

          <div className="rounded-3xl bg-[var(--bg-card)] border border-[var(--border-subtle)] shadow-sm p-6 sm:p-10 space-y-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent-text)] text-xs font-mono font-semibold uppercase">
                  {product.category}
                </span>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-[var(--text-primary)] tracking-tight mt-4">
                  {product.name}
                </h1>
                <p className="mt-2 text-base sm:text-lg text-[var(--text-secondary)]">
                  {product.tagline}
                </p>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-[var(--accent-soft)] border border-[var(--accent-border)] flex items-center justify-center text-[var(--accent-text)] flex-shrink-0">
                <Bot className="w-6 h-6" />
              </div>
            </div>

            <div className="pt-2">
              <ProductExternalLinks
                liveUrl={product.liveUrl}
                githubUrl={product.githubUrl}
                productName={product.name}
              />
            </div>

            <div className="border-t border-[var(--border-subtle)] pt-6 space-y-6 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              <div>
                <h2 className="text-base font-bold text-[var(--text-primary)] mb-1.5">Overview</h2>
                <p>{product.overview}</p>
              </div>

              <div>
                <h2 className="text-base font-bold text-[var(--text-primary)] mb-1.5">The Problem</h2>
                <p>{product.problem}</p>
              </div>

              <div>
                <h2 className="text-base font-bold text-[var(--text-primary)] mb-1.5">What It Does</h2>
                <p>{product.whatItDoes}</p>
              </div>

              <div className="p-5 rounded-2xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[var(--positive-text)] mt-0.5 flex-shrink-0" />
                <div>
                  <h2 className="text-sm font-bold text-[var(--text-primary)] mb-1">
                    How Humans Stay in Control
                  </h2>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)]">{product.humanControl}</p>
                </div>
              </div>

              <div>
                <h2 className="text-base font-bold text-[var(--text-primary)] mb-3">Workflow Steps</h2>
                <ul className="space-y-2.5">
                  {product.workflowSteps.map((step) => (
                    <li key={step} className="flex items-start gap-2.5 text-sm text-[var(--text-primary)]">
                      <CheckCircle2 className="w-4 h-4 text-[var(--accent-text)] mt-0.5 flex-shrink-0" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <Link
              href={`/products/${prevProduct.slug}`}
              className="p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-ui)] hover:border-[var(--accent)] flex items-center gap-3 text-xs font-semibold text-[var(--text-primary)] hover:text-[var(--accent-text)] transition-colors"
            >
              <ArrowLeft className="w-4 h-4 flex-shrink-0" />
              <span>Previous: {prevProduct.name}</span>
            </Link>
            <Link
              href={`/products/${nextProduct.slug}`}
              className="p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-ui)] hover:border-[var(--accent)] flex items-center justify-between sm:justify-end gap-3 text-xs font-semibold text-[var(--accent-text)] transition-colors"
            >
              <span>Next: {nextProduct.name}</span>
              <ArrowRight className="w-4 h-4 flex-shrink-0" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
