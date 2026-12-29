export type EventStatus = 'draft' | 'tentative' | 'confirmed' | 'archived';

export type SiteEvent = {
  id: string;
  kind: 'onsite' | 'online' | 'symposium' | 'other';
  status: EventStatus;
  startDate: string | null;
  endDate: string | null;
  month: number | null;
  yearCe: number;
  yearBe: number;
  showAsUpcoming: boolean;
};

/** Past symposium: archive only. 2027 dates remain tentative pending confirmation. */
export const events: SiteEvent[] = [
  {
    id: 'symposium-2026-11',
    kind: 'symposium',
    status: 'archived',
    startDate: '2026-11-07',
    endDate: '2026-11-10',
    month: 11,
    yearCe: 2026,
    yearBe: 2569,
    showAsUpcoming: false,
  },
  {
    id: 'online-2027-01-17',
    kind: 'online',
    status: 'tentative',
    startDate: '2027-01-17',
    endDate: '2027-01-17',
    month: 1,
    yearCe: 2027,
    yearBe: 2570,
    showAsUpcoming: true,
  },
  {
    id: 'onsite-2027-02',
    kind: 'onsite',
    status: 'tentative',
    startDate: null,
    endDate: null,
    month: 2,
    yearCe: 2027,
    yearBe: 2570,
    showAsUpcoming: true,
  },
  {
    id: 'online-2027-03-14',
    kind: 'online',
    status: 'tentative',
    startDate: '2027-03-14',
    endDate: '2027-03-14',
    month: 3,
    yearCe: 2027,
    yearBe: 2570,
    showAsUpcoming: true,
  },
  {
    id: 'onsite-2027-05',
    kind: 'onsite',
    status: 'tentative',
    startDate: null,
    endDate: null,
    month: 5,
    yearCe: 2027,
    yearBe: 2570,
    showAsUpcoming: true,
  },
  {
    id: 'online-2027-05-16',
    kind: 'online',
    status: 'tentative',
    startDate: '2027-05-16',
    endDate: '2027-05-16',
    month: 5,
    yearCe: 2027,
    yearBe: 2570,
    showAsUpcoming: true,
  },
  {
    id: 'online-2027-07-11',
    kind: 'online',
    status: 'tentative',
    startDate: '2027-07-11',
    endDate: '2027-07-11',
    month: 7,
    yearCe: 2027,
    yearBe: 2570,
    showAsUpcoming: true,
  },
  {
    id: 'onsite-2027-08',
    kind: 'onsite',
    status: 'tentative',
    startDate: null,
    endDate: null,
    month: 8,
    yearCe: 2027,
    yearBe: 2570,
    showAsUpcoming: true,
  },
  {
    id: 'online-2027-09-19',
    kind: 'online',
    status: 'tentative',
    startDate: '2027-09-19',
    endDate: '2027-09-19',
    month: 9,
    yearCe: 2027,
    yearBe: 2570,
    showAsUpcoming: true,
  },
  {
    id: 'onsite-2027-11',
    kind: 'onsite',
    status: 'tentative',
    startDate: null,
    endDate: null,
    month: 11,
    yearCe: 2027,
    yearBe: 2570,
    showAsUpcoming: true,
  },
  {
    id: 'online-2027-11-14',
    kind: 'online',
    status: 'tentative',
    startDate: '2027-11-14',
    endDate: '2027-11-14',
    month: 11,
    yearCe: 2027,
    yearBe: 2570,
    showAsUpcoming: true,
  },
];

export const upcomingEvents = events
  .filter((event) => event.showAsUpcoming && event.status !== 'archived')
  .sort((a, b) => {
    const aKey = a.startDate ?? `${a.yearCe}-${String(a.month).padStart(2, '0')}-01`;
    const bKey = b.startDate ?? `${b.yearCe}-${String(b.month).padStart(2, '0')}-01`;
    return aKey.localeCompare(bKey);
  });

export const confirmedUpcoming = upcomingEvents.filter((event) => event.status === 'confirmed');
