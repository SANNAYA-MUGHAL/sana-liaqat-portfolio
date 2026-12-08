'use client';

import React from 'react';
import {
  Compass,
  LineChart,
  Cpu,
  CreditCard,
  ShoppingBag,
  Rocket,
} from 'lucide-react';
import { content } from '@/data/content';

export const CapabilitiesSection: React.FC = () => {
  const { capabilitiesEyebrow, capabilitiesHeading, capabilities } = content.about;

  const getIcon = (idx: number) => {
    switch (idx) {
      case 0:
        return Compass;
      case 1:
        return LineChart;
      case 2:
        return Cpu;
      case 3:
        return CreditCard;
      case 4:
        return ShoppingBag;
      case 5:
        return Rocket;
      default:
        return Compass;
    }
  };

  return (
    <section
      id="capabilities"
      className="py-16 lg:py-24 bg-[var(--bg-canvas)] relative border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent-text)] text-xs font-mono font-semibold tracking-wider uppercase mb-3">
            {capabilitiesEyebrow}
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[var(--text-primary)] tracking-tight leading-tight">
            {capabilitiesHeading}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {capabilities.map((cap, idx) => {
            const Icon = getIcon(idx);
            return (
              <div
                key={cap.title}
                className="p-6 sm:p-7 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-subtle)] hover:border-[var(--accent)] transition-colors shadow-xs flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-[var(--accent-soft)] border border-[var(--accent-border)] flex items-center justify-center text-[var(--accent-text)] group-hover:bg-[var(--accent)] group-hover:text-[var(--on-accent)] transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-mono text-[var(--text-muted)] uppercase tracking-wider font-semibold">
                      {cap.category}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[var(--text-primary)] mb-2">
                    {cap.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed mb-6">
                    {cap.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[var(--border-subtle)]">
                  <div className="flex flex-wrap gap-1.5">
                    {cap.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-md bg-[var(--bg-canvas)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--text-primary)] font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
