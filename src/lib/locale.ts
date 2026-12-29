import { isLocale, locales, type Locale } from '../data/site';

export function localePaths() {
  return locales.map((lang) => ({ params: { lang } }));
}

export function requireLocale(value: string | undefined): Locale {
  if (!isLocale(value)) {
    throw new Error(`Unknown locale: ${value ?? ''}`);
  }
  return value;
}
