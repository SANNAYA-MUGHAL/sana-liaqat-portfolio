'use client';

import React from 'react';
import { ArrowUp, Mail, Linkedin } from 'lucide-react';
import { content } from '@/data/content';
import { CvDownloadBlock } from './CvDownloadBlock';

export const Footer: React.FC = () => {
  const { footer, navigation } = content;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[var(--bg-canvas)] border-t border-[var(--border-subtle)] py-12 text-[var(--text-secondary)] text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Compact Download CV Block in Footer */}
        <CvDownloadBlock variant="footer" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[var(--accent)] flex items-center justify-center font-bold text-[var(--on-accent)] text-xs shadow-xs">
              {navigation.brandInitials}
            </div>
            <div>
              <div className="font-bold text-[var(--text-primary)] text-sm">
                {navigation.brandName}
              </div>
              <div className="text-[11px] font-mono text-[var(--text-muted)]">
                {footer.roleSummary}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 font-mono text-xs flex-wrap justify-center">
            <a
              href={`mailto:${footer.email}?subject=Role%20Opportunity`}
              className="inline-flex items-center gap-1.5 text-[var(--text-primary)] hover:text-[var(--accent-text)] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[var(--accent-text)]" />
              <span>{footer.email}</span>
            </a>
            <span className="text-[var(--text-muted)]">|</span>
            <a
              href={footer.linkedInUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[var(--text-primary)] hover:text-[var(--accent-text)] transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5 text-[var(--accent-text)]" />
              <span>{footer.linkedInLabel}</span>
            </a>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[var(--bg-card)] hover:bg-[var(--bg-subtle)] border border-[var(--border-ui)] text-[var(--text-primary)] font-semibold transition-colors shadow-xs"
            aria-label="Scroll to top of page"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 text-[var(--accent-text)]" />
          </button>
        </div>
      </div>
    </footer>
  );
};
