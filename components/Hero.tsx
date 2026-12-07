'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Download } from 'lucide-react';
import { content } from '@/data/content';

interface HeroProps {
  onOpenResumeModal?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResumeModal }) => {
  const { hero } = content;

  return (
    <section className="relative pt-28 pb-16 lg:pt-36 lg:pb-20 overflow-hidden border-b border-[#E1E5EE] bg-[#F7F8FC]">
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-[#6C5CE7]/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-[300px] h-[300px] bg-sky-500/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute inset-0 bg-light-grid opacity-60 pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Status Line */}
        <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#EEEBFF] border border-[#D4CCFC] text-[#6C5CE7] text-xs font-mono font-medium mb-8 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-emerald-500 flex-shrink-0" aria-hidden="true" />
          <span>{hero.status}</span>
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#172033] tracking-tight leading-[1.14] max-w-4xl">
          {hero.headline}
        </h1>

        {/* Supporting Copy */}
        <p className="mt-6 text-base sm:text-lg lg:text-xl text-[#5F687A] leading-relaxed max-w-3xl font-normal">
          {hero.subheading}
        </p>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link
            href={hero.primaryCta.href}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#6C5CE7] hover:bg-[#5B4BD5] text-white font-semibold text-sm shadow-md shadow-[#6C5CE7]/25 transition-all hover:shadow-[#6C5CE7]/40 hover:-translate-y-0.5"
          >
            <span>{hero.primaryCta.label}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <button
            type="button"
            onClick={onOpenResumeModal || (() => {
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
            })}
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white hover:bg-[#F0F2FA] text-[#172033] border border-[#E1E5EE] font-semibold text-sm transition-all hover:-translate-y-0.5 shadow-sm"
          >
            <Download className="w-4 h-4 text-[#6C5CE7]" />
            <span>{hero.secondaryCta.label}</span>
          </button>
        </div>

        {/* 4-Item Proof Strip */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {hero.proofStrip.map((item, idx) => (
            <div
              key={item.label}
              className="p-5 rounded-2xl bg-white border border-[#E1E5EE] shadow-[0_2px_12px_-2px_rgba(23,32,51,0.05)] hover:border-[#6C5CE7]/40 transition-all duration-300"
            >
              <div
                className={`text-3xl sm:text-4xl font-extrabold tracking-tight mb-1.5 ${
                  idx === 0 ? 'text-emerald-600' : 'text-[#172033]'
                }`}
              >
                {item.value}
              </div>
              <p className="text-sm font-bold text-[#172033] leading-snug">
                {item.label}
              </p>
              <p className="text-xs text-[#5F687A] font-mono mt-1">
                {item.context}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
