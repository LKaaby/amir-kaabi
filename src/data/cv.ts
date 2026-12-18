import { existsSync } from 'node:fs';
import path from 'node:path';
import type { Locale } from '../i18n/config';

/** Public paths of the CV PDFs, relative to public/. Keep in sync with README. */
export const CV_FILES: Record<Locale, string> = {
  en: 'cv/amir-kaabi-cv-en.pdf',
  fr: 'cv/amir-kaabi-cv-fr.pdf',
};

export interface ResolvedCv {
  url: string;
  fileLang: Locale;
  isFallback: boolean;
}

/** Returns the CV for a locale, falling back to the other language if needed. Runs at build time only. */
export function resolveCv(locale: Locale): ResolvedCv | null {
  const order: Locale[] = locale === 'fr' ? ['fr', 'en'] : ['en', 'fr'];
  for (const fileLang of order) {
    const relative = CV_FILES[fileLang];
    if (existsSync(path.join(process.cwd(), 'public', relative))) {
      return { url: `/${relative}`, fileLang, isFallback: fileLang !== locale };
    }
  }
  return null;
}
