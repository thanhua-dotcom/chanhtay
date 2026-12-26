import { sitemap, urlBai } from '../lib/sitemap';
export const GET = async () => sitemap(await urlBai());
