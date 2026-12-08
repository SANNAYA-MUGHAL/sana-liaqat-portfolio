'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { content } from '@/data/content';
import { CvDownloadBlock } from './CvDownloadBlock';

export const Hero: React.FC = () => {
  const { hero } = content;

  return (
    <section className="relative pt-28 pb-16 lg:pt-36 lg:pb-20 overflow-x-clip border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
      {/* Subtle background grid */}
      <div className="absolute inset-0 bg-light-grid opacity-70 pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Status Line */}
        <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent-text)] text-xs font-mono font-semibold mb-8 shadow-sm max-w-full">
          <span className="w-2 h-2 rounded-full bg-[var(--positive)] flex-shrink-0" aria-hidden="true" />
          <span className="leading-snug">{hero.status}</span>
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[var(--text-primary)] tracking-tight leading-[1.14] max-w-4xl">
          {hero.headline}
        </h1>

        {/* Supporting Copy */}
        <p className="mt-6 text-base sm:text-lg lg:text-xl text-[var(--text-secondary)] leading-relaxed max-w-3xl font-normal">
          {hero.subheading}
        </p>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link
            href={hero.primaryCta.href}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--on-accent)] font-semibold text-sm shadow-sm transition-colors"
          >
            <span>{hero.primaryCta.label}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <CvDownloadBlock variant="menu" />

          <a
            href="#roles-i-can-fill"
            className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-semibold text-[var(--accent-text)] hover:underline"
          >
            <span>Roles I can fill</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* 4-Item Proof Strip */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {hero.proofStrip.map((item, idx) => (
            <div
              key={item.label}
              className="p-5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-subtle)] shadow-xs transition-colors"
            >
              <div
                className={`text-3xl sm:text-4xl font-extrabold tracking-tight mb-1.5 ${
                  idx === 0 ? 'text-[var(--positive-text)]' : 'text-[var(--text-primary)]'
                }`}
              >
                {item.value}
              </div>
              <p className="text-sm font-bold text-[var(--text-primary)] leading-snug">
                {item.label}
              </p>
              <p className="text-xs text-[var(--text-muted)] font-mono mt-1">
                {item.context}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
