'use client';

import React from 'react';
import Link from 'next/link';
import { MapPin, Clock, ArrowRight } from 'lucide-react';
import { content } from '@/data/content';

export const ExperienceSection: React.FC = () => {
  const { experienceSection, experience } = content;

  return (
    <section id="experience" className="py-16 lg:py-24 bg-[#F7F8FC] relative border-b border-[#E1E5EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#EEEBFF] border border-[#D4CCFC] text-[#6C5CE7] text-xs font-mono font-semibold tracking-wider uppercase mb-3">
              {experienceSection.eyebrow}
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#172033] tracking-tight leading-tight">
              {experienceSection.heading}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#5F687A] font-normal leading-relaxed">
              {experienceSection.subheading}
            </p>
          </div>

          <Link
            href="/about#journey"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-[#EEEBFF] text-[#172033] hover:text-[#6C5CE7] border border-[#E1E5EE] hover:border-[#D4CCFC] text-xs font-semibold transition-all shadow-sm self-start md:self-auto"
          >
            <span>Full Career Journey and Toolbox</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#6C5CE7]" />
          </Link>
        </div>

        {/* 3 Compact Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {experience.map((role) => (
            <article
              key={`${role.company}-${role.period}`}
              className="p-6 sm:p-7 rounded-2xl bg-white border border-[#E1E5EE] shadow-[0_2px_12px_-2px_rgba(23,32,51,0.05)] hover:border-[#6C5CE7]/40 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-[#E1E5EE]">
                  <span className="px-2.5 py-1 rounded-md bg-[#EEEBFF] border border-[#D4CCFC] text-[#6C5CE7] text-[11px] font-mono font-semibold">
                    {role.domain}
                  </span>
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#5F687A]">
                    <Clock className="w-3.5 h-3.5 text-[#6C5CE7]" />
                    <span className="font-semibold text-[#172033]">{role.period}</span>
                  </div>
                </div>

                <h3 className="text-xl font-extrabold text-[#172033] tracking-tight">
                  {role.company}
                </h3>
                <div className="text-sm font-bold text-[#6C5CE7] mt-1">
                  {role.title}
                </div>
                <div className="flex items-center gap-1.5 text-xs font-mono text-[#5F687A] mt-2 mb-4">
                  <MapPin className="w-3.5 h-3.5 text-[#5F687A] flex-shrink-0" />
                  <span>{role.location}</span>
                </div>

                <p className="text-xs sm:text-sm text-[#5F687A] leading-relaxed">
                  {role.summary}
                </p>
              </div>

              <div className="pt-5 mt-5 border-t border-[#E1E5EE] flex flex-wrap gap-1.5">
                {role.focusAreas.slice(0, 4).map((area) => (
                  <span
                    key={area}
                    className="px-2.5 py-1 rounded-md bg-[#F7F8FC] border border-[#E1E5EE] text-[11px] font-mono text-[#172033]"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
