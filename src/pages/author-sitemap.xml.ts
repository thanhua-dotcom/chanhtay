import { sitemap, urlTacGia } from '../lib/sitemap';
export const GET = async () => sitemap(await urlTacGia());
