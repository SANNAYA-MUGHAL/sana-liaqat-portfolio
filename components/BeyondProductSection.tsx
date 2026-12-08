'use client';

import React from 'react';
import { Target, Activity, Lightbulb } from 'lucide-react';
import { content } from '@/data/content';

export const BeyondProductSection: React.FC = () => {
  const {
    beyondProductEyebrow,
    beyondProductHeading,
    beyondProductSubtitle,
    beyondProduct,
  } = content.about;

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'chess':
        return Target;
      case 'activity':
        return Activity;
      case 'lightbulb':
        return Lightbulb;
      default:
        return Target;
    }
  };

  return (
    <section id="interests" className="py-16 lg:py-20 bg-[var(--bg-subtle)] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent-text)] text-xs font-mono font-semibold tracking-wider uppercase mb-3">
            {beyondProductEyebrow}
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[var(--text-primary)] tracking-tight">
            {beyondProductHeading}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[var(--text-secondary)] font-normal leading-relaxed">
            {beyondProductSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {beyondProduct.map((item) => {
            const Icon = getIcon(item.iconName);
            return (
              <div
                key={item.title}
                className="p-6 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-subtle)] shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 rounded-lg bg-[var(--accent-soft)] border border-[var(--accent-border)] flex items-center justify-center text-[var(--accent-text)]">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-[var(--text-muted)] uppercase font-bold tracking-wider block">
                        {item.title}
                      </span>
                      <h3 className="text-base font-bold text-[var(--text-primary)]">
                        {item.activity}
                      </h3>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
