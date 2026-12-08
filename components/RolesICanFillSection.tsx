'use client';

import React, { useState } from 'react';
import {
  Briefcase,
  Layers,
  ShieldCheck,
  Headset,
  CheckCircle2,
  MessageSquare,
  Download,
  FileText,
  AlertCircle,
} from 'lucide-react';
import { content } from '@/data/content';
import type { ContactTopicOption } from '@/data/types';

interface RolesICanFillSectionProps {
  onDiscussRole: (topic: ContactTopicOption, cvTrackId: string) => void;
}

const isTodoPath = (path: string) => path.trim().toUpperCase().startsWith('TODO');

export const RolesICanFillSection: React.FC<RolesICanFillSectionProps> = ({
  onDiscussRole,
}) => {
  const { rolesICanFillSection, cvDownloads } = content;
  const [todoNotice, setTodoNotice] = useState<string | null>(null);

  const getIcon = (id: string) => {
    switch (id) {
      case 'product-manager':
        return Briefcase;
      case 'project-delivery-manager':
        return Layers;
      case 'qa-manager':
        return ShieldCheck;
      case 'technical-support-manager':
        return Headset;
      default:
        return Briefcase;
    }
  };

  return (
    <section
      id="roles-i-can-fill"
      className="py-16 lg:py-24 bg-[var(--bg-subtle)] relative border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent-text)] text-xs font-mono font-semibold tracking-wider uppercase mb-3">
            {rolesICanFillSection.eyebrow}
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[var(--text-primary)] tracking-tight leading-tight">
            {rolesICanFillSection.heading}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            {rolesICanFillSection.subheading}
          </p>
        </div>

        {/* Strict 2x2 Grid on Desktop, 1 Column on Mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {rolesICanFillSection.cards.map((card) => {
            const Icon = getIcon(card.id);
            const matchedTrack =
              cvDownloads.tracks.find((t) => t.id === card.cvTrackId) || cvDownloads.tracks[0];
            const pdfMissing = isTodoPath(matchedTrack.pdfUrl);
            const docxMissing = isTodoPath(matchedTrack.docxUrl);

            return (
              <article
                key={card.id}
                className="p-6 sm:p-7 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-subtle)] shadow-sm flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  {/* Title & Icon */}
                  <div className="flex items-start justify-between gap-3 pb-4 border-b border-[var(--border-subtle)]">
                    <div>
                      <h3 className="text-xl font-bold text-[var(--text-primary)]">
                        {card.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1">
                        <strong className="text-[var(--text-primary)]">For: </strong>
                        {card.forWho}
                      </p>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-[var(--accent-soft)] border border-[var(--accent-border)] flex items-center justify-center text-[var(--accent-text)] flex-shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Three "What I do" bullets */}
                  <div>
                    <span className="text-[11px] font-mono font-bold text-[var(--accent-text)] uppercase tracking-wider block mb-2.5">
                      What I do
                    </span>
                    <ul className="space-y-2.5">
                      {card.whatIDo.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[var(--positive-text)] mt-0.5 flex-shrink-0" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Proof line */}
                  <div className="p-3.5 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed">
                    <span className="font-mono text-[11px] font-bold text-[var(--positive-text)] uppercase tracking-wider block mb-1">
                      Proof
                    </span>
                    <span>{card.proof}</span>
                  </div>
                </div>

                {/* Two Actions: Discuss this role + Download CV (PDF primary, DOCX secondary) */}
                <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onDiscussRole(card.discussTopic, card.cvTrackId)}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--on-accent)] text-xs font-semibold transition-colors shadow-xs"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Discuss this role</span>
                  </button>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-mono font-semibold text-[var(--text-muted)]">
                      Download CV:
                    </span>
                    {pdfMissing ? (
                      <button
                        type="button"
                        onClick={() =>
                          setTodoNotice(
                            `Add PDF path for "${matchedTrack.roleTitle}" in data/content.json (${matchedTrack.pdfUrl}).`
                          )
                        }
                        title={matchedTrack.pdfUrl}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--on-accent)] text-xs font-semibold transition-colors"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>PDF (TODO)</span>
                      </button>
                    ) : (
                      <a
                        href={matchedTrack.pdfUrl}
                        download
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--on-accent)] text-xs font-semibold transition-colors"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>PDF</span>
                      </a>
                    )}

                    {docxMissing ? (
                      <button
                        type="button"
                        onClick={() =>
                          setTodoNotice(
                            `Add DOCX path for "${matchedTrack.roleTitle}" in data/content.json (${matchedTrack.docxUrl}).`
                          )
                        }
                        title={matchedTrack.docxUrl}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[var(--bg-canvas)] hover:bg-[var(--bg-subtle)] text-[var(--text-primary)] border border-[var(--border-ui)] text-xs font-semibold transition-colors"
                      >
                        <FileText className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                        <span>DOCX (TODO)</span>
                      </button>
                    ) : (
                      <a
                        href={matchedTrack.docxUrl}
                        download
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[var(--bg-canvas)] hover:bg-[var(--bg-subtle)] text-[var(--text-primary)] border border-[var(--border-ui)] text-xs font-semibold transition-colors"
                      >
                        <FileText className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                        <span>DOCX</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {todoNotice && (
          <div
            role="status"
            className="mt-6 p-3.5 rounded-xl bg-[var(--accent-soft)] border border-[var(--accent-border)] text-xs font-mono text-[var(--text-primary)] flex items-start gap-2"
          >
            <AlertCircle className="w-4 h-4 text-[var(--accent-text)] mt-0.5 flex-shrink-0" />
            <span>{todoNotice}</span>
          </div>
        )}
      </div>
    </section>
  );
};
