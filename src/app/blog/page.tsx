import type { Metadata } from 'next';
import SmoothScrollProvider from '@/components/SmoothScrollProvider';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BlogListing from '@/components/BlogListing';

export const metadata: Metadata = {
  title: 'Blog — CodeVentures Studio Journal',
  description:
    'Startup stories, business guides, and marketing from the CodeVentures studio. Practical writing for founders building without a technical co-founder on day one.',
};

export default function BlogIndexPage() {
  return (
    <SmoothScrollProvider>
      <div className="relative min-h-screen bg-cv-page text-cv-fg">
        <Header showHeroSwitcher={false} />
        <main>
          <BlogListing />
        </main>
        <Footer />
      </div>
    </SmoothScrollProvider>
  );
}
