import React from 'react';
import { JOURNEY_STEPS } from '@/data/codeventures-data';
import SectionHeading from '@/components/ui/SectionHeading';

const STEP_DURATION = ['2w', '2w', '6w', '2w', 'On'];

const STEP_ITEMS = [
  ['User Persona Map', 'Competitor Benchmark', 'Value Proposition Canvas'],
  ['MVP Scope', 'Architecture Diagram', 'Clickable Wireframes'],
  ['Weekly Staging Builds', 'Automated Test Suites', 'Production-Ready Code'],
  ['Store & Cloud Live', 'Analytics Dashboard', 'First User Cohort'],
  ['Feature Releases', 'Interim CTO Advisory', 'Investor Deck'],
];

export default function StartupJourney() {
  return (
    <section id="process" className="cv-section">
      <div className="site-wrap w-full">
        <div className="cv-process-labels">
          <span>05</span>
          <span>Process timeline</span>
        </div>

        <SectionHeading
          className="cv-process-head"
          align="split"
          title={
            <>
              Project phases
              <br />
              and timeline
            </>
          }
          description="From discovery to first launch, each step focused on user needs."
        />

        <ol className="cv-process-stairs">
          {JOURNEY_STEPS.map((step, idx) => (
            <li key={step.step} className="cv-process-stair">
              <div className="cv-process-stair__head">
                <h3>{step.title}</h3>
                <span>{STEP_DURATION[idx]}</span>
              </div>
              <ul>
                {(STEP_ITEMS[idx] ?? step.outputs).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <div className="cv-process-wave" aria-hidden>
          {Array.from({ length: 23 }, (_, i) => {
            const peak = Math.pow(1 - Math.abs(i - 11) / 11, 2.15);
            return (
              <span
                key={i}
                style={{ ['--s' as string]: peak.toFixed(3) }}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
