import React from 'react';
import Image from 'next/image';
import { JOURNEY_STEPS } from '@/data/codeventures-data';
import SectionHeading from '@/components/ui/SectionHeading';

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
          description="No matter the maturity of your start-up, we have a dedicated path to help you ship."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 xl:gap-20 items-center">
          <div className="lg:col-span-5">
            <div className="cv-process-visual">
              <Image
                src="/assets/studio-feature.jpg"
                alt=""
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover object-center"
              />
            </div>
          </div>

          <div className="lg:col-span-7 min-w-0">
            <h3 className="text-[1.65rem] sm:text-3xl lg:text-[2.15rem] font-medium dark:font-normal tracking-[-0.035em] leading-[1.15] text-cv-fg">
              It all starts with our unique{' '}
              <em className="font-serif italic font-normal text-emerald-800 dark:text-emerald-400">
                Discovery Workshop
              </em>
            </h3>

            <div className="mt-6 sm:mt-8 space-y-5 text-cv-fg-muted text-[0.95rem] sm:text-base lg:text-[1.05rem] leading-[1.7] max-w-2xl">
              <p>
                Our team of seasoned operators guides you through Discovery. We go deep on
                the concept, then collaborate on a blueprint that turns the idea into the
                web or mobile product you actually intend to ship.
              </p>
              <p>
                By the end of the first consultation we have outlined user flow, MVP
                definition, high-level architecture, user stories, timeline, and go-to-market
                — so exploratory build does not eat the next six months.
              </p>
              <p>
                As the startup studio of{' '}
                <span className="text-cv-fg font-medium">Armia Systems, Inc.</span>, partners
                cover development through a blend of cash and equity. We stay invested past
                launch, not only through the build.
              </p>
            </div>

            <ol className="cv-process-phases">
              {JOURNEY_STEPS.map((step) => (
                <li key={step.step}>
                  <span>{step.step}</span>
                  {step.title}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
