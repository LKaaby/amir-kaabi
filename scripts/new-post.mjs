#!/usr/bin/env node
import { access, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';

const USAGE = `Usage:
  npm run new:post -- --title "Post title" [--lang en|fr] [--description "Short summary"] [--tags "tag one, tag two"] [--slug custom-slug]

Creates a draft Markdown file under src/content/posts/<lang>/<slug>.md with draft: true.`;

const args = process.argv.slice(2);

if (args.includes('--help') || args.includes('-h')) {
  console.log(USAGE);
  process.exit(0);
}

function fail(message) {
  console.error(`Error: ${message}\n`);
  console.error(USAGE);
  process.exit(1);
}

function readOption(name) {
  const index = args.indexOf(`--${name}`);
  if (index === -1) return undefined;
  const value = args[index + 1];
  if (value === undefined || value.startsWith('--')) fail(`missing value for --${name}.`);
  return value;
}

function slugify(input) {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)
    .replace(/-+$/g, '');
}

const title = readOption('title')?.trim();
if (!title) fail('--title is required.');
if (title.length < 3 || title.length > 120) fail('--title must be between 3 and 120 characters.');

const lang = (readOption('lang') ?? 'en').trim().toLowerCase();
if (lang !== 'en' && lang !== 'fr') fail('--lang must be "en" or "fr".');

const description =
  readOption('description')?.trim() ??
  'TODO: write a one-sentence summary for listings and social cards.';
if (description.length < 10 || description.length > 320) {
  fail('--description must be between 10 and 320 characters.');
}

const slug = readOption('slug')?.trim() ?? slugify(title);
if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slug.length > 80) {
  fail('Slug must use lowercase letters, digits and single hyphens (max 80 characters).');
}

const tags = (readOption('tags') ?? '')
  .split(',')
  .map((tag) => tag.trim())
  .filter(Boolean);
if (tags.length > 8) fail('Use at most 8 tags.');
if (tags.some((tag) => tag.length > 40)) fail('Each tag must be 40 characters or fewer.');

const now = new Date();
const pad = (value) => String(value).padStart(2, '0');
const pubDate = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;

const root = process.cwd();
const target = path.join(root, 'src', 'content', 'posts', lang, `${slug}.md`);
const relative = path.relative(root, target).split(path.sep).join('/');

try {
  await access(target);
  console.error(`Refusing to overwrite existing file: ${relative}`);
  process.exit(1);
} catch {
  // File does not exist yet, which is what we want.
}

const frontmatter = [
  '---',
  `title: ${JSON.stringify(title)}`,
  `description: ${JSON.stringify(description)}`,
  `pubDate: ${pubDate}`,
  `lang: ${lang}`,
  `tags: [${tags.map((tag) => JSON.stringify(tag)).join(', ')}]`,
  'draft: true',
  '---',
  '',
  'Start writing here.',
  '',
].join('\n');

await mkdir(path.dirname(target), { recursive: true });
await writeFile(target, frontmatter, { encoding: 'utf8', flag: 'wx' });

console.log(`Created ${relative} (draft: true).`);
console.log('Edit the file, then set draft: false when it is ready to publish.');
