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
    <div className="min-h-screen bg-background text-[#172033] flex flex-col">
      <Navbar />

      <main className="flex-grow">
        {/* About Header */}
        <section className="pt-28 pb-14 lg:pt-36 lg:pb-16 bg-[#F7F8FC] border-b border-[#E1E5EE]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#EEEBFF] border border-[#D4CCFC] text-[#6C5CE7] text-xs font-mono font-semibold tracking-wider uppercase mb-3">
                {about.pageEyebrow}
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#172033] tracking-tight leading-tight">
                {about.pageTitle}
              </h1>
              <p className="mt-4 text-base sm:text-lg text-[#5F687A] leading-relaxed">
                {about.pageSubtitle}
              </p>
            </div>
          </div>
        </section>

        {/* Philosophy */}
        <AboutPhilosophy />

        {/* Capabilities */}
        <CapabilitiesSection />

        {/* Career Journey */}
        <CareerJourney />

        {/* Skills With Proof (Remaining cards on About, toggleable to all 8) */}
        <SkillsWithProofSection mode="about" />

        {/* Bayuti Regulated FinTech Pipeline */}
        <FinTechEcosystem />

        {/* End-to-End Commerce Operating Chain */}
        <ProductEcosystem />

        {/* Beyond Product / Interests */}
        <BeyondProductSection />
      </main>

      <Footer />
    </div>
  );
}
