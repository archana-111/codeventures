'use client';

import React from 'react';
import { Check } from 'lucide-react';
import { PRICING_PLANS } from '@/data/codeventures-data';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';
import SurfaceCard from '@/components/ui/SurfaceCard';

interface PartnershipModelsProps {
  onOpenApply?: (selectedModel?: string) => void;
}

export default function PartnershipModels({ onOpenApply }: PartnershipModelsProps) {
  const openApply = (modelName: string) => {
    if (onOpenApply) onOpenApply(modelName);
    else document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="pricing" className="cv-section">
      <div className="site-wrap">
        <SectionHeading
          align="center"
          eyebrow="Partnership models"
          title="Choose how we build together."
          description="Cash plus negotiated equity, so the studio stays invested in the venture after launch—not only during the build."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch mb-10">
          {PRICING_PLANS.map((plan) => {
            const featured = Boolean(plan.popular);

            return (
              <SurfaceCard
                key={plan.id}
                as="article"
                featured={featured}
                className="relative flex flex-col p-6 sm:p-7 text-cv-fg"
              >
                {plan.badge ? (
                  <p className="cv-kicker mb-3">{plan.badge}</p>
                ) : null}

                <div className="mb-5">
                  <h3 className="text-2xl sm:text-[28px] font-semibold tracking-[-0.03em] leading-[1.15] text-cv-fg">
                    {plan.name}
                  </h3>
                  <p className="text-sm mt-2 text-cv-fg-muted leading-relaxed">{plan.subtitle}</p>
                  <p className="text-sm mt-2 text-cv-fg-subtle">{plan.timeline}</p>
                </div>

                <div className="border-t border-cv-border-subtle pt-5 mb-6">
                  <p className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.03em] leading-tight text-cv-fg">
                    {plan.price}
                  </p>
                  <p className="text-sm mt-1.5 text-cv-fg-muted">{plan.priceNote}</p>
                  <p className="text-sm mt-1 text-cv-fg-muted">{plan.equity}</p>
                </div>

                <ul className="space-y-2.5 mb-8 flex-1">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm leading-snug text-cv-fg-subtle">
                      <Check className="w-4 h-4 mt-0.5 shrink-0 text-emerald-500" strokeWidth={2} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  variant={featured ? 'primary' : 'secondary'}
                  className="mt-auto w-full"
                  onClick={() => openApply(plan.name)}
                >
                  {plan.ctaLabel}
                </Button>
              </SurfaceCard>
            );
          })}
        </div>

        <p className="text-center text-sm text-cv-fg-muted">
          Studio capacity: only 3 startups accepted per year.{' '}
          <a href="tel:3124236728" className="text-cv-fg-subtle hover:text-cv-fg transition-colors">
            Call (312) 423-6728
          </a>
        </p>
      </div>
    </section>
  );
}
