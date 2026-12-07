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
    <section id="built-products" className="py-16 lg:py-24 bg-[#F0F2FA] relative border-b border-[#E1E5EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#EEEBFF] border border-[#D4CCFC] text-[#6C5CE7] text-xs font-mono font-semibold tracking-wider uppercase mb-3">
              {builtProductsSection.eyebrow}
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#172033] tracking-tight leading-tight">
              {builtProductsSection.heading}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#5F687A] font-normal leading-relaxed">
              {builtProductsSection.subheading}
            </p>
          </div>

          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-[#EEEBFF] text-[#172033] hover:text-[#6C5CE7] border border-[#E1E5EE] hover:border-[#D4CCFC] text-xs font-semibold transition-all shadow-sm self-start md:self-auto"
          >
            <span>{builtProductsSection.seeMoreLabel}</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#6C5CE7]" />
          </Link>
        </div>

        {/* 4 Built Product Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {featuredProducts.map((product) => (
            <div
              key={product.slug}
              className="rounded-2xl bg-white border border-[#E1E5EE] hover:border-[#6C5CE7]/50 p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 shadow-[0_2px_12px_-2px_rgba(23,32,51,0.05)] hover:shadow-[0_12px_30px_-4px_rgba(108,92,231,0.12)]"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-mono font-semibold text-[#6C5CE7] uppercase tracking-wider">
                      {product.category}
                    </span>
                    <h3 className="text-xl font-bold text-[#172033] mt-1">
                      <Link href={`/products/${product.slug}`} className="hover:text-[#6C5CE7] transition-colors">
                        {product.name}
                      </Link>
                    </h3>
                    <p className="text-xs font-medium text-[#5F687A] mt-0.5">
                      {product.tagline}
                    </p>
                  </div>
                  <div className="p-2 rounded-lg bg-[#EEEBFF] text-[#6C5CE7] flex-shrink-0">
                    <Bot className="w-4 h-4" />
                  </div>
                </div>

                <div className="space-y-3 text-xs sm:text-sm text-[#5F687A] leading-relaxed">
                  <div>
                    <span className="font-bold text-[#172033]">Problem: </span>
                    <span>{product.problem}</span>
                  </div>
                  <div>
                    <span className="font-bold text-[#172033]">What it does: </span>
                    <span>{product.whatItDoes}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#F7F8FC] border border-[#E1E5EE] flex items-start gap-2.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                    <div className="text-xs text-[#172033]">
                      <span className="font-bold">Human control: </span>
                      <span className="text-[#5F687A]">{product.humanControl}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-5 mt-6 border-t border-[#E1E5EE] flex flex-wrap items-center justify-between gap-3">
                <ProductExternalLinks
                  liveUrl={product.liveUrl}
                  githubUrl={product.githubUrl}
                  productName={product.name}
                />
                <Link
                  href={`/products/${product.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#6C5CE7] hover:text-[#5B4BD5]"
                >
                  <span>Product Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* See more row for FinanceFlow and Bienvenue */}
        {additionalProducts.length > 0 && (
          <div className="mt-8 p-5 rounded-2xl bg-white border border-[#E1E5EE] flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
            <div className="text-sm text-[#5F687A]">
              <span className="font-bold text-[#172033]">More built products: </span>
              {additionalProducts.map((item, idx) => (
                <React.Fragment key={item.slug}>
                  <Link
                    href={`/products/${item.slug}`}
                    className="font-semibold text-[#6C5CE7] hover:underline"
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
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6C5CE7] hover:text-[#5B4BD5] shrink-0"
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
