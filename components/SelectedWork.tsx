'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Layers, CreditCard, ShoppingBag, Search, Sparkles } from 'lucide-react';
import { content } from '@/data/content';

export const SelectedWork: React.FC = () => {
  const { selectedWorkSection, caseStudies } = content;
  const featuredStudies = caseStudies.filter((item) => item.featuredOnHome).slice(0, 4);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'PRODUCT DISCOVERY':
        return Search;
      case 'PLATFORM':
        return Layers;
      case 'PAYMENTS':
        return CreditCard;
      case 'MARKETPLACE':
        return ShoppingBag;
      default:
        return Sparkles;
    }
  };

  return (
    <section id="case-studies" className="py-16 lg:py-24 bg-[#F7F8FC] relative border-b border-[#E1E5EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#EEEBFF] border border-[#D4CCFC] text-[#6C5CE7] text-xs font-mono font-semibold tracking-wider uppercase mb-3">
              {selectedWorkSection.eyebrow}
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#172033] tracking-tight leading-tight">
              {selectedWorkSection.heading}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#5F687A] font-normal leading-relaxed">
              {selectedWorkSection.subheading}
            </p>
          </div>

          <Link
            href="/work"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-[#EEEBFF] text-[#172033] hover:text-[#6C5CE7] border border-[#E1E5EE] hover:border-[#D4CCFC] text-xs font-semibold transition-all shadow-sm self-start md:self-auto"
          >
            <span>{selectedWorkSection.allWorkCtaLabel}</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#6C5CE7]" />
          </Link>
        </div>

        {/* 4 Case Study Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {featuredStudies.map((project) => {
            const Icon = getCategoryIcon(project.category);
            return (
              <Link
                key={project.id}
                href={`/work/${project.slug}`}
                className="group relative rounded-2xl bg-white border border-[#E1E5EE] hover:border-[#6C5CE7]/60 p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 shadow-[0_2px_12px_-2px_rgba(23,32,51,0.05)] hover:shadow-[0_12px_30px_-4px_rgba(108,92,231,0.12)]"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold text-[#6C5CE7] tracking-wider">
                        {project.projectNumber}
                      </span>
                      <span className="text-[#CBD5E1]">|</span>
                      <span className="text-[11px] font-mono text-[#5F687A] uppercase font-semibold">
                        {project.category}
                      </span>
                    </div>
                    <div className="p-2 rounded-lg bg-[#EEEBFF] text-[#6C5CE7] group-hover:bg-[#6C5CE7] group-hover:text-white transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-[#172033] mb-2 group-hover:text-[#6C5CE7] transition-colors">
                    {project.homeTitle}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#5F687A] leading-relaxed mb-5">
                    {project.shortDescription}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md bg-[#F0F2FA] text-[11px] font-mono text-[#5F687A] font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-[#E1E5EE] flex items-center justify-between text-xs font-bold text-[#6C5CE7]">
                    <span>{project.metric}</span>
                    <span className="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                      <span>Read Case Study</span>
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};
