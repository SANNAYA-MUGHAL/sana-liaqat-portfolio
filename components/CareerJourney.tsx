'use client';

import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { content } from '@/data/content';

export const CareerJourney: React.FC = () => {
  const {
    careerJourneyEyebrow,
    careerJourneyHeading,
    careerJourneySubtitle,
    careerJourneyBanner,
    careerJourney,
  } = content.about;

  return (
    <section id="journey" className="py-16 lg:py-24 bg-[#F0F2FA] relative border-b border-[#E1E5EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#EEEBFF] border border-[#D4CCFC] text-[#6C5CE7] text-xs font-mono font-semibold tracking-wider uppercase mb-3">
            {careerJourneyEyebrow}
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#172033] tracking-tight leading-tight">
            {careerJourneyHeading}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#5F687A] font-normal leading-relaxed">
            {careerJourneySubtitle}
          </p>
        </div>

        <div className="space-y-4">
          {careerJourney.map((step, idx) => (
            <div
              key={step.stage}
              className="relative p-6 sm:p-7 rounded-2xl bg-white border border-[#E1E5EE] hover:border-[#6C5CE7]/40 transition-all duration-300 shadow-[0_2px_12px_-2px_rgba(23,32,51,0.05)] flex flex-col md:flex-row md:items-center justify-between gap-6 group"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#EEEBFF] border border-[#D4CCFC] flex items-center justify-center font-mono font-bold text-sm text-[#6C5CE7] flex-shrink-0 group-hover:bg-[#6C5CE7] group-hover:text-white transition-colors">
                  0{idx + 1}
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-[#172033] tracking-wide">
                    {step.stage}
                  </h3>
                  <p className="text-sm font-semibold text-[#6C5CE7] mt-0.5">
                    {step.subtitle}
                  </p>
                  <p className="text-xs sm:text-sm text-[#5F687A] mt-2 max-w-2xl leading-relaxed">
                    {step.insight}
                  </p>
                </div>
              </div>

              <div className="md:w-72 flex-shrink-0 pt-4 md:pt-0 border-t md:border-t-0 md:border-l border-[#E1E5EE] md:pl-6">
                <span className="text-[10px] font-mono text-[#5F687A] uppercase tracking-wider block mb-2 font-semibold">
                  Grounding Insight:
                </span>
                <ul className="space-y-1.5">
                  {step.details.map((d) => (
                    <li key={d} className="flex items-start gap-2 text-xs text-[#172033]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#6C5CE7] mt-0.5 flex-shrink-0" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-[#EEEBFF] border border-[#D4CCFC] text-center shadow-sm">
          <span className="text-xs font-mono text-[#6C5CE7] tracking-wider uppercase block mb-2 font-bold">
            ACCUMULATED PRODUCT PERSPECTIVE
          </span>
          <div className="text-base sm:text-xl font-extrabold text-[#172033] tracking-tight">
            {careerJourneyBanner}
          </div>
        </div>
      </div>
    </section>
  );
};
