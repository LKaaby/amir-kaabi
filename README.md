# Amir Kaabi — Portfolio, Blog and CTF Archive

Source code for the bilingual (English / French) portfolio, blog and CTF archive of Amir Kaabi, security engineer, CTF author and freelance software engineer in Tunis, Tunisia.

The site is fully static: Astro renders every page at build time and the output in `dist/` can be hosted on any static host. The production deployment target is Vercel on the free `*.vercel.app` domain.

## Status

This repository is under active construction.

- Phase 1 (foundation and shell): complete.
- Phase 2 (content collections, pages, RSS, OG images): in progress.
- Phase 3 (search, security headers, QA, Lighthouse): pending.
- Phase 4 (GitHub and Vercel deployment): pending.

The site currently builds with placeholder empty states and stub sub-pages. Sample content and full page implementations arrive in Phase 2.

## Stack

- [Astro](https://astro.build) 7 with TypeScript in strict mode (`astro/tsconfigs/strict` + `noUncheckedIndexedAccess`)
- MDX support through `@astrojs/mdx`
- `@astrojs/sitemap` for the sitemap and `@astrojs/rss` for feeds
- [Pagefind](https://pagefind.app) for static site search
- `sharp` for Open Graph image generation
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

The dev server listens on `http://localhost:4321`.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Astro dev server with hot reload |
| `npm run build` | Build the static site into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run check` | Run `astro check` (TypeScript and Astro diagnostics) |

## Project structure

```text
public/
  fonts/                 Self-hosted WOFF2 files and their OFL licence texts
  scripts/
    theme-init.js        Render-blocking bootstrap: sets data-theme and data-js before first paint
    site.js              Theme toggle and mobile navigation (external, defer-loaded)
  favicon.svg
src/
  components/            Header, Footer, ThemeToggle, LanguageSwitcher, SectionIntro, EmptyState, PageHeader
  data/site.ts           Site URL, name, location and social links (single source of truth)
  i18n/
    config.ts            Locale constants, path helpers, hreflang alternates
    en.ts                English dictionary (source of truth for the dictionary shape)
    fr.ts                French dictionary (typed against the English shape)
    index.ts             Dictionary lookup
  layouts/BaseLayout.astro   Document head, meta, hreflang, Open Graph, header, footer
  pages/                 Thin route files for English routes and /fr/ French routes
  styles/global.css      Design tokens, themes, fonts and component styles
  views/                 Shared page views rendered by the route files
astro.config.ts          Astro configuration (site URL, i18n, MDX, sitemap, Prism)
```

## Internationalisation

- English is the default locale and lives at the root (`/`, `/blog/`, `/projects/`, ...).
- French lives under `/fr/` (`/fr/`, `/fr/blog/`, `/fr/projects/`, ...). URL slugs are identical in both languages; only the content and interface copy change.
- Every page emits `canonical`, `hreflang` (`en`, `fr`, `x-default`) and matching Open Graph locale tags.
- All interface copy lives in `src/i18n/en.ts` and `src/i18n/fr.ts`. `fr.ts` is typed as `Dictionary`, so a missing or renamed French key fails type checking.
- The language switcher links to the equivalent page in the other locale.

## Theming

- The first visit follows the operating system preference (`prefers-color-scheme`).
- An explicit choice with the header toggle is stored in `localStorage` under `theme` and restored on later visits.
- `public/scripts/theme-init.js` runs render-blocking in `<head>` and sets `data-theme` before the first paint, so there is no flash of the wrong theme.
- Without JavaScript the CSS still follows the system preference through `@media (prefers-color-scheme: light)`.
- Light and dark palettes are verified against WCAG AA contrast for text, links, controls and borders.

## Security posture

- No inline scripts, no inline styles and no inline style attributes in the built HTML; this keeps the planned Content Security Policy strict (`script-src 'self'`, `style-src 'self'`).
- Scripts and fonts are self-hosted.
- Secrets are never committed; `.env` and `.env.*` are ignored (`.env.example` is the only exception).
- Security headers and CSP are configured in `vercel.json` in Phase 3.

## Content and configuration

Content authoring, search, deployment and maintenance instructions are completed in later phases:

- Adding a blog post, a CTF write-up and a project: Phase 2.
- Updating the CV PDFs: Phase 2.
- Search behaviour and security headers: Phase 3.
- GitHub repository, Vercel import and custom domain notes: Phase 4.

## Planned features not included yet

The following were intentionally left out of the current scope and are listed here as future options:

- Comments (for example giscus, which needs a public GitHub repository and a CSP update for `giscus.app`).
- Privacy-friendly analytics (for example Vercel Web Analytics or Plausible, with a CSP update for the chosen provider).
- A contact form (needs a form backend or serverless function and spam protection; the current site has no server runtime).
