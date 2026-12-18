import fs from 'node:fs/promises';
import path from 'node:path';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';

type Style = Record<string, string | number>;
type Child = OgNode | string | Array<OgNode | string>;

interface OgNode {
  type: string;
  props: {
    style?: Style;
    children?: Child;
  };
}

interface FontSpec {
  name: string;
  data: Buffer;
  weight: 400 | 500 | 600;
  style: 'normal';
}

export interface OgContent {
  eyebrow: string;
  title: string;
  footerLeft: string;
  footerRight: string;
}

function h(type: string, style: Style, children?: Child): OgNode {
  return { type, props: { style, children } };
}

let cachedFonts: Promise<FontSpec[]> | null = null;

function loadFonts(): Promise<FontSpec[]> {
  if (!cachedFonts) {
    const dir = path.join(process.cwd(), 'src', 'assets', 'og');
    cachedFonts = Promise.all([
      fs
        .readFile(path.join(dir, 'IBMPlexSans-Regular.ttf'))
        .then((data) => ({ name: 'IBM Plex Sans', data, weight: 400 as const, style: 'normal' as const })),
      fs
        .readFile(path.join(dir, 'IBMPlexSans-SemiBold.ttf'))
        .then((data) => ({ name: 'IBM Plex Sans', data, weight: 600 as const, style: 'normal' as const })),
      fs
        .readFile(path.join(dir, 'JetBrainsMono-Medium.ttf'))
        .then((data) => ({ name: 'JetBrains Mono', data, weight: 500 as const, style: 'normal' as const })),
    ]);
  }
  return cachedFonts;
}

function titleSize(title: string): number {
  if (title.length <= 26) return 88;
  if (title.length <= 44) return 72;
  if (title.length <= 70) return 60;
  return 50;
}

/** Renders a 1200x630 PNG Open Graph card using the site's dark Signal palette. */
export async function renderOg(content: OgContent): Promise<Buffer> {
  const frame = h(
    'div',
    {
      width: 1200,
      height: 630,
      display: 'flex',
      flexDirection: 'column',
      position: 'relative',
      backgroundColor: '#0B0F0D',
      color: '#E7EEE9',
      fontFamily: 'IBM Plex Sans',
    },
    [
      h('div', {
        position: 'absolute',
        top: 0,
        left: 0,
        width: 1200,
        height: 10,
        backgroundColor: '#3DDC84',
      }),
      h(
        'div',
        {
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          flex: 1,
          padding: '68px 76px 54px 76px',
        },
        [
          h('div', { display: 'flex', alignItems: 'center', justifyContent: 'space-between' }, [
            h(
              'div',
              {
                fontFamily: 'JetBrains Mono',
                fontWeight: 500,
                fontSize: 23,
                letterSpacing: 3,
                textTransform: 'uppercase',
                color: '#3DDC84',
              },
              content.eyebrow,
            ),
            h(
              'div',
              {
                width: 64,
                height: 64,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#3DDC84',
                color: '#05130B',
                borderRadius: 6,
                fontFamily: 'JetBrains Mono',
                fontWeight: 500,
                fontSize: 23,
                letterSpacing: 2,
              },
              'AK',
            ),
          ]),
          h('div', { display: 'flex', flexDirection: 'column', maxWidth: 1020 }, [
            h(
              'div',
              {
                fontFamily: 'IBM Plex Sans',
                fontWeight: 600,
                fontSize: titleSize(content.title),
                lineHeight: 1.1,
                letterSpacing: -1.5,
                color: '#E7EEE9',
                lineClamp: 3,
                textOverflow: 'ellipsis',
              },
              content.title,
            ),
          ]),
          h(
            'div',
            {
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderTop: '1px solid #2A352E',
              paddingTop: 26,
              fontFamily: 'JetBrains Mono',
              fontWeight: 500,
              fontSize: 21,
              letterSpacing: 1.5,
              textTransform: 'uppercase',
            },
            [
              h('div', { color: '#A3B1A8' }, content.footerLeft),
              h('div', { color: '#3DDC84' }, content.footerRight),
            ],
          ),
        ],
      ),
    ],
  );

  const svg = await satori(frame as unknown as Parameters<typeof satori>[0], {
    width: 1200,
    height: 630,
    fonts: await loadFonts(),
  });

  const resvg = new Resvg(svg, {
    fitTo: { mode: 'width', value: 1200 },
    font: { loadSystemFonts: false },
  });
  return resvg.render().asPng();
}
