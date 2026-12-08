'use client';

import React, { useState } from 'react';
import { content } from '@/data/content';

export const FinTechEcosystem: React.FC = () => {
  const {
    fintechPipelineEyebrow,
    fintechPipelineHeading,
    fintechPipelineSubtitle,
    fintechPipelineNodes,
    fintechIntegrations,
  } = content.about;

  const [activeFintechNode, setActiveFintechNode] = useState(
    fintechPipelineNodes[2] || fintechPipelineNodes[0]
  );

  return (
    <section
      id="fintech-ecosystem"
      className="py-16 lg:py-24 bg-[var(--bg-subtle)] relative border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[var(--positive-soft)] border border-[var(--positive-border)] text-[var(--positive-text)] text-xs font-mono font-semibold tracking-wider uppercase mb-3">
            {fintechPipelineEyebrow}
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[var(--text-primary)] tracking-tight leading-tight">
            {fintechPipelineHeading}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[var(--text-secondary)] font-normal leading-relaxed">
            {fintechPipelineSubtitle}
          </p>
        </div>

        <div className="p-6 sm:p-8 lg:p-10 rounded-3xl bg-[var(--bg-card)] border border-[var(--border-subtle)] shadow-sm space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-5 border-b border-[var(--border-subtle)] gap-2">
            <span className="text-xs font-mono text-[var(--positive-text)] font-bold uppercase">
              Regulated Fractional Investment Pipeline
            </span>
            <span className="text-[11px] font-mono text-[var(--text-muted)]">
              Select any stage to inspect regulatory and integration flow
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
            {fintechPipelineNodes.map((node) => {
              const isSelected = activeFintechNode.id === node.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setActiveFintechNode(node)}
                  className={`p-3 rounded-xl text-left border transition-colors flex flex-col justify-between ${
                    isSelected
                      ? 'bg-[var(--positive)] border-[var(--positive-hover)] text-[var(--on-accent)] shadow-sm'
                      : 'bg-[var(--bg-canvas)] border-[var(--border-ui)] text-[var(--text-primary)] hover:border-[var(--positive)]'
                  }`}
                >
                  <span
                    className={`text-[10px] font-mono block mb-1 ${
                      isSelected ? 'text-[var(--on-accent)]' : 'text-[var(--text-muted)]'
                    }`}
                  >
                    0{node.stepNumber}
                  </span>
                  <span className="text-[11px] sm:text-xs font-bold leading-snug tracking-tight">
                    {node.label}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="p-6 sm:p-8 rounded-2xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 space-y-3">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono px-2.5 py-1 rounded bg-[var(--positive-soft)] border border-[var(--positive-border)] text-[var(--positive-text)] font-bold">
                  STAGE 0{activeFintechNode.stepNumber}
                </span>
                <h3 className="text-xl font-bold text-[var(--text-primary)]">
                  {activeFintechNode.label}
                </h3>
              </div>

              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                {activeFintechNode.description}
              </p>

              <div className="pt-2">
                <span className="text-xs font-mono text-[var(--text-muted)] uppercase tracking-wider block mb-1.5 font-semibold">
                  Regulatory Focus:
                </span>
                <div className="p-3.5 rounded-xl bg-[var(--bg-card)] border border-[var(--positive-border)] text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed font-medium">
                  {activeFintechNode.regulatoryFocus}
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 lg:border-l lg:border-[var(--border-subtle)] lg:pl-6 flex flex-col justify-center space-y-3">
              <span className="text-[11px] font-mono text-[var(--text-muted)] uppercase tracking-wider font-semibold">
                Key FinTech Partners:
              </span>
              <div className="space-y-2">
                {fintechIntegrations.map((item) => (
                  <div
                    key={item.name}
                    className="p-2.5 rounded-lg bg-[var(--bg-card)] border border-[var(--border-subtle)] text-xs"
                  >
                    <div className="flex items-center justify-between mb-0.5">
                      <span className="font-bold text-[var(--text-primary)]">{item.name}</span>
                      <span className="text-[10px] font-mono text-[var(--positive-text)] bg-[var(--positive-soft)] px-1.5 py-0.5 rounded border border-[var(--positive-border)] font-semibold">
                        {item.badge}
                      </span>
                    </div>
                    <p className="text-[11px] text-[var(--text-secondary)] leading-tight">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
