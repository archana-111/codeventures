'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { BLOG_CATEGORIES, BLOG_POSTS, type BlogPost } from '@/data/blog';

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
        <h1 className="text-4xl sm:text-5xl md:text-[56px] lg:text-[64px] font-bold text-cv-fg tracking-[-0.04em] leading-[1.02] mb-8 sm:mb-10">
          Blog &amp; articles
        </h1>

        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 mb-8 sm:mb-12">
          {BLOG_CATEGORIES.map((filter) => {
            const active = selectedFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setSelectedFilter(filter)}
                className={`px-4 sm:px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  active
                    ? 'bg-cv-fg text-cv-page'
                    : 'bg-transparent text-cv-fg-muted border border-cv-border hover:text-cv-fg hover:border-cv-fg/25'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {featured ? (
          <article className="blog-featured mb-16 sm:mb-20 lg:mb-24 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-0 lg:items-stretch">
              <Link
                href={`/blog/${featured.slug}`}
                className="relative lg:col-span-7 aspect-[16/11] lg:aspect-auto lg:min-h-[420px] overflow-hidden rounded-[22px] lg:rounded-[24px]"
              >
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                  priority
                />
              </Link>

              <div className="lg:col-span-5 flex flex-col justify-center px-1 pt-2 lg:pl-10 xl:pl-14 lg:pr-6 xl:pr-10 pb-2">
                <p className="text-[13px] font-medium text-emerald-600 dark:text-emerald-400 mb-3">
                  {featured.categories[0]}
                </p>
                <h2 className="blog-card-title text-[1.65rem] sm:text-[2rem] xl:text-[2.15rem] font-semibold tracking-[-0.035em] leading-[1.15] mb-4">
                  <Link href={`/blog/${featured.slug}`} className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                    {featured.title}
                  </Link>
                </h2>
                <p className="text-[15px] sm:text-base leading-relaxed text-cv-fg-muted mb-8 max-w-md">
                  {excerptForCard(featured, 170)}
                </p>
                <div className="mt-auto">
                  <Link
                    href={`/blog/${featured.slug}`}
                    className="cv-btn-primary group relative inline-flex items-center gap-2 xl:gap-2.5 whitespace-nowrap px-4 xl:px-5 py-2 xl:py-2.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-cv-on-accent font-semibold text-xs xl:text-sm tracking-wide transition-all duration-300 dark:hover:shadow-lg dark:hover:shadow-emerald-500/25 active:scale-[0.98]"
                  >
                    <span>Read more</span>
                    <span className="w-5 h-5 shrink-0 rounded-full bg-cv-on-accent/15 flex items-center justify-center">
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </article>
        ) : null}

        <div className="mb-8 sm:mb-10">
          <p className="flex items-center gap-2 text-sm text-cv-fg-muted mb-3">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-cv-fg" aria-hidden />
            Blog and articles
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-cv-fg tracking-[-0.04em] leading-[1.08]">
            Latest insights and trends
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 lg:gap-x-8 gap-y-10 sm:gap-y-12">
          {remaining.map((post) => (
            <article key={post.id} className="group">
              <Link href={`/blog/${post.slug}`} className="block">
                <div className="relative overflow-hidden rounded-[20px] aspect-[4/3] mb-4 bg-cv-elevated">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <p className="text-[13px] font-medium text-emerald-600 dark:text-emerald-400 mb-1.5">
                  {post.categories[0]}
                </p>
                <h3 className="blog-card-title text-lg sm:text-[1.2rem] font-semibold tracking-[-0.03em] leading-[1.25] mb-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                  {post.title}
                </h3>
                <p className="text-sm leading-relaxed text-cv-fg-muted line-clamp-2">
                  {excerptForCard(post, 110)}
                </p>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
