import type { APIRoute, GetStaticPaths } from 'astro';
import { SITE } from '../../data/site';
import { getDictionary, LOCALES, type Locale } from '../../i18n';
import {
  entrySlug,
  formatDate,
  getCtfs,
  getPosts,
  type CtfEntry,
  type PostEntry,
} from '../../lib/content';
import { renderOg } from '../../lib/og';

type OgProps =
  | { kind: 'default'; lang: Locale }
  | { kind: 'post'; entry: PostEntry }
  | { kind: 'ctf'; entry: CtfEntry };

export const getStaticPaths: GetStaticPaths = async () => {
  const paths: Array<{ params: { slug: string }; props: OgProps }> = [];

  for (const lang of LOCALES) {
    paths.push({ params: { slug: `default-${lang}` }, props: { kind: 'default', lang } });
  }

  for (const post of await getPosts()) {
    paths.push({
      params: { slug: `posts/${post.data.lang}/${entrySlug(post)}` },
      props: { kind: 'post', entry: post },
    });
  }

  for (const ctf of await getCtfs()) {
    paths.push({
      params: { slug: `ctfs/${ctf.data.lang}/${entrySlug(ctf)}` },
      props: { kind: 'ctf', entry: ctf },
    });
  }

  return paths;
};

const host = new URL(SITE.url).host;

export const GET: APIRoute = async ({ props }) => {
  const data = props as OgProps;
  let content;

  if (data.kind === 'default') {
    const t = getDictionary(data.lang);
    content = {
      eyebrow: data.lang === 'fr' ? 'Portfolio, blog et archive CTF' : 'Portfolio, blog and CTF archive',
      title: t.site.role,
      footerLeft: t.site.location,
      footerRight: host,
    };
  } else if (data.kind === 'post') {
    const t = getDictionary(data.entry.data.lang);
    content = {
      eyebrow: `${t.nav.blog} / ${formatDate(data.entry.data.pubDate, data.entry.data.lang)}`,
      title: data.entry.data.title,
      footerLeft: t.site.name,
      footerRight: host,
    };
  } else {
    const t = getDictionary(data.entry.data.lang);
    content = {
      eyebrow: `${t.nav.ctfs} / ${t.ctfs.categories[data.entry.data.category]} / ${t.ctfs.difficulties[data.entry.data.difficulty]}`,
      title: data.entry.data.title,
      footerLeft: `${t.ctfs.eventLabel} / ${data.entry.data.event}`,
      footerRight: host,
    };
  }

  const png = await renderOg(content);
  return new Response(new Uint8Array(png), {
    headers: { 'Content-Type': 'image/png' },
  });
};
