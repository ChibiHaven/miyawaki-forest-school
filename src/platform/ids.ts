/**
 * Stable public IDs. Future LMS records should reference these values
 * rather than inventing a second catalog.
 */
export const contentIds = {
  school: 'mfs',
  courses: {
    onsite: 'course-onsite',
    online: 'course-online',
    ebook: 'course-ebook',
  },
  offerings: {
    onsite202702: 'offering-onsite-2027-02',
    onsite202705: 'offering-onsite-2027-05',
    onsite202708: 'offering-onsite-2027-08',
    onsite202711: 'offering-onsite-2027-11',
    online20270117: 'offering-online-2027-01-17',
    online20270314: 'offering-online-2027-03-14',
    online20270516: 'offering-online-2027-05-16',
    online20270711: 'offering-online-2027-07-11',
    online20270919: 'offering-online-2027-09-19',
    online20271114: 'offering-online-2027-11-14',
  },
  events: {
    symposium202611: 'symposium-2026-11',
  },
  pages: {
    home: 'page-home',
    about: 'page-about',
    programs: 'page-programs',
    peace: 'page-peace',
    seedBank: 'page-seed-bank',
    news: 'page-news',
    sdgs: 'page-sdgs',
    contact: 'page-contact',
    gallery: 'page-gallery',
  },
} as const;

export type CourseId = (typeof contentIds.courses)[keyof typeof contentIds.courses];
export type OfferingId = (typeof contentIds.offerings)[keyof typeof contentIds.offerings];
