'use client';

import React from 'react';
import { Briefcase, ShieldCheck, Headset, CheckCircle2, ArrowRight } from 'lucide-react';
import { content } from '@/data/content';

interface RoleCapabilitiesSectionProps {
  onSelectCvTrack: (trackId: string) => void;
}

export const RoleCapabilitiesSection: React.FC<RoleCapabilitiesSectionProps> = ({
  onSelectCvTrack,
}) => {
  const { roleCapabilitiesSection } = content;

  const getIcon = (id: string) => {
    switch (id) {
      case 'product-delivery':
        return Briefcase;
      case 'qa':
        return ShieldCheck;
      case 'technical-support':
        return Headset;
      default:
        return Briefcase;
    }
  };

  return (
    <section id="what-i-can-do" className="py-16 lg:py-24 bg-[#F0F2FA] relative border-b border-[#E1E5EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#EEEBFF] border border-[#D4CCFC] text-[#6C5CE7] text-xs font-mono font-semibold tracking-wider uppercase mb-3">
            {roleCapabilitiesSection.eyebrow}
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#172033] tracking-tight leading-tight">
            {roleCapabilitiesSection.heading}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#5F687A] leading-relaxed">
            {roleCapabilitiesSection.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {roleCapabilitiesSection.columns.map((col) => {
            const Icon = getIcon(col.id);
            return (
              <div
                key={col.id}
                className="p-6 sm:p-7 rounded-2xl bg-white border border-[#E1E5EE] shadow-[0_2px_12px_-2px_rgba(23,32,51,0.05)] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 pb-4 mb-5 border-b border-[#E1E5EE]">
                    <div className="w-10 h-10 rounded-xl bg-[#EEEBFF] border border-[#D4CCFC] flex items-center justify-center text-[#6C5CE7] flex-shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl font-bold text-[#172033]">
                      {col.title}
                    </h3>
                  </div>

                  <ul className="space-y-3.5">
                    {col.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-[#5F687A] leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#6C5CE7] mt-0.5 flex-shrink-0" />
                        <span className="text-[#172033]">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 mt-6 border-t border-[#E1E5EE]">
                  <a
                    href="#download-cv"
                    onClick={() => onSelectCvTrack(col.cvTrackId)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6C5CE7] hover:text-[#5B4BD5]"
                  >
                    <span>{col.cvLinkLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
