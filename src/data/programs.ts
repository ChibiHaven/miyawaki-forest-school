import { contentIds } from '../platform/ids';

export type PublicationStatus = 'draft' | 'tentative' | 'confirmed' | 'archived';

export const programs = {
  registration: 'closed' as const,
  onsite: {
    id: contentIds.courses.onsite,
    status: 'tentative' as PublicationStatus,
    proposedYearCe: 2027,
    proposedYearBe: 2570,
    proposedMonths: [
      { id: '2027-02', month: 2 },
      { id: '2027-05', month: 5 },
      { id: '2027-08', month: 8 },
      { id: '2027-11', month: 11 },
    ],
  },
  online: {
    id: contentIds.courses.online,
    status: 'tentative' as PublicationStatus,
    proposedYearCe: 2027,
    proposedYearBe: 2570,
    proposedDates: [
      '2027-01-17',
      '2027-03-14',
      '2027-05-16',
      '2027-07-11',
      '2027-09-19',
      '2027-11-14',
    ],
  },
  ebook: {
    id: contentIds.courses.ebook,
    status: 'draft' as PublicationStatus,
    publicDownloadApproved: false,
  },
};
