'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Compass, FileCode2, Boxes, Rocket, TrendingUp } from 'lucide-react';
import { JOURNEY_STEPS } from '@/data/codeventures-data';
import SectionHeading from '@/components/ui/SectionHeading';

const STEP_ICONS = [Compass, FileCode2, Boxes, Rocket, TrendingUp];

export default function StartupJourney() {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const itemRefs = useRef<Array<HTMLElement | null>>([]);

  useEffect(() => {
    const nodes = itemRefs.current.filter(Boolean) as HTMLElement[];
    if (!nodes.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const idx = Number((visible.target as HTMLElement).dataset.stepIndex);
        if (!Number.isNaN(idx)) setActiveStepIndex(idx);
      },
      { threshold: [0.35, 0.55, 0.75], rootMargin: '-18% 0px -38% 0px' }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="process" className="cv-section">
      <div className="site-wrap w-full">
        <SectionHeading
          align="center"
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

        <div className="cv-process-timeline">
          {JOURNEY_STEPS.map((step, idx) => {
            const Icon = STEP_ICONS[idx];
            const isActive = activeStepIndex === idx;

            return (
              <article
                key={step.step}
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                data-step-index={idx}
                className={`cv-process-node${isActive ? ' is-active' : ''}`}
              >
                <div className="cv-process-node__media">
                  <span className="cv-process-node__icon" aria-hidden>
                    <Icon />
                  </span>
                  <span className="cv-process-node__num">{step.step}</span>
                </div>

                <span className="cv-process-node__dot" aria-hidden />

                <div className="cv-process-node__copy">
                  <p className="cv-process-node__time">{step.timeframe}</p>
                  <h3>{step.title}</h3>
                  <p>{isActive ? step.description : step.focus}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
