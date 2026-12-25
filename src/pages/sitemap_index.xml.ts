import { getCollection } from 'astro:content';
import { moiNhat, tatCa } from '../lib/bai-viet';
import { sitemapIndex } from '../lib/sitemap';
export async function GET() {
  const bai = moiNhat(await tatCa());
  const trang = new Date(Math.max(+bai, ...(await getCollection('trang')).map((t) => +(t.data.updated ?? t.data.date))));
  return sitemapIndex([
    { loc: '/post-sitemap.xml', lastmod: bai },
    { loc: '/page-sitemap.xml', lastmod: trang },
    { loc: '/post_tag-sitemap.xml', lastmod: bai },
    { loc: '/author-sitemap.xml', lastmod: bai },
  ]);
}
