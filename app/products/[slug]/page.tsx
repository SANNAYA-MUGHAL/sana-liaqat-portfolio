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
    <div className="min-h-screen bg-background text-[#172033] flex flex-col">
      <Navbar />

      <main className="flex-grow pt-28 pb-20 lg:pt-36 lg:pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#5F687A] hover:text-[#6C5CE7] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Built Products</span>
          </Link>

          <div className="rounded-3xl bg-white border border-[#E1E5EE] shadow-[0_4px_24px_rgba(23,32,51,0.06)] p-6 sm:p-10 space-y-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#EEEBFF] border border-[#D4CCFC] text-[#6C5CE7] text-xs font-mono font-semibold uppercase">
                  {product.category}
                </span>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-[#172033] tracking-tight mt-4">
                  {product.name}
                </h1>
                <p className="mt-2 text-base sm:text-lg text-[#5F687A]">
                  {product.tagline}
                </p>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-[#EEEBFF] border border-[#D4CCFC] flex items-center justify-center text-[#6C5CE7] flex-shrink-0">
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

            <div className="border-t border-[#E1E5EE] pt-6 space-y-6 text-sm sm:text-base text-[#5F687A] leading-relaxed">
              <div>
                <h2 className="text-base font-bold text-[#172033] mb-1.5">Overview</h2>
                <p>{product.overview}</p>
              </div>

              <div>
                <h2 className="text-base font-bold text-[#172033] mb-1.5">The Problem</h2>
                <p>{product.problem}</p>
              </div>

              <div>
                <h2 className="text-base font-bold text-[#172033] mb-1.5">What It Does</h2>
                <p>{product.whatItDoes}</p>
              </div>

              <div className="p-5 rounded-2xl bg-[#F7F8FC] border border-[#E1E5EE] flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h2 className="text-sm font-bold text-[#172033] mb-1">
                    How Humans Stay in Control
                  </h2>
                  <p className="text-xs sm:text-sm text-[#5F687A]">{product.humanControl}</p>
                </div>
              </div>

              <div>
                <h2 className="text-base font-bold text-[#172033] mb-3">Workflow Steps</h2>
                <ul className="space-y-2.5">
                  {product.workflowSteps.map((step) => (
                    <li key={step} className="flex items-start gap-2.5 text-sm text-[#172033]">
                      <CheckCircle2 className="w-4 h-4 text-[#6C5CE7] mt-0.5 flex-shrink-0" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Navigation between built products */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <Link
              href={`/products/${prevProduct.slug}`}
              className="p-4 rounded-2xl bg-white border border-[#E1E5EE] hover:border-[#6C5CE7]/50 flex items-center gap-3 text-xs font-semibold text-[#172033] hover:text-[#6C5CE7] transition-colors"
            >
              <ArrowLeft className="w-4 h-4 flex-shrink-0" />
              <span>Previous: {prevProduct.name}</span>
            </Link>
            <Link
              href={`/products/${nextProduct.slug}`}
              className="p-4 rounded-2xl bg-white border border-[#E1E5EE] hover:border-[#6C5CE7]/50 flex items-center justify-between sm:justify-end gap-3 text-xs font-semibold text-[#6C5CE7] transition-colors"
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
