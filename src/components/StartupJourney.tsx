'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  Compass,
  FileCode2,
  Boxes,
  Rocket,
  TrendingUp,
  Clock,
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { JOURNEY_STEPS } from '@/data/codeventures-data';
import SectionHeading from '@/components/ui/SectionHeading';
import SurfaceCard from '@/components/ui/SurfaceCard';

const STEP_ICONS = [Compass, FileCode2, Boxes, Rocket, TrendingUp];

type ArtifactStat = { label: string; value: string; accent?: boolean };
type ArtifactRow = { label: string; value: string; accent?: boolean };

const ARTIFACTS: {
  kicker: string;
  badge: string;
  title: string;
  note: string;
  stats?: ArtifactStat[];
  rows?: ArtifactRow[];
  bar?: { label: string; value: string };
}[] = [
  {
    kicker: '01 · Discovery Workshop Blueprint',
    badge: 'Collaborative audit',
    title: 'Founder Concept De-risking',
    note: 'We lock the minimum feature set that proves demand — and cut months of exploratory build.',
    stats: [
      { label: 'User pain point', value: 'High severity', accent: true },
      { label: 'Market moat', value: 'Proprietary IP' },
      { label: 'Validation score', value: '94% fit', accent: true },
    ],
  },
  {
    kicker: '02 · Architecture & Scope',
    badge: 'System spec',
    title: 'Modular Product Blueprint',
    note: 'A lean MVP map with architecture, journeys, and dependencies agreed before a line of production code.',
    rows: [
      { label: 'Auth & RBAC', value: 'OAuth2 + MFA', accent: true },
      { label: 'Data layer', value: 'Postgres + RLS' },
      { label: 'Billing', value: 'Stripe subscriptions' },
      { label: 'Infrastructure', value: 'AWS ECS / CloudFront', accent: true },
    ],
  },
  {
    kicker: '03 · Sprint Delivery',
    badge: 'Weekly builds',
    title: 'Continuous Integration Pipeline',
    note: 'You see working software every Friday — tests, staging, and a live demo, not a status slide.',
    bar: { label: 'Test coverage', value: '92%' },
    rows: [
      { label: 'Test suite', value: '92.4% passed', accent: true },
      { label: 'Staging deploy', value: 'Commit #9f4a1', accent: true },
      { label: 'Founder demo', value: 'Every Friday 10:00' },
    ],
  },
  {
    kicker: '04 · Go-live',
    badge: 'Production active',
    title: 'Market Readiness & Pilot',
    note: 'Live telemetry, error budgets, and first-user friction get patched in the opening days, not the next quarter.',
    stats: [
      { label: 'App stores', value: 'iOS + Play live', accent: true },
      { label: 'Pilot cohort', value: 'First 10 onboarded' },
    ],
  },
  {
    kicker: '05 · Scale Advisory',
    badge: 'Seed ready',
    title: 'Venture Scaling Data Room',
    note: 'Retention, fundraising materials, and a clean path to an in-house team — without losing product momentum.',
    rows: [
      { label: '30-day retention', value: '48.6%', accent: true },
      { label: 'CTO advisory', value: 'Diligence ready' },
      { label: 'Team transition', value: 'In-house handover', accent: true },
    ],
  },
];

function ProcessArtifact({
  artifact,
}: {
  artifact: (typeof ARTIFACTS)[number];
}) {
  return (
    <SurfaceCard className="cv-process-artifact">
      <div className="cv-process-artifact-head">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-emerald-700 dark:text-emerald-400 mb-1.5">
            {artifact.kicker}
          </p>
          <h4 className="text-lg sm:text-xl font-medium tracking-[-0.03em] text-cv-fg">
            {artifact.title}
          </h4>
        </div>
        <span className="cv-process-badge">{artifact.badge}</span>
      </div>

      {artifact.stats ? (
        <div
          className={`cv-process-stat-grid${
            artifact.stats.length === 2 ? ' cv-process-stat-grid--two' : ''
          } mb-4`}
        >
          {artifact.stats.map((stat) => (
            <div key={stat.label} className="cv-process-stat">
              <div className="text-[11px] uppercase tracking-[0.06em] text-cv-fg-muted mb-1.5">
                {stat.label}
              </div>
              <div
                className={`text-sm sm:text-[0.95rem] font-semibold tracking-[-0.02em] ${
                  stat.accent ? 'text-emerald-600 dark:text-emerald-400' : 'text-cv-fg'
                }`}
              >
                {stat.value}
              </div>
            </div>
          ))}
        </div>
      ) : null}

      {artifact.bar ? (
        <div className="mb-4">
          <div className="flex items-center justify-between text-xs text-cv-fg-muted mb-2">
            <span>{artifact.bar.label}</span>
            <span className="font-semibold text-emerald-600 dark:text-emerald-400">
              {artifact.bar.value}
            </span>
          </div>
          <div className="cv-process-bar" aria-hidden>
            <span style={{ width: artifact.bar.value }} />
          </div>
        </div>
      ) : null}

      {artifact.rows ? (
        <div className="flex flex-col gap-2 mb-4">
          {artifact.rows.map((row) => (
            <div key={row.label} className="cv-process-row">
              <span className="text-sm text-cv-fg-muted">{row.label}</span>
              <span
                className={`text-sm font-semibold text-right ${
                  row.accent ? 'text-emerald-600 dark:text-emerald-400' : 'text-cv-fg'
                }`}
              >
                {row.value}
              </span>
            </div>
          ))}
        </div>
      ) : null}

      <p className="mt-auto pt-3 text-sm leading-relaxed text-cv-fg-muted">{artifact.note}</p>
    </SurfaceCard>
  );
}

