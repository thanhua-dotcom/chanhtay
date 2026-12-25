import { capNhat, link, moiNhat, tatCa } from '../lib/bai-viet';
import { sitemap } from '../lib/sitemap';
export async function GET() {
  const ds = await tatCa();
  return sitemap([
    { loc: '/bai-viet/', lastmod: moiNhat(ds) },
    ...ds.map((b) => ({
      loc: link(b),
      lastmod: capNhat(b),
      anh: [...new Set([b.data.cover, ...[...b.rendered!.html.matchAll(/<img [^>]*src="([^"]+)"/g)].map((m) => m[1])])],
    })),
  ]);
}
