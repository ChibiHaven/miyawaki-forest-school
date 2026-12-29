export type NewsStatus = 'draft' | 'published' | 'archived';

export type NewsItem = {
  id: string;
  slug: string;
  category: 'knowledge' | 'news' | 'events';
  status: NewsStatus;
  date: string | null;
  source: string;
};

/** Homepage lists only items with verified titles/dates. Draft topics stay unpublished. */
export const newsItems: NewsItem[] = [
  {
    id: 'symposium-archive-2026',
    slug: 'international-symposium-miyawaki-forests-2026',
    category: 'events',
    status: 'archived',
    date: '2026-11-07',
    source: 'E-Book Rai Cherntawan symposium programme',
  },
];

export const publishedNews = newsItems.filter((item) => item.status === 'published');
export const archivedNews = newsItems.filter((item) => item.status === 'archived');
