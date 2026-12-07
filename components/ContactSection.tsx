'use client';

import React, { useState } from 'react';
import { Mail, MapPin, Copy, Check, FileText, Download } from 'lucide-react';
import { content } from '@/data/content';

interface ContactSectionProps {
  onOpenResumeModal: (type: 'pm' | 'tpm') => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenResumeModal }) => {
  const [copied, setCopied] = useState(false);
  const { contact } = content;
  const { resumeBlock } = contact;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact" className="py-16 lg:py-24 bg-[#F0F2FA] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-white border border-[#E1E5EE] shadow-[0_4px_24px_rgba(23,32,51,0.06)] grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Direct Contact */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#EEEBFF] border border-[#D4CCFC] text-[#6C5CE7] text-xs font-mono font-semibold tracking-wider uppercase mb-4">
                {contact.eyebrow}
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#172033] tracking-tight leading-tight">
                {contact.heading}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#5F687A] leading-relaxed max-w-xl">
                {contact.subheading}
              </p>
            </div>

            <div className="p-5 sm:p-6 rounded-2xl bg-[#F7F8FC] border border-[#E1E5EE] space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E1E5EE]">
                <div>
                  <h3 className="text-lg font-extrabold text-[#172033]">
                    {content.seo.person.name}
                  </h3>
                  <div className="text-xs font-semibold text-[#6C5CE7]">
                    {contact.roleLabel}
                  </div>
                  <div className="text-[11px] font-mono text-[#5F687A] mt-0.5">
                    {contact.domainsLabel}
                  </div>
                </div>

                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white border border-[#E1E5EE] text-xs text-[#172033]">
                  <MapPin className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                  <span className="font-mono text-[11px] font-semibold">
                    {contact.location}
                  </span>
                </div>
              </div>

              {/* Email Bar */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-3 rounded-xl bg-white border border-[#E1E5EE]">
                <a
                  href={`mailto:${contact.email}?subject=Product%20Management%20Opportunity`}
                  className="flex items-center gap-2.5 px-2 hover:text-[#6C5CE7] transition-colors group"
                >
                  <Mail className="w-4 h-4 text-[#6C5CE7]" />
                  <span className="text-xs sm:text-sm font-mono text-[#172033] group-hover:text-[#6C5CE7] font-medium">
                    {contact.email}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F0F2FA] hover:bg-[#EEEBFF] text-[#172033] hover:text-[#6C5CE7] text-xs font-mono font-semibold border border-[#E1E5EE] transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-600">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#5F687A]" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="text-xs font-mono text-[#5F687A]">
              {contact.availabilityNote}
            </div>
          </div>

          {/* Right Column: One Unified Resume Block */}
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl bg-[#F7F8FC] border border-[#E1E5EE] flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-[#EEEBFF] border border-[#D4CCFC] text-[#6C5CE7] text-[11px] font-mono font-semibold uppercase mb-3">
                {resumeBlock.eyebrow}
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#172033]">
                {resumeBlock.heading}
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-[#5F687A] leading-relaxed">
                {resumeBlock.description}
              </p>
            </div>

            <div className="mt-6 space-y-3">
              {/* Product Manager Resume */}
              <button
                type="button"
                onClick={() => onOpenResumeModal('pm')}
                className="w-full p-4 rounded-xl bg-white hover:bg-[#EEEBFF] border border-[#6C5CE7]/40 hover:border-[#6C5CE7] text-left transition-all flex items-center justify-between gap-3 group shadow-xs"
              >
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#EEEBFF] text-[#6C5CE7] flex items-center justify-center flex-shrink-0">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#172033] group-hover:text-[#6C5CE7]">
                      {resumeBlock.pmTitle}
                    </div>
                    <div className="text-[11px] font-mono text-[#5F687A]">
                      {resumeBlock.pmSubtitle}
                    </div>
                  </div>
                </div>
                <Download className="w-4 h-4 text-[#6C5CE7] flex-shrink-0" />
              </button>

              {/* Technical PM Resume */}
              <button
                type="button"
                onClick={() => onOpenResumeModal('tpm')}
                className="w-full p-4 rounded-xl bg-white hover:bg-[#F0F2FA] border border-[#E1E5EE] hover:border-[#6C5CE7]/50 text-left transition-all flex items-center justify-between gap-3 group shadow-xs"
              >
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#F0F2FA] text-[#172033] flex items-center justify-center flex-shrink-0">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#172033] group-hover:text-[#6C5CE7]">
                      {resumeBlock.technicalTitle}
                    </div>
                    <div className="text-[11px] font-mono text-[#5F687A]">
                      {resumeBlock.technicalSubtitle}
                    </div>
                  </div>
                </div>
                <Download className="w-4 h-4 text-[#5F687A] group-hover:text-[#6C5CE7] flex-shrink-0" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
