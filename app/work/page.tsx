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
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] flex flex-col">
      <Navbar />

      <main className="flex-grow pt-28 pb-20 lg:pt-36 lg:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent-text)] text-xs font-mono font-semibold tracking-wider uppercase mb-3">
                ALL WORK
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[var(--text-primary)] tracking-tight leading-tight">
                Product Case Studies
              </h1>
              <p className="mt-4 text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
                Six initiatives across product discovery, super-app SDK integrations, split payments, store fulfilment, automated order lifecycle escalation and delivery slot demand analysis.
              </p>
            </div>

            <Link
              href="/products"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--bg-card)] hover:bg-[var(--accent-soft)] text-[var(--text-primary)] hover:text-[var(--accent-text)] border border-[var(--border-ui)] text-xs font-semibold transition-colors shadow-xs self-start md:self-auto"
            >
              <span>View Built AI Products</span>
              <ArrowRight className="w-3.5 h-3.5 text-[var(--accent-text)]" />
            </Link>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-mono font-semibold whitespace-nowrap transition-colors ${
                  activeCategory === cat
                    ? 'bg-[var(--accent)] text-[var(--on-accent)] shadow-xs'
                    : 'bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] border border-[var(--border-ui)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredProjects.map((project) => {
              const Icon = getCategoryIcon(project.category);
              return (
                <Link
                  key={project.id}
                  href={`/work/${project.slug}`}
                  className="group relative rounded-2xl bg-[var(--bg-card)] border border-[var(--border-subtle)] hover:border-[var(--accent)] p-6 sm:p-7 flex flex-col justify-between transition-colors shadow-xs"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-bold text-[var(--accent-text)] tracking-wider">
                          {project.projectNumber}
                        </span>
                        <span className="text-[var(--text-muted)]">|</span>
                        <span className="text-[11px] font-mono text-[var(--text-muted)] uppercase font-semibold">
                          {project.category}
                        </span>
                      </div>
                      <div className="p-2 rounded-lg bg-[var(--accent-soft)] text-[var(--accent-text)] group-hover:bg-[var(--accent)] group-hover:text-[var(--on-accent)] transition-colors">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>

                    <h2 className="text-xl font-bold text-[var(--text-primary)] mb-2 group-hover:text-[var(--accent-text)] transition-colors">
                      {project.title}
                    </h2>

                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed mb-5">
                      {project.shortDescription}
                    </p>
                  </div>

                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent-text)] text-xs font-mono font-semibold mb-4">
                      <span>{project.metric}</span>
                    </div>

                    <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap gap-1.5 mb-4">
                      {project.tags.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-md bg-[var(--bg-subtle)] text-[11px] font-mono text-[var(--text-secondary)] font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between text-xs font-bold text-[var(--accent-text)]">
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
