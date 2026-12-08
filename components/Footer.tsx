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
    <footer className="bg-[#F7F8FC] border-t border-[#E1E5EE] py-12 text-[#5F687A] text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Compact Download CV Block in Footer */}
        <CvDownloadBlock variant="footer" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Left branding */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#6C5CE7] flex items-center justify-center font-bold text-white text-xs shadow-sm shadow-[#6C5CE7]/30">
              {navigation.brandInitials}
            </div>
            <div>
              <div className="font-bold text-[#172033] text-sm">
                {navigation.brandName}
              </div>
              <div className="text-[11px] font-mono text-[#5F687A]">
                {footer.roleSummary}
              </div>
            </div>
          </div>

          {/* Center contact links (LinkedIn lives in Footer only) */}
          <div className="flex items-center gap-4 font-mono text-xs flex-wrap justify-center">
            <a
              href={`mailto:${footer.email}?subject=Role%20Opportunity`}
              className="inline-flex items-center gap-1.5 hover:text-[#6C5CE7] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#6C5CE7]" />
              <span>{footer.email}</span>
            </a>
            <span className="text-[#CBD5E1]">|</span>
            <a
              href={footer.linkedInUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#6C5CE7] transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5 text-[#0A66C2]" />
              <span>{footer.linkedInLabel}</span>
            </a>
          </div>

          {/* Back to top button */}
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white hover:bg-[#F0F2FA] border border-[#E1E5EE] hover:border-[#CBD5E1] text-[#172033] font-semibold transition-colors shadow-xs"
            aria-label="Scroll to top of page"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#6C5CE7]" />
          </button>
        </div>
      </div>
    </footer>
  );
};
