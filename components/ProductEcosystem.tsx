'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { content } from '@/data/content';

export const ProductEcosystem: React.FC = () => {
  const {
    commerceChainEyebrow,
    commerceChainHeading,
    commerceChainSubtitle,
    commerceChainNodes,
    commerceExternalSystems,
  } = content.about;

  const [selectedNode, setSelectedNode] = useState(commerceChainNodes[0]);

  return (
    <section id="ecosystem" className="py-16 lg:py-24 bg-[#F7F8FC] relative border-b border-[#E1E5EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#EEEBFF] border border-[#D4CCFC] text-[#6C5CE7] text-xs font-mono font-semibold tracking-wider uppercase mb-3">
            {commerceChainEyebrow}
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#172033] tracking-tight leading-tight">
            {commerceChainHeading}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#5F687A] font-normal leading-relaxed">
            {commerceChainSubtitle}
          </p>
        </div>

        <div className="p-6 sm:p-8 lg:p-10 rounded-3xl bg-white border border-[#E1E5EE] shadow-[0_4px_24px_rgba(23,32,51,0.06)]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-5 border-b border-[#E1E5EE] gap-2">
            <span className="text-xs font-mono text-[#6C5CE7] font-bold uppercase">
              Digital Commerce Operating Chain
            </span>
            <span className="text-[11px] font-mono text-[#5F687A]">
              Select any node to inspect interfaces and related case studies
            </span>
          </div>

          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
            {commerceChainNodes.map((node) => {
              const isSelected = selectedNode.id === node.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setSelectedNode(node)}
                  className={`p-3 rounded-xl text-left border transition-all duration-200 flex flex-col justify-between ${
                    isSelected
                      ? 'bg-[#6C5CE7] border-[#5B4BD5] text-white shadow-md shadow-[#6C5CE7]/30'
                      : 'bg-[#F7F8FC] border-[#E1E5EE] text-[#172033] hover:border-[#6C5CE7]/40 hover:bg-white'
                  }`}
                >
                  <span className={`text-[10px] font-mono block mb-1 ${isSelected ? 'text-[#EEEBFF]' : 'text-[#5F687A]'}`}>
                    0{node.stepNumber}
                  </span>
                  <span className="text-[11px] sm:text-xs font-bold leading-snug tracking-tight">
                    {node.label}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-8 p-6 sm:p-8 rounded-2xl bg-[#F7F8FC] border border-[#E1E5EE] grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono px-2.5 py-1 rounded bg-[#EEEBFF] border border-[#D4CCFC] text-[#6C5CE7] font-bold">
                  NODE 0{selectedNode.stepNumber}
                </span>
                <h3 className="text-xl font-bold text-[#172033]">
                  {selectedNode.label}
                </h3>
              </div>

              <p className="text-sm sm:text-base text-[#5F687A] leading-relaxed">
                {selectedNode.description}
              </p>

              <div>
                <span className="text-xs font-mono text-[#5F687A] uppercase tracking-wider block mb-2 font-semibold">
                  Product Responsibilities at This Layer:
                </span>
                <ul className="space-y-2">
                  {selectedNode.responsibilities.map((resp) => (
                    <li key={resp} className="flex items-start gap-2 text-xs sm:text-sm text-[#172033]">
                      <CheckCircle2 className="w-4 h-4 text-[#6C5CE7] mt-0.5 flex-shrink-0" />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-4 lg:border-l lg:border-[#E1E5EE] lg:pl-6 flex flex-col justify-between space-y-4">
              {selectedNode.externalSystems && selectedNode.externalSystems.length > 0 && (
                <div>
                  <span className="text-[11px] font-mono text-[#5F687A] uppercase tracking-wider block mb-2 font-semibold">
                    Integrated Systems:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedNode.externalSystems.map((sys) => (
                      <span
                        key={sys}
                        className="px-2.5 py-1 rounded-md bg-white border border-[#E1E5EE] text-xs font-mono text-[#6C5CE7] font-semibold"
                      >
                        {sys}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <span className="text-[11px] font-mono text-[#5F687A] uppercase tracking-wider block mb-2 font-semibold">
                  Related Case Studies:
                </span>
                <div className="space-y-2">
                  {selectedNode.relatedProjects.map((projId) => {
                    const matched = content.caseStudies.find((c) => c.slug === projId);
                    return (
                      <Link
                        key={projId}
                        href={`/work/${projId}`}
                        className="w-full text-left p-2.5 rounded-lg bg-white hover:bg-[#EEEBFF] border border-[#E1E5EE] hover:border-[#6C5CE7]/60 text-xs font-semibold text-[#172033] hover:text-[#6C5CE7] flex items-center justify-between group transition-colors"
                      >
                        <span className="truncate">{matched ? matched.title : 'View Case Study'}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#6C5CE7] flex-shrink-0" />
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-[#E1E5EE]">
            <span className="text-xs font-mono text-[#5F687A] uppercase tracking-wider block mb-3 font-semibold">
              Connected External Services:
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
              {commerceExternalSystems.map((sys) => (
                <div
                  key={sys.name}
                  className="p-2.5 rounded-xl bg-[#F7F8FC] border border-[#E1E5EE] text-center"
                >
                  <span className="text-xs font-bold text-[#172033] block">
                    {sys.name}
                  </span>
                  <span className="text-[10px] text-[#5F687A] line-clamp-1 mt-0.5">
                    {sys.role}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
