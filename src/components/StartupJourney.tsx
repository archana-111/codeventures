import React from 'react';
import { Compass, FileCode2, Boxes, Rocket, TrendingUp } from 'lucide-react';
import { JOURNEY_STEPS } from '@/data/codeventures-data';
import SectionHeading from '@/components/ui/SectionHeading';

const STEP_ICONS = [Compass, FileCode2, Boxes, Rocket, TrendingUp];

export default function StartupJourney() {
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

        <ol className="cv-process-timeline">
          {JOURNEY_STEPS.map((step, idx) => {
            const Icon = STEP_ICONS[idx];

            return (
              <li key={step.step} className="cv-process-node">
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
                  <p>{step.focus}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
