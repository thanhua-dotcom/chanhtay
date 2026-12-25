import { getCollection } from 'astro:content';
import { moiNhat, tatCa } from '../lib/bai-viet';
import { sitemap } from '../lib/sitemap';
import duAn from '../data/du-an.json';
export async function GET() {
  const ds = await tatCa();
  return sitemap([
    { loc: '/', lastmod: moiNhat(ds), anh: ds.slice(0, 4).map((b) => b.data.cover) },
    ...(await getCollection('trang')).map((t) => ({ loc: `/${t.id}/`, lastmod: t.data.updated ?? t.data.date })),
    { loc: '/du-an/', anh: duAn.map((d) => d.anh) },
  ]);
}
