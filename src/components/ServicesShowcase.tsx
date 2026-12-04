'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { CAPABILITIES } from '@/data/codeventures-data';
import EditorialStatCounter from '@/components/EditorialStatCounter';
import SectionDivider from '@/components/vectors/SectionDivider';
import BlueprintOrbits from '@/components/vectors/BlueprintOrbits';
import CropMark from '@/components/vectors/CropMark';
import LineBulletIcon from '@/components/vectors/LineBulletIcon';

const INTRO_COPY =
  'CodeVentures combines product engineering, startup strategy, technical leadership, and practical growth support to turn ambitious ideas into viable businesses.';

type ServicesStat = {
  value: number;
  label: readonly [string, string];
  prefix?: string;
  accentSuffix?: string;
  suffix?: string;
};

const STATS: ServicesStat[] = [
  {
    value: 1,
    prefix: '$',
    accentSuffix: 'B+',
    label: ['Portfolio', 'Valuation'],
  },
  {
    value: 20,
    accentSuffix: '+',
    label: ['Years Operator', 'Experience'],
  },
  {
    value: 50,
    accentSuffix: '+',
    label: ['Startups', 'Co-Built'],
  },
  {
    value: 2,
    label: ['Cohorts', 'per Year'],
  },
];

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

        <div className="services-reveal relative mb-16 sm:mb-20" data-services-reveal>
          <div className="services-stats-grid">
            {STATS.map((stat, idx) => (
              <div key={stat.label.join('-')} className="services-stat-cell relative">
                {idx > 0 && idx < 4 ? (
                  <CropMark
                    className={`services-crop-mark pointer-events-none absolute hidden sm:block ${
                      idx === 1 ? '-left-[5px] top-3' : idx === 2 ? '-left-[5px] top-3' : ''
                    }`}
                  />
                ) : null}
                <p className="services-stat-value font-semibold tracking-[-0.04em] text-[var(--text)]">
                  <EditorialStatCounter
                    value={stat.value}
                    prefix={stat.prefix ?? ''}
                    accentSuffix={stat.accentSuffix ?? ''}
                    suffix={stat.suffix ?? ''}
                  />
                </p>
                <p className="services-stat-caption mt-3 font-mono text-[10px] font-medium uppercase leading-relaxed tracking-[0.18em] text-[var(--text-muted)] sm:text-[11px]">
                  {stat.label[0]}
                  <br />
                  {stat.label[1]}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div
          className="services-reveal services-orbs-frame relative mb-16 aspect-[2.4/1] w-full overflow-hidden rounded-2xl border border-[var(--line)] sm:mb-20 lg:aspect-[21/8]"
          data-services-reveal
        >
          <Image
            src="/assets/services-orbs.jpg"
            alt=""
            fill
            sizes="(min-width: 1280px) 1280px, 100vw"
            className="services-orbs-editorial object-cover"
          />
          <div className="services-orbs-editorial-overlay pointer-events-none absolute inset-0" aria-hidden />
        </div>

        <div className="services-ledger grid grid-cols-1 gap-0 lg:grid-cols-3">
          {LEDGER_CAPS.map((cap, idx) => (
            <article
              key={cap.id}
              className={`services-ledger-col group services-reveal ${
                idx > 0 ? 'border-t border-[var(--line)] lg:border-t-0 lg:border-l' : ''
              }`}
              data-services-reveal
            >
              <div className="relative h-px w-full overflow-hidden bg-[var(--line)]">
                <span
                  className="absolute inset-0 origin-left scale-x-0 bg-[var(--accent)] transition-transform duration-500 ease-out group-hover:scale-x-100"
                  aria-hidden
                />
              </div>

              <div className="px-0 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
                <p className="font-mono text-4xl font-medium tracking-tight text-[var(--text-muted)] transition-colors duration-300 group-hover:text-[var(--accent)] sm:text-5xl">
                  {cap.number}
                </p>

                <h3 className="mt-6 text-xl font-semibold tracking-[-0.03em] text-[var(--text)] sm:text-2xl">
                  {cap.title}
                </h3>
                <p className="mt-2 text-sm font-medium leading-snug text-[var(--text)] sm:text-[15px]">
                  {cap.tagline}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                  {cap.description}
                </p>

                <ul className="mt-6 space-y-3">
                  {cap.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-snug text-[var(--text-muted)]"
                    >
                      <LineBulletIcon />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap gap-2">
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
          ))}
        </div>
      </div>

      <div className="py-24 sm:py-28 lg:py-32">
        <SectionDivider />
      </div>
    </section>
  );
}