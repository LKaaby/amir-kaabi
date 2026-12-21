# Amir Kaabi — Portfolio, Blog and CTF Archive

Source code for the bilingual (English / French) portfolio, blog and CTF archive of Amir Kaabi, security engineer, CTF author and freelance software engineer in Tunis, Tunisia.

The site is fully static: Astro renders every page at build time and the output in `dist/` can be hosted on any static host. It is live on Vercel at **https://amir-kaabi.vercel.app/** (source: https://github.com/LKaaby/amir-kaabi).

## Status

This repository is under active construction.

- Phase 1 (foundation and shell): complete.
- Phase 2 (content collections, pages, RSS, sitemap, Open Graph images, `new:post`, draft samples): complete.
- Phase 3 (Pagefind search, table of contents, code copy button, Prism token styles, `vercel.json` headers and CSP, QA): complete.
- Phase 4 (GitHub and Vercel deployment): complete. The public repository is `LKaaby/amir-kaabi` and every push to `main` deploys to production through the Vercel Git integration.

All sample content is marked `draft: true` and is excluded from production builds. Until real content is added, the production site shows empty states on the blog, CTF archive, projects and CV pages. The home page leads with the profile and an index of the site, and only renders the featured projects, latest posts and challenges sections once entries are published.

## Stack

