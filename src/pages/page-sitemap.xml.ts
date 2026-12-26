import { sitemap, urlTrang } from '../lib/sitemap';
export const GET = async () => sitemap(await urlTrang());
