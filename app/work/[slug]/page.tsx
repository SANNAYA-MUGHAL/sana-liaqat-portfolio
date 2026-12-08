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
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] flex flex-col">
      <Navbar />

      <main className="flex-grow pt-28 pb-20 lg:pt-36 lg:pb-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/work"
              className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[var(--text-secondary)] hover:text-[var(--accent-text)] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to All Work</span>
            </Link>
            <div className="flex items-center gap-2 text-xs font-mono">
              <span className="font-bold text-[var(--accent-text)]">{project.projectNumber}</span>
              <span className="text-[var(--text-muted)]">|</span>
              <span className="text-[var(--text-muted)] uppercase font-semibold">{project.category}</span>
            </div>
          </div>

          <div className="rounded-3xl bg-[var(--bg-card)] border border-[var(--border-subtle)] shadow-sm p-6 sm:p-10 space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-md bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent-text)] text-xs font-mono font-semibold">
                {project.domain}
              </span>
              <span className="px-3 py-1 rounded-md bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-[var(--text-secondary)] text-xs font-mono font-semibold">
                {project.company}
              </span>
            </div>

            <div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[var(--text-primary)] tracking-tight leading-tight">
                {project.title}
              </h1>
              <p className="mt-3 text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
                {project.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)]">
              <div>
                <span className="text-[10px] font-mono text-[var(--text-muted)] uppercase block font-semibold">
                  Role
                </span>
                <span className="text-xs sm:text-sm font-bold text-[var(--text-primary)]">
                  {project.role}
                </span>
              </div>
              <div>
                <span className="text-[10px] font-mono text-[var(--text-muted)] uppercase block font-semibold">
                  Outcome Focus
                </span>
                <span className="text-xs sm:text-sm font-bold text-[var(--positive-text)]">
                  {project.metric} ({project.metricLabel})
                </span>
              </div>
              <div>
                <span className="text-[10px] font-mono text-[var(--text-muted)] uppercase block font-semibold">
                  Organization
                </span>
                <span className="text-xs sm:text-sm font-semibold text-[var(--text-primary)]">
                  {project.company}
                </span>
              </div>
            </div>
          </div>

          {project.flowDiagram && (
            <section className="p-6 sm:p-8 rounded-3xl bg-[var(--bg-card)] border border-[var(--border-subtle)] shadow-xs">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-xs font-mono text-[var(--accent-text)] uppercase font-bold tracking-wider">
                  Product and System Flow
                </h2>
                <span className="text-[11px] font-mono text-[var(--text-muted)]">
                  {project.flowDiagram.steps.length} Stages
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {project.flowDiagram.steps.map((step, idx) => (
                  <div
                    key={step.label}
                    className="p-4 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[10px] font-mono text-[var(--text-muted)] font-semibold">
                          STAGE 0{idx + 1}
                        </span>
                        {step.badge && (
                          <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-[var(--positive-soft)] text-[var(--positive-text)] border border-[var(--positive-border)]">
                            {step.badge}
                          </span>
                        )}
                      </div>
                      <h3 className="text-xs sm:text-sm font-bold text-[var(--text-primary)] mb-1">
                        {step.label}
                      </h3>
                      {step.detail && (
                        <p className="text-xs text-[var(--text-secondary)] leading-snug">
                          {step.detail}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          <div className="rounded-3xl bg-[var(--bg-card)] border border-[var(--border-subtle)] shadow-xs p-6 sm:p-10 space-y-8">
            <section className="space-y-2.5">
              <h2 className="text-lg font-bold text-[var(--text-primary)]">1. Problem Statement</h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                {project.problem}
              </p>
            </section>

            <section className="space-y-2.5 border-t border-[var(--border-subtle)] pt-6">
              <h2 className="text-lg font-bold text-[var(--text-primary)]">2. My Role and Scope</h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                {project.myRoleDescription}
              </p>
            </section>

            <section className="space-y-4 border-t border-[var(--border-subtle)] pt-6">
              <h2 className="text-lg font-bold text-[var(--text-primary)]">3. Discovery and Root-Cause Analysis</h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                {project.discovery.overview}
              </p>
              <ul className="space-y-2">
                {project.discovery.keyPoints.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-[var(--text-primary)]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] mt-2 flex-shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {(project.discovery.behaviouralCauses || project.discovery.technicalCauses) && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  {project.discovery.behaviouralCauses && (
                    <div className="p-4 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)]">
                      <h3 className="text-xs font-mono font-bold text-[var(--accent-text)] uppercase mb-2">
                        Behavioural Causes
                      </h3>
                      <ul className="space-y-1.5 text-xs text-[var(--text-primary)]">
                        {project.discovery.behaviouralCauses.map((cause) => (
                          <li key={cause} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] mt-1.5 flex-shrink-0" />
                            <span>{cause}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {project.discovery.technicalCauses && (
                    <div className="p-4 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)]">
                      <h3 className="text-xs font-mono font-bold text-[var(--text-primary)] uppercase mb-2">
                        Technical Causes
                      </h3>
                      <ul className="space-y-1.5 text-xs text-[var(--text-primary)]">
                        {project.discovery.technicalCauses.map((cause) => (
                          <li key={cause} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[var(--text-secondary)] mt-1.5 flex-shrink-0" />
                            <span>{cause}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {project.productInsight && (
                <blockquote className="p-4 rounded-xl bg-[var(--accent-soft)] border-l-4 border-l-[var(--accent)] text-[var(--text-primary)] text-sm sm:text-base font-bold">
                  &ldquo;{project.productInsight}&rdquo;
                </blockquote>
              )}
            </section>

            <section className="space-y-4 border-t border-[var(--border-subtle)] pt-6">
              <h2 className="text-lg font-bold text-[var(--text-primary)]">4. Product Solution</h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                {project.solution.overview}
              </p>

              {(project.solution.userJourneyBefore || project.solution.userJourneyAfter) && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {project.solution.userJourneyBefore && (
                    <div className="p-4 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)]">
                      <h3 className="text-xs font-mono font-bold text-[var(--text-primary)] uppercase mb-2">
                        Before
                      </h3>
                      <p className="text-xs font-semibold text-[var(--text-secondary)]">
                        {project.solution.userJourneyBefore.join(' -> ')}
                      </p>
                    </div>
                  )}
                  {project.solution.userJourneyAfter && (
                    <div className="p-4 rounded-xl bg-[var(--positive-soft)] border border-[var(--positive-border)]">
                      <h3 className="text-xs font-mono font-bold text-[var(--positive-text)] uppercase mb-2">
                        After
                      </h3>
                      <p className="text-xs font-semibold text-[var(--text-primary)]">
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
                    className="p-3.5 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] flex items-start gap-2.5"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[var(--positive-text)] mt-0.5 flex-shrink-0" />
                    <span className="text-xs sm:text-sm text-[var(--text-primary)] font-semibold">
                      {feat}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-3 border-t border-[var(--border-subtle)] pt-6">
              <h2 className="text-lg font-bold text-[var(--text-primary)]">5. Key Product Decisions</h2>
              <ul className="space-y-2">
                {project.productDecisions.map((decision) => (
                  <li key={decision} className="flex items-start gap-2.5 text-sm text-[var(--text-primary)]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] mt-2 flex-shrink-0" />
                    <span>{decision}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="space-y-4 border-t border-[var(--border-subtle)] pt-6">
              <h2 className="text-lg font-bold text-[var(--text-primary)]">6. Technical and Operational Complexity</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)]">
                  <h3 className="text-xs font-mono text-[var(--accent-text)] font-bold uppercase mb-2">
                    Technical Architecture
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-[var(--text-primary)]">
                    {project.complexity.technical.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] mt-1.5 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="p-4 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)]">
                  <h3 className="text-xs font-mono text-[var(--accent-text)] font-bold uppercase mb-2">
                    Operational Execution
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-[var(--text-primary)]">
                    {project.complexity.operational.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] mt-1.5 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            <section className="space-y-3 border-t border-[var(--border-subtle)] pt-6">
              <h2 className="text-lg font-bold text-[var(--text-primary)]">7. Outcome and Impact</h2>
              <div className="p-4 rounded-xl bg-[var(--positive-soft)] border border-[var(--positive-border)]">
                <div className="text-xl font-extrabold text-[var(--positive-text)] mb-1">
                  {project.outcome.primaryMetric}
                </div>
                <p className="text-xs sm:text-sm text-[var(--text-primary)]">
                  {project.outcome.description}
                </p>
              </div>
              <ul className="space-y-2 pt-1">
                {project.outcome.highlights.map((hl) => (
                  <li key={hl} className="flex items-start gap-2 text-xs sm:text-sm text-[var(--text-primary)]">
                    <CheckCircle2 className="w-4 h-4 text-[var(--positive-text)] mt-0.5 flex-shrink-0" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="space-y-3 border-t border-[var(--border-subtle)] pt-6">
              <h2 className="text-lg font-bold text-[var(--text-primary)]">8. Key Takeaways</h2>
              <ul className="space-y-2.5">
                {project.whatILearned.map((learning) => (
                  <li key={learning} className="flex items-start gap-2.5 text-sm text-[var(--text-primary)]">
                    <Lightbulb className="w-4 h-4 text-[var(--accent-text)] mt-0.5 flex-shrink-0" />
                    <span>{learning}</span>
                  </li>
                ))}
              </ul>
            </section>

            <div className="pt-6 border-t border-[var(--border-subtle)] flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-md bg-[var(--bg-subtle)] text-xs font-mono text-[var(--text-secondary)] font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <Link
              href={`/work/${prevProject.slug}`}
              className="p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-ui)] hover:border-[var(--accent)] flex items-center gap-3 text-xs font-semibold text-[var(--text-primary)] hover:text-[var(--accent-text)] transition-colors"
            >
              <ArrowLeft className="w-4 h-4 flex-shrink-0" />
              <span>Previous: {prevProject.title}</span>
            </Link>
            <Link
              href={`/work/${nextProject.slug}`}
              className="p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-ui)] hover:border-[var(--accent)] flex items-center justify-between sm:justify-end gap-3 text-xs font-semibold text-[var(--accent-text)] transition-colors"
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
