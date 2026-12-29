import type { APIRoute } from 'astro';
import { newsArticles, newsPageCount } from '../data/news-articles';
import { locales } from '../data/site';

const pagePaths = [
  '',
  'about/',
  'about/founder/',
  'contact/',
  'gallery/',
  'news/',
  'peace/',
  'privacy/',
  'programs/',
  'programs/ebooks/',
  'programs/online/',
  'programs/onsite/',
  'programs/schedule/',
  'sdgs/',
  'seed-bank/',
] as const;

export const GET: APIRoute = ({ site }) => {
  const origin = (site?.href ?? 'https://miyawakiforestschool.com/').replace(/\/$/, '');
  const extraNewsPaths = [
    ...Array.from({ length: Math.max(0, newsPageCount() - 1) }, (_, index) => `news/page/${index + 2}/`),
    ...newsArticles.map((article) => `news/${article.slug}/`),
  ];
  const urls = locales.flatMap((locale) =>
    [...pagePaths, ...extraNewsPaths].map((path) => `${origin}/${locale}/${path}`),
  );
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${url}</loc></url>`).join('\n')}
</urlset>
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
