import React from 'react';
import type { Metadata } from 'next';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { AboutPhilosophy } from '@/components/AboutPhilosophy';
import { CapabilitiesSection } from '@/components/CapabilitiesSection';
import { CareerJourney } from '@/components/CareerJourney';
import { SkillsWithProofSection } from '@/components/SkillsWithProofSection';
import { FinTechEcosystem } from '@/components/FinTechEcosystem';
import { ProductEcosystem } from '@/components/ProductEcosystem';
import { BeyondProductSection } from '@/components/BeyondProductSection';
import { content } from '@/data/content';

export const metadata: Metadata = {
  title: 'About | Sana Liaqat',
  description: content.about.pageSubtitle,
};

export default function AboutPage() {
  const { about } = content;

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] flex flex-col">
      <Navbar />

      <main className="flex-grow">
        <section className="pt-28 pb-14 lg:pt-36 lg:pb-16 bg-[var(--bg-canvas)] border-b border-[var(--border-subtle)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent-text)] text-xs font-mono font-semibold tracking-wider uppercase mb-3">
                {about.pageEyebrow}
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[var(--text-primary)] tracking-tight leading-tight">
                {about.pageTitle}
              </h1>
              <p className="mt-4 text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
                {about.pageSubtitle}
              </p>
            </div>
          </div>
        </section>

        <AboutPhilosophy />
        <CapabilitiesSection />
        <CareerJourney />
        <SkillsWithProofSection mode="about" />
        <FinTechEcosystem />
        <ProductEcosystem />
        <BeyondProductSection />
      </main>

      <Footer />
    </div>
  );
}
