'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { content } from '@/data/content';

export const FlagshipCaseStudy: React.FC = () => {
  const { flagshipSection, caseStudies } = content;
  const flagship = caseStudies.find((item) => item.isFlagship) || caseStudies[0];

  return (
    <section
      id="flagship-case-study"
      className="py-16 lg:py-24 bg-[var(--bg-subtle)] relative border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent-text)] text-xs font-mono font-semibold tracking-wider uppercase mb-3">
            {flagshipSection.eyebrow}
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[var(--text-primary)] tracking-tight leading-tight">
            {flagshipSection.heading}
          </h2>
        </div>

        <div className="rounded-3xl bg-[var(--bg-card)] border border-[var(--border-subtle)] shadow-sm p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
              <span className="px-2.5 py-1 rounded-md bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent-text)] font-semibold">
                {flagship.company}
              </span>
              <span className="px-2.5 py-1 rounded-md bg-[var(--bg-canvas)] border border-[var(--border-subtle)] text-[var(--text-muted)] font-medium">
                {flagship.domain}
              </span>
            </div>

            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              {flagship.problem}
            </p>

            {flagship.productInsight && (
              <blockquote className="p-4 rounded-xl bg-[var(--accent-soft)] border-l-4 border-l-[var(--accent)] text-[var(--text-primary)] font-bold text-base sm:text-lg">
                &ldquo;{flagship.productInsight}&rdquo;
              </blockquote>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              {flagship.solution.keyFeatures.slice(0, 3).map((feat) => (
                <div
                  key={feat}
                  className="p-3 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] flex items-start gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-[var(--positive-text)] mt-0.5 flex-shrink-0" />
                  <span className="text-xs font-semibold text-[var(--text-primary)] leading-snug">
                    {feat}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 lg:border-l lg:border-[var(--border-subtle)] lg:pl-8 flex flex-col justify-between gap-6">
            <div className="p-6 rounded-2xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)]">
              <span className="text-[11px] font-mono text-[var(--text-muted)] uppercase font-semibold tracking-wider block mb-2">
                Measured Outcome
              </span>
              <div className="text-4xl sm:text-5xl font-extrabold text-[var(--positive-text)] tracking-tight mb-2">
                {flagship.metric}
              </div>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                {flagship.outcome.description}
              </p>
            </div>

            <Link
              href={`/work/${flagship.slug}`}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--on-accent)] font-semibold text-sm shadow-sm transition-colors"
            >
              <span>{flagshipSection.ctaLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
