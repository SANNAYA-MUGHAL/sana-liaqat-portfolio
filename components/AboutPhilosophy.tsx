'use client';

import React from 'react';
import { content } from '@/data/content';

export const AboutPhilosophy: React.FC = () => {
  const { philosophy } = content.about;

  return (
    <section id="philosophy" className="py-16 lg:py-20 bg-[#F0F2FA] relative border-b border-[#E1E5EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#EEEBFF] border border-[#D4CCFC] text-[#6C5CE7] text-xs font-mono font-semibold tracking-wider uppercase mb-4">
            {philosophy.eyebrow}
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#172033] tracking-tight leading-tight">
            {philosophy.heading}
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 text-[#5F687A] leading-relaxed text-base">
          <div className="lg:col-span-6 space-y-4">
            {philosophy.paragraphs.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>
          <div className="lg:col-span-6 flex items-center">
            <blockquote className="p-6 rounded-2xl bg-white border border-[#E1E5EE] border-l-4 border-l-[#6C5CE7] text-[#172033] text-sm sm:text-base italic shadow-sm">
              &ldquo;{philosophy.quote}&rdquo;
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
};
