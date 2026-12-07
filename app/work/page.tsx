'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Layers, CreditCard, ShoppingBag, Bell, LineChart, Search, Sparkles } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { content } from '@/data/content';

export default function WorkPage() {
  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const { caseStudies } = content;

  const categories = [
    'ALL',
    'PRODUCT DISCOVERY',
    'PLATFORM',
    'PAYMENTS',
    'MARKETPLACE',
    'AUTOMATION',
    'ANALYTICS',
  ];

  const filteredProjects =
    activeCategory === 'ALL'
      ? caseStudies
      : caseStudies.filter((p) => p.category === activeCategory);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'PRODUCT DISCOVERY':
        return Search;
      case 'PLATFORM':
        return Layers;
      case 'PAYMENTS':
        return CreditCard;
      case 'MARKETPLACE':
        return ShoppingBag;
      case 'AUTOMATION':
        return Bell;
      case 'ANALYTICS':
        return LineChart;
      default:
        return Sparkles;
    }
  };

  return (
    <div className="min-h-screen bg-background text-[#172033] flex flex-col">
      <Navbar />

      <main className="flex-grow pt-28 pb-20 lg:pt-36 lg:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Page Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#EEEBFF] border border-[#D4CCFC] text-[#6C5CE7] text-xs font-mono font-semibold tracking-wider uppercase mb-3">
                ALL WORK
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#172033] tracking-tight leading-tight">
                Product Case Studies
              </h1>
              <p className="mt-4 text-base sm:text-lg text-[#5F687A] leading-relaxed">
                Six initiatives across product discovery, super-app SDK integrations, split payments, store fulfilment, automated order lifecycle escalation and delivery slot demand analysis.
              </p>
            </div>

            <Link
              href="/products"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-[#EEEBFF] text-[#172033] hover:text-[#6C5CE7] border border-[#E1E5EE] text-xs font-semibold transition-all shadow-sm self-start md:self-auto"
            >
              <span>View Built AI Products</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#6C5CE7]" />
            </Link>
          </div>

          {/* Category Filters */}
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-mono font-semibold whitespace-nowrap transition-all ${
                  activeCategory === cat
                    ? 'bg-[#6C5CE7] text-white shadow-md shadow-[#6C5CE7]/30'
                    : 'bg-white text-[#5F687A] hover:text-[#172033] hover:bg-[#F0F2FA] border border-[#E1E5EE]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* 6 Case Study Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredProjects.map((project) => {
              const Icon = getCategoryIcon(project.category);
              return (
                <Link
                  key={project.id}
                  href={`/work/${project.slug}`}
                  className="group relative rounded-2xl bg-white border border-[#E1E5EE] hover:border-[#6C5CE7]/60 p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 shadow-[0_2px_12px_-2px_rgba(23,32,51,0.05)] hover:shadow-[0_12px_30px_-4px_rgba(108,92,231,0.12)]"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-bold text-[#6C5CE7] tracking-wider">
                          {project.projectNumber}
                        </span>
                        <span className="text-[#CBD5E1]">|</span>
                        <span className="text-[11px] font-mono text-[#5F687A] uppercase font-semibold">
                          {project.category}
                        </span>
                      </div>
                      <div className="p-2 rounded-lg bg-[#EEEBFF] text-[#6C5CE7] group-hover:bg-[#6C5CE7] group-hover:text-white transition-colors">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>

                    <h2 className="text-xl font-bold text-[#172033] mb-2 group-hover:text-[#6C5CE7] transition-colors">
                      {project.title}
                    </h2>

                    <p className="text-xs sm:text-sm text-[#5F687A] leading-relaxed mb-5">
                      {project.shortDescription}
                    </p>
                  </div>

                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#EEEBFF] border border-[#D4CCFC] text-[#6C5CE7] text-xs font-mono font-semibold mb-4">
                      <span>{project.metric}</span>
                    </div>

                    <div className="pt-4 border-t border-[#E1E5EE] flex flex-wrap gap-1.5 mb-4">
                      {project.tags.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-md bg-[#F0F2FA] text-[11px] font-mono text-[#5F687A] font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between text-xs font-bold text-[#6C5CE7]">
                      <span>Read Case Study</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
