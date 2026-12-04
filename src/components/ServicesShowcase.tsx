'use client';

import React, { useEffect, useRef } from 'react';
import { CAPABILITIES } from '@/data/codeventures-data';
import SectionDivider from '@/components/vectors/SectionDivider';
import BlueprintOrbits from '@/components/vectors/BlueprintOrbits';
import ServiceCapabilityArt from '@/components/vectors/services/ServiceCapabilityArt';
import { CAPABILITY_DISPLAY } from '@/components/vectors/services/displayTitles';

const INTRO_COPY =
  'CodeVentures combines product engineering, startup strategy, technical leadership, and practical growth support to turn ambitious ideas into viable businesses.';

const LEDGER_CAPS = CAPABILITIES.slice(0, 3);

export default function ServicesShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const revealFired = useRef(false);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const items = root.querySelectorAll<HTMLElement>('[data-services-reveal]');

    if (reduced) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          if (revealFired.current) return;
          revealFired.current = true;

          items.forEach((el, idx) => {
            window.setTimeout(() => el.classList.add('is-visible'), idx * 70);
          });
          observer.disconnect();
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -5% 0px' }
    );

    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="services-editorial relative bg-[var(--bg)] text-[var(--text)]"
    >
      <div className="py-24 sm:py-28 lg:py-32">
        <SectionDivider />
      </div>

      <div className="site-wrap services-editorial-inner mx-auto w-full max-w-[1280px] px-[var(--site-gutter)] pb-8 sm:pb-12">
        <div className="relative">
          <BlueprintOrbits className="absolute -right-8 top-0 hidden h-[min(42vw,280px)] w-auto max-w-[55%] lg:block" />

          <div
            className="services-reveal mb-10 grid grid-cols-12 gap-x-6 gap-y-8 lg:mb-14 lg:gap-y-10"
            data-services-reveal
          >
            <div className="col-span-12 lg:col-span-4">
              <p className="services-eyebrow flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.2em] text-[var(--text-muted)]">
                <span
                  className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                  aria-hidden
                />
                Why CodeVentures
              </p>
            </div>

            <div className="col-span-12 lg:col-span-8">
              <h2 className="services-display-heading font-bold tracking-[-0.04em] text-[var(--text)]">
                More than developers.
                <br />
                <span className="text-[var(--text-muted)]">Your partners in building.</span>
              </h2>
            </div>
          </div>

          <p
            className="services-reveal mb-14 max-w-[52ch] text-base leading-relaxed text-[var(--text-muted)] sm:mb-16 sm:text-lg"
            data-services-reveal
          >
            {INTRO_COPY}
          </p>
        </div>

        <div className="services-hexa-grid border border-[var(--line)]">
          {LEDGER_CAPS.map((cap, idx) => {
            const display = CAPABILITY_DISPLAY[cap.id] ?? {
              micro: `Capability ${cap.number}`,
              display: [cap.title],
            };

            return (
              <article
                key={cap.id}
                className={`services-hexa-col group services-reveal ${
                  idx > 0 ? 'border-t border-[var(--line)] lg:border-t-0 lg:border-l' : ''
                }`}
                data-services-reveal
              >
                <div className="flex flex-col items-center px-6 py-10 text-center sm:px-8 sm:py-12 lg:py-14">
                  <p className="font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-[var(--text-muted)] sm:text-[11px]">
                    {display.micro}
                  </p>

                  <h3 className="sr-only">{cap.title}</h3>
                  <p
                    className="services-hexa-display mt-6 font-bold uppercase leading-[0.92] tracking-[-0.02em] text-[var(--text)]"
                    aria-hidden
                  >
                    {display.display.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </p>

                  <ServiceCapabilityArt
                    previewType={cap.previewType}
                    className="services-hexa-art mx-auto mt-8 h-auto w-full max-w-[220px] sm:max-w-[260px]"
                  />

                  <p className="mt-8 max-w-[28ch] text-sm leading-relaxed text-[var(--text-muted)] sm:text-[15px]">
                    {cap.tagline}
                  </p>
                </div>

                <div className="border-t border-[var(--line)] px-6 py-8 sm:px-8">
                  <p className="text-sm leading-relaxed text-[var(--text-muted)]">{cap.description}</p>

                  <ul className="mt-5 space-y-2 border-t border-[var(--line)] pt-5">
                    {cap.deliverables.map((item) => (
                      <li
                        key={item}
                        className="font-mono text-[11px] uppercase leading-snug tracking-[0.06em] text-[var(--text-muted)]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap justify-center gap-2 lg:justify-start">
                    {cap.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[var(--line)] px-3 py-1 text-xs text-[var(--text-muted)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <div className="py-24 sm:py-28 lg:py-32">
        <SectionDivider />
      </div>
    </section>
  );
}