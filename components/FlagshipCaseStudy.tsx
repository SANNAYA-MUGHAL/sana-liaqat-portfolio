'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { content } from '@/data/content';

export const FlagshipCaseStudy: React.FC = () => {
  const { flagshipSection, caseStudies } = content;
  const flagship = caseStudies.find((item) => item.isFlagship) || caseStudies[0];

  return (
    <section id="flagship-case-study" className="py-16 lg:py-24 bg-[#F0F2FA] relative border-b border-[#E1E5EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Eyebrow & Heading */}
        <div className="max-w-3xl mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#EEEBFF] border border-[#D4CCFC] text-[#6C5CE7] text-xs font-mono font-semibold tracking-wider uppercase mb-3">
            {flagshipSection.eyebrow}
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#172033] tracking-tight leading-tight">
            {flagshipSection.heading}
          </h2>
        </div>

        {/* Compact High-Signal Card */}
        <div className="rounded-3xl bg-white border border-[#E1E5EE] shadow-[0_4px_24px_rgba(23,32,51,0.06)] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
              <span className="px-2.5 py-1 rounded-md bg-[#EEEBFF] border border-[#D4CCFC] text-[#6C5CE7] font-semibold">
                {flagship.company}
              </span>
              <span className="px-2.5 py-1 rounded-md bg-[#F7F8FC] border border-[#E1E5EE] text-[#5F687A] font-medium">
                {flagship.domain}
              </span>
            </div>

            <p className="text-sm sm:text-base text-[#5F687A] leading-relaxed">
              {flagship.problem}
            </p>

            {flagship.productInsight && (
              <blockquote className="p-4 rounded-xl bg-[#EEEBFF]/70 border-l-4 border-l-[#6C5CE7] text-[#172033] font-bold text-base sm:text-lg">
                &ldquo;{flagship.productInsight}&rdquo;
              </blockquote>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              {flagship.solution.keyFeatures.slice(0, 3).map((feat) => (
                <div
                  key={feat}
                  className="p-3 rounded-xl bg-[#F7F8FC] border border-[#E1E5EE] flex items-start gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                  <span className="text-xs font-semibold text-[#172033] leading-snug">
                    {feat}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Outcome Column + CTA */}
          <div className="lg:col-span-4 lg:border-l lg:border-[#E1E5EE] lg:pl-8 flex flex-col justify-between gap-6">
            <div className="p-6 rounded-2xl bg-[#F7F8FC] border border-[#E1E5EE]">
              <span className="text-[11px] font-mono text-[#5F687A] uppercase font-semibold tracking-wider block mb-2">
                Measured Outcome
              </span>
              <div className="text-4xl sm:text-5xl font-extrabold text-emerald-600 tracking-tight mb-2">
                {flagship.metric}
              </div>
              <p className="text-xs sm:text-sm text-[#5F687A] leading-relaxed">
                {flagship.outcome.description}
              </p>
            </div>

            <Link
              href={`/work/${flagship.slug}`}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#6C5CE7] hover:bg-[#5B4BD5] text-white font-semibold text-sm shadow-md shadow-[#6C5CE7]/25 transition-all hover:-translate-y-0.5"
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
