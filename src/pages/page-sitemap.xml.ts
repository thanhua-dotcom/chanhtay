import { getCollection } from 'astro:content';
import { sitemap } from '../lib/sitemap';
import duAn from '../data/du-an.json';
export async function GET() {
  return sitemap([
    ...(await getCollection('trang')).map((t) => ({ loc: `/${t.id}/`, lastmod: t.data.updated ?? t.data.date })),
    { loc: '/du-an/', anh: duAn.map((d) => d.anh) },
  ]);
}
