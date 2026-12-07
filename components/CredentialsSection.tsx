'use client';

import React from 'react';
import { Award, CheckCircle2, Clock, Globe2, GraduationCap } from 'lucide-react';
import { content } from '@/data/content';

export const CredentialsSection: React.FC = () => {
  const { credentialsSection, certifications, recognition, languages, education } = content;

  return (
    <section id="credentials" className="py-16 lg:py-24 bg-[#F7F8FC] relative border-b border-[#E1E5EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#EEEBFF] border border-[#D4CCFC] text-[#6C5CE7] text-xs font-mono font-semibold tracking-wider uppercase mb-3">
            {credentialsSection.eyebrow}
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#172033] tracking-tight">
            {credentialsSection.heading}
          </h2>
        </div>

        {/* One Compact 3-Column Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Column 1: Certifications (5 items, clearly marked Completed vs In Progress) */}
          <div className="lg:col-span-5 p-6 rounded-2xl bg-white border border-[#E1E5EE] shadow-[0_2px_12px_-2px_rgba(23,32,51,0.05)]">
            <h3 className="text-sm font-mono font-bold text-[#6C5CE7] uppercase tracking-wider pb-3 mb-4 border-b border-[#E1E5EE]">
              {credentialsSection.certificationsHeading}
            </h3>
            <ul className="space-y-3.5">
              {certifications.map((cert) => {
                const isInProgress = cert.status === 'In Progress';
                return (
                  <li key={cert.id} className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-xs sm:text-sm font-bold text-[#172033] leading-snug">
                        {cert.title}
                      </div>
                      <div className="text-[11px] font-mono text-[#5F687A] mt-0.5">
                        {cert.issuer}
                      </div>
                    </div>
                    {isInProgress ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#EEEBFF] border border-[#D4CCFC] text-[#6C5CE7] text-[10px] font-mono font-bold whitespace-nowrap flex-shrink-0">
                        <Clock className="w-3 h-3" />
                        <span>In Progress</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-mono font-bold whitespace-nowrap flex-shrink-0">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>{cert.dateBadge || 'Completed'}</span>
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Column 2: Recognition */}
          <div className="lg:col-span-4 p-6 rounded-2xl bg-white border border-[#E1E5EE] shadow-[0_2px_12px_-2px_rgba(23,32,51,0.05)]">
            <h3 className="text-sm font-mono font-bold text-[#6C5CE7] uppercase tracking-wider pb-3 mb-4 border-b border-[#E1E5EE]">
              {credentialsSection.recognitionHeading}
            </h3>
            <ul className="space-y-3.5">
              {recognition.map((award) => (
                <li key={award.id} className="flex items-start gap-2.5">
                  <Award className="w-4 h-4 text-[#6C5CE7] mt-0.5 flex-shrink-0" />
                  <div className="min-w-0 flex-1">
                    <div className="text-xs sm:text-sm font-bold text-[#172033] leading-snug">
                      {award.title}
                    </div>
                    <div className="text-[11px] font-mono text-[#5F687A] mt-0.5">
                      {award.organization} | {award.date}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Languages & Education */}
          <div className="lg:col-span-3 p-6 rounded-2xl bg-white border border-[#E1E5EE] shadow-[0_2px_12px_-2px_rgba(23,32,51,0.05)] space-y-6">
            <div>
              <h3 className="text-sm font-mono font-bold text-[#6C5CE7] uppercase tracking-wider pb-3 mb-4 border-b border-[#E1E5EE]">
                {credentialsSection.languagesHeading}
              </h3>
              <ul className="space-y-3.5">
                {languages.map((lang) => (
                  <li key={lang.language} className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <Globe2 className="w-3.5 h-3.5 text-[#6C5CE7]" />
                        <span className="text-xs sm:text-sm font-bold text-[#172033]">
                          {lang.language}
                        </span>
                      </div>
                      {lang.credential && (
                        <div className="text-[11px] text-[#5F687A] mt-0.5">
                          {lang.credential}
                        </div>
                      )}
                      {lang.statusBadge && (
                        <div className="text-[11px] font-semibold text-[#6C5CE7] mt-0.5">
                          {lang.statusBadge}
                        </div>
                      )}
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded-md text-[11px] font-mono font-bold flex-shrink-0 ${
                        lang.isDeveloping
                          ? 'bg-[#EEEBFF] text-[#6C5CE7] border border-[#D4CCFC]'
                          : 'bg-[#F0F2FA] text-[#172033] border border-[#E1E5EE]'
                      }`}
                    >
                      {lang.proficiency}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-[#E1E5EE]">
              <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-[#6C5CE7] uppercase tracking-wider mb-2">
                <GraduationCap className="w-3.5 h-3.5" />
                <span>Education</span>
              </div>
              <div className="text-xs font-bold text-[#172033] leading-snug">
                {education.degree}
              </div>
              <div className="text-[11px] text-[#5F687A] mt-0.5">
                {education.institution} | {education.period}
              </div>
              <div className="text-[11px] font-mono text-[#5F687A] mt-0.5">
                GPA: {education.gpa}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
