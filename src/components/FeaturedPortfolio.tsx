'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { PORTFOLIO_PROJECTS, PortfolioProject } from '@/data/codeventures-data';
import SectionHeading from '@/components/ui/SectionHeading';
import FilterChip from '@/components/ui/FilterChip';
import SurfaceCard from '@/components/ui/SurfaceCard';

export default function FeaturedPortfolio() {
  const [selectedFilter, setSelectedFilter] = useState<'All' | 'SaaS' | 'Deep Tech' | 'Mobile' | 'Marketplace'>('All');

  const filteredProjects =
    selectedFilter === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.sector === selectedFilter);

  return (
    <section id="portfolio" className="cv-section">
      <div className="site-wrap">
        <SectionHeading
          align="split"
          eyebrow="Startup portfolio"
          title={
            <>
              Real ideas. Real products.
              <br />
              Real progress.
            </>
          }
          description="Early-stage ventures co-built with CodeVentures—from MVP to scale."
        />

        <div className="cv-chip-row">
          {(['All', 'SaaS', 'Deep Tech', 'Mobile', 'Marketplace'] as const).map((filter) => (
            <FilterChip
              key={filter}
              active={selectedFilter === filter}
              onClick={() => setSelectedFilter(filter)}
            >
              {filter}
            </FilterChip>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredProjects.map((project: PortfolioProject) => (
            <SurfaceCard key={project.id} as="article" className="portfolio-card flex flex-col p-5">
              <div className="portfolio-media relative overflow-hidden aspect-[16/11] mb-4 border border-cv-border-subtle bg-cv-elevated rounded-[var(--cv-radius-media)]">
                <Image
                  src={project.image}
                  alt={project.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
              <h3 className="portfolio-card-title text-xl font-bold tracking-[-0.03em] leading-[1.1] mb-2">
                {project.name}
              </h3>
              <p className="portfolio-card-summary text-sm leading-relaxed mb-3">
                {project.description}
              </p>
              <div className="mt-auto flex flex-wrap gap-1.5">
                {project.tags.slice(0, 2).map((tag) => (
                  <span key={tag} className="portfolio-tag rounded-full px-2.5 py-0.5 text-[11px]">
                    {tag}
                  </span>
                ))}
              </div>
            </SurfaceCard>
          ))}
        </div>
      </div>
    </section>
  );
}
