import th from './th.json';
import en from './en.json';
import zh from './zh.json';
import ja from './ja.json';
import type { Locale } from '../site';

export type FaqCategory = {
  id: string;
  title: string;
  items: Array<{ q: string; a: string }>;
};

export const faqContent: Record<Locale, FaqCategory[]> = { th, en, zh, ja };

export const faqCopy = {
  th: {
    title: 'FAQ',
    contact: 'ติดต่อโรงเรียน',
    schedule: 'กำหนดการอบรม',
    register: 'สมัครเข้าร่วมหลักสูตร',
    ebooks: 'อีบุ๊ก',
    news: 'กิจกรรมและข่าว',
    peace: 'สันติภาพ 6 มิติ',
    sdgs: 'UN SDGs',
  },
  en: {
    title: 'FAQ',
    contact: 'Contact the school', schedule: 'Training schedule',
    register: 'Register for a course', ebooks: 'E-books',
    news: 'Activities & News', peace: 'Six Dimensions of Peace', sdgs: 'UN SDGs',
  },
  zh: {
    title: 'FAQ',
    contact: '联系学校', schedule: '培训日程', register: '报名参加课程',
    ebooks: '电子书', news: '活动与新闻', peace: '和平的六个维度', sdgs: 'UN SDGs',
  },
  ja: {
    title: 'FAQ',
    contact: '学校へのお問い合わせ', schedule: '研修日程', register: '講座へのお申し込み',
    ebooks: '電子書籍', news: '活動とニュース', peace: '平和の六つの次元', sdgs: 'UN SDGs',
  },
} as const;

type FaqLinkKey = 'contact' | 'schedule' | 'register' | 'ebooks' | 'news' | 'peace' | 'sdgs';
export const faqLinks: Record<string, Array<{ label: FaqLinkKey; path: string }>> = {
  'about:3': [{ label: 'contact', path: '/contact/' }],
  'onsite:4': [{ label: 'schedule', path: '/programs/schedule/' }, { label: 'register', path: 'https://forms.gle/1rUrra6g7MdmVEv57' }],
  'online:4': [{ label: 'ebooks', path: '/programs/ebooks/' }],
  'peace:0': [{ label: 'peace', path: '/peace/' }],
  'seed-bank:3': [{ label: 'contact', path: '/contact/' }],
  'seed-bank:4': [{ label: 'contact', path: '/contact/' }],
  'news:4': [{ label: 'news', path: '/news/' }],
  'sdgs:1': [{ label: 'sdgs', path: '/sdgs/' }],
  'sdgs:4': [{ label: 'contact', path: '/contact/' }],
};

type FaqSelection = {
  id: string;
  indices?: readonly number[];
};

export type ContextFaqGroup = {
  id: string;
  title: string;
  items: Array<{ q: string; a: string; index: number }>;
};

/** Use the canonical path (without deployment prefix) so all locales share
 * the same page-to-FAQ mapping. Keep the original 40 questions in one place. */
export function faqGroupsForPage(locale: Locale, canonicalPath: string): ContextFaqGroup[] {
  const path = canonicalPath.split(/[?#]/)[0].replace(/\/+$/, '') + '/';
  const prefix = `/${locale}/`;
  if (!path.startsWith(prefix)) return [];
  const route = path.slice(prefix.length).replace(/\/+$/, '');
  // No FAQ and no support CTA on these pages, including their descendants.
  if (!route || /^(?:join|contact)(?:\/|$)/.test(route)) return [];

  let selection: readonly FaqSelection[];
  if (route.startsWith('about/founder')) {
    selection = [{ id: 'founder' }];
  } else if (route === 'about' || route.startsWith('about/')) {
    selection = [{ id: 'about' }];
  } else if (route.startsWith('programs/onsite')) {
    selection = [{ id: 'onsite' }];
  } else if (route.startsWith('programs/online')) {
    selection = [{ id: 'online' }];
  } else if (route.startsWith('programs/schedule')) {
    selection = [{ id: 'onsite', indices: [1, 2, 4] }, { id: 'online', indices: [0, 2, 3] }];
  } else if (route.startsWith('programs/ebooks')) {
    selection = [{ id: 'online', indices: [1, 3, 4] }];
  } else if (route === 'programs') {
    selection = [{ id: 'onsite' }, { id: 'online' }, { id: 'founder' }];
  } else if (route.startsWith('programs/')) {
    selection = [{ id: 'onsite' }, { id: 'online' }];
  } else if (route === 'peace' || route.startsWith('peace/')) {
    selection = [{ id: 'peace' }];
  } else if (route === 'seed-bank' || route.startsWith('seed-bank/')) {
    selection = [{ id: 'seed-bank' }];
  } else if (route === 'news' || route.startsWith('news/')) {
    selection = [{ id: 'news' }];
  } else if (route === 'sdgs' || route.startsWith('sdgs/')) {
    selection = [{ id: 'sdgs' }];
  } else if (route === 'gallery' || route.startsWith('gallery/')) {
    selection = [{ id: 'news', indices: [3, 4] }];
  } else {
    // Secondary pages without a dedicated source category (e.g. privacy)
    // use general contact and school questions from the supplied FAQ.
    selection = [{ id: 'about', indices: [0, 3] }, { id: 'news', indices: [4] }];
  }

  return selection.flatMap(({ id, indices }) => {
    const group = faqContent[locale].find((item) => item.id === id);
    if (!group) return [];
    const items = group.items.map((entry, index) => ({ ...entry, index }))
      .filter((entry) => !indices || indices.includes(entry.index));
    return items.length ? [{ id, title: group.title, items }] : [];
  });
}
