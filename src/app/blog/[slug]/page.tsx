import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import SmoothScrollProvider from '@/components/SmoothScrollProvider';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { BLOG_POSTS, formatBlogDate, getBlogPost } from '@/data/blog';

type PageProps = {
  params: Promise<{ slug: string }>;
};

async function fetchLiveContent(slug: string) {
  try {
    const res = await fetch(
      `https://www.codeventures.com/blog/wp-json/wp/v2/posts?slug=${encodeURIComponent(slug)}`,
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) return '';
    const posts = (await res.json()) as { content?: { rendered?: string } }[];
    const html = posts[0]?.content?.rendered ?? '';
    return html.replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '');
  } catch {
    return '';
  }
}

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return { title: 'Article — CodeVentures' };
  return {
    title: `${post.title} — CodeVentures Blog`,
    description: post.excerpt,
  };
}

export default async function BlogArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const html = await fetchLiveContent(slug);

  return (
    <SmoothScrollProvider>
      <div className="relative min-h-screen bg-cv-page text-cv-fg">
        <Header showHeroSwitcher={false} />
        <main className="pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-24">
          <article className="site-wrap max-w-[920px]">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm text-cv-fg-muted hover:text-cv-fg mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              All articles
            </Link>

            <div className="flex flex-wrap items-center gap-2 mb-5">
              {post.categories.map((tag) => (
                <span key={tag} className="portfolio-tag rounded-full px-3 py-1 text-xs">
                  {tag}
                </span>
              ))}
              <span className="text-xs text-cv-fg-muted">{formatBlogDate(post.date)}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.04em] leading-[1.08] text-cv-fg mb-8">
              {post.title}
            </h1>

            <div className="portfolio-media relative rounded-[var(--cv-radius-media)] overflow-hidden aspect-[16/9] border border-cv-border mb-10 bg-cv-elevated">
              <Image
                src={post.image}
                alt={post.title}
                fill
                sizes="(max-width: 920px) 100vw, 920px"
                className="object-cover"
                priority
              />
            </div>

            {html ? (
              <div className="blog-prose" dangerouslySetInnerHTML={{ __html: html }} />
            ) : (
              <p className="text-lg leading-relaxed text-cv-fg-muted">{post.excerpt}</p>
            )}

            <div className="mt-12 pt-8 border-t border-cv-border-subtle">
              <Link
                href="/#apply"
                className="cv-btn-primary group relative inline-flex items-center gap-2 xl:gap-2.5 whitespace-nowrap px-4 xl:px-5 py-2 xl:py-2.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-cv-on-accent font-semibold text-xs xl:text-sm tracking-wide transition-all duration-300 dark:hover:shadow-lg dark:hover:shadow-emerald-500/25 active:scale-[0.98]"
              >
                <span>Build With Us</span>
                <span className="w-5 h-5 shrink-0 rounded-full bg-cv-on-accent/15 flex items-center justify-center">
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            </div>
          </article>
        </main>
        <Footer />
      </div>
    </SmoothScrollProvider>
  );
}
