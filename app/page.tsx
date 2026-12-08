'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { FlagshipCaseStudy } from '@/components/FlagshipCaseStudy';
import { SelectedWork } from '@/components/SelectedWork';
import { BuiltProductsSection } from '@/components/BuiltProductsSection';
import { ExperienceSection } from '@/components/ExperienceSection';
import { RoleCapabilitiesSection } from '@/components/RoleCapabilitiesSection';
import { HowIWorkSection } from '@/components/HowIWorkSection';
import { SkillsWithProofSection } from '@/components/SkillsWithProofSection';
import { CredentialsSection } from '@/components/CredentialsSection';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';

export default function Home() {
  const [selectedCvTrackId, setSelectedCvTrackId] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-background text-[#172033] flex flex-col selection:bg-[#6C5CE7]/20 selection:text-[#172033]">
      <Navbar />

      <main className="flex-grow">
        {/* 1. Hero and Proof Strip (with Download CV menu) */}
        <Hero />

        {/* 2. Flagship Case Study (Edit Order) */}
        <FlagshipCaseStudy />

        {/* 3. Selected Work (4 cards) */}
        <SelectedWork />

        {/* 4. Products I Built */}
        <BuiltProductsSection />

        {/* 5. Experience (3 compact cards) */}
        <ExperienceSection />

        {/* 6. What I Can Do For You (3 Role Columns) */}
        <RoleCapabilitiesSection onSelectCvTrack={setSelectedCvTrackId} />

        {/* 7. How I Work */}
        <HowIWorkSection />

        {/* 8. Skills With Proof (4 Featured Cards on Home) */}
        <SkillsWithProofSection mode="home" />

        {/* 9. Credentials (Certifications, Recognition, Languages and Education) */}
        <CredentialsSection />

        {/* 10. Contact with Download CV block */}
        <ContactSection activeCvTrackId={selectedCvTrackId} />
      </main>

      <Footer />
    </div>
  );
}
