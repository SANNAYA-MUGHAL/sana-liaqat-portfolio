'use client';

import React from 'react';
import { Search, Compass, Cpu, Gauge } from 'lucide-react';
import { content } from '@/data/content';

export const HowIWorkSection: React.FC = () => {
  const { howIWorkSection } = content;

  const getIcon = (idx: number) => {
    switch (idx) {
      case 0:
        return Search;
      case 1:
        return Compass;
      case 2:
        return Cpu;
      case 3:
        return Gauge;
      default:
        return Compass;
    }
  };

  return (
    <section
      id="how-i-work"
      className="py-16 lg:py-20 bg-[var(--bg-canvas)] relative border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent-text)] text-xs font-mono font-semibold tracking-wider uppercase mb-3">
            {howIWorkSection.eyebrow}
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[var(--text-primary)] tracking-tight">
            {howIWorkSection.heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {howIWorkSection.steps.map((item, idx) => {
            const Icon = getIcon(idx);
            return (
              <div
                key={item.title}
                className="p-5 sm:p-6 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-subtle)] shadow-xs"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="w-9 h-9 rounded-xl bg-[var(--accent-soft)] border border-[var(--accent-border)] flex items-center justify-center text-[var(--accent-text)]">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-mono font-semibold text-[var(--text-muted)]">
                    {item.step}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[var(--text-primary)] mb-1.5">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  {item.line}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