export default function StartupJourney() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const pinContainerRef = useRef<HTMLDivElement>(null);
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const pinContainer = pinContainerRef.current;
      if (!pinContainer) return;

      ScrollTrigger.create({
        trigger: pinContainer,
        pin: true,
        start: 'top top',
        end: '+=2400',
        scrub: 0.8,
        anticipatePin: 1,
        onUpdate: (self) => {
          const stepIdx = Math.min(4, Math.floor(self.progress * 5));
          setActiveStepIndex(stepIdx);
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="process" ref={sectionRef} className="cv-section lg:py-0">
      <div
        ref={pinContainerRef}
        className="lg:min-h-screen py-0 lg:py-0 flex flex-col justify-center"
      >
        <div className="site-wrap w-full">
          <SectionHeading
            eyebrow="Our process"
            title={
              <>
                From first conversation
                <br />
                to first launch.
              </>
            }
            description="A structured, sprint-based co-building methodology that takes your venture from early concept to a validated, high-traction launch."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <div className="lg:col-span-5 relative flex items-stretch gap-5 sm:gap-6 lg:gap-6 cv-process-stage">
              <div className="hidden lg:flex relative w-[6.75rem] shrink-0 self-stretch flex-col justify-between py-1">
                <div className="absolute top-3 bottom-3 left-[3px] w-px bg-cv-border-subtle">
                  <div
                    className="w-px bg-emerald-500 transition-[height] duration-300 ease-out"
                    style={{
                      height: `${(activeStepIndex / Math.max(1, JOURNEY_STEPS.length - 1)) * 100}%`,
                    }}
                  />
                </div>
                {JOURNEY_STEPS.map((step, idx) => {
                  const reached = idx <= activeStepIndex;
                  const isActive = idx === activeStepIndex;
                  return (
                    <div key={step.step} className="relative z-10 flex items-center gap-2.5">
                      <span
                        className={`block rounded-full transition-all duration-300 ${
                          isActive
                            ? 'h-2 w-2 bg-emerald-500 ring-[3px] ring-emerald-500/25'
                            : reached
                              ? 'h-1.5 w-1.5 bg-emerald-500'
                              : 'h-1.5 w-1.5 bg-cv-border'
                        }`}
                      />
                      <span
                        className={`text-[11px] font-medium tracking-[0.04em] uppercase ${
                          isActive
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : reached
                              ? 'text-cv-fg-muted'
                              : 'text-cv-fg-muted/55'
                        }`}
                      >
                        {step.title}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="flex-1 relative self-stretch flex lg:items-center">
                {JOURNEY_STEPS.map((step, idx) => {
                  const Icon = STEP_ICONS[idx];
                  const isActive = activeStepIndex === idx;

                  return (
                    <div
                      key={step.step}
                      className={`journey-step-content w-full max-w-[34rem] ${
                        isActive ? '' : 'lg:hidden'
                      }`}
                    >
                      <div className="flex items-center gap-3 mb-5">
                        <div className="w-10 h-10 rounded-[var(--cv-radius-input)] bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="cv-kicker mb-0">Phase {step.step}</span>
                        <span className="text-sm text-cv-fg-muted flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5" /> {step.timeframe}
                        </span>
                      </div>

                      <h3 className="text-3xl sm:text-4xl xl:text-[2.85rem] font-medium dark:font-normal tracking-[-0.035em] leading-[1.08] text-cv-fg mb-3">
                        {step.title}
                      </h3>

                      <p className="text-sm sm:text-[0.95rem] font-medium text-emerald-600 dark:text-emerald-400 mb-5">
                        {step.focus}
                      </p>

                      <p className="text-cv-fg-muted text-sm sm:text-base leading-[1.7]">
                        {step.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7 h-full">
              <div className="relative h-full cv-process-stage">
                {ARTIFACTS.map((artifact, idx) => (
                  <div
                    key={artifact.kicker}
                    className={`journey-visual-panel transition-all duration-300 w-full h-full ${
                      activeStepIndex === idx
                        ? 'opacity-100 scale-100 z-10 lg:absolute lg:inset-0'
                        : 'mt-6 lg:mt-0 lg:opacity-0 lg:scale-95 lg:absolute lg:inset-0 lg:pointer-events-none'
                    }`}
                  >
                    <ProcessArtifact artifact={artifact} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
