import type { Locale } from '../data/site';
import { en } from './en';
import { ja } from './ja';
import { th } from './th';
import type { Messages } from './types';
import { zh } from './zh';

const dictionaries: Record<Locale, Messages> = { th, en, zh, ja };

export function t(locale: Locale): Messages {
  return dictionaries[locale];
}

export type { Messages };
