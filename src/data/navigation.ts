import type { Locale } from './site';
import { withBase } from './site';

export type NavItem = {
  id: string;
  path: string;
  labels: Record<Locale, string>;
  children?: NavItem[];
};

export const coursesNav: NavItem[] = [
  {
    id: 'training-courses',
    path: '/programs/',
    labels: {
      th: 'หลักสูตรอบรม',
      en: 'Training Courses',
      zh: '培训课程',
      ja: '研修講座',
    },
  },
  {
    id: 'instructors',
    path: '/programs/#instructors',
    labels: { th: 'วิทยากร', en: 'Instructors', zh: '讲师', ja: '講師' },
  },
  {
    id: 'schedule',
    path: '/programs/schedule/',
    labels: {
      th: 'กำหนดการอบรม',
      en: 'Training Schedule',
      zh: '培训日程',
      ja: '研修日程',
    },
  },
];

export const primaryNav: NavItem[] = [
  {
    id: 'home',
    path: '/',
    labels: { th: 'หน้าแรก', en: 'Home', zh: '首页', ja: 'ホーム' },
  },
  {
    id: 'about',
    path: '/about/',
    labels: { th: 'เกี่ยวกับเรา', en: 'About', zh: '关于我们', ja: '当校について' },
  },
  {
    id: 'programs',
    path: '/programs/',
    labels: {
      th: 'หลักสูตร',
      en: 'Courses',
      zh: '课程',
      ja: '講座',
    },
    children: coursesNav,
  },
  {
    id: 'peace',
    path: '/peace/',
    labels: {
      th: 'สันติภาพ 6 มิติ',
      en: 'Six Dimensions of Peace',
      zh: '和平的六个维度',
      ja: '平和の六つの次元',
    },
  },
  {
    id: 'seed-bank',
    path: '/seed-bank/',
    labels: { th: 'ธนาคารเมล็ดพันธุ์และกล้าไม้', en: 'Seed & Seedling Bank', zh: '种子与苗木库', ja: '種子・苗木バンク' },
  },
  {
    id: 'news',
    path: '/news/',
    labels: {
      th: 'กิจกรรมและข่าว',
      en: 'Activities & News',
      zh: '活动与新闻',
      ja: '活動とニュース',
    },
  },
  {
    id: 'sdgs',
    path: '/sdgs/',
    labels: { th: 'UN SDGs', en: 'UN SDGs', zh: 'UN SDGs', ja: 'UN SDGs' },
  },
  {
    id: 'join',
    path: '/join/',
    labels: { th: 'สมัครเข้าร่วม', en: 'Join Us', zh: '加入我们', ja: '参加・募集' },
  },
  {
    id: 'contact',
    path: '/contact/',
    labels: { th: 'ติดต่อเรา', en: 'Contact', zh: '联系我们', ja: 'お問い合わせ' },
  },
];

// Footer key links follow the main navigation, except instructors and schedule.
// Those destinations stay in the header, courses menu, and page content.
const footerExcludedIds = new Set(['instructors', 'schedule']);

export const footerLinks: NavItem[] = primaryNav.flatMap((item) =>
  item.children
    ? [
        item,
        ...item.children.filter(
          (child) => child.path !== item.path && !footerExcludedIds.has(child.id),
        ),
      ]
    : [item],
);

export function navHref(item: NavItem, locale: Locale): string {
  return withBase(item.path, locale);
}