- [Astro](https://astro.build) 7 with TypeScript in strict mode (`astro/tsconfigs/strict` + `noUncheckedIndexedAccess`)
- MDX support through `@astrojs/mdx`
- `@astrojs/sitemap` for the sitemap and `@astrojs/rss` for feeds
- [Pagefind](https://pagefind.app) for static site search
- `satori` + `@resvg/resvg-js` to render Open Graph PNG cards at build time
- Plain CSS with custom properties (no UI framework)
- Self-hosted fonts: Archivo (headings and interface), Source Serif 4 (reading and lead copy) and JetBrains Mono (code), SIL Open Font License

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
| `npm run dev` | Start the Astro dev server with hot reload (search index is not built in dev) |
| `npm run build` | Build the static site into `dist/` (drafts excluded), then build the Pagefind index |
| `npm run preview` | Serve the production build locally without the `vercel.json` headers |
| `npm run preview:headers` | Serve `dist/` on `http://localhost:4322` with the exact headers and CSP from `vercel.json` |
| `npm run check` | Run `astro check` (TypeScript and Astro diagnostics) |
| `npm run new:post -- --title "…"` | Create a new draft blog post file |

To try search, the table of contents and code copy buttons locally, run `npm run build` then `npm run preview:headers` and open `http://localhost:4322/`. Drafts and anything that is not published are not part of the search index.

## Project structure

```text
public/
  cv/                    CV PDFs (add amir-kaabi-cv-en.pdf and amir-kaabi-cv-fr.pdf)
  ctfs/files/<slug>/     Downloadable CTF files for published challenges only
  fonts/                 Self-hosted WOFF2 files and their OFL licence texts
  scripts/
    theme-init.js        Render-blocking bootstrap: sets data-theme, data-js and entrance state before first paint
    site.js              Theme toggle, mobile navigation and code copy buttons (external, defer-loaded)
    search.js            Pagefind search UI for the header dialog and the search pages
    ctfs.js              Category and difficulty filters on the CTF archive (progressive enhancement)
  favicon.svg
scripts/
  new-post.mjs           `npm run new:post` helper
  build-search.mjs       Runs after `astro build` to build the Pagefind index (`postbuild`)
  serve-dist.mjs         Local preview server that applies the `vercel.json` headers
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
vercel.json              Security headers, CSP, cache rules and trailing-slash setting for Vercel
```

## Internationalisation

- English is the default locale and lives at the root (`/`, `/blog/`, `/projects/`, …).
- French lives under `/fr/` (`/fr/`, `/fr/blog/`, `/fr/projects/`, …). URL slugs are identical in both languages; only the content and interface copy change.
- Every page emits `canonical`, `hreflang` (`en`, `fr`, `x-default`) and matching Open Graph locale tags.
- All interface copy lives in `src/i18n/en.ts` and `src/i18n/fr.ts`. `fr.ts` is typed as `Dictionary`, so a missing or renamed French key fails type checking.
- The language switcher links to the equivalent page in the other locale. On a single-language post or challenge, it links to the translated entry if one exists (same `translationKey`) and otherwise to that language's blog or CTF archive index.

## Design

The site follows a "field dossier" direction: paper-and-ink surfaces, an index-style home page, tabular metadata and one signal colour (cobalt ink) with a red stamp reserved for markers.

| Token | Light | Dark |
| --- | --- | --- |
| Background | `#eff0eb` | `#13181b` |
| Surface | `#f8f8f4` | `#1a2125` |
| Text | `#15191b` | `#e9e9e1` |
| Muted | `#545e5a` | `#9da7a3` |
| Accent | `#1c3fa8` | `#8cb0ff` |
| Stamp | `#b23a1e` | `#ff8766` |

- **Display and interface:** Archivo (variable, width 62–125%, weight 100–900).
- **Reading:** Source Serif 4 (variable, optical size 8–60, roman and italic).
- **Code:** JetBrains Mono (variable).
- All fonts are self-hosted WOFF2 files in `public/fonts/` with their OFL licence texts. Open Graph cards use TTF cuts from `src/assets/og/`.
- Open Graph cards and the favicon use the same paper, ink and cobalt palette.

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
- `SITE_URL`: used for canonical URLs, hreflang, the sitemap, RSS and Open Graph image URLs. It is set to the production URL `https://amir-kaabi.vercel.app`; update it if a custom domain is added later.

## RSS, sitemap, robots.txt and Open Graph images

- `/rss.xml` lists published English posts; `/fr/rss.xml` lists published French posts. Each page also advertises its feed through `<link rel="alternate" type="application/rss+xml">`.
- `/sitemap-index.xml` and `/sitemap-0.xml` are generated by `@astrojs/sitemap`, include the `hreflang` alternates and exclude the 404 and search pages. Drafts and unpublished challenges are never built, so they never appear in the sitemap.
- `/robots.txt` is generated from `SITE_URL` and points to the sitemap.
- Open Graph cards are 1200×630 PNGs rendered at build time from `src/lib/og.ts` with the self-hosted TTF files in `src/assets/og/`:
  - `/og/default-en.png` and `/og/default-fr.png` for the home page and section pages;
  - `/og/posts/<lang>/<slug>.png` for each published post;
  - `/og/ctfs/<lang>/<slug>.png` for each published challenge.

  Every page sets `og:title`, `og:description`, `og:image`, `og:image:alt`, `og:locale`, `og:locale:alternate` and the matching Twitter card tags.

## Search

Search is powered by [Pagefind](https://pagefind.app), which indexes the built site and generates a static index in `dist/pagefind/`. `npm run build` runs `astro build` and then `scripts/build-search.mjs` automatically as the `postbuild` step, so Vercel builds the index on every deploy with no extra configuration.

- **What is indexed.** Only pages that contain a `data-pagefind-body` element are indexed: published blog posts and published challenge pages. Drafts and unpublished challenges are never built, so they never enter the index. The table of contents, pager, metadata rows and back links are excluded with `data-pagefind-ignore`. If no post or challenge is published yet, the post-build script skips Pagefind and writes `dist/search-index.json` with `"available": false`. The client reads that manifest before importing Pagefind and shows its "search is unavailable" notice, so an empty site never requests a missing module or logs a 404. When content is published the manifest is written with `"available": true`.
- **Languages.** Pagefind detects the page language from `<html lang>` and searches only that language's index. Pages under `/fr/` search French content; English pages search English content. The search pages follow the same rule (`/search/` searches English, `/fr/search/` searches French) and are excluded from the sitemap.
- **Header dialog.** The magnifier button in the header opens a native `<dialog>` with an input and live results. Press `/` or `Ctrl+K` (`Cmd+K` on macOS) anywhere outside a text field to open it; `Escape`, the close button or a click outside closes it and returns focus to the trigger. The dialog shows the first six results and a "See all results" link to the search page.
- **Search page.** `/search/` (English) and `/fr/search/` (French) show up to 20 results, keep `?q=` in sync with the input so a search can be shared or reloaded, and show the result count in a polite live region.
- **Custom UI.** The interface is rendered by `public/scripts/search.js` using the Pagefind JavaScript API (`/pagefind/pagefind.js`), not the default Pagefind UI, so every label comes from the dictionary, the markup matches the rest of the site and no inline styles are needed.
- **Local testing.** `npm run dev` does not generate the Pagefind index, so search reports that it is unavailable there. Use `npm run build` followed by `npm run preview:headers` to test search, the table of contents and the code copy buttons with the real CSP applied.

### Table of contents and code copy

- Post pages show a "On this page" / "Sur cette page" list built from the post's `h2` and `h3` headings: a sticky column on screens 1024px and wider, and a collapsible block above the article on smaller screens.
- Every fenced code block gets a "Copy" / "Copier" button added by `public/scripts/site.js`. It uses the Clipboard API and falls back to `execCommand('copy')` when needed, then changes to "Copied" / "Copié" for two seconds. Syntax highlighting is Prism with class-only tokens styled in `global.css` for both themes.

## Motion and navigation feedback

All motion is short, functional and disabled or reduced when the visitor prefers reduced motion.

- **First visit and reloads.** `public/scripts/theme-init.js` adds `data-enter` to `<html>` when a page is loaded directly, and CSS slides `main` up by 6px over 280ms. This is transform-only so it never delays Largest Contentful Paint. Internal navigations skip this entrance because the view transition handles them instead.
- **Page-to-page navigation.** `@view-transition { navigation: auto; }` in `global.css` enables cross-document view transitions where the browser supports them (Chrome, Edge, Safari): the outgoing page fades and lifts slightly, the incoming page fades in from 8px below, and the header keeps a stable `view-transition-name` so it does not flicker while tabs/pages change. Browsers without support fall back to an instant navigation with no JavaScript.
- **Loading bar.** A 2px accent progress bar (`.route-progress`, `aria-hidden`) sits at the top of the viewport. `initPageTransitions()` in `site.js` starts it on same-origin link clicks and GET form submissions (skipping hash links, downloads, `target="_blank"`, external links, modifier-key clicks and static file downloads), and stores a timestamp in `sessionStorage`. The next page plays a short completion animation from that timestamp; `pageshow` clears it when a page is restored from the back/forward cache.
- **Returning to the browser tab.** When the tab becomes visible again after at least 600ms away, `main` plays a 240ms opacity/3px lift with the Web Animations API, unless reduced motion is enabled.
- **Search results** animate in with a 200ms rise and a 25ms stagger per item (up to six items).
- **Reduced motion.** Under `prefers-reduced-motion: reduce`, view transitions, the page entrance, search result animations and the tab-return animation are turned off; the loading bar becomes a static bar without animation. No inline scripts or styles are involved.

## Security posture

- No inline scripts, no inline styles and no inline style attributes in the built HTML; CSS is emitted as a single external stylesheet and all scripts are external files under `/scripts/`.
- Prism is used for syntax highlighting, which emits class names instead of inline styles, so the Content Security Policy can stay at `style-src 'self'`.
- Scripts and fonts are self-hosted. Search is the only runtime dependency and it is served from the same origin.
- `vercel.json` applies these headers to every response:
  - `Content-Security-Policy`: `default-src 'self'; script-src 'self' 'wasm-unsafe-eval'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; worker-src 'self' blob:; frame-src 'self'; object-src 'self'; base-uri 'self'; form-action 'self'; frame-ancestors 'self'; upgrade-insecure-requests`
  - `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()`
  - `Cross-Origin-Opener-Policy: same-origin`, `Cross-Origin-Resource-Policy: same-origin`
  - `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`
  - Long-lived immutable caching for `/fonts/`, revalidation for `/scripts/`, `/pagefind/`, `/og/` and `/cv/`, and `no-store` for the tiny `/search-index.json` manifest.
- Why the CSP looks like this: Pagefind compiles its WebAssembly index (`'wasm-unsafe-eval'` in `script-src`) and runs its worker from a blob URL (`blob:` in `worker-src`), while reading index files from the same origin (`connect-src 'self'`). The CV viewer embeds a same-origin PDF (`frame-src 'self'`), so framing is limited to the same origin (`frame-ancestors 'self'` and `X-Frame-Options: SAMEORIGIN`) rather than blocked for our own pages too.
- `vercel.json` also sets `"trailingSlash": true` so Vercel redirects `/about` to `/about/`, matching the canonical URLs, sitemap and hreflang links.
- `npm run preview:headers` serves `dist/` on `http://localhost:4322` with the same headers and CSP read directly from `vercel.json`, so header behaviour can be checked locally. The HSTS and `upgrade-insecure-requests` directives only take effect over HTTPS in production; on localhost they are ignored by browsers or can be stripped for local checks.
- Challenge files and drafts: see the publication safeguard above.
- Secrets are never committed; `.env` and `.env.*` are ignored (`.env.example` is the only exception).

## Quality checks

Phase 3 was verified on the built site served through `npm run preview:headers` (with the `vercel.json` CSP applied). The draft samples were temporarily published for the interactive checks because the production build intentionally contains no posts or challenges yet; they were restored to `draft: true` afterwards.

- `npm run check`: 0 errors, 0 warnings, 0 hints.
- Lighthouse (mobile emulation at 360px, simulated throttling) on the English home, blog, post, CTF archive, CTF detail, about and search pages and the French home and post pages: 100 for Performance, Accessibility, Best Practices and SEO on every page.
- axe-core (WCAG 2.0/2.1/2.2 A and AA, plus best practices) on 20 English and French pages in dark and light themes, with the search dialog open and the mobile navigation open: 0 violations.
- Playwright at 1440px and 360px in both themes: header dialog and search pages (per-language results, counts, empty and unavailable states, `?q=` sync), keyboard flow (skip link, `/` and `Ctrl+K` shortcuts, `Escape` closes the dialog and returns focus), theme choice persistence, table of contents links, copy button and clipboard content, CTF filters and spoilers, mobile navigation, no horizontal overflow on any page, and no console errors or CSP violations.
- Motion checks (Playwright): initial `page-enter` on direct visits and reloads, no entrance stacking on internal navigation, loading bar `is-loading` → `is-done` states and clearing, cross-document `pagereveal` view transition firing on internal links, loading bar not starting on skip links, external links or PDFs, search result animation, tab-return animation after simulated visibility change, mobile 360px bar/overflow, reduced-motion fallbacks (animations off, static bar), and no console errors.
- Production build with every sample still a draft: 17 pages, no `pagefind/` directory, `search-index.json` set to unavailable, no sample text in `dist/`, and no inline scripts or inline styles.
- Live checks on https://amir-kaabi.vercel.app (only drafts exist, so no content pages are published):
  - Lighthouse mobile at 360px on the home, blog, CTF archive, projects, about, CV and search pages in English and the home, about and search pages in French: 100 for Performance, Accessibility, Best Practices and SEO on every page.
  - Playwright at 1440px dark and 360px light: security headers, HSTS, CSP, self-hosted fonts, external-only styles, dark-first theme from the system, theme toggle persistence across reloads, EN/FR switching, search dialog and unavailable state, 404 status and `noindex` in both languages, RSS, sitemap, robots.txt, OG image, no horizontal overflow on mobile and no unexpected console or network errors.
  - `curl` checks: all public routes and assets return 200, `/about` redirects with 308 to `/about/`, `/pagefind/pagefind.js` is not requested while the index is empty, and cache headers match `vercel.json`.

## Deployment

- Live site: **https://amir-kaabi.vercel.app/**
- GitHub repository: **https://github.com/LKaaby/amir-kaabi** (public, `main` branch)
- Vercel project: `lkaaby/amir-kaabi` (Hobby plan), configured as a static Astro project with build command `npm run build` (which also runs `postbuild`), install command `npm install` and output directory `dist`.
- The project is connected to the GitHub repository, with `main` as the production branch: every push to `main` triggers a new production deployment automatically. Pull requests and other branches get preview deployments.
- Manual deploy fallback from WSL: `npx vercel deploy --prod --yes` (Vercel CLI login is stored outside the repository in `~/.local/share/com.vercel.cli`). Never commit `.vercel/` or Vercel tokens; both are git-ignored.
- If the project is ever renamed or moved to a custom domain, update `SITE_URL` in `src/data/site.ts` and push so canonical URLs, hreflang, the sitemap, RSS and OG images use the new origin.

## Planned features not included yet

The following were intentionally left out of the current scope and are listed here as future options:

- Comments (for example giscus, which needs a public GitHub repository and a CSP update for `giscus.app`).
- Privacy-friendly analytics (for example Vercel Web Analytics or Plausible, with a CSP update for the chosen provider).
- A contact form (needs a form backend or serverless function and spam protection; the current site has no server runtime).
