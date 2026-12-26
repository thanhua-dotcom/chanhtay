import { capNhat, link, tatCa } from '../lib/bai-viet';
import { sitemap } from '../lib/sitemap';
export async function GET() {
  const ds = await tatCa();
  return sitemap([
    ...ds.map((b) => ({
      loc: link(b),
      lastmod: capNhat(b),
      anh: [...new Set([b.data.cover, ...[...b.rendered!.html.matchAll(/<img [^>]*src="([^"]+)"/g)].map((m) => m[1])])],
    })),
  ]);
}
