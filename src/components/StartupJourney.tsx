'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  Compass,
  FileCode2,
  Boxes,
  Rocket,
  TrendingUp,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { JOURNEY_STEPS } from '@/data/codeventures-data';
import SectionHeading from '@/components/ui/SectionHeading';

export default function StartupJourney() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const pinContainerRef = useRef<HTMLDivElement>(null);
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  const stepIcons = [Compass, FileCode2, Boxes, Rocket, TrendingUp];

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    // Desktop: Pinned controlled timeline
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
      {/* Pinned Desktop Container */}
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

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column: Progress Line & Step Details */}
            <div className="lg:col-span-5 relative flex items-start gap-5 sm:gap-6 lg:gap-5">
              {/* Vertical Progress Track */}
              <div className="hidden lg:flex relative w-px shrink-0 self-stretch flex-col items-center justify-between pt-[15px] pb-1">
                <div className="absolute top-[18px] bottom-[7px] left-1/2 w-px -translate-x-1/2 bg-cv-border-subtle">
                  <div
                    className="w-px bg-emerald-500 transition-[height] duration-300 ease-out"
                    style={{
                      height: `${(activeStepIndex / Math.max(1, JOURNEY_STEPS.length - 1)) * 100}%`,
                    }}
                  />
                </div>
                {JOURNEY_STEPS.map((step, idx) => {
                  const reached = idx <= activeStepIndex;
                  return (
                    <div key={step.step} className="relative z-10 flex items-center justify-center">
                      <span
                        className={`block h-1.5 w-1.5 rounded-full transition-colors duration-300 ${
                          reached ? 'bg-emerald-500' : 'bg-cv-border'
                        }`}
                      />
                    </div>
                  );
                })}
              </div>

              {/* Step Information Cards */}
              <div className="flex-1 space-y-12 lg:space-y-0 relative">
                {JOURNEY_STEPS.map((step, idx) => {
                  const Icon = stepIcons[idx];
                  const isActive = activeStepIndex === idx;

                  return (
                    <div
                      key={step.step}
                      className={`journey-step-content ${isActive ? '' : 'lg:hidden'}`}
                    >
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-9 h-9 rounded-[var(--cv-radius-input)] bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500">
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className="cv-kicker mb-0">Phase {step.step}</span>
                        <span className="text-sm text-cv-fg-muted flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5" /> {step.timeframe}
                        </span>
                      </div>

                      <h3 className="text-2xl sm:text-4xl font-medium dark:font-normal tracking-[-0.035em] leading-[1.08] text-cv-fg mb-3">
                        {step.title}
                      </h3>

                      <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400 mb-4">
                        {step.focus}
                      </p>

                      <p className="text-cv-fg-muted text-sm sm:text-base leading-relaxed mb-6">
                        {step.description}
                      </p>

                      <div className="space-y-2 pt-4 border-t border-cv-border-subtle">
                        <p className="text-sm font-medium text-cv-fg-muted">Key deliverables</p>
                        {step.outputs.map((out) => (
                          <div key={out} className="flex items-center gap-2 text-sm text-cv-fg-subtle">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                            <span>{out}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Dynamic Technical Blueprint / Visual Canvas */}
            <div className="lg:col-span-7">
              <div className="relative cv-surface-card p-6 sm:p-7 min-h-[320px] flex items-center justify-center overflow-hidden">
                {/* Visual Canvas 01: Discover */}
                <div
                  className={`journey-visual-panel transition-all duration-300 w-full ${
                    activeStepIndex === 0
                      ? 'opacity-100 scale-100 z-10'
                      : 'lg:opacity-0 lg:scale-95 lg:absolute'
                  }`}
                >
                  <div className="space-y-4 font-mono text-xs">
                    <div className="flex items-center justify-between pb-3 border-b border-cv-border-subtle text-cv-fg-muted text-[11px]">
                      <span className="text-emerald-400 flex items-center gap-1.5">
                        <Compass className="w-3.5 h-3.5" /> 01 • DISCOVERY WORKSHOP BLUEPRINT
                      </span>
                      <span>COLLABORATIVE AUDIT</span>
                    </div>

                    <div className="p-4 rounded-2xl bg-cv-elevated border border-cv-border-subtle space-y-3">
                      <div className="text-cv-fg font-medium text-sm font-sans">
                        Founder Concept De-risking
                      </div>
                      <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
                        <div className="p-2.5 rounded bg-cv-page border border-cv-border-subtle">
                          <div className="text-cv-fg-muted text-[10px]">User Pain Point</div>
                          <div className="text-emerald-400 font-semibold mt-1">High Severity</div>
                        </div>
                        <div className="p-2.5 rounded bg-cv-page border border-cv-border-subtle">
                          <div className="text-cv-fg-muted text-[10px]">Market Moat</div>
                          <div className="text-cv-fg font-semibold mt-1">Proprietary IP</div>
                        </div>
                        <div className="p-2.5 rounded bg-cv-page border border-cv-border-subtle">
                          <div className="text-cv-fg-muted text-[10px]">Validation Score</div>
                          <div className="text-emerald-400 font-semibold mt-1">94% Fit</div>
                        </div>
                      </div>
                      <p className="text-[11px] text-cv-fg-muted font-sans leading-relaxed">
                        We define the minimum feature set necessary to prove customer demand
                        and eliminate months of wasted exploratory development.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Visual Canvas 02: Define */}
                <div
                  className={`journey-visual-panel transition-all duration-300 w-full ${
                    activeStepIndex === 1
                      ? 'opacity-100 scale-100 z-10'
                      : 'lg:opacity-0 lg:scale-95 lg:absolute'
                  }`}
                >
                  <div className="space-y-4 font-mono text-xs">
                    <div className="flex items-center justify-between pb-3 border-b border-cv-border-subtle text-cv-fg-muted text-[11px]">
                      <span className="text-emerald-400 flex items-center gap-1.5">
                        <FileCode2 className="w-3.5 h-3.5" /> 02 • ARCHITECTURE & SCOPE DE-RISKING
                      </span>
                      <span>SYSTEM SPEC</span>
                    </div>

                    <div className="p-4 rounded-2xl bg-cv-elevated border border-cv-border-subtle space-y-3">
                      <div className="text-cv-fg font-medium text-sm font-sans">
                        Modular Microservices Blueprint
                      </div>
                      <div className="p-3 rounded-xl bg-cv-page border border-cv-border-subtle text-[11px] space-y-1.5 text-cv-fg-subtle">
                        <div className="flex justify-between">
                          <span className="text-cv-fg-muted">Auth & RBAC:</span>
                          <span className="text-emerald-400">OAuth2 + MFA Token Engine</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-cv-fg-muted">Database Layer:</span>
                          <span className="text-cv-fg">PostgreSQL with Row-Level Security</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-cv-fg-muted">Billing Subsystem:</span>
                          <span className="text-cv-fg">Stripe Subscriptions & Webhooks</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-cv-fg-muted">Cloud Infrastructure:</span>
                          <span className="text-emerald-400">AWS ECS / Docker / CloudFront</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Visual Canvas 03: Build */}
                <div
                  className={`journey-visual-panel transition-all duration-300 w-full ${
                    activeStepIndex === 2
                      ? 'opacity-100 scale-100 z-10'
                      : 'lg:opacity-0 lg:scale-95 lg:absolute'
                  }`}
                >
                  <div className="space-y-4 font-mono text-xs">
                    <div className="flex items-center justify-between pb-3 border-b border-cv-border-subtle text-cv-fg-muted text-[11px]">
                      <span className="text-emerald-400 flex items-center gap-1.5">
                        <Boxes className="w-3.5 h-3.5" /> 03 • AGILE SPRINT & CONTINUOUS SHIP
                      </span>
                      <span>WEEKLY BUILDS</span>
                    </div>

                    <div className="p-4 rounded-2xl bg-cv-elevated border border-cv-border-subtle space-y-3">
                      <div className="text-cv-fg font-medium text-sm font-sans">
                        Continuous Integration & Delivery Pipeline
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between p-2 rounded bg-cv-page text-[11px]">
                          <span className="text-cv-fg-subtle">Test Suite Coverage</span>
                          <span className="text-emerald-400 font-bold">92.4% Passed</span>
                        </div>
                        <div className="flex items-center justify-between p-2 rounded bg-cv-page text-[11px]">
                          <span className="text-cv-fg-subtle">Staging Deployment</span>
                          <span className="text-emerald-400 font-bold">Passed (Commit #9f4a1)</span>
                        </div>
                        <div className="flex items-center justify-between p-2 rounded bg-cv-page text-[11px]">
                          <span className="text-cv-fg-subtle">Founder Demo Cadence</span>
                          <span className="text-cv-fg font-bold">Every Friday 10:00 AM</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Visual Canvas 04: Launch */}
                <div
                  className={`journey-visual-panel transition-all duration-300 w-full ${
                    activeStepIndex === 3
                      ? 'opacity-100 scale-100 z-10'
                      : 'lg:opacity-0 lg:scale-95 lg:absolute'
                  }`}
                >
                  <div className="space-y-4 font-mono text-xs">
                    <div className="flex items-center justify-between pb-3 border-b border-cv-border-subtle text-cv-fg-muted text-[11px]">
                      <span className="text-emerald-400 flex items-center gap-1.5">
                        <Rocket className="w-3.5 h-3.5" /> 04 • STORE & CLOUD GO-LIVE
                      </span>
                      <span>PRODUCTION ACTIVE</span>
                    </div>

                    <div className="p-4 rounded-2xl bg-cv-elevated border border-cv-border-subtle space-y-3">
                      <div className="text-cv-fg font-medium text-sm font-sans">
                        Market Readiness & Pilot Acquisition
                      </div>
                      <div className="grid grid-cols-2 gap-3 text-center text-[11px]">
                        <div className="p-3 rounded bg-cv-page border border-cv-border-subtle">
                          <div className="text-cv-fg-muted text-[10px]">App Stores Approval</div>
                          <div className="text-emerald-400 font-bold mt-1">iOS + Play Published</div>
                        </div>
                        <div className="p-3 rounded bg-cv-page border border-cv-border-subtle">
                          <div className="text-cv-fg-muted text-[10px]">First 10 Pilot Users</div>
                          <div className="text-cv-fg font-bold mt-1">Onboarded & Monitored</div>
                        </div>
                      </div>
                      <p className="text-[11px] text-cv-fg-muted font-sans leading-relaxed">
                        We actively monitor live session telemetry, error budgets, and user
                        drop-offs to patch initial friction points immediately.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Visual Canvas 05: Grow */}
                <div
                  className={`journey-visual-panel transition-all duration-300 w-full ${
                    activeStepIndex === 4
                      ? 'opacity-100 scale-100 z-10'
                      : 'lg:opacity-0 lg:scale-95 lg:absolute'
                  }`}
                >
                  <div className="space-y-4 font-mono text-xs">
                    <div className="flex items-center justify-between pb-3 border-b border-cv-border-subtle text-cv-fg-muted text-[11px]">
                      <span className="text-emerald-400 flex items-center gap-1.5">
                        <TrendingUp className="w-3.5 h-3.5" /> 05 • SCALE & CAPITAL ADVISORY
                      </span>
                      <span>SEED READY</span>
                    </div>

                    <div className="p-4 rounded-2xl bg-cv-elevated border border-cv-border-subtle space-y-3">
                      <div className="text-cv-fg font-medium text-sm font-sans">
                        Venture Scaling Data Room
                      </div>
                      <div className="space-y-2 text-[11px]">
                        <div className="flex justify-between p-2 rounded bg-cv-page">
                          <span className="text-cv-fg-subtle">Cohort 30-Day Retention:</span>
                          <span className="text-emerald-400 font-bold">48.6%</span>
                        </div>
                        <div className="flex justify-between p-2 rounded bg-cv-page">
                          <span className="text-cv-fg-subtle">Interim CTO Advisory:</span>
                          <span className="text-cv-fg font-bold">Investor Due Diligence Ready</span>
                        </div>
                        <div className="flex justify-between p-2 rounded bg-cv-page">
                          <span className="text-cv-fg-subtle">Talent Transition:</span>
                          <span className="text-emerald-400 font-bold">Seamless In-house Handover</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
