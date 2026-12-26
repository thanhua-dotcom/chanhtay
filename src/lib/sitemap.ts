import { getCollection } from 'astro:content';
import duAn from '../data/du-an.json';
import { capNhat, link, moiNhat, tatCa } from './bai-viet';
import { iso, TAGS, tuyetDoi } from './site';

export interface Url { loc: string; lastmod?: Date; anh?: string[] }
const an = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const DAU = '<?xml version="1.0" encoding="UTF-8"?><?xml-stylesheet type="text/xsl" href="//chanhtay.top/main-sitemap.xsl"?>\n';
const traLoi = (s: string) => new Response(s, { headers: { 'Content-Type': 'application/xml; charset=UTF-8' } });

export const sitemap = (ds: Url[]) =>
  traLoi(`${DAU}<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${ds.map((u) => `\t<url>
\t\t<loc>${an(tuyetDoi(u.loc))}</loc>${u.lastmod ? `\n\t\t<lastmod>${iso(u.lastmod)}</lastmod>` : ''}${(u.anh ?? []).map((a) => `\n\t\t<image:image>\n\t\t\t<image:loc>${an(tuyetDoi(a))}</image:loc>\n\t\t</image:image>`).join('')}
\t</url>`).join('\n')}
</urlset>
`);

export const urlBai = async (): Promise<Url[]> =>
  (await tatCa()).map((b) => ({
    loc: link(b),
    lastmod: capNhat(b),
    anh: [...new Set([b.data.cover, ...[...b.rendered!.html.matchAll(/<img [^>]*src="([^"]+)"/g)].map((m) => m[1])])],
  }));

export const urlTrang = async (): Promise<Url[]> => [
  { loc: '/', lastmod: moiNhat(await tatCa()) },
  ...(await getCollection('trang')).map((t) => ({ loc: `/${t.id}/`, lastmod: t.data.updated ?? t.data.date })),
  { loc: '/du-an/', anh: duAn.map((d) => d.anh) },
];

export const urlChuDe = async (): Promise<Url[]> => {
  const ds = await tatCa();
  return Object.keys(TAGS).map((t) => ({ loc: `/tag/${t}/`, lastmod: moiNhat(ds.filter((b) => b.data.tags.includes(t))) }));
};

export const urlTacGia = async (): Promise<Url[]> => [{ loc: '/author/admin/', lastmod: moiNhat(await tatCa()) }];
