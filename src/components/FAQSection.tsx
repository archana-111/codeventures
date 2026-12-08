'use client';

import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { FAQS } from '@/data/codeventures-data';
import SectionHeading from '@/components/ui/SectionHeading';
import FilterChip from '@/components/ui/FilterChip';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFaqs = FAQS.filter((faq) => {
    const matchesCategory =
      activeCategory === 'All' || faq.category === activeCategory;
    const matchesSearch =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="cv-section">
      <div className="site-wrap">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-16">
          <div className="lg:col-span-5 lg:sticky lg:top-28 h-fit">
            <SectionHeading
              className="mb-6 sm:mb-8"
              eyebrow="Frequently asked questions"
              title={
                <>
                  Have questions?
                  <br />
                  We’ve got straight answers.
                </>
              }
              description="Everything you need to know about partnering with CodeVentures, our Discovery Workshop, equity terms, and post-launch support."
            />

            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search questions..."
              className="ds-input mb-5 sm:mb-6"
            />

            <div className="cv-chip-row mb-0">
              {['All', 'General', 'Process', 'Technical'].map((cat) => (
                <FilterChip
                  key={cat}
                  active={activeCategory === cat}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </FilterChip>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 divide-y divide-cv-border-subtle border-y border-cv-border-subtle">
            {filteredFaqs.length === 0 ? (
              <div className="py-12 text-base text-cv-fg-muted">
                No matching questions found. Feel free to contact our team directly.
              </div>
            ) : (
              filteredFaqs.map((faq, idx) => {
                const isOpen = openIndex === idx;

                return (
                  <div key={faq.question} className="py-6 sm:py-7">
                    <button
                      onClick={() => toggleAccordion(idx)}
                      className="w-full text-left flex items-start justify-between gap-6 group focus:outline-none"
                      aria-expanded={isOpen}
                    >
                      <span className="text-lg sm:text-xl font-bold text-cv-fg group-hover:text-emerald-500 transition-colors leading-[1.2] tracking-[-0.03em]">
                        {faq.question}
                      </span>
                      <span className="w-8 h-8 rounded-full border border-cv-border flex items-center justify-center text-cv-fg-subtle group-hover:border-emerald-500/50 group-hover:text-emerald-500 transition-all shrink-0 mt-0.5">
                        {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                      </span>
                    </button>

                    <div
                      className={`overflow-hidden transition-all duration-[var(--cv-duration)] ${
                        isOpen ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0'
                      }`}
                    >
                      <p className="text-cv-fg-subtle text-base sm:text-lg font-normal leading-relaxed pr-8 sm:pr-12">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
