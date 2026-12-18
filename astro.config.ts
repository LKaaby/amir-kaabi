import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { SITE_URL } from './src/data/site';

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  build: {
    format: 'directory',
    // Keep every stylesheet external so the CSP can stay at style-src 'self'.
    inlineStylesheets: 'never',
  },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'fr'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    mdx(),
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en', fr: 'fr' },
      },
      filter: (page) => !page.includes('/404') && !/\/search\/?$/.test(page),
    }),
  ],
  markdown: {
    // Prism emits class names instead of inline styles, which keeps style-src 'self' possible.
    syntaxHighlight: 'prism',
  },
});
