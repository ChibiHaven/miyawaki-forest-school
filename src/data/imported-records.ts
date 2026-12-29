import raw from './facebook-content.json';
import type { Locale } from './site';

export type ImportedLocaleText = {
  title: string;
  summary: string;
  body: string;
};

export type ImportedSource = {
  url: string;
  kind: string;
  postedOn: string | null;
  note: string | null;
};

export type ImportedMediaReference = {
  sourceUrl: string;
  approvedForReuse: boolean;
  localAsset: string | null;
  description: string;
};

export type ImportedResource = {
  type: string;
  url: string;
  provider?: string;
  destinationVerified: boolean;
  action: string;
  embeddingApproved?: boolean;
  localDownloadApproved?: boolean;
};

export type ImportedRecord = {
  id: string;
  category: string;
  sections: string[];
  publishedOn: string;
  eventStart: string | null;
  eventEnd: string | null;
  eventStatus: string;
  editorialStatus: string;
  sources: ImportedSource[];
  mediaReferences: ImportedMediaReference[];
  locales: Record<Locale, ImportedLocaleText>;
  mergeKey?: string;
  format?: string;
  timeLocal?: string;
  timezone?: string;
  feeAtAnnouncement?: string;
  registrationStatus?: string;
  resource?: ImportedResource;
  reviewNotes?: string[];
};

type FacebookContentFile = {
  schemaVersion: string;
  sourcePage: string;
  entries: ImportedRecord[];
};

const content = raw as FacebookContentFile;

export const importedRecords: ImportedRecord[] = content.entries;

export function getImportedRecord(id: string): ImportedRecord {
  const record = importedRecords.find((item) => item.id === id);
  if (!record) throw new Error(`Unknown imported record: ${id}`);
  return record;
}

export function recordsForSection(section: string): ImportedRecord[] {
  return importedRecords.filter((item) => item.sections.includes(section));
}

export function localizedRecord(record: ImportedRecord, locale: Locale): ImportedLocaleText {
  return record.locales[locale];
}

/** Past Facebook items never appear as upcoming events. */
export function isHistoricalRecord(record: ImportedRecord): boolean {
  return record.eventStatus !== 'not_applicable' || record.category !== 'knowledge';
}

export const homepageArchiveIds = [
  'peace-garden-opening-2026',
  'watershed-forest-ordination-phayao-2026',
  'international-miyawaki-symposium-2026',
] as const;
