import { getCollection } from 'astro:content';
import { moiNhat, tatCa } from '../lib/bai-viet';
import { sitemap } from '../lib/sitemap';
import duAn from '../data/du-an.json';
export async function GET() {
  return sitemap([
    { loc: '/', lastmod: moiNhat(await tatCa()) },
    ...(await getCollection('trang')).map((t) => ({ loc: `/${t.id}/`, lastmod: t.data.updated ?? t.data.date })),
    { loc: '/du-an/', anh: duAn.map((d) => d.anh) },
  ]);
}
