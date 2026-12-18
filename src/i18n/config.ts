export const LOCALES = ['en', 'fr'] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'en';

export const OG_LOCALES: Record<Locale, string> = {
  en: 'en_US',
  fr: 'fr_FR',
};

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  let path = pathname.startsWith('/') ? pathname : `/${pathname}`;
  path = path.replace(/\/{2,}/g, '/');
  if (!path.endsWith('/')) path += '/';
  return path;
}

/** Removes the locale prefix so `/fr/blog/` and `/blog/` both become `/blog/`. */
export function stripLocale(pathname: string): string {
  const path = normalizePath(pathname);
  for (const locale of LOCALES) {
    if (locale === DEFAULT_LOCALE) continue;
    const prefix = `/${locale}/`;
    if (path === prefix) return '/';
    if (path.startsWith(prefix)) return path.slice(prefix.length - 1);
  }
  return path;
}

/** Builds the URL path for a locale. English stays at the root, French is prefixed with `/fr/`. */
export function localizePath(path: string, locale: Locale): string {
  const route = normalizePath(path);
  if (locale === DEFAULT_LOCALE) return route;
  return route === '/' ? `/${locale}/` : `/${locale}${route}`;
}

/** RSS feeds are files, not pages, so they live outside the page path helpers. */
export function rssPath(locale: Locale): string {
  return locale === DEFAULT_LOCALE ? '/rss.xml' : `/${locale}/rss.xml`;
}

export function getLocaleFromPath(pathname: string): Locale {
  const first = normalizePath(pathname).split('/').filter(Boolean)[0];
  return first && isLocale(first) ? first : DEFAULT_LOCALE;
}

/** Returns the equivalent route in each locale for a given pathname. */
export function localeAlternates(pathname: string): Record<Locale, string> {
  const route = stripLocale(pathname);
  return {
    en: localizePath(route, 'en'),
    fr: localizePath(route, 'fr'),
  };
}
