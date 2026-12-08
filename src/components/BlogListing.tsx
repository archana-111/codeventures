'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { BLOG_CATEGORIES, BLOG_POSTS, formatBlogDate, type BlogPost } from '@/data/blog';

function BlogCard({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <article
      className={`portfolio-card relative overflow-hidden rounded-[28px] border border-white/[0.08] bg-[#0a0c10] text-white shadow-[0_24px_60px_rgba(0,0,0,0.45)] ${className}`}
    >
      <div className="relative z-[1] h-full flex flex-col">{children}</div>
    </article>
  );
}

function excerptForCard(post: BlogPost, max = 140) {
  return post.excerpt.length > max ? `${post.excerpt.slice(0, max - 1).trim()}…` : post.excerpt;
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
    <section className="relative pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-24 lg:pb-36 bg-cv-page">
      <div className="site-wrap">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8 mb-10 sm:mb-14">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-[#00BFA5] mb-4 sm:mb-5">Studio journal</p>
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-[64px] font-bold text-cv-fg tracking-[-0.035em] leading-[1.04]">
              Startup stories, business
              <br />
              guides &amp; marketing.
            </h1>
          </div>
          <p className="text-base sm:text-lg lg:text-xl text-cv-fg-subtle max-w-md leading-relaxed font-normal">
            Practical writing from the CodeVentures studio — how founders start, build, and ship
            without a technical co-founder on day one.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 mb-10 sm:mb-14">
          {BLOG_CATEGORIES.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setSelectedFilter(filter)}
              className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-sm font-medium transition-all duration-200 ${
                selectedFilter === filter
                  ? 'bg-emerald-500 text-cv-on-accent shadow-lg shadow-emerald-500/20'
                  : 'bg-cv-nav text-cv-fg-muted hover:text-cv-fg border border-cv-border hover:bg-cv-border-subtle'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {featured ? (
          <Link href={`/blog/${featured.slug}`} className="block mb-8 sm:mb-10 group">
            <BlogCard className="p-5 sm:p-8 lg:p-9 transition-transform duration-300 group-hover:-translate-y-0.5">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-center">
                <div className="lg:col-span-6">
                  <div className="flex flex-wrap items-center gap-2 mb-4">
                    {featured.categories.slice(0, 2).map((tag) => (
                      <span key={tag} className="portfolio-tag rounded-full px-3 py-1 text-xs">
                        {tag}
                      </span>
                    ))}
                    <span className="text-xs text-cv-fg-muted">{formatBlogDate(featured.date)}</span>
                  </div>
                  <h2 className="portfolio-card-title text-2xl sm:text-[34px] font-bold tracking-[-0.035em] leading-[1.08] mb-3">
                    {featured.title}
                  </h2>
                  <p className="portfolio-card-summary text-base leading-relaxed mb-6 max-w-lg">
                    {excerptForCard(featured, 180)}
                  </p>
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-500">
                    Read article
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
                <div className="lg:col-span-6">
                  <div className="portfolio-media portfolio-spotlight-media relative rounded-[20px] overflow-hidden aspect-[16/10] border border-white/[0.08] bg-black/40">
                    <Image
                      src={featured.image}
                      alt={featured.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                      priority
                    />
                  </div>
                </div>
              </div>
            </BlogCard>
          </Link>
        ) : null}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {remaining.map((post) => (
            <Link key={post.id} href={`/blog/${post.slug}`} className="group h-full">
              <BlogCard className="flex flex-col p-5 h-full transition-transform duration-300 group-hover:-translate-y-0.5">
                <div className="portfolio-media relative rounded-[16px] overflow-hidden aspect-[16/11] mb-4 border border-white/[0.08] bg-black/40">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  {post.categories.slice(0, 1).map((tag) => (
                    <span key={tag} className="portfolio-tag rounded-full px-2.5 py-0.5 text-[11px]">
                      {tag}
                    </span>
                  ))}
                  <span className="text-[11px] text-cv-fg-muted">{formatBlogDate(post.date)}</span>
                </div>
                <h3 className="portfolio-card-title text-xl font-bold tracking-[-0.03em] leading-[1.15] mb-2">
                  {post.title}
                </h3>
                <p className="portfolio-card-summary text-sm leading-relaxed line-clamp-3 mb-4">
                  {excerptForCard(post)}
                </p>
                <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-500">
                  Read article
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </BlogCard>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
