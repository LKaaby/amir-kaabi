import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { SITE, SITE_URL } from '../data/site';
import { getDictionary } from '../i18n';
import { getPosts, postPath } from '../lib/content';

export const GET: APIRoute = async (context) => {
  const t = getDictionary('en');
  const posts = (await getPosts()).filter((post) => post.data.lang === 'en');

  return rss({
    title: t.rss.title,
    description: t.pages.blog.metaDescription,
    site: context.site ?? SITE_URL,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.description,
      link: postPath(post),
      categories: post.data.tags,
    })),
    customData: `<language>en</language><copyright>${SITE.name}</copyright>`,
  });
};
