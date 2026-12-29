import raw from './news-content.json';
import type { Locale } from './site';
import { assetUrl } from './site';

export type NewsLocaleText = {
  title: string;
  summary: string;
  body: string[];
};

export type NewsCover = {
  src: string;
  width: number;
  height: number;
  objectPosition: string;
  alt: Record<Locale, string>;
};

export type NewsResource = {
  type: string;
  url: string;
  destinationVerified: boolean;
};

export type NewsArticle = {
  id: string;
  slug: string;
  kind: 'news';
  source: 'curated' | 'existing';
  sourceOrder: number | null;
  eventStart: string | null;
  eventEnd: string | null;
  eventTimeLocal: string | null;
  publishedOn: string | null;
  sources: string[];
  homepageFeatured: boolean;
  cover: NewsCover | null;
  locales: Record<Locale, NewsLocaleText>;
  resource?: NewsResource | null;
};

export type NewsKnowledge = {
  id: string;
  publishedOn: string | null;
  sources: string[];
  locales: Record<Locale, NewsLocaleText>;
};

type NewsContentFile = {
  homepageFeaturedOrder: string[];
  archivePageSize: number;
  articles: NewsArticle[];
  knowledge: NewsKnowledge;
};

const content = raw as NewsContentFile;

export const homepageFeaturedOrder = content.homepageFeaturedOrder;
export const newsArchivePageSize = content.archivePageSize;
export const newsArticles: NewsArticle[] = content.articles;
export const newsKnowledge: NewsKnowledge = content.knowledge;

export function getNewsArticle(id: string): NewsArticle {
  const article = newsArticles.find((item) => item.id === id || item.slug === id);
  if (!article) throw new Error(`Unknown news article: ${id}`);
  return article;
}

export function localizedNews(article: NewsArticle | NewsKnowledge, locale: Locale): NewsLocaleText {
  return article.locales[locale];
}

export function newsCoverSrc(cover: NewsCover): string {
  return assetUrl(cover.src);
}

/** Confirmed sort date: event date first, otherwise publication date. */
export function newsSortDate(article: NewsArticle): string | null {
  return article.eventStart ?? article.publishedOn;
}

export function compareNewsNewestFirst(a: NewsArticle, b: NewsArticle): number {
  const dateA = newsSortDate(a);
  const dateB = newsSortDate(b);
  if (dateA && dateB && dateA !== dateB) return dateB.localeCompare(dateA);
  if (dateA && !dateB) return -1;
  if (!dateA && dateB) return 1;

  const timeA = a.eventTimeLocal ?? '';
  const timeB = b.eventTimeLocal ?? '';
  if (timeA && timeB && timeA !== timeB) return timeB.localeCompare(timeA);

  const orderA = a.sourceOrder ?? -1;
  const orderB = b.sourceOrder ?? -1;
  if (orderA !== orderB) return orderB - orderA;

  return a.id.localeCompare(b.id);
}

export function sortedNewsArticles(): NewsArticle[] {
  return [...newsArticles].sort(compareNewsNewestFirst);
}

export function homepageFeaturedArticles(): NewsArticle[] {
  return homepageFeaturedOrder.map((id) => getNewsArticle(id));
}

export function newsPageCount(pageSize = newsArchivePageSize): number {
  return Math.max(1, Math.ceil(sortedNewsArticles().length / pageSize));
}

export function newsArticlesForPage(page: number, pageSize = newsArchivePageSize): NewsArticle[] {
  const start = (page - 1) * pageSize;
  return sortedNewsArticles().slice(start, start + pageSize);
}

export function newsDateKind(article: NewsArticle): 'event' | 'publication' | null {
  if (article.eventStart) return 'event';
  if (article.publishedOn) return 'publication';
  return null;
}

export function newsDisplayDate(article: NewsArticle): string | null {
  return article.eventStart ?? article.publishedOn;
}
