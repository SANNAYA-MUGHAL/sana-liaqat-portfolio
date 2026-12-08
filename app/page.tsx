'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { FlagshipCaseStudy } from '@/components/FlagshipCaseStudy';
import { SelectedWork } from '@/components/SelectedWork';
import { BuiltProductsSection } from '@/components/BuiltProductsSection';
import { ExperienceSection } from '@/components/ExperienceSection';
import { RolesICanFillSection } from '@/components/RolesICanFillSection';
import { HowIWorkSection } from '@/components/HowIWorkSection';
import { SkillsWithProofSection } from '@/components/SkillsWithProofSection';
import { CredentialsSection } from '@/components/CredentialsSection';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';
import type { ContactTopicOption } from '@/data/types';

export default function Home() {
  const [selectedTopic, setSelectedTopic] = useState<ContactTopicOption>('Product Manager role');
  const [selectedCvTrackId, setSelectedCvTrackId] = useState<string | null>(null);

  const handleDiscussRole = (topic: ContactTopicOption, cvTrackId: string) => {
    setSelectedTopic(topic);
    setSelectedCvTrackId(cvTrackId);
    const target = document.getElementById('contact');
    target?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] flex flex-col">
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

        {/* 6. Roles I can fill (2x2 grid) */}
        <RolesICanFillSection onDiscussRole={handleDiscussRole} />

        {/* 7. How I Work */}
        <HowIWorkSection />

        {/* 8. Skills With Proof (4 Featured Cards on Home) */}
        <SkillsWithProofSection mode="home" />

        {/* 9. Credentials (Certifications, Recognition, Languages and Education) */}
        <CredentialsSection />

        {/* 10. Contact Form, Action Buttons & Download CV Block */}
        <ContactSection
          selectedTopic={selectedTopic}
          activeCvTrackId={selectedCvTrackId}
        />
      </main>

      <Footer />
    </div>
  );
}
