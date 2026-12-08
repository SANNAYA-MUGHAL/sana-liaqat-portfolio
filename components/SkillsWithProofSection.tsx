'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Database, FileEdit } from 'lucide-react';
import { content } from '@/data/content';

interface SkillsWithProofSectionProps {
  mode: 'home' | 'about';
}

export const SkillsWithProofSection: React.FC<SkillsWithProofSectionProps> = ({
  mode,
}) => {
  const { skillsWithProofSection } = content;
  const [showAllOnAbout, setShowAllOnAbout] = useState(false);

  const featuredItems = skillsWithProofSection.items.filter((item) => item.featuredOnHome);
  const remainingItems = skillsWithProofSection.items.filter((item) => !item.featuredOnHome);

  const visibleItems =
    mode === 'home'
      ? featuredItems
      : showAllOnAbout
      ? skillsWithProofSection.items
      : remainingItems;

  return (
    <section
      id="skills-with-proof"
      className={`py-16 lg:py-24 relative border-b border-[var(--border-subtle)] ${
        mode === 'home' ? 'bg-[var(--bg-subtle)]' : 'bg-[var(--bg-canvas)]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent-text)] text-xs font-mono font-semibold tracking-wider uppercase mb-3">
              {skillsWithProofSection.eyebrow}
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[var(--text-primary)] tracking-tight leading-tight">
              {mode === 'home' ? skillsWithProofSection.heading : skillsWithProofSection.aboutHeading}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              {mode === 'home' ? skillsWithProofSection.subheading : skillsWithProofSection.aboutSubheading}
            </p>
          </div>

          {mode === 'home' ? (
            <Link
              href="/about#skills-with-proof"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--bg-card)] hover:bg-[var(--accent-soft)] text-[var(--text-primary)] hover:text-[var(--accent-text)] border border-[var(--border-ui)] text-xs font-semibold transition-colors shadow-xs self-start md:self-auto"
            >
              <span>{skillsWithProofSection.viewMoreLabel}</span>
              <ArrowRight className="w-3.5 h-3.5 text-[var(--accent-text)]" />
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => setShowAllOnAbout((prev) => !prev)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--bg-card)] hover:bg-[var(--accent-soft)] text-[var(--text-primary)] hover:text-[var(--accent-text)] border border-[var(--border-ui)] text-xs font-semibold transition-colors shadow-xs self-start md:self-auto"
            >
              <span>
                {showAllOnAbout
                  ? `Show remaining ${remainingItems.length} skills`
                  : `Show all ${skillsWithProofSection.items.length} skills`}
              </span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleItems.map((item) => (
            <div
              key={item.id}
              className={`p-6 sm:p-7 rounded-2xl bg-[var(--bg-card)] border shadow-xs flex flex-col justify-between ${
                item.isTodo
                  ? 'border-dashed border-[var(--border-ui)]'
                  : 'border-[var(--border-subtle)]'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3 pb-3 border-b border-[var(--border-subtle)]">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-[var(--accent-soft)] border border-[var(--accent-border)] flex items-center justify-center text-[var(--accent-text)] flex-shrink-0">
                      {item.isTodo ? (
                        <FileEdit className="w-4 h-4" />
                      ) : (
                        <Database className="w-4 h-4" />
                      )}
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                      {item.skill}
                    </h3>
                  </div>

                  {item.isTodo ? (
                    <span className="px-2.5 py-0.5 rounded-full bg-[var(--bg-canvas)] border border-[var(--border-ui)] text-[10px] font-mono font-semibold text-[var(--text-muted)] uppercase">
                      TODO
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[var(--positive-soft)] border border-[var(--positive-border)] text-[10px] font-mono font-bold text-[var(--positive-text)] uppercase">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>Verified Proof</span>
                    </span>
                  )}
                </div>

                <div className="text-xs sm:text-sm leading-relaxed">
                  <span className="text-[11px] font-mono font-bold text-[var(--accent-text)] uppercase tracking-wider block mb-1">
                    Where I Used It
                  </span>
                  <p className={item.isTodo ? 'text-[var(--text-muted)] font-mono text-xs' : 'text-[var(--text-primary)]'}>
                    {item.where}
                  </p>
                </div>

                <div className="text-xs sm:text-sm leading-relaxed">
                  <span className="text-[11px] font-mono font-bold text-[var(--accent-text)] uppercase tracking-wider block mb-1">
                    What I Did and Result
                  </span>
                  <p className={item.isTodo ? 'text-[var(--text-muted)] font-mono text-xs' : 'text-[var(--text-secondary)]'}>
                    {item.whatIDid}
                  </p>
                </div>
              </div>

              <div className="pt-4 mt-5 border-t border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-primary)]">
                {item.summaryLine}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
