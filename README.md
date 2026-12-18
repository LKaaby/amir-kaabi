# Amir Kaabi — Portfolio, Blog and CTF Archive

Source code for the bilingual (English / French) portfolio, blog and CTF archive of Amir Kaabi, security engineer, CTF author and freelance software engineer in Tunis, Tunisia.

The site is fully static: Astro renders every page at build time and the output in `dist/` can be hosted on any static host. The production deployment target is Vercel on the free `*.vercel.app` domain.

## Status

This repository is under active construction.

- Phase 1 (foundation and shell): complete.
- Phase 2 (content collections, pages, RSS, sitemap, Open Graph images, `new:post`, draft samples): complete.
- Phase 3 (search, security headers, QA, Lighthouse): pending.
- Phase 4 (GitHub and Vercel deployment): pending.

All sample content is marked `draft: true` and is excluded from production builds. Until real content is added, the production site shows empty states on the blog, CTF archive, projects and CV pages, and the "no featured projects / posts / challenges" states on the home page.

## Stack

- [Astro](https://astro.build) 7 with TypeScript in strict mode (`astro/tsconfigs/strict` + `noUncheckedIndexedAccess`)
- MDX support through `@astrojs/mdx`
- `@astrojs/sitemap` for the sitemap and `@astrojs/rss` for feeds
- [Pagefind](https://pagefind.app) for static site search
- `satori` + `@resvg/resvg-js` to render Open Graph PNG cards at build time
- Plain CSS with custom properties (no UI framework)
- Self-hosted fonts: IBM Plex Sans (text and headings) and JetBrains Mono (labels, metadata and code), SIL Open Font License

## Requirements

- Node.js 22.23.4 or newer
- npm 11 or newer

The project was scaffolded and tested on Ubuntu 24.04 (WSL) with Node.js 26.15.1 and npm 11.21.3.

## Local development

```bash
npm install
npm run dev
```

The dev server listens on `http://localhost:4321`. Draft content is visible in `npm run dev` so you can preview entries before publishing.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Astro dev server with hot reload |
| `npm run build` | Build the static site into `dist/` (drafts excluded) |
| `npm run preview` | Serve the production build locally |
| `npm run check` | Run `astro check` (TypeScript and Astro diagnostics) |
| `npm run new:post -- --title "…"` | Create a new draft blog post file |

## Project structure

```text
public/
  cv/                    CV PDFs (add amir-kaabi-cv-en.pdf and amir-kaabi-cv-fr.pdf)
  ctfs/files/<slug>/     Downloadable CTF files for published challenges only
  fonts/                 Self-hosted WOFF2 files and their OFL licence texts
  scripts/
    theme-init.js        Render-blocking bootstrap: sets data-theme and data-js before first paint
    site.js              Theme toggle and mobile navigation (external, defer-loaded)
    ctfs.js              Category and difficulty filters on the CTF archive (progressive enhancement)
  favicon.svg
scripts/
  new-post.mjs           `npm run new:post` helper
src/
  assets/og/             TTF fonts used only to render Open Graph cards at build time
  components/            Header, Footer, ThemeToggle, LanguageSwitcher, PostRow, ProjectItem, CtfCard, …
  content/
    posts/{en,fr}/       Blog posts (Markdown or MDX)
    ctfs/{en,fr}/        CTF challenges (Markdown or MDX)
    projects/{en,fr}/    Projects (Markdown or MDX)
  content.config.ts      Collection schemas (Zod)
  data/
    site.ts              Site URL, name, location and social links (single source of truth)
    about.ts             Bilingual bio paragraphs and timeline
    cv.ts                CV file paths and build-time presence check
    ctf.ts               CTF categories, difficulties and event statuses
  i18n/
    config.ts            Locale constants, path helpers, hreflang alternates, RSS paths
    en.ts                English dictionary (source of truth for the dictionary shape)
    fr.ts                French dictionary (typed against the English shape)
    index.ts             Dictionary lookup
  layouts/BaseLayout.astro   Document head, meta, hreflang, Open Graph, RSS autodiscovery, header, footer
  lib/
    content.ts           Content queries, publishing filters, slugs, tags, reading time, date formatting
    og.ts                Satori + Resvg renderer for the 1200x630 Open Graph card
  pages/                 Thin route files: English at the root, French under /fr/, plus endpoints
  styles/global.css      Design tokens, themes, fonts and component styles
  views/                 Shared page views rendered by the route files
astro.config.ts          Astro configuration (site URL, i18n, MDX, sitemap, Prism)
```

## Internationalisation

- English is the default locale and lives at the root (`/`, `/blog/`, `/projects/`, …).
- French lives under `/fr/` (`/fr/`, `/fr/blog/`, `/fr/projects/`, …). URL slugs are identical in both languages; only the content and interface copy change.
- Every page emits `canonical`, `hreflang` (`en`, `fr`, `x-default`) and matching Open Graph locale tags.
- All interface copy lives in `src/i18n/en.ts` and `src/i18n/fr.ts`. `fr.ts` is typed as `Dictionary`, so a missing or renamed French key fails type checking.
- The language switcher links to the equivalent page in the other locale. On a single-language post or challenge, it links to the translated entry if one exists (same `translationKey`) and otherwise to that language's blog or CTF archive index.

## Theming

- The first visit follows the operating system preference (`prefers-color-scheme`).
- An explicit choice with the header toggle is stored in `localStorage` under `theme` and restored on later visits.
- `public/scripts/theme-init.js` runs render-blocking in `<head>` and sets `data-theme` before the first paint, so there is no flash of the wrong theme.
- Without JavaScript the CSS still follows the system preference through `@media (prefers-color-scheme: light)`.
- Light and dark palettes are verified against WCAG AA contrast for text, links, controls and borders.

## Adding content

Content lives in `src/content/` as Markdown or MDX files in an `en/` or `fr/` folder:

```text
src/content/posts/en/my-post.md        -> /blog/my-post/
src/content/posts/fr/mon-article.md    -> /fr/blog/mon-article/
src/content/ctfs/en/my-challenge.md    -> /ctfs/my-challenge/
src/content/projects/en/my-project.md  (listed on /projects/)
```

Rules that apply to every entry:

- The folder (`en` or `fr`) must match the `lang` field in the frontmatter, and the file name is the URL slug (lowercase letters, digits and single hyphens). The build fails with a clear message if they do not match.
- `draft: true` keeps an entry visible in `npm run dev` but out of `npm run build` and production. Set `draft: false` only when the entry is ready to publish.
- Posts and challenges are written in one language and published as written; they are never machine-translated. Listings show a language badge, and entries in the other language are marked "In French" / "En anglais".
- To pair an English entry with its French translation, give both the same `translationKey` value (a slug). If omitted, the file slug is used as the key.
- If you use tags in both languages, spell them the same way (for example `sécurité`) so both posts land on the same tag page. Tag slugs are lowercased and accents are stripped.
- `featured: true` puts a post, project or challenge in the corresponding "featured" section on the home page. When nothing is featured, the latest three entries (posts, challenges) or all projects are shown instead.

### Adding a blog post

Fastest way — generate a draft with the helper script:

```bash
npm run new:post -- --title "Hardening a SOC deployment" --lang en \
  --description "A short one-sentence summary used in listings and social cards." \
  --tags "soc, security"
```

Options: `--title` (required), `--lang en|fr` (default `en`), `--description`, `--tags "one, two"`, `--slug custom-slug`, `--help`. The script creates `src/content/posts/<lang>/<slug>.md` with `draft: true`, today's date and a placeholder description if you omit one. It refuses to overwrite an existing file.

Or create the file by hand:

```yaml
---
title: 'Hardening a SOC deployment'
description: 'A short one-sentence summary used in listings and social cards.'
pubDate: 2026-12-18
updatedDate: 2027-01-10        # optional, must not be earlier than pubDate
lang: en
tags: ['soc', 'security']       # optional, up to 8
draft: true
featured: false                 # optional
translationKey: soc-hardening   # optional, same value as the other language version
---

Write the post in Markdown or MDX.
```

| Field | Rules |
| --- | --- |
| `title` | 3–120 characters |
| `description` | 10–320 characters |
| `pubDate` / `updatedDate` | `YYYY-MM-DD`; `updatedDate` is optional and cannot be earlier than `pubDate` |
| `lang` | `en` or `fr`, must match the folder |
| `tags` | optional, up to 8 tags of up to 40 characters |
| `draft` | defaults to `false`; keep `true` until ready |
| `featured` | defaults to `false` |
| `translationKey` | optional slug; pairs translations |

The build checks every field, so a typo fails `npm run build` with the file name and the problem. Reading time is calculated automatically from the body (200 words per minute). Tag pages are generated at `/blog/tags/<slug>/` and `/fr/blog/tags/<slug>/`.

### Adding a CTF challenge

Create `src/content/ctfs/<lang>/<slug>.md`. Hints live in the frontmatter and are each shown behind a spoiler; the Markdown body is the solution write-up, also hidden behind a spoiler.

```yaml
---
title: 'Broken login'
description: 'A short description shown on the archive card and at the top of the challenge page.'
lang: en
event: 'Securinets Quals 2026'
date: 2026-11-20
category: web                # web | crypto | pwn | reverse | forensics | misc
difficulty: easy             # easy | medium | hard
eventStatus: ended           # upcoming | ongoing | ended
hints:
  - 'Look at how the session cookie is built.'
  - 'Compare the cookie before and after logging in.'
files:
  - name: 'challenge.zip'
    url: '/ctfs/files/broken-login/challenge.zip'
    sha256: '64 lowercase hex characters'
    size: 12345              # optional, in bytes
draft: true
featured: false              # optional
translationKey: broken-login # optional
---

## Solution

The solution write-up goes here.
```

**Publication safeguard.** The site only publishes a challenge when `draft: false` **and** `eventStatus: ended`. Anything marked `upcoming` or `ongoing` is skipped during the production build even if `draft: false`, and the build prints a warning naming the skipped file. Do not set `eventStatus: ended` until you have confirmed the event is over and that publishing the challenge and its solution is allowed.

**Files.** Keep downloadable files out of the repository until the challenge is ready to publish: anything placed in `public/` is copied into `dist/` and deployed, regardless of the `eventStatus` of the matching entry. When the event is over:

1. Copy the files to `public/ctfs/files/<slug>/`.
2. Get the hash with `sha256sum public/ctfs/files/<slug>/challenge.zip` and, optionally, the size with `stat -c%s public/ctfs/files/<slug>/challenge.zip`.
3. Add each file to the `files` list in the frontmatter with `url: /ctfs/files/<slug>/challenge.zip`, the `sha256` and the `size`.

The `sha256` must be 64 lowercase hexadecimal characters or the build fails. The challenge page shows the hash next to the download link so visitors can verify the file.

### Adding a project

Create `src/content/projects/<lang>/<slug>.md`:

```yaml
---
title: 'Log triage CLI'
summary: 'A short summary of what the project does, shown on the home page and the projects page.'
lang: en
stack: ['Python', 'Click', 'pytest']
repo: 'https://github.com/lkaaby/…'   # optional
demo: 'https://…'                     # optional
draft: true
featured: false                       # optional
translationKey: log-triage-cli        # optional
---

Optional Markdown body. It is rendered under the summary on the Projects page
and is not shown in the compact home page list.
```

| Field | Rules |
| --- | --- |
| `title` | 2–100 characters |
| `summary` | 10–320 characters |
| `stack` | 1–12 items, each up to 30 characters |
| `repo`, `demo` | optional, must be full URLs |

### Updating the About page

The bio paragraphs and timeline are not in the content collection. Edit `ABOUT` in `src/data/about.ts`, which has an `en` and an `fr` entry. Each timeline item has `title`, `org`, an optional `period` (free text, for example `2024 — 2025`), an optional `current: true` flag that shows a "Current" / "En cours" chip, and a `description`.

### Updating the CV

1. Export the PDFs and name them exactly:
   - `public/cv/amir-kaabi-cv-en.pdf` (English version)
   - `public/cv/amir-kaabi-cv-fr.pdf` (French version)
   The paths are defined in `CV_FILES` in `src/data/cv.ts`.
2. Before uploading, remove your phone number and home address from the PDF text **and** from its metadata (author, subject, keywords, XMP). A clean export from your editor or a tool such as `exiftool -all= file.pdf` works; open the exported PDF and check its properties.
3. Commit the PDFs and rebuild. The CV page checks for the files at build time:
   - both present: each language shows its own PDF in an embedded viewer, with a download button and an "Open in a new tab" link;
   - only one present: it is shown for both languages with a notice that the other version is not available yet;
   - neither present: an empty state is shown instead of a broken viewer.

The CV page works without any code changes once the files exist. Remember that a PDF committed to git stays in the repository history even after you replace it; if you ever need to remove a published PDF, rewrite the history or treat the exposed details as public and rotate them.

### Site configuration and social links

Edit `src/data/site.ts`:

- `social.github`, `social.linkedin`, `social.email`: a link is shown in the footer only when its value is not `null`. GitHub is currently set to `https://github.com/lkaaby` and the email to `amirkaabi17@gmail.com`; LinkedIn is still `null`.
- `SITE_URL`: used for canonical URLs, hreflang, the sitemap, RSS and Open Graph image URLs. It is currently the placeholder `https://amir-kaabi.vercel.app` and must be updated to the final Vercel URL in Phase 4.

## RSS, sitemap, robots.txt and Open Graph images

- `/rss.xml` lists published English posts; `/fr/rss.xml` lists published French posts. Each page also advertises its feed through `<link rel="alternate" type="application/rss+xml">`.
- `/sitemap-index.xml` and `/sitemap-0.xml` are generated by `@astrojs/sitemap`, include the `hreflang` alternates and exclude the 404 page. Drafts and unpublished challenges are never built, so they never appear in the sitemap.
- `/robots.txt` is generated from `SITE_URL` and points to the sitemap.
- Open Graph cards are 1200×630 PNGs rendered at build time from `src/lib/og.ts` with the self-hosted TTF files in `src/assets/og/`:
  - `/og/default-en.png` and `/og/default-fr.png` for the home page and section pages;
  - `/og/posts/<lang>/<slug>.png` for each published post;
  - `/og/ctfs/<lang>/<slug>.png` for each published challenge.

  Every page sets `og:title`, `og:description`, `og:image`, `og:image:alt`, `og:locale`, `og:locale:alternate` and the matching Twitter card tags.

## Search

Site search is added in Phase 3 with Pagefind (static index built after `astro build`, search page and header entry point). This section will be updated with the final commands and behaviour.

## Security posture

- No inline scripts, no inline styles and no inline style attributes in the built HTML; CSS is emitted as a single external stylesheet and all scripts are external files under `/scripts/`.
- Prism is used for syntax highlighting, which emits class names instead of inline styles, so the Content Security Policy can stay at `style-src 'self'`.
- Scripts and fonts are self-hosted.
- Challenge files and drafts: see the publication safeguard above.
- Secrets are never committed; `.env` and `.env.*` are ignored (`.env.example` is the only exception).
- Security headers and CSP are configured in `vercel.json` in Phase 3; Pagefind will need `'wasm-unsafe-eval'` in `script-src` and `blob:` in `worker-src`, and the PDF viewer needs `frame-src 'self'`.

## Deployment

GitHub repository creation, Vercel import, the final URL update in `src/data/site.ts` and live verification are completed in Phase 4.

## Planned features not included yet

The following were intentionally left out of the current scope and are listed here as future options:

- Comments (for example giscus, which needs a public GitHub repository and a CSP update for `giscus.app`).
- Privacy-friendly analytics (for example Vercel Web Analytics or Plausible, with a CSP update for the chosen provider).
- A contact form (needs a form backend or serverless function and spam protection; the current site has no server runtime).
