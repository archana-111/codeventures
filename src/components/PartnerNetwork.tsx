'use client';

import React from 'react';
import Image from 'next/image';
import { PARTNER_PERKS } from '@/data/codeventures-data';
import SectionHeading from '@/components/ui/SectionHeading';
import SurfaceCard from '@/components/ui/SurfaceCard';
import Button from '@/components/ui/Button';

export default function PartnerNetwork() {
  return (
    <section id="perks" className="cv-section">
      <div className="site-wrap">
        <SectionHeading
          align="split"
          eyebrow="Founder ecosystem perks"
          title="Over $100K+ in partner credits & discounts."
          description="Every startup that joins CodeVentures receives immediate, pre-negotiated credits and institutional discounts across our premier cloud, payment, and tool ecosystem."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-10 sm:mb-12">
          {PARTNER_PERKS.map((perk) => (
            <SurfaceCard key={perk.name} className="cv-light-panel p-6 sm:p-8 flex flex-col">
              <div className="flex items-center justify-between mb-8">
                <div className="relative h-8 w-28 flex items-center justify-start dark:brightness-200 dark:contrast-125">
                  <Image
                    src={perk.logo}
                    alt={perk.name}
                    width={100}
                    height={32}
                    className="max-h-7 w-auto object-contain dark:invert"
                  />
                </div>
                <span className="text-sm text-cv-fg-muted">{perk.category}</span>
              </div>

              <p className="text-2xl sm:text-3xl font-bold text-cv-fg tracking-[-0.035em] leading-[1.04] mb-3">
                {perk.value}
              </p>
              <h3 className="text-lg font-medium text-cv-fg mb-2">{perk.name}</h3>
              <p className="text-base text-cv-fg-subtle leading-relaxed font-normal">
                {perk.description}
              </p>
            </SurfaceCard>
          ))}
        </div>

        <SurfaceCard className="cv-light-panel p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold text-cv-fg tracking-[-0.03em] leading-[1.15] mb-2">
              Need specialized enterprise partnerships?
            </h3>
            <p className="text-base text-cv-fg-subtle leading-relaxed max-w-xl">
              We also connect founders with Microsoft for Startups, GitHub Enterprise, and OpenAI startup credits through our alumni network.
            </p>
          </div>

          <Button
            className="w-full md:w-auto"
            onClick={() => {
              document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Explore partner eligibility
          </Button>
        </SurfaceCard>
      </div>
    </section>
  );
}
