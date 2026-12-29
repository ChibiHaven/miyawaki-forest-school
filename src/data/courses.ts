import { contentIds } from '../platform/ids';
import type { PublicCourse, PublicOffering } from '../platform/models';

/** Public course catalog. IDs stay stable if an LMS is added later. */
export const publicCourses: PublicCourse[] = [
  {
    id: contentIds.courses.onsite,
    slug: 'onsite',
    delivery: 'onsite',
    publicPath: '/programs/onsite/',
    enrollment: 'closed',
    publicationStatus: 'tentative',
  },
  {
    id: contentIds.courses.online,
    slug: 'online',
    delivery: 'online',
    publicPath: '/programs/online/',
    enrollment: 'closed',
    publicationStatus: 'tentative',
  },
  {
    id: contentIds.courses.ebook,
    slug: 'ebook',
    delivery: 'ebook',
    publicPath: '/programs/ebooks/',
    enrollment: 'closed',
    publicationStatus: 'draft',
  },
];

export const publicOfferings: PublicOffering[] = [
  {
    id: contentIds.offerings.online20270117,
    courseId: contentIds.courses.online,
    status: 'tentative',
    startDate: '2027-01-17',
    endDate: '2027-01-17',
    enrollment: 'closed',
  },
  {
    id: contentIds.offerings.onsite202702,
    courseId: contentIds.courses.onsite,
    status: 'tentative',
    startDate: null,
    endDate: null,
    enrollment: 'closed',
  },
  {
    id: contentIds.offerings.online20270314,
    courseId: contentIds.courses.online,
    status: 'tentative',
    startDate: '2027-03-14',
    endDate: '2027-03-14',
    enrollment: 'closed',
  },
  {
    id: contentIds.offerings.onsite202705,
    courseId: contentIds.courses.onsite,
    status: 'tentative',
    startDate: null,
    endDate: null,
    enrollment: 'closed',
  },
  {
    id: contentIds.offerings.online20270516,
    courseId: contentIds.courses.online,
    status: 'tentative',
    startDate: '2027-05-16',
    endDate: '2027-05-16',
    enrollment: 'closed',
  },
  {
    id: contentIds.offerings.online20270711,
    courseId: contentIds.courses.online,
    status: 'tentative',
    startDate: '2027-07-11',
    endDate: '2027-07-11',
    enrollment: 'closed',
  },
  {
    id: contentIds.offerings.onsite202708,
    courseId: contentIds.courses.onsite,
    status: 'tentative',
    startDate: null,
    endDate: null,
    enrollment: 'closed',
  },
  {
    id: contentIds.offerings.online20270919,
    courseId: contentIds.courses.online,
    status: 'tentative',
    startDate: '2027-09-19',
    endDate: '2027-09-19',
    enrollment: 'closed',
  },
  {
    id: contentIds.offerings.onsite202711,
    courseId: contentIds.courses.onsite,
    status: 'tentative',
    startDate: null,
    endDate: null,
    enrollment: 'closed',
  },
  {
    id: contentIds.offerings.online20271114,
    courseId: contentIds.courses.online,
    status: 'tentative',
    startDate: '2027-11-14',
    endDate: '2027-11-14',
    enrollment: 'closed',
  },
];

export function getPublicCourse(slug: PublicCourse['slug']): PublicCourse {
  const course = publicCourses.find((item) => item.slug === slug);
  if (!course) throw new Error(`Unknown course slug: ${slug}`);
  return course;
}
