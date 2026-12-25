import { link, tatCa } from '../lib/bai-viet';
export const GET = async () => Response.json((await tatCa()).map((b) => ({ t: b.data.title, u: link(b), m: b.data.description })));
