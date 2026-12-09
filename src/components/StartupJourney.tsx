'use client';

import React, { useState } from 'react';
import {
  Compass,
  FileCode2,
  Boxes,
  Rocket,
  TrendingUp,
  CheckCircle2,
  Clock,
} from 'lucide-react';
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

export default function StartupJourney() {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const step = JOURNEY_STEPS[activeStepIndex];
  const Icon = STEP_ICONS[activeStepIndex];
  const artifact = ARTIFACTS[activeStepIndex];

  return (
    <section id="process" className="cv-section">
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

        <nav className="cv-process-nav" aria-label="Process phases">
          {JOURNEY_STEPS.map((item, idx) => {
            const isActive = idx === activeStepIndex;
            return (
              <button
                key={item.step}
                type="button"
                className={`cv-process-nav-item${isActive ? ' is-active' : ''}`}
                aria-current={isActive ? 'step' : undefined}
                onClick={() => setActiveStepIndex(idx)}
              >
                <span className="cv-process-nav-num">Phase {item.step}</span>
                <span className="cv-process-nav-label">{item.title}</span>
              </button>
            );
          })}
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 xl:gap-16 items-start">
          <div className="lg:col-span-5">
            <div className="flex flex-wrap items-center gap-2.5 mb-5">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--cv-radius-input)] bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400">
                <Icon className="h-4 w-4" aria-hidden />
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-cv-border-subtle bg-cv-elevated px-3 py-1 text-sm text-cv-fg-muted">
                <Clock className="h-3.5 w-3.5" aria-hidden />
                {step.timeframe}
              </span>
            </div>

            <h3 className="text-[1.85rem] sm:text-[2.35rem] lg:text-[2.6rem] font-medium dark:font-normal tracking-[-0.035em] leading-[1.08] text-cv-fg mb-3">
              {step.title}
            </h3>

            <p className="text-sm sm:text-[0.95rem] font-medium text-emerald-700 dark:text-emerald-400 mb-4">
              {step.focus}
            </p>

            <p className="text-cv-fg-muted text-[0.95rem] sm:text-base leading-relaxed mb-8 max-w-xl">
              {step.description}
            </p>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-cv-fg-muted mb-3">
                Key deliverables
              </p>
              <ul className="flex flex-col gap-2">
                {step.outputs.map((out) => (
                  <li
                    key={out}
                    className="flex items-center gap-2.5 rounded-xl border border-cv-border-subtle bg-cv-elevated/60 px-3.5 py-2.5 text-sm text-cv-fg"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" aria-hidden />
                    <span>{out}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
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

              <p className="pt-1 text-sm leading-relaxed text-cv-fg-muted">{artifact.note}</p>
            </SurfaceCard>
          </div>
        </div>
      </div>
    </section>
  );
}
