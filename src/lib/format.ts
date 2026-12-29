import type { Locale } from '../data/site';
import { t } from '../i18n';
import type { SiteEvent } from '../data/events';

export function formatIsoDate(iso: string, locale: Locale): string {
  const yearCe = Number(iso.slice(0, 4));
  const month = Number(iso.slice(5, 7));
  const day = Number(iso.slice(8, 10));
  const copy = t(locale);
  const monthName = copy.monthNames[month - 1];
  if (locale === 'th') return `${day} ${monthName} ${yearCe + 543}`;
  if (locale === 'zh' || locale === 'ja') return `${yearCe}年${month}月${day}日`;
  return `${day} ${monthName} ${yearCe}`;
}

export function formatIsoDateRange(start: string, end: string | null, locale: Locale): string {
  if (!end || end === start) return formatIsoDate(start, locale);
  return `${formatIsoDate(start, locale)} – ${formatIsoDate(end, locale)}`;
}

export function formatEventLabel(event: SiteEvent, locale: Locale): string {
  const copy = t(locale);
  const month = event.month ? copy.monthNames[event.month - 1] : '';
  if (event.startDate) {
    const day = Number(event.startDate.slice(8, 10));
    if (locale === 'th') {
      return `${day} ${month} ${event.yearBe} (พ.ศ.)`;
    }
    if (locale === 'zh' || locale === 'ja') {
      return `${event.yearCe}年${event.month}月${day}日`;
    }
    return `${day} ${month} ${event.yearCe}`;
  }
  if (locale === 'th') return `${month} ${event.yearBe} (พ.ศ.)`;
  if (locale === 'zh' || locale === 'ja') return `${event.yearCe}年${month}`;
  return `${month} ${event.yearCe} (B.E. ${event.yearBe})`;
}
