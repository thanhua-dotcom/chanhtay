import { sitemap, urlChuDe } from '../lib/sitemap';
export const GET = async () => sitemap(await urlChuDe());
