'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Download, FileText, ChevronDown, AlertCircle } from 'lucide-react';
import { content } from '@/data/content';
import type { CvTrack } from '@/data/types';

interface CvDownloadBlockProps {
  variant: 'menu' | 'card' | 'footer';
  activeTrackId?: string | null;
}

const isTodoPath = (path: string) => path.trim().toUpperCase().startsWith('TODO');

export const CvDownloadBlock: React.FC<CvDownloadBlockProps> = ({
  variant,
  activeTrackId,
}) => {
  const { cvDownloads } = content;
  const [menuOpen, setMenuOpen] = useState(false);
  const [todoNotice, setTodoNotice] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
        setTodoNotice(null);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setTodoNotice(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [menuOpen]);

  const renderTrackButtons = (track: CvTrack, compact = false) => {
    const pdfMissing = isTodoPath(track.pdfUrl);
    const docxMissing = isTodoPath(track.docxUrl);

    return (
      <div className={`flex items-center gap-2 ${compact ? '' : 'mt-2.5 sm:mt-0 shrink-0'}`}>
        {pdfMissing ? (
          <button
            type="button"
            onClick={() =>
              setTodoNotice(`Add PDF file path for "${track.roleTitle}" in data/content.json (${track.pdfUrl}).`)
            }
            title={track.pdfUrl}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#6C5CE7] hover:bg-[#5B4BD5] text-white text-xs font-semibold transition-colors shadow-xs"
          >
            <Download className="w-3.5 h-3.5" />
            <span>PDF</span>
            <span className="text-[10px] font-mono opacity-80">(TODO)</span>
          </button>
        ) : (
          <a
            href={track.pdfUrl}
            download
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#6C5CE7] hover:bg-[#5B4BD5] text-white text-xs font-semibold transition-colors shadow-xs"
          >
            <Download className="w-3.5 h-3.5" />
            <span>PDF</span>
          </a>
        )}

        {docxMissing ? (
          <button
            type="button"
            onClick={() =>
              setTodoNotice(`Add DOCX file path for "${track.roleTitle}" in data/content.json (${track.docxUrl}).`)
            }
            title={track.docxUrl}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-[#F0F2FA] text-[#172033] border border-[#E1E5EE] text-xs font-semibold transition-colors"
          >
            <FileText className="w-3.5 h-3.5 text-[#5F687A]" />
            <span>DOCX</span>
            <span className="text-[10px] font-mono text-[#5F687A]">(TODO)</span>
          </button>
        ) : (
          <a
            href={track.docxUrl}
            download
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-[#F0F2FA] text-[#172033] border border-[#E1E5EE] text-xs font-semibold transition-colors"
          >
            <FileText className="w-3.5 h-3.5 text-[#5F687A]" />
            <span>DOCX</span>
          </a>
        )}
      </div>
    );
  };

  if (variant === 'menu') {
    return (
      <div className="relative" ref={menuRef}>
        <button
          type="button"
          onClick={() => {
            setMenuOpen((prev) => !prev);
            setTodoNotice(null);
          }}
          aria-expanded={menuOpen}
          aria-haspopup="true"
          className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white hover:bg-[#F0F2FA] text-[#172033] border border-[#E1E5EE] font-semibold text-sm transition-all hover:-translate-y-0.5 shadow-sm"
        >
          <Download className="w-4 h-4 text-[#6C5CE7]" />
          <span>{cvDownloads.heading}</span>
          <ChevronDown
            className={`w-4 h-4 text-[#5F687A] transition-transform ${menuOpen ? 'rotate-180' : ''}`}
          />
        </button>

        {menuOpen && (
          <div
            role="region"
            aria-label="Download CV by role"
            className="absolute left-0 mt-3 w-[min(92vw,30rem)] rounded-2xl bg-white border border-[#E1E5EE] shadow-[0_16px_40px_rgba(23,32,51,0.14)] p-4 sm:p-5 z-40 space-y-3"
          >
            <div className="pb-2 border-b border-[#E1E5EE]">
              <div className="text-xs font-mono font-bold text-[#6C5CE7] uppercase tracking-wider">
                {cvDownloads.eyebrow}
              </div>
              <p className="text-xs text-[#5F687A] mt-0.5">{cvDownloads.description}</p>
            </div>

            <div className="space-y-2.5">
              {cvDownloads.tracks.map((track) => (
                <div
                  key={track.id}
                  className="p-3.5 rounded-xl bg-[#F7F8FC] border border-[#E1E5EE] flex flex-col gap-2.5"
                >
                  <div>
                    <div className="text-sm font-bold text-[#172033]">
                      {track.roleTitle}
                    </div>
                    <p className="text-xs text-[#5F687A] mt-0.5 leading-snug">
                      {track.summary}
                    </p>
                  </div>
                  {renderTrackButtons(track, true)}
                </div>
              ))}
            </div>

            {todoNotice && (
              <div className="p-2.5 rounded-lg bg-[#EEEBFF] border border-[#D4CCFC] text-[11px] font-mono text-[#172033] flex items-start gap-2">
                <AlertCircle className="w-3.5 h-3.5 text-[#6C5CE7] mt-0.5 flex-shrink-0" />
                <span>{todoNotice}</span>
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  if (variant === 'footer') {
    return (
      <div className="pb-8 mb-8 border-b border-[#E1E5EE]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div className="text-xs font-mono font-bold text-[#6C5CE7] uppercase tracking-wider">
            {cvDownloads.eyebrow}
          </div>
          <p className="text-xs text-[#5F687A]">{cvDownloads.description}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {cvDownloads.tracks.map((track) => (
            <div
              key={track.id}
              className="p-4 rounded-xl bg-white border border-[#E1E5EE] flex flex-col justify-between gap-3"
            >
              <div>
                <div className="text-sm font-bold text-[#172033]">{track.roleTitle}</div>
                <p className="text-xs text-[#5F687A] mt-1 leading-snug">{track.summary}</p>
              </div>
              {renderTrackButtons(track, true)}
            </div>
          ))}
        </div>

        {todoNotice && (
          <div className="mt-3 p-2.5 rounded-lg bg-[#EEEBFF] border border-[#D4CCFC] text-[11px] font-mono text-[#172033] flex items-start gap-2">
            <AlertCircle className="w-3.5 h-3.5 text-[#6C5CE7] mt-0.5 flex-shrink-0" />
            <span>{todoNotice}</span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div id="download-cv" className="p-6 sm:p-8 rounded-2xl bg-[#F7F8FC] border border-[#E1E5EE] flex flex-col justify-between">
      <div>
        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-[#EEEBFF] border border-[#D4CCFC] text-[#6C5CE7] text-[11px] font-mono font-semibold uppercase mb-3">
          {cvDownloads.eyebrow}
        </div>
        <h3 className="text-xl sm:text-2xl font-extrabold text-[#172033]">
          {cvDownloads.heading}
        </h3>
        <p className="mt-2 text-xs sm:text-sm text-[#5F687A] leading-relaxed">
          {cvDownloads.description}
        </p>
      </div>

      <div className="mt-6 space-y-3">
        {cvDownloads.tracks.map((track) => {
          const isHighlighted = activeTrackId === track.id;
          return (
            <div
              key={track.id}
              className={`p-4 rounded-xl bg-white border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs ${
                isHighlighted
                  ? 'border-[#6C5CE7] ring-2 ring-[#6C5CE7]/20'
                  : 'border-[#E1E5EE]'
              }`}
            >
              <div className="min-w-0">
                <div className="text-sm font-bold text-[#172033]">
                  {track.roleTitle}
                </div>
                <p className="text-xs text-[#5F687A] mt-0.5 leading-snug">
                  {track.summary}
                </p>
              </div>
              {renderTrackButtons(track)}
            </div>
          );
        })}
      </div>

      {todoNotice && (
        <div className="mt-4 p-3 rounded-xl bg-[#EEEBFF] border border-[#D4CCFC] text-xs font-mono text-[#172033] flex items-start gap-2">
          <AlertCircle className="w-4 h-4 text-[#6C5CE7] mt-0.5 flex-shrink-0" />
          <span>{todoNotice}</span>
        </div>
      )}
    </div>
  );
};
