'use client';

import React, { useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SmoothScrollProvider from '@/components/SmoothScrollProvider';
import Header, { HeroVariant } from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import HeroSectionAlt from '@/components/HeroSectionAlt';
import ImpactMetrics from '@/components/ImpactMetrics';
import ServicesShowcase from '@/components/ServicesShowcase';
import ProgramBenefits from '@/components/ProgramBenefits';
import FeaturedPortfolio from '@/components/FeaturedPortfolio';
import StartupJourney from '@/components/StartupJourney';
import PartnershipModels from '@/components/PartnershipModels';
import FounderSection from '@/components/FounderSection';
import PartnerNetwork from '@/components/PartnerNetwork';
import FAQSection from '@/components/FAQSection';
import FinalCTA from '@/components/FinalCTA';
import Footer from '@/components/Footer';
import ApplicationModal from '@/components/ApplicationModal';

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string | undefined>(undefined);
  const [activeHero, setActiveHero] = useState<HeroVariant>('hero-1');

  const handleOpenApply = (modelName?: string) => {
    setSelectedPlan(modelName);
    setModalOpen(true);
  };

  const handleCloseApply = () => {
    setModalOpen(false);
  };

  const handleSelectHero = (variant: HeroVariant) => {
    setActiveHero(variant);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    }
  };

  return (
    <SmoothScrollProvider>
      <div className="relative min-h-screen bg-cv-page text-cv-fg selection:bg-[#00BFA5]/20 selection:text-[#00BFA5]">
        <Header
          onOpenApply={() => handleOpenApply()}
          activeHero={activeHero}
          onSelectHero={handleSelectHero}
        />

        <main>
          {/* SECTION 01 — Hero-1 flower editorial (default) / Hero-2 studio video */}
          {activeHero === 'hero-1' ? (
            <HeroSectionAlt onOpenApply={() => handleOpenApply()} />
          ) : (
            <HeroSection onOpenApply={() => handleOpenApply()} />
          )}

          {/* SECTION 02 — Why CodeVentures (Capabilities Showcase) */}
          <ServicesShowcase />

          {/* SECTION 03 — Studio / Credibility and Impact */}
          <ImpactMetrics />

          {/* SECTION 04 — The CodeVentures Advantage (Program Benefits) */}
          <ProgramBenefits />

          {/* SECTION 05 — Startup Portfolio */}
          <FeaturedPortfolio />

          {/* SECTION 06 — Our Process */}
          <StartupJourney />

          {/* SECTION 07 — Pricing / Partnership Models */}
          <PartnershipModels onOpenApply={handleOpenApply} />

          {/* SECTION 08 — Meet the Founder */}
          <FounderSection />

          {/* SECTION 09 — Founder Benefits and Partner Network */}
          <PartnerNetwork />

          {/* SECTION 10 — FAQ */}
          <FAQSection />

          {/* SECTION 11 — High-Impact Final CTA */}
          <FinalCTA preselectedModel={selectedPlan} />
        </main>

        <Footer />

        {/* Global Application Modal */}
        <ApplicationModal
          isOpen={modalOpen}
          onClose={handleCloseApply}
          selectedModel={selectedPlan}
        />
      </div>
    </SmoothScrollProvider>
  );
}
