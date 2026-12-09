import React from 'react';
import { JOURNEY_STEPS } from '@/data/codeventures-data';
import SectionHeading from '@/components/ui/SectionHeading';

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
              <p className="cv-process-stair__num">{step.step}</p>
              <div className="cv-process-stair__head">
                <h3>{step.title}</h3>
              </div>
              <div className="cv-process-stair__rule" aria-hidden />
              <ul>
                {(STEP_ITEMS[idx] ?? step.outputs).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
