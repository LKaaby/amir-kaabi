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
        .readFile(path.join(dir, 'Archivo-SemiBold.ttf'))
        .then((data) => ({ name: 'Archivo', data, weight: 600 as const, style: 'normal' as const })),
      fs
        .readFile(path.join(dir, 'SourceSerif4-Regular.ttf'))
        .then((data) => ({
          name: 'Source Serif 4',
          data,
          weight: 400 as const,
          style: 'normal' as const,
        })),
      fs
        .readFile(path.join(dir, 'SourceSerif4-SemiBold.ttf'))
        .then((data) => ({
          name: 'Source Serif 4',
          data,
          weight: 600 as const,
          style: 'normal' as const,
        })),
    ]);
  }
  return cachedFonts;
}

function titleSize(title: string): number {
  if (title.length <= 26) return 86;
  if (title.length <= 44) return 70;
  if (title.length <= 70) return 58;
  return 48;
}

/** Renders a 1200x630 PNG Open Graph card using the site's paper-and-ink palette. */
export async function renderOg(content: OgContent): Promise<Buffer> {
  const frame = h(
    'div',
    {
      width: 1200,
      height: 630,
      display: 'flex',
      flexDirection: 'column',
      position: 'relative',
      backgroundColor: '#EFF0EB',
      color: '#15191B',
      fontFamily: 'Archivo',
    },
    [
      h('div', {
        position: 'absolute',
        top: 0,
        left: 0,
        width: 1200,
        height: 10,
        backgroundColor: '#1C3FA8',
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
                fontFamily: 'Archivo',
                fontWeight: 600,
                fontSize: 22,
                letterSpacing: 2.5,
                textTransform: 'uppercase',
                color: '#1C3FA8',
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
                backgroundColor: '#15191B',
                color: '#EFF0EB',
                borderRadius: 2,
                fontFamily: 'Archivo',
                fontWeight: 600,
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
                fontFamily: 'Source Serif 4',
                fontWeight: 600,
                fontSize: titleSize(content.title),
                lineHeight: 1.1,
                letterSpacing: -1,
                color: '#15191B',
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
              borderTop: '1px solid #C7CCC3',
              paddingTop: 26,
            },
            [
              h(
                'div',
                {
                  fontFamily: 'Source Serif 4',
                  fontWeight: 400,
                  fontSize: 24,
                  color: '#545E5A',
                },
                content.footerLeft,
              ),
              h(
                'div',
                {
                  fontFamily: 'Archivo',
                  fontWeight: 600,
                  fontSize: 20,
                  letterSpacing: 0.5,
                  color: '#1C3FA8',
                },
                content.footerRight,
              ),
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
