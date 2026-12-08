import posts from '@/data/blog-posts.json';

export type BlogPost = {
  id: number;
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  image: string;
  categories: string[];
};

export const BLOG_POSTS = posts as BlogPost[];

export const BLOG_CATEGORIES = [
  'All',
  ...Array.from(new Set(BLOG_POSTS.flatMap((post) => post.categories))),
] as const;

export function getBlogPost(slug: string) {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

export function formatBlogDate(isoDate: string) {
  const date = new Date(`${isoDate}T12:00:00`);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}
