import fs from 'fs';
import path from 'path';

function decode(html = '') {
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#8217;/g, "'")
    .replace(/&#8216;/g, "'")
    .replace(/&#8220;/g, '"')
    .replace(/&#8221;/g, '"')
    .replace(/&#8211;/g, '-')
    .replace(/&#8212;/g, '-')
    .replace(/&nbsp;/g, ' ')
    .replace(/&#\d+;/g, '')
    .replace(/&[a-z]+;/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function featuredImage(post) {
  const media = post._embedded?.['wp:featuredmedia']?.[0];
  if (!media) return '';
  const sizes = media.media_details?.sizes || {};
  return (
    sizes.medium_large?.source_url ||
    sizes.large?.source_url ||
    sizes.full?.source_url ||
    media.source_url ||
    ''
  );
}

const catsRes = await fetch(
  'https://www.codeventures.com/blog/wp-json/wp/v2/categories?per_page=50'
);
const cats = await catsRes.json();
const catMap = Object.fromEntries(cats.map((c) => [c.id, c.name]));

let all = [];
for (let page = 1; page <= 3; page += 1) {
  const url = `https://www.codeventures.com/blog/wp-json/wp/v2/posts?per_page=50&page=${page}&_embed=wp:featuredmedia`;
  const res = await fetch(url);
  const posts = await res.json();
  all = all.concat(posts);
  console.log('page', page, posts.length);
}

const mapped = all.map((p) => {
  const categories = (p.categories || [])
    .map((id) => catMap[id])
    .filter((n) => n && n !== 'Uncategorized');
  const excerpt = decode(p.excerpt.rendered).replace(/Continue reading.*$/i, '').trim();

  return {
    id: p.id,
    slug: p.slug,
    title: decode(p.title.rendered),
    date: p.date.slice(0, 10),
    excerpt,
    image: featuredImage(p),
    categories: categories.length ? categories : ['Startup Guide'],
  };
});

const out = path.join(process.cwd(), 'src/data/blog-posts.json');
fs.writeFileSync(out, JSON.stringify(mapped, null, 2));
console.log('wrote', mapped.length, out);
console.log('missing images', mapped.filter((m) => !m.image).length);
console.log(JSON.stringify(mapped[0], null, 2));
