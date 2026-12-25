import { moiNhat, tatCa } from '../lib/bai-viet';
import { sitemap } from '../lib/sitemap';
export const GET = async () => sitemap([{ loc: '/author/admin/', lastmod: moiNhat(await tatCa()) }]);
