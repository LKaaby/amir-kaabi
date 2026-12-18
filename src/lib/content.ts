import { getCollection, type CollectionEntry } from 'astro:content';
import { localizePath, type Locale } from '../i18n';

export type PostEntry = CollectionEntry<'posts'>;
export type CtfEntry = CollectionEntry<'ctfs'>;
export type ProjectEntry = CollectionEntry<'projects'>;

type Localized = { id: string; data: { lang: Locale } };
type Translatable = { id: string; data: { lang: Locale; translationKey?: string } };

const isProd = import.meta.env.PROD;
const WORDS_PER_MINUTE = 200;

function entryParts(entry: Localized): { lang: Locale; slug: string } {
  const parts = entry.id.split('/');
  const folder = parts[0];
  const slug = parts[1];
  if (
    parts.length !== 2 ||
    (folder !== 'en' && folder !== 'fr') ||
    !slug ||
    folder !== entry.data.lang
  ) {
    throw new Error(
      `Content entry "${entry.id}" must live in an "en/" or "fr/" folder that matches its "lang" frontmatter, with a single-level slug file name.`,
    );
  }
  return { lang: folder, slug };
}

export function entryLang(entry: Localized): Locale {
  return entryParts(entry).lang;
}

export function entrySlug(entry: Localized): string {
  return entryParts(entry).slug;
}

export function translationKey(entry: Translatable): string {
  return entry.data.translationKey ?? entrySlug(entry);
}

export function findTranslation<T extends Translatable>(entry: T, entries: T[]): T | undefined {
  const lang = entryLang(entry);
  const key = translationKey(entry);
  return entries.find((other) => entryLang(other) !== lang && translationKey(other) === key);
}

export function formatDate(date: Date, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === 'fr' ? 'fr-FR' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function readingTime(entry: { body?: string }): number {
  const words = (entry.body ?? '')
    .replace(/```[\s\S]*?```/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}

export function tagSlug(label: string): string {
  return label
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export interface TagSummary {
  slug: string;
  labels: Partial<Record<Locale, string>>;
  count: number;
}

export function collectTags(posts: PostEntry[]): TagSummary[] {
  const map = new Map<string, { labels: Partial<Record<Locale, string>>; count: number }>();
  for (const post of posts) {
    const seen = new Set<string>();
    for (const raw of post.data.tags) {
      const slug = tagSlug(raw);
      if (!slug || seen.has(slug)) continue;
      seen.add(slug);
      const entry = map.get(slug) ?? { labels: {}, count: 0 };
      entry.count += 1;
      if (!entry.labels[post.data.lang]) entry.labels[post.data.lang] = raw;
      map.set(slug, entry);
    }
  }
  return Array.from(map, ([slug, value]) => ({ slug, ...value })).sort((a, b) => {
    const diff = b.count - a.count;
    if (diff !== 0) return diff;
    return tagLabel(a, 'en').localeCompare(tagLabel(b, 'en'), 'en');
  });
}

export function tagLabel(tag: TagSummary, locale: Locale): string {
  return tag.labels[locale] ?? tag.labels.en ?? tag.labels.fr ?? tag.slug;
}

export function postPath(entry: Localized): string {
  return localizePath(`/blog/${entrySlug(entry)}/`, entryParts(entry).lang);
}

export function ctfPath(entry: Localized): string {
  return localizePath(`/ctfs/${entrySlug(entry)}/`, entryParts(entry).lang);
}

export function tagPath(locale: Locale, slug: string): string {
  return localizePath(`/blog/tags/${slug}/`, locale);
}

/** Published posts, newest first. Drafts are visible in development only. */
export async function getPosts(): Promise<PostEntry[]> {
  const entries = await getCollection('posts');
  return entries
    .filter((entry) => !isProd || entry.data.draft !== true)
    .sort(
      (a, b) =>
        b.data.pubDate.getTime() - a.data.pubDate.getTime() ||
        a.data.title.localeCompare(b.data.title),
    );
}

/**
 * Challenges from ended events, newest first.
 * In production an entry is only built when it is not a draft AND eventStatus is "ended";
 * this is the safeguard against publishing a challenge or solution before its event is over.
 */
export async function getCtfs(): Promise<CtfEntry[]> {
  const entries = await getCollection('ctfs');
  if (isProd) {
    for (const entry of entries) {
      if (entry.data.draft !== true && entry.data.eventStatus !== 'ended') {
        console.warn(
          `[ctfs] Skipping "${entry.id}": eventStatus is "${entry.data.eventStatus}". Only challenges from ended events are published.`,
        );
      }
    }
  }
  return entries
    .filter((entry) => !isProd || (entry.data.draft !== true && entry.data.eventStatus === 'ended'))
    .sort(
      (a, b) =>
        b.data.date.getTime() - a.data.date.getTime() || a.data.title.localeCompare(b.data.title),
    );
}

/** Published projects, featured first. Drafts are visible in development only. */
export async function getProjects(): Promise<ProjectEntry[]> {
  const entries = await getCollection('projects');
  return entries
    .filter((entry) => !isProd || entry.data.draft !== true)
    .sort(
      (a, b) =>
        Number(b.data.featured) - Number(a.data.featured) ||
        a.data.title.localeCompare(b.data.title),
    );
}
