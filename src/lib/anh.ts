import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { basename, dirname, extname, join } from 'node:path';
import { imageMetadata } from 'astro/assets/utils';

const PUBLIC = join(process.cwd(), 'public');
const nho = new Map<string, Promise<ThongTinAnh>>();
export interface ThongTinAnh { src: string; width: number; height: number; type: string; srcset?: string }

/** Kích thước ảnh trong public/ và các bản nhỏ cùng tỉ lệ (ten-768x500.webp). Thiếu ảnh thì dừng build. */
export function anh(src: string): Promise<ThongTinAnh> {
  let kq = nho.get(src);
  if (!kq) nho.set(src, (kq = doc(src)));
  return kq;
}

async function doc(src: string): Promise<ThongTinAnh> {
  const file = join(PUBLIC, decodeURI(src));
  if (!existsSync(file)) throw new Error(`Không tìm thấy ảnh public${src}`);
  const { width, height, format } = await imageMetadata(readFileSync(file), file);
  const duoi = extname(file);
  const goc = basename(file, duoi).replace(/-\d+x\d+$/, '');
  const thuMuc = dirname(src);
  const ban = new Map<number, string>([[width, src]]);
  for (const f of readdirSync(dirname(file))) {
    if (!f.startsWith(`${goc}-`) || !f.endsWith(duoi)) continue;
    const m = f.slice(goc.length, -duoi.length).match(/^-(\d+)x(\d+)$/);
    if (!m) continue;
    const [w, h] = [Number(m[1]), Number(m[2])];
    if (w < width && Math.abs(w / h - width / height) < 0.02) ban.set(w, `${thuMuc}/${f}`);
  }
  const srcset = [...ban].sort((a, b) => a[0] - b[0]).map(([w, u]) => `${encodeURI(decodeURI(u))} ${w}w`).join(', ');
  return { src, width, height, type: `image/${format === 'jpg' ? 'jpeg' : format}`, srcset: ban.size > 1 ? srcset : undefined };
}
