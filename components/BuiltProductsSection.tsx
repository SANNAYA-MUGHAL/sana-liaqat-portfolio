'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Bot, ShieldCheck } from 'lucide-react';
import { content } from '@/data/content';
import { ProductExternalLinks } from './ProductExternalLinks';

export const BuiltProductsSection: React.FC = () => {
  const { builtProductsSection, builtProducts } = content;
  const featuredProducts = builtProducts.filter((p) => p.featuredOnHome);
  const additionalProducts = builtProducts.filter((p) => !p.featuredOnHome);

  return (
    <section
      id="built-products"
      className="py-16 lg:py-24 bg-[var(--bg-subtle)] relative border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent-text)] text-xs font-mono font-semibold tracking-wider uppercase mb-3">
              {builtProductsSection.eyebrow}
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[var(--text-primary)] tracking-tight leading-tight">
              {builtProductsSection.heading}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[var(--text-secondary)] font-normal leading-relaxed">
              {builtProductsSection.subheading}
            </p>
          </div>

          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--bg-card)] hover:bg-[var(--accent-soft)] text-[var(--text-primary)] hover:text-[var(--accent-text)] border border-[var(--border-ui)] text-xs font-semibold transition-colors shadow-xs self-start md:self-auto"
          >
            <span>{builtProductsSection.seeMoreLabel}</span>
            <ArrowRight className="w-3.5 h-3.5 text-[var(--accent-text)]" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {featuredProducts.map((product) => (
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
                    <h3 className="text-xl font-bold text-[var(--text-primary)] mt-1">
                      <Link href={`/products/${product.slug}`} className="hover:text-[var(--accent-text)] transition-colors">
                        {product.name}
                      </Link>
                    </h3>
                    <p className="text-xs font-medium text-[var(--text-muted)] mt-0.5">
                      {product.tagline}
                    </p>
                  </div>
                  <div className="p-2 rounded-lg bg-[var(--accent-soft)] text-[var(--accent-text)] flex-shrink-0">
                    <Bot className="w-4 h-4" />
                  </div>
                </div>

                <div className="space-y-3 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  <div>
                    <span className="font-bold text-[var(--text-primary)]">Problem: </span>
                    <span>{product.problem}</span>
                  </div>
                  <div>
                    <span className="font-bold text-[var(--text-primary)]">What it does: </span>
                    <span>{product.whatItDoes}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] flex items-start gap-2.5">
                    <ShieldCheck className="w-4 h-4 text-[var(--positive-text)] mt-0.5 flex-shrink-0" />
                    <div className="text-xs text-[var(--text-primary)]">
                      <span className="font-bold">Human control: </span>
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
                  <span>Product Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {additionalProducts.length > 0 && (
          <div className="mt-8 p-5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
            <div className="text-sm text-[var(--text-secondary)]">
              <span className="font-bold text-[var(--text-primary)]">More built products: </span>
              {additionalProducts.map((item, idx) => (
                <React.Fragment key={item.slug}>
                  <Link
                    href={`/products/${item.slug}`}
                    className="font-semibold text-[var(--accent-text)] hover:underline"
                  >
                    {item.name}
                  </Link>
                  {idx < additionalProducts.length - 1 ? ', ' : ''}
                </React.Fragment>
              ))}
              <span> | {builtProductsSection.seeMoreDescription}</span>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent-text)] hover:underline shrink-0"
            >
              <span>See all 6 products</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};
