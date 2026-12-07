'use client';

import React, { useState } from 'react';
import {
  Wrench,
  ChevronDown,
  ChevronUp,
  Layout,
  LineChart,
  Cpu,
  CheckCircle,
  CreditCard,
  Sparkles,
  Rocket,
  Activity,
  Palette,
  FileCode,
} from 'lucide-react';
import { content } from '@/data/content';

export const Toolbox: React.FC = () => {
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});
  const { toolboxEyebrow, toolboxHeading, toolboxSubtitle, toolbox } = content.about;

  const toggleCard = (id: string) => {
    setExpandedCards((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const getCategoryIcon = (id: string) => {
    switch (id) {
      case 'pm':
        return Layout;
      case 'analytics':
        return LineChart;
      case 'technical':
        return Cpu;
      case 'qa':
        return CheckCircle;
      case 'payments':
        return CreditCard;
      case 'ai':
        return Sparkles;
      case 'delivery':
        return Rocket;
      case 'observability':
        return Activity;
      case 'ux':
        return Palette;
      case 'documentation':
        return FileCode;
      default:
        return Wrench;
    }
  };

  const INITIAL_VISIBLE_COUNT = 8;

  return (
    <section id="toolbox" className="py-16 lg:py-24 bg-[#F7F8FC] relative border-b border-[#E1E5EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#EEEBFF] border border-[#D4CCFC] text-[#6C5CE7] text-xs font-mono font-semibold tracking-wider uppercase mb-3">
            {toolboxEyebrow}
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#172033] tracking-tight leading-tight">
            {toolboxHeading}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#5F687A] font-normal leading-relaxed">
            {toolboxSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {toolbox.map((cat) => {
            const isExpanded = !!expandedCards[cat.id];
            const visibleSkills = isExpanded
              ? cat.skills
              : cat.skills.slice(0, INITIAL_VISIBLE_COUNT);
            const remainingCount = cat.skills.length - INITIAL_VISIBLE_COUNT;
            const Icon = getCategoryIcon(cat.id);

            return (
              <div
                key={cat.id}
                className="p-6 rounded-2xl bg-white border border-[#E1E5EE] shadow-[0_2px_12px_-2px_rgba(23,32,51,0.05)] hover:border-[#6C5CE7]/40 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-start justify-between pb-3 mb-4 border-b border-[#E1E5EE]">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-[#EEEBFF] border border-[#D4CCFC] flex items-center justify-center text-[#6C5CE7] flex-shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-[#172033] leading-tight">
                          {cat.category}
                        </h3>
                        {cat.tagline && (
                          <span className="text-[11px] text-[#5F687A] block leading-tight mt-0.5">
                            {cat.tagline}
                          </span>
                        )}
                      </div>
                    </div>
                    <span className="text-[10px] font-mono text-[#5F687A] bg-[#F0F2FA] px-2 py-0.5 rounded-full border border-[#E1E5EE]">
                      {cat.skills.length}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {visibleSkills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-md bg-[#F7F8FC] border border-[#E1E5EE] text-xs font-mono text-[#172033]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {remainingCount > 0 && (
                  <div className="pt-4 mt-4 border-t border-[#E1E5EE]/70">
                    <button
                      type="button"
                      onClick={() => toggleCard(cat.id)}
                      className="w-full inline-flex items-center justify-center gap-1 text-xs font-semibold text-[#6C5CE7] hover:text-[#5B4BD5] py-1.5 rounded-lg bg-[#EEEBFF]/60 hover:bg-[#EEEBFF] transition-colors"
                    >
                      <span>
                        {isExpanded ? 'Show less' : `+${remainingCount} more skills`}
                      </span>
                      {isExpanded ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
