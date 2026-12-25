import { iso, tuyetDoi } from './site';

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

export const sitemapIndex = (ds: Url[]) =>
  traLoi(`${DAU}<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ds.map((u) => `\t<sitemap>\n\t\t<loc>${tuyetDoi(u.loc)}</loc>\n\t\t<lastmod>${iso(u.lastmod!)}</lastmod>\n\t</sitemap>`).join('\n')}
</sitemapindex>
`);
