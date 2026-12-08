'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Layers, CreditCard, ShoppingBag, Search, Sparkles } from 'lucide-react';
import { content } from '@/data/content';

export const SelectedWork: React.FC = () => {
  const { selectedWorkSection, caseStudies } = content;
  const featuredStudies = caseStudies.filter((item) => item.featuredOnHome).slice(0, 4);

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
      default:
        return Sparkles;
    }
  };

  return (
    <section
      id="case-studies"
      className="py-16 lg:py-24 bg-[var(--bg-canvas)] relative border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent-text)] text-xs font-mono font-semibold tracking-wider uppercase mb-3">
              {selectedWorkSection.eyebrow}
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[var(--text-primary)] tracking-tight leading-tight">
              {selectedWorkSection.heading}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[var(--text-secondary)] font-normal leading-relaxed">
              {selectedWorkSection.subheading}
            </p>
          </div>

          <Link
            href="/work"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--bg-card)] hover:bg-[var(--accent-soft)] text-[var(--text-primary)] hover:text-[var(--accent-text)] border border-[var(--border-ui)] text-xs font-semibold transition-colors shadow-xs self-start md:self-auto"
          >
            <span>{selectedWorkSection.allWorkCtaLabel}</span>
            <ArrowRight className="w-3.5 h-3.5 text-[var(--accent-text)]" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {featuredStudies.map((project) => {
            const Icon = getCategoryIcon(project.category);
            return (
              <Link
                key={project.id}
                href={`/work/${project.slug}`}
                className="group relative rounded-2xl bg-[var(--bg-card)] border border-[var(--border-subtle)] hover:border-[var(--accent)] p-6 sm:p-7 flex flex-col justify-between transition-all duration-200 shadow-xs"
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

                  <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2 group-hover:text-[var(--accent-text)] transition-colors">
                    {project.homeTitle}
                  </h3>

                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed mb-5">
                    {project.shortDescription}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md bg-[var(--bg-subtle)] text-[11px] font-mono text-[var(--text-secondary)] font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs font-bold text-[var(--accent-text)]">
                    <span>{project.metric}</span>
                    <span className="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                      <span>Read Case Study</span>
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};
