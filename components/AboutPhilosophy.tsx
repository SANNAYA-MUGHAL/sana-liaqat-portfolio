'use client';

import React from 'react';
import { content } from '@/data/content';

export const AboutPhilosophy: React.FC = () => {
  const { philosophy } = content.about;

  return (
    <section
      id="philosophy"
      className="py-16 lg:py-20 bg-[var(--bg-subtle)] relative border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent-text)] text-xs font-mono font-semibold tracking-wider uppercase mb-4">
            {philosophy.eyebrow}
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[var(--text-primary)] tracking-tight leading-tight">
            {philosophy.heading}
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 text-[var(--text-secondary)] leading-relaxed text-base">
          <div className="lg:col-span-6 space-y-4">
            {philosophy.paragraphs.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>
          <div className="lg:col-span-6 flex items-center">
            <blockquote className="p-6 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-subtle)] border-l-4 border-l-[var(--accent)] text-[var(--text-primary)] text-sm sm:text-base italic shadow-xs">
              &ldquo;{philosophy.quote}&rdquo;
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
};
