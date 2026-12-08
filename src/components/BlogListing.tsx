'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { BLOG_CATEGORIES, BLOG_POSTS, type BlogPost } from '@/data/blog';
import SectionHeading from '@/components/ui/SectionHeading';
import FilterChip from '@/components/ui/FilterChip';

function cardExcerpt(post: BlogPost, max = 140) {
  const text = post.excerpt.replace(/\s+/g, ' ').trim();
  if (text.length <= max) return text;
  const slice = text.slice(0, max);
  const breakAt = Math.max(slice.lastIndexOf('. '), slice.lastIndexOf(' '));
  return `${slice.slice(0, breakAt > 80 ? breakAt : max).trim()}…`;
}

export default function BlogListing() {
  const [selectedFilter, setSelectedFilter] = useState<(typeof BLOG_CATEGORIES)[number]>('All');

  const filteredPosts = useMemo(
    () =>
      selectedFilter === 'All'
        ? BLOG_POSTS
        : BLOG_POSTS.filter((post) => post.categories.includes(selectedFilter)),
    [selectedFilter]
  );

  const featured = filteredPosts[0];
  const remaining = filteredPosts.slice(1);

  return (
    <section className="relative pt-28 sm:pt-32 lg:pt-36 pb-[var(--cv-section-y)] bg-cv-page">
      <div className="site-wrap">
        <SectionHeading
          as="h1"
          className="mb-8 sm:mb-10"
          eyebrow="Studio journal"
          title="Insights for founders building without a technical co-founder."
        />

        <div className="cv-chip-row">
          {BLOG_CATEGORIES.map((filter) => (
            <FilterChip
              key={filter}
              active={selectedFilter === filter}
              onClick={() => setSelectedFilter(filter)}
            >
              {filter}
            </FilterChip>
          ))}
        </div>

        {featured ? (
          <article className="blog-featured mb-16 sm:mb-20 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-0 lg:items-stretch">
              <Link
                href={`/blog/${featured.slug}`}
                className="relative lg:col-span-7 aspect-[16/11] lg:aspect-auto lg:min-h-[420px] overflow-hidden rounded-[var(--cv-radius-media)]"
              >
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-[var(--cv-duration)] hover:scale-[1.03]"
                  priority
                />
              </Link>

              <div className="lg:col-span-5 flex flex-col justify-center px-1 pt-2 lg:pl-10 xl:pl-14 lg:pr-6 xl:pr-10 pb-2">
                <p className="cv-kicker mb-3">{featured.categories[0]}</p>
                <h2 className="blog-card-title text-[1.65rem] sm:text-[2rem] xl:text-[2.15rem] font-semibold tracking-[-0.035em] leading-[1.15] mb-4">
                  <Link href={`/blog/${featured.slug}`} className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                    {featured.title}
                  </Link>
                </h2>
                <p className="text-[15px] sm:text-base leading-relaxed text-cv-fg-muted mb-8 max-w-md">
                  {cardExcerpt(featured, 180)}
                </p>
                <div className="mt-auto">
                  <Link href={`/blog/${featured.slug}`} className="cv-btn-primary cv-btn--sm">
                    <span>Read more</span>
                    <span className="cv-btn-icon" aria-hidden>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </article>
        ) : null}

        <SectionHeading
          as="h2"
          size="compact"
          className="mb-8 sm:mb-10"
          eyebrow="Latest writing"
          title="From the studio."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 lg:gap-x-8 gap-y-10 sm:gap-y-12">
          {remaining.map((post) => (
            <article key={post.id} className="group">
              <Link href={`/blog/${post.slug}`} className="block">
                <div className="relative overflow-hidden rounded-[var(--cv-radius-media)] aspect-[4/3] mb-4 bg-cv-elevated">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <p className="cv-kicker mb-1.5">{post.categories[0]}</p>
                <h3 className="blog-card-title text-lg sm:text-[1.2rem] font-semibold tracking-[-0.03em] leading-[1.25] group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                  {post.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-cv-fg-muted">
                  {cardExcerpt(post)}
                </p>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
