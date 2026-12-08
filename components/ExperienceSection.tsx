'use client';

import React from 'react';
import Link from 'next/link';
import { MapPin, Clock, ArrowRight } from 'lucide-react';
import { content } from '@/data/content';

export const ExperienceSection: React.FC = () => {
  const { experienceSection, experience } = content;

  return (
    <section
      id="experience"
      className="py-16 lg:py-24 bg-[var(--bg-canvas)] relative border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent-text)] text-xs font-mono font-semibold tracking-wider uppercase mb-3">
              {experienceSection.eyebrow}
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[var(--text-primary)] tracking-tight leading-tight">
              {experienceSection.heading}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[var(--text-secondary)] font-normal leading-relaxed">
              {experienceSection.subheading}
            </p>
          </div>

          <Link
            href="/about#journey"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--bg-card)] hover:bg-[var(--accent-soft)] text-[var(--text-primary)] hover:text-[var(--accent-text)] border border-[var(--border-ui)] text-xs font-semibold transition-colors shadow-xs self-start md:self-auto"
          >
            <span>Full Career Journey and Skills</span>
            <ArrowRight className="w-3.5 h-3.5 text-[var(--accent-text)]" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {experience.map((role) => (
            <article
              key={`${role.company}-${role.period}`}
              className="p-6 sm:p-7 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-subtle)] shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-[var(--border-subtle)]">
                  <span className="px-2.5 py-1 rounded-md bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent-text)] text-[11px] font-mono font-semibold">
                    {role.domain}
                  </span>
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-[var(--text-muted)]">
                    <Clock className="w-3.5 h-3.5 text-[var(--accent-text)]" />
                    <span className="font-semibold text-[var(--text-primary)]">{role.period}</span>
                  </div>
                </div>

                <h3 className="text-xl font-extrabold text-[var(--text-primary)] tracking-tight">
                  {role.company}
                </h3>
                <div className="text-sm font-bold text-[var(--accent-text)] mt-1">
                  {role.title}
                </div>
                <div className="flex items-center gap-1.5 text-xs font-mono text-[var(--text-muted)] mt-2 mb-4">
                  <MapPin className="w-3.5 h-3.5 text-[var(--text-muted)] flex-shrink-0" />
                  <span>{role.location}</span>
                </div>

                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  {role.summary}
                </p>
              </div>

              <div className="pt-5 mt-5 border-t border-[var(--border-subtle)] flex flex-wrap gap-1.5">
                {role.focusAreas.slice(0, 4).map((area) => (
                  <span
                    key={area}
                    className="px-2.5 py-1 rounded-md bg-[var(--bg-canvas)] border border-[var(--border-subtle)] text-[11px] font-mono text-[var(--text-secondary)]"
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
