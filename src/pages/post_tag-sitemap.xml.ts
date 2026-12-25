import { moiNhat, tatCa } from '../lib/bai-viet';
import { sitemap } from '../lib/sitemap';
import { TAGS } from '../lib/site';
export async function GET() {
  const ds = await tatCa();
  return sitemap(Object.keys(TAGS).map((t) => ({ loc: `/tag/${t}/`, lastmod: moiNhat(ds.filter((b) => b.data.tags.includes(t))) })));
}
