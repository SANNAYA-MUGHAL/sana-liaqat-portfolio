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
      className={`py-16 lg:py-24 relative border-b border-[#E1E5EE] ${
        mode === 'home' ? 'bg-[#F0F2FA]' : 'bg-[#F7F8FC]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#EEEBFF] border border-[#D4CCFC] text-[#6C5CE7] text-xs font-mono font-semibold tracking-wider uppercase mb-3">
              {skillsWithProofSection.eyebrow}
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#172033] tracking-tight leading-tight">
              {mode === 'home' ? skillsWithProofSection.heading : skillsWithProofSection.aboutHeading}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#5F687A] leading-relaxed">
              {mode === 'home' ? skillsWithProofSection.subheading : skillsWithProofSection.aboutSubheading}
            </p>
          </div>

          {mode === 'home' ? (
            <Link
              href="/about#skills-with-proof"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-[#EEEBFF] text-[#172033] hover:text-[#6C5CE7] border border-[#E1E5EE] hover:border-[#D4CCFC] text-xs font-semibold transition-all shadow-sm self-start md:self-auto"
            >
              <span>{skillsWithProofSection.viewMoreLabel}</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#6C5CE7]" />
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => setShowAllOnAbout((prev) => !prev)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-[#EEEBFF] text-[#172033] hover:text-[#6C5CE7] border border-[#E1E5EE] hover:border-[#D4CCFC] text-xs font-semibold transition-all shadow-sm self-start md:self-auto"
            >
              <span>
                {showAllOnAbout
                  ? `Show remaining ${remainingItems.length} skills`
                  : `Show all ${skillsWithProofSection.items.length} skills`}
              </span>
            </button>
          )}
        </div>

        {/* Cards Grid: Skill name, Where I used it, and What I did / Result */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleItems.map((item) => (
            <div
              key={item.id}
              className={`p-6 sm:p-7 rounded-2xl bg-white border transition-all shadow-[0_2px_12px_-2px_rgba(23,32,51,0.05)] flex flex-col justify-between ${
                item.isTodo
                  ? 'border-dashed border-[#CBD5E1]'
                  : 'border-[#E1E5EE] hover:border-[#6C5CE7]/50'
              }`}
            >
              <div className="space-y-4">
                {/* 1. Skill Name */}
                <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#E1E5EE]">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-[#EEEBFF] border border-[#D4CCFC] flex items-center justify-center text-[#6C5CE7] flex-shrink-0">
                      {item.isTodo ? (
                        <FileEdit className="w-4 h-4" />
                      ) : (
                        <Database className="w-4 h-4" />
                      )}
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-[#172033]">
                      {item.skill}
                    </h3>
                  </div>

                  {item.isTodo ? (
                    <span className="px-2.5 py-0.5 rounded-full bg-[#F7F8FC] border border-[#CBD5E1] text-[10px] font-mono font-semibold text-[#5F687A] uppercase">
                      TODO
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[10px] font-mono font-bold text-emerald-700 uppercase">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>Verified Proof</span>
                    </span>
                  )}
                </div>

                {/* 2. Where I used it */}
                <div className="text-xs sm:text-sm leading-relaxed">
                  <span className="text-[11px] font-mono font-bold text-[#6C5CE7] uppercase tracking-wider block mb-1">
                    Where I Used It
                  </span>
                  <p className={item.isTodo ? 'text-[#5F687A] font-mono text-xs' : 'text-[#172033]'}>
                    {item.where}
                  </p>
                </div>

                {/* 3. What I did & Result */}
                <div className="text-xs sm:text-sm leading-relaxed space-y-2.5">
                  <div>
                    <span className="text-[11px] font-mono font-bold text-[#6C5CE7] uppercase tracking-wider block mb-1">
                      What I Did and Result
                    </span>
                    <p className={item.isTodo ? 'text-[#5F687A] font-mono text-xs' : 'text-[#5F687A]'}>
                      {item.whatIDid}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 mt-5 border-t border-[#E1E5EE] text-xs font-semibold text-[#172033]">
                {item.summaryLine}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
