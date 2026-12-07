import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowLeft, ArrowRight, CheckCircle2, Lightbulb } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { content, getCaseStudyBySlug } from '@/data/content';

interface CaseStudyPageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return content.caseStudies.map((study) => ({
    slug: study.slug,
  }));
}

export function generateMetadata({ params }: CaseStudyPageProps): Metadata {
  const study = getCaseStudyBySlug(params.slug);
  if (!study) {
    return { title: 'Case Study | Sana Liaqat' };
  }
  return {
    title: `${study.title} | Sana Liaqat`,
    description: study.shortDescription,
  };
}

export default function CaseStudyDetailPage({ params }: CaseStudyPageProps) {
  const index = content.caseStudies.findIndex((item) => item.slug === params.slug);
  if (index === -1) {
    notFound();
  }

  const project = content.caseStudies[index];
  const prevProject =
    index > 0 ? content.caseStudies[index - 1] : content.caseStudies[content.caseStudies.length - 1];
  const nextProject =
    index < content.caseStudies.length - 1 ? content.caseStudies[index + 1] : content.caseStudies[0];

  return (
    <div className="min-h-screen bg-background text-[#172033] flex flex-col">
      <Navbar />

      <main className="flex-grow pt-28 pb-20 lg:pt-36 lg:pb-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Breadcrumb */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/work"
              className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#5F687A] hover:text-[#6C5CE7] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to All Work</span>
            </Link>
            <div className="flex items-center gap-2 text-xs font-mono">
              <span className="font-bold text-[#6C5CE7]">{project.projectNumber}</span>
              <span className="text-[#CBD5E1]">|</span>
              <span className="text-[#5F687A] uppercase font-semibold">{project.category}</span>
            </div>
          </div>

          {/* Header Card */}
          <div className="rounded-3xl bg-white border border-[#E1E5EE] shadow-[0_4px_24px_rgba(23,32,51,0.06)] p-6 sm:p-10 space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-md bg-[#EEEBFF] border border-[#D4CCFC] text-[#6C5CE7] text-xs font-mono font-semibold">
                {project.domain}
              </span>
              <span className="px-3 py-1 rounded-md bg-[#F0F2FA] border border-[#E1E5EE] text-[#5F687A] text-xs font-mono font-semibold">
                {project.company}
              </span>
            </div>

            <div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#172033] tracking-tight leading-tight">
                {project.title}
              </h1>
              <p className="mt-3 text-base sm:text-lg text-[#5F687A] leading-relaxed">
                {project.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-xl bg-[#F7F8FC] border border-[#E1E5EE]">
              <div>
                <span className="text-[10px] font-mono text-[#5F687A] uppercase block font-semibold">
                  Role
                </span>
                <span className="text-xs sm:text-sm font-bold text-[#172033]">
                  {project.role}
                </span>
              </div>
              <div>
                <span className="text-[10px] font-mono text-[#5F687A] uppercase block font-semibold">
                  Outcome Focus
                </span>
                <span className="text-xs sm:text-sm font-bold text-emerald-600">
                  {project.metric} ({project.metricLabel})
                </span>
              </div>
              <div>
                <span className="text-[10px] font-mono text-[#5F687A] uppercase block font-semibold">
                  Organization
                </span>
                <span className="text-xs sm:text-sm font-semibold text-[#172033]">
                  {project.company}
                </span>
              </div>
            </div>
          </div>

          {/* Flow Diagram */}
          {project.flowDiagram && (
            <section className="p-6 sm:p-8 rounded-3xl bg-white border border-[#E1E5EE] shadow-xs">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-xs font-mono text-[#6C5CE7] uppercase font-bold tracking-wider">
                  Product and System Flow
                </h2>
                <span className="text-[11px] font-mono text-[#5F687A]">
                  {project.flowDiagram.steps.length} Stages
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {project.flowDiagram.steps.map((step, idx) => (
                  <div
                    key={step.label}
                    className="p-4 rounded-xl bg-[#F7F8FC] border border-[#E1E5EE] flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[10px] font-mono text-[#5F687A] font-semibold">
                          STAGE 0{idx + 1}
                        </span>
                        {step.badge && (
                          <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                            {step.badge}
                          </span>
                        )}
                      </div>
                      <h3 className="text-xs sm:text-sm font-bold text-[#172033] mb-1">
                        {step.label}
                      </h3>
                      {step.detail && (
                        <p className="text-xs text-[#5F687A] leading-snug">
                          {step.detail}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Case Study Breakdown */}
          <div className="rounded-3xl bg-white border border-[#E1E5EE] shadow-xs p-6 sm:p-10 space-y-8">
            {/* 1. Problem */}
            <section className="space-y-2.5">
              <h2 className="text-lg font-bold text-[#172033]">1. Problem Statement</h2>
              <p className="text-sm sm:text-base text-[#5F687A] leading-relaxed">
                {project.problem}
              </p>
            </section>

            {/* 2. Role */}
            <section className="space-y-2.5 border-t border-[#E1E5EE] pt-6">
              <h2 className="text-lg font-bold text-[#172033]">2. My Role and Scope</h2>
              <p className="text-sm sm:text-base text-[#5F687A] leading-relaxed">
                {project.myRoleDescription}
              </p>
            </section>

            {/* 3. Discovery */}
            <section className="space-y-4 border-t border-[#E1E5EE] pt-6">
              <h2 className="text-lg font-bold text-[#172033]">3. Discovery and Root-Cause Analysis</h2>
              <p className="text-sm sm:text-base text-[#5F687A] leading-relaxed">
                {project.discovery.overview}
              </p>
              <ul className="space-y-2">
                {project.discovery.keyPoints.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-[#172033]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#6C5CE7] mt-2 flex-shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {(project.discovery.behaviouralCauses || project.discovery.technicalCauses) && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  {project.discovery.behaviouralCauses && (
                    <div className="p-4 rounded-xl bg-[#F7F8FC] border border-[#E1E5EE]">
                      <h3 className="text-xs font-mono font-bold text-[#6C5CE7] uppercase mb-2">
                        Behavioural Causes
                      </h3>
                      <ul className="space-y-1.5 text-xs text-[#172033]">
                        {project.discovery.behaviouralCauses.map((cause) => (
                          <li key={cause} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#6C5CE7] mt-1.5 flex-shrink-0" />
                            <span>{cause}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {project.discovery.technicalCauses && (
                    <div className="p-4 rounded-xl bg-[#F7F8FC] border border-[#E1E5EE]">
                      <h3 className="text-xs font-mono font-bold text-rose-700 uppercase mb-2">
                        Technical Causes
                      </h3>
                      <ul className="space-y-1.5 text-xs text-[#172033]">
                        {project.discovery.technicalCauses.map((cause) => (
                          <li key={cause} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-1.5 flex-shrink-0" />
                            <span>{cause}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {project.productInsight && (
                <blockquote className="p-4 rounded-xl bg-[#EEEBFF] border-l-4 border-l-[#6C5CE7] text-[#172033] text-sm sm:text-base font-bold">
                  &ldquo;{project.productInsight}&rdquo;
                </blockquote>
              )}
            </section>

            {/* 4. Solution */}
            <section className="space-y-4 border-t border-[#E1E5EE] pt-6">
              <h2 className="text-lg font-bold text-[#172033]">4. Product Solution</h2>
              <p className="text-sm sm:text-base text-[#5F687A] leading-relaxed">
                {project.solution.overview}
              </p>

              {(project.solution.userJourneyBefore || project.solution.userJourneyAfter) && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {project.solution.userJourneyBefore && (
                    <div className="p-4 rounded-xl bg-rose-50/50 border border-rose-200">
                      <h3 className="text-xs font-mono font-bold text-rose-700 uppercase mb-2">
                        Before
                      </h3>
                      <p className="text-xs font-semibold text-[#172033]">
                        {project.solution.userJourneyBefore.join(' -> ')}
                      </p>
                    </div>
                  )}
                  {project.solution.userJourneyAfter && (
                    <div className="p-4 rounded-xl bg-emerald-50/50 border border-emerald-200">
                      <h3 className="text-xs font-mono font-bold text-emerald-700 uppercase mb-2">
                        After
                      </h3>
                      <p className="text-xs font-semibold text-[#172033]">
                        {project.solution.userJourneyAfter.join(' -> ')}
                      </p>
                    </div>
                  )}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.solution.keyFeatures.map((feat) => (
                  <div
                    key={feat}
                    className="p-3.5 rounded-xl bg-[#F7F8FC] border border-[#E1E5EE] flex items-start gap-2.5"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                    <span className="text-xs sm:text-sm text-[#172033] font-semibold">
                      {feat}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* 5. Decisions */}
            <section className="space-y-3 border-t border-[#E1E5EE] pt-6">
              <h2 className="text-lg font-bold text-[#172033]">5. Key Product Decisions</h2>
              <ul className="space-y-2">
                {project.productDecisions.map((decision) => (
                  <li key={decision} className="flex items-start gap-2.5 text-sm text-[#172033]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#6C5CE7] mt-2 flex-shrink-0" />
                    <span>{decision}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* 6. Complexity */}
            <section className="space-y-4 border-t border-[#E1E5EE] pt-6">
              <h2 className="text-lg font-bold text-[#172033]">6. Technical and Operational Complexity</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-[#F7F8FC] border border-[#E1E5EE]">
                  <h3 className="text-xs font-mono text-[#6C5CE7] font-bold uppercase mb-2">
                    Technical Architecture
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#172033]">
                    {project.complexity.technical.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#6C5CE7] mt-1.5 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="p-4 rounded-xl bg-[#F7F8FC] border border-[#E1E5EE]">
                  <h3 className="text-xs font-mono text-sky-700 font-bold uppercase mb-2">
                    Operational Execution
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#172033]">
                    {project.complexity.operational.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-sky-500 mt-1.5 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* 7. Outcome */}
            <section className="space-y-3 border-t border-[#E1E5EE] pt-6">
              <h2 className="text-lg font-bold text-[#172033]">7. Outcome and Impact</h2>
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200">
                <div className="text-xl font-extrabold text-emerald-700 mb-1">
                  {project.outcome.primaryMetric}
                </div>
                <p className="text-xs sm:text-sm text-[#172033]">
                  {project.outcome.description}
                </p>
              </div>
              <ul className="space-y-2 pt-1">
                {project.outcome.highlights.map((hl) => (
                  <li key={hl} className="flex items-start gap-2 text-xs sm:text-sm text-[#172033]">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* 8. Retrospective */}
            <section className="space-y-3 border-t border-[#E1E5EE] pt-6">
              <h2 className="text-lg font-bold text-[#172033]">8. Key Takeaways</h2>
              <ul className="space-y-2.5">
                {project.whatILearned.map((learning) => (
                  <li key={learning} className="flex items-start gap-2.5 text-sm text-[#172033]">
                    <Lightbulb className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                    <span>{learning}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Tags */}
            <div className="pt-6 border-t border-[#E1E5EE] flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-md bg-[#F0F2FA] text-xs font-mono text-[#5F687A] font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Prev / Next Navigation */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <Link
              href={`/work/${prevProject.slug}`}
              className="p-4 rounded-2xl bg-white border border-[#E1E5EE] hover:border-[#6C5CE7]/50 flex items-center gap-3 text-xs font-semibold text-[#172033] hover:text-[#6C5CE7] transition-colors"
            >
              <ArrowLeft className="w-4 h-4 flex-shrink-0" />
              <span>Previous: {prevProject.title}</span>
            </Link>
            <Link
              href={`/work/${nextProject.slug}`}
              className="p-4 rounded-2xl bg-white border border-[#E1E5EE] hover:border-[#6C5CE7]/50 flex items-center justify-between sm:justify-end gap-3 text-xs font-semibold text-[#6C5CE7] transition-colors"
            >
              <span>Next: {nextProject.title}</span>
              <ArrowRight className="w-4 h-4 flex-shrink-0" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
