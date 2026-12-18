import { en, type Dictionary } from './en';
import { fr } from './fr';
import type { Locale } from './config';

export const dictionaries: Record<Locale, Dictionary> = { en, fr };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export * from './config';
export type { Dictionary };
