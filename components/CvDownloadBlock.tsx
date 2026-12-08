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
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--on-accent)] text-xs font-semibold transition-colors shadow-xs"
          >
            <Download className="w-3.5 h-3.5" />
            <span>PDF (TODO)</span>
          </button>
        ) : (
          <a
            href={track.pdfUrl}
            download
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--on-accent)] text-xs font-semibold transition-colors shadow-xs"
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
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--bg-card)] hover:bg-[var(--bg-subtle)] text-[var(--text-primary)] border border-[var(--border-ui)] text-xs font-semibold transition-colors"
          >
            <FileText className="w-3.5 h-3.5 text-[var(--text-muted)]" />
            <span>DOCX (TODO)</span>
          </button>
        ) : (
          <a
            href={track.docxUrl}
            download
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--bg-card)] hover:bg-[var(--bg-subtle)] text-[var(--text-primary)] border border-[var(--border-ui)] text-xs font-semibold transition-colors"
          >
            <FileText className="w-3.5 h-3.5 text-[var(--text-muted)]" />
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
          className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[var(--bg-card)] hover:bg-[var(--bg-subtle)] text-[var(--text-primary)] border border-[var(--border-ui)] font-semibold text-sm transition-colors shadow-sm"
        >
          <Download className="w-4 h-4 text-[var(--accent-text)]" />
          <span>{cvDownloads.heading}</span>
          <ChevronDown
            className={`w-4 h-4 text-[var(--text-muted)] transition-transform ${menuOpen ? 'rotate-180' : ''}`}
          />
        </button>

        {menuOpen && (
          <div
            role="region"
            aria-label="Download CV by role"
            className="absolute left-0 mt-2 w-[min(92vw,30rem)] max-h-[75vh] overflow-y-auto rounded-2xl bg-[var(--bg-card)] border border-[var(--border-ui)] shadow-2xl p-3.5 sm:p-4 z-40 space-y-2.5"
          >
            <div className="pb-2 border-b border-[var(--border-subtle)]">
              <div className="text-xs font-mono font-bold text-[var(--accent-text)] uppercase tracking-wider">
                {cvDownloads.eyebrow}
              </div>
              <p className="text-xs text-[var(--text-secondary)] mt-0.5">{cvDownloads.description}</p>
            </div>

            <div className="space-y-2">
              {cvDownloads.tracks.map((track) => (
                <div
                  key={track.id}
                  className="p-3 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] flex flex-col gap-2"
                >
                  <div>
                    <div className="text-sm font-bold text-[var(--text-primary)]">
                      {track.roleTitle}
                    </div>
                    <p className="text-xs text-[var(--text-secondary)] mt-0.5 leading-snug">
                      {track.summary}
                    </p>
                  </div>
                  {renderTrackButtons(track, true)}
                </div>
              ))}
            </div>

            {todoNotice && (
              <div className="p-2.5 rounded-lg bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[11px] font-mono text-[var(--text-primary)] flex items-start gap-2">
                <AlertCircle className="w-3.5 h-3.5 text-[var(--accent-text)] mt-0.5 flex-shrink-0" />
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
      <div className="pb-8 mb-8 border-b border-[var(--border-subtle)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div className="text-xs font-mono font-bold text-[var(--accent-text)] uppercase tracking-wider">
            {cvDownloads.eyebrow}
          </div>
          <p className="text-xs text-[var(--text-secondary)]">{cvDownloads.description}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {cvDownloads.tracks.map((track) => (
            <div
              key={track.id}
              className="p-4 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)] flex flex-col justify-between gap-3"
            >
              <div>
                <div className="text-sm font-bold text-[var(--text-primary)]">{track.roleTitle}</div>
                <p className="text-xs text-[var(--text-secondary)] mt-1 leading-snug">{track.summary}</p>
              </div>
              {renderTrackButtons(track, true)}
            </div>
          ))}
        </div>

        {todoNotice && (
          <div className="mt-3 p-2.5 rounded-lg bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[11px] font-mono text-[var(--text-primary)] flex items-start gap-2">
            <AlertCircle className="w-3.5 h-3.5 text-[var(--accent-text)] mt-0.5 flex-shrink-0" />
            <span>{todoNotice}</span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div id="download-cv" className="p-6 sm:p-8 rounded-2xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] flex flex-col justify-between">
      <div>
        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent-text)] text-[11px] font-mono font-semibold uppercase mb-3">
          {cvDownloads.eyebrow}
        </div>
        <h3 className="text-xl sm:text-2xl font-extrabold text-[var(--text-primary)]">
          {cvDownloads.heading}
        </h3>
        <p className="mt-2 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
          {cvDownloads.description}
        </p>
      </div>

      <div className="mt-6 space-y-3">
        {cvDownloads.tracks.map((track) => {
          const isHighlighted = activeTrackId === track.id;
          return (
            <div
              key={track.id}
              className={`p-4 rounded-xl bg-[var(--bg-card)] border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs ${
                isHighlighted
                  ? 'border-[var(--accent)] ring-2 ring-[var(--focus-ring)]'
                  : 'border-[var(--border-subtle)]'
              }`}
            >
              <div className="min-w-0">
                <div className="text-sm font-bold text-[var(--text-primary)]">
                  {track.roleTitle}
                </div>
                <p className="text-xs text-[var(--text-secondary)] mt-0.5 leading-snug">
                  {track.summary}
                </p>
              </div>
              {renderTrackButtons(track)}
            </div>
          );
        })}
      </div>

      {todoNotice && (
        <div className="mt-4 p-3 rounded-xl bg-[var(--accent-soft)] border border-[var(--accent-border)] text-xs font-mono text-[var(--text-primary)] flex items-start gap-2">
          <AlertCircle className="w-4 h-4 text-[var(--accent-text)] mt-0.5 flex-shrink-0" />
          <span>{todoNotice}</span>
        </div>
      )}
    </div>
  );
};
