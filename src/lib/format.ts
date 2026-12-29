import type { Locale } from '../data/site';
import { t } from '../i18n';
import type { SiteEvent } from '../data/events';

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
