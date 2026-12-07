'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { FlagshipCaseStudy } from '@/components/FlagshipCaseStudy';
import { SelectedWork } from '@/components/SelectedWork';
import { BuiltProductsSection } from '@/components/BuiltProductsSection';
import { ExperienceSection } from '@/components/ExperienceSection';
import { HowIWorkSection } from '@/components/HowIWorkSection';
import { CredentialsSection } from '@/components/CredentialsSection';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';
import { ResumeModal } from '@/components/ResumeModal';

export default function Home() {
  const [resumeModalOpen, setResumeModalOpen] = useState<boolean>(false);
  const [resumeType, setResumeType] = useState<'pm' | 'tpm'>('pm');

  const handleOpenResume = (type: 'pm' | 'tpm' = 'pm') => {
    setResumeType(type);
    setResumeModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-background text-[#172033] flex flex-col selection:bg-[#6C5CE7]/20 selection:text-[#172033]">
      <Navbar />

      <main className="flex-grow">
        {/* 1. Hero and Proof Strip */}
        <Hero onOpenResumeModal={() => handleOpenResume('pm')} />

        {/* 2. Flagship Case Study (Edit Order) */}
        <FlagshipCaseStudy />

        {/* 3. Selected Work (4 cards) */}
        <SelectedWork />

        {/* 4. Products I Built */}
        <BuiltProductsSection />

        {/* 5. Experience (3 compact cards) */}
        <ExperienceSection />

        {/* 6. How I Work */}
        <HowIWorkSection />

        {/* 7. Credentials (Certifications, Recognition, Languages in one compact row) */}
        <CredentialsSection />

        {/* 8. Contact with one Resume block */}
        <ContactSection onOpenResumeModal={handleOpenResume} />
      </main>

      <Footer />

      <ResumeModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
        type={resumeType}
        onChangeType={setResumeType}
      />
    </div>
  );
}
