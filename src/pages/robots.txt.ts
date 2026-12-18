import type { APIRoute } from 'astro';
import { SITE_URL } from '../data/site';

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL(SITE_URL);
  const sitemap = new URL('sitemap-index.xml', base).href;
  const body = ['User-agent: *', 'Allow: /', '', `Sitemap: ${sitemap}`, ''].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
