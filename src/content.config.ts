import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CTF_CATEGORIES, CTF_DIFFICULTIES, CTF_EVENT_STATUSES } from './data/ctf';

const locale = z.enum(['en', 'fr']);
const slug = z
  .string()
  .min(1)
  .max(80)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Use lowercase letters, digits and single hyphens.');

const shared = {
  lang: locale,
  draft: z.boolean().default(false),
  featured: z.boolean().default(false),
  translationKey: slug.optional(),
};

const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: z
    .object({
      ...shared,
      title: z.string().min(3).max(120),
      description: z.string().min(10).max(320),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      tags: z.array(z.string().min(1).max(40)).max(8).default([]),
    })
    .refine((data) => !data.updatedDate || data.updatedDate.getTime() >= data.pubDate.getTime(), {
      message: 'updatedDate must not be earlier than pubDate.',
      path: ['updatedDate'],
    }),
});

const ctfs = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/ctfs' }),
  schema: z.object({
    ...shared,
    title: z.string().min(3).max(120),
    description: z.string().min(10).max(400),
    event: z.string().min(2).max(80),
    date: z.coerce.date(),
    category: z.enum(CTF_CATEGORIES),
    difficulty: z.enum(CTF_DIFFICULTIES),
    eventStatus: z.enum(CTF_EVENT_STATUSES),
    hints: z.array(z.string().min(1).max(500)).max(6).default([]),
    files: z
      .array(
        z.object({
          name: z.string().min(1).max(120),
          url: z
            .string()
            .regex(/^\/ctfs\/files\/[A-Za-z0-9._/-]+$/, 'Files must be stored under public/ctfs/files/.'),
          sha256: z.string().regex(/^[a-f0-9]{64}$/, 'Enter the 64-character lowercase hex SHA-256.'),
          size: z.number().int().positive().optional(),
        }),
      )
      .max(6)
      .default([]),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    ...shared,
    title: z.string().min(2).max(100),
    summary: z.string().min(10).max(320),
    stack: z.array(z.string().min(1).max(30)).min(1).max(12),
    repo: z.url().optional(),
    demo: z.url().optional(),
  }),
});

export const collections = { posts, ctfs, projects };
