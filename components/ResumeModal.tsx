'use client';

import React, { useEffect } from 'react';
import { X, Printer, FileText, Mail, MapPin } from 'lucide-react';
import { content } from '@/data/content';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  type?: 'pm' | 'tpm';
  onChangeType?: (type: 'pm' | 'tpm') => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({
  isOpen,
  onClose,
  type = 'pm',
  onChangeType,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const { contact, hero, experience, about, certifications, recognition, languages, education } = content;
  const { resumeBlock } = contact;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Resume Preview"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-white border border-[#E1E5EE] rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Control Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-[#E1E5EE] bg-[#F7F8FC] sticky top-0 z-20 no-print">
          <div className="flex items-center gap-2 flex-wrap">
            <FileText className="w-4 h-4 text-[#6C5CE7]" />
            <span className="text-xs font-mono font-bold text-[#172033] uppercase">
              {type === 'tpm' ? resumeBlock.technicalTitle : resumeBlock.pmTitle}
            </span>
            {onChangeType && (
              <div className="inline-flex rounded-lg bg-white border border-[#E1E5EE] p-0.5 ml-2">
                <button
                  type="button"
                  onClick={() => onChangeType('pm')}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors ${
                    type === 'pm' ? 'bg-[#6C5CE7] text-white' : 'text-[#5F687A] hover:text-[#172033]'
                  }`}
                >
                  PM Resume
                </button>
                <button
                  type="button"
                  onClick={() => onChangeType('tpm')}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors ${
                    type === 'tpm' ? 'bg-[#6C5CE7] text-white' : 'text-[#5F687A] hover:text-[#172033]'
                  }`}
                >
                  Technical PM
                </button>
              </div>
            )}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#6C5CE7] hover:bg-[#5B4BD5] text-white text-xs font-semibold shadow-sm transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save as PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg bg-white hover:bg-[#F0F2FA] text-[#5F687A] hover:text-[#172033] border border-[#E1E5EE] transition-colors"
              aria-label="Close resume modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Resume Content */}
        <div className="overflow-y-auto p-6 sm:p-10 bg-white text-[#172033] space-y-8 print:p-0 print:bg-white print:text-black">
          {/* Header */}
          <div className="border-b border-[#E1E5EE] pb-6 print:border-black">
            <h2 className="text-3xl font-extrabold text-[#172033] print:text-black">
              {content.seo.person.name}
            </h2>
            <p className="text-base font-semibold text-[#6C5CE7] print:text-gray-800 mt-1">
              {type === 'tpm' ? 'Technical Product Manager' : 'Product Manager'} | {contact.domainsLabel}
            </p>
            <div className="text-xs text-[#5F687A] print:text-gray-600 mt-3 flex flex-wrap gap-4 font-mono">
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-1 hover:text-[#6C5CE7] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#6C5CE7]" />
                <span>{contact.email}</span>
              </a>
              <span>|</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                <span>{contact.location}</span>
              </span>
            </div>
          </div>

          {/* Executive Summary */}
          <div>
            <h3 className="text-xs font-mono font-bold text-[#6C5CE7] print:text-black uppercase tracking-wider mb-2">
              Summary
            </h3>
            <p className="text-xs sm:text-sm text-[#5F687A] print:text-gray-800 leading-relaxed">
              {resumeBlock.executiveSummary}
            </p>
          </div>

          {/* Proof Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3.5 rounded-xl bg-[#F7F8FC] print:bg-gray-100 border border-[#E1E5EE] print:border-gray-300">
            {hero.proofStrip.map((stat) => (
              <div key={stat.label}>
                <div className="text-xl font-bold text-[#172033] print:text-black">{stat.value}</div>
                <div className="text-[10px] text-[#5F687A] print:text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Experience Section */}
          <div className="space-y-6">
            <h3 className="text-xs font-mono font-bold text-[#6C5CE7] print:text-black uppercase tracking-wider">
              Professional Experience
            </h3>

            {experience.map((role) => (
              <div key={role.company} className="space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <h4 className="text-base font-bold text-[#172033] print:text-black">
                    {role.title}, <span className="text-[#6C5CE7] print:text-gray-800">{role.company}</span>
                  </h4>
                  <span className="text-xs font-mono text-[#5F687A] print:text-gray-600">
                    {role.period} | {role.location}
                  </span>
                </div>
                <p className="text-xs text-[#5F687A] print:text-gray-700 leading-relaxed">
                  {role.summary}
                </p>
                <ul className="space-y-1.5 pt-1">
                  {role.details.map((d) => (
                    <li key={d} className="flex items-start gap-2 text-xs text-[#5F687A] print:text-gray-800">
                      <span className="w-1 h-1 rounded-full bg-[#6C5CE7] print:bg-black mt-1.5 flex-shrink-0" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Core Competencies & Toolbox */}
          <div className="space-y-4 border-t border-[#E1E5EE] print:border-gray-300 pt-6">
            <h3 className="text-xs font-mono font-bold text-[#6C5CE7] print:text-black uppercase tracking-wider">
              Technical and Product Toolbox
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {(type === 'tpm'
                ? about.toolbox.filter((cat) => ['technical', 'payments', 'qa', 'observability', 'ai', 'pm', 'analytics', 'delivery'].includes(cat.id))
                : about.toolbox.slice(0, 8)
              ).map((toolCategory) => (
                <div key={toolCategory.category}>
                  <strong className="text-[#172033] print:text-black font-semibold">
                    {toolCategory.category}:{' '}
                  </strong>
                  <span className="text-[#5F687A] print:text-gray-700 font-mono">
                    {toolCategory.skills.slice(0, 6).join(', ')}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="space-y-3 border-t border-[#E1E5EE] print:border-gray-300 pt-6">
            <h3 className="text-xs font-mono font-bold text-[#6C5CE7] print:text-black uppercase tracking-wider">
              Certifications and Continuous Learning
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {certifications.map((cert) => (
                <div key={cert.id} className="p-2.5 rounded-lg bg-[#F7F8FC] print:bg-transparent border border-[#E1E5EE] print:border-gray-300">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-semibold text-[#172033] print:text-black leading-snug">{cert.title}</span>
                    <span className="text-[10px] font-mono shrink-0 px-1.5 py-0.5 rounded bg-white print:bg-transparent border border-[#E1E5EE] text-[#5F687A]">
                      {cert.dateBadge || cert.status}
                    </span>
                  </div>
                  <div className="text-[11px] text-[#6C5CE7] print:text-gray-700 mt-0.5">{cert.issuer}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Recognition & Languages */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-[#E1E5EE] print:border-gray-300 pt-6">
            <div className="space-y-3">
              <h3 className="text-xs font-mono font-bold text-[#6C5CE7] print:text-black uppercase tracking-wider">
                Recognition
              </h3>
              <div className="space-y-2 text-xs">
                {recognition.map((award) => (
                  <div key={award.id} className="p-2 rounded-lg bg-[#F7F8FC] print:bg-transparent border border-[#E1E5EE] print:border-gray-300">
                    <div className="font-semibold text-[#172033] print:text-black">{award.title}</div>
                    <div className="text-[11px] text-[#5F687A] flex justify-between items-center mt-0.5 font-mono">
                      <span>{award.organization}</span>
                      <span>{award.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className="space-y-3">
                <h3 className="text-xs font-mono font-bold text-[#6C5CE7] print:text-black uppercase tracking-wider">
                  Languages
                </h3>
                <div className="space-y-2 text-xs">
                  {languages.map((lang) => (
                    <div key={lang.language} className="p-2.5 rounded-lg bg-[#F7F8FC] print:bg-transparent border border-[#E1E5EE] print:border-gray-300 flex items-center justify-between">
                      <div>
                        <span className="font-semibold text-[#172033] print:text-black">{lang.language}</span>
                        {lang.credential && (
                          <div className="text-[10px] text-[#5F687A] font-mono">{lang.credential}</div>
                        )}
                      </div>
                      <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white print:bg-transparent border border-[#E1E5EE] text-[#6C5CE7] font-semibold">
                        {lang.proficiency} {lang.statusBadge ? `| ${lang.statusBadge}` : ''}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t border-[#E1E5EE] print:border-gray-300">
                <h3 className="text-xs font-mono font-bold text-[#6C5CE7] print:text-black uppercase tracking-wider">
                  Education
                </h3>
                <div className="p-2.5 rounded-lg bg-[#F7F8FC] print:bg-transparent border border-[#E1E5EE] print:border-gray-300 text-xs">
                  <div className="font-semibold text-[#172033] print:text-black">{education.degree}</div>
                  <div className="text-[11px] text-[#5F687A] font-mono mt-0.5">
                    {education.institution} | {education.period} | GPA: {education.gpa}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
