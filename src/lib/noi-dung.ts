import { anh } from './anh';
import { tuyetDoi } from './site';

const boThe = (s: string) => s.replace(/<[^>]+>/g, '');
const giaiMa = (s: string) =>
  s.replace(/&#x([\da-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&nbsp;/g, '\u00a0').replace(/&amp;/g, '&');

/** Neo mục lục theo đúng cách Ghost từng tạo, để link cũ có #neo vẫn nhảy đúng chỗ. */
export const neo = (tieuDe: string) =>
  giaiMa(boThe(tieuDe)).trim().toLowerCase()
    .replace(/\s–\s(?=\p{L})/gu, '')
    .replace(/[\u00a0“”‘’…!-,./:-@[-`{-~]/g, '')
    .trim().replace(/\s+/g, '-');

export interface Muc { id: string; html: string }

/** Hoàn thiện HTML từ Markdown: neo tiêu đề, ảnh có chú thích, bảng cuộn ngang, mục lục, link tiếp thị. */
export async function hoanThien(html: string) {
  const daDung = new Map<string, number>();
  const muc: Muc[] = [];
  html = html.replace(/<h([234])(?:\s[^>]*)?>([\s\S]*?)<\/h\1>/g, (_, cap, trong) => {
    const goc = neo(trong) || 'muc';
    const lan = daDung.get(goc) ?? 0;
    daDung.set(goc, lan + 1);
    const id = lan ? `${goc}-${lan}` : goc;
    if (cap === '2') muc.push({ id, html: boThe(trong) });
    return `<h${cap} id="${id}">${trong}</h${cap}>`;
  });

  const manh = html.split(/(<p>\s*<img [^>]*>\s*<\/p>|<img [^>]*>)/);
  html = (await Promise.all(manh.map(async (m) => {
    const the = m.match(/^(?:<p>\s*)?<img ([^>]*)>/)?.[1];
    if (!the) return m;
    const tt = (ten: string) => the.match(new RegExp(`(?:^|\\s)${ten}="([^"]*)"`))?.[1] ?? '';
    const a = await anh(giaiMa(tt('src')));
    const img = `<img src="${a.src}"${a.srcset ? ` srcset="${a.srcset}" sizes="(max-width: 860px) 100vw, 760px"` : ''} width="${a.width}" height="${a.height}" alt="${tt('alt')}" loading="lazy" decoding="async">`;
    const chuThich = tt('title');
    return m.startsWith('<p>') ? `<figure>${img}${chuThich ? `<figcaption>${chuThich}</figcaption>` : ''}</figure>` : img;
  }))).join('');

  html = html
    .replace(/<table>[\s\S]*?<\/table>/g, (t) => `<div class="bg" tabindex="0" role="region" aria-label="Bảng">${t}</div>`)
    .replace(/<a href="(https:\/\/(?:s\.)?shopee\.[^"]+)"/g, '<a href="$1" rel="sponsored nofollow noopener"')
    // Trimto là dự án của chủ site: mở tab mới, dofollow, gắn mã để theo dõi khách từ Chanh Tây
    .replace(/<a href="(https:\/\/trimto\.net\/[^"?#]*)"/g, '<a href="$1?utm_source=chanhtay&amp;utm_medium=referral" target="_blank" rel="noopener"');

  return { html, muc };
}

const DAU_MUC_LUC = '<!-- mục lục -->';
export const TEN_MUC_LUC = 'Trên trang này';

/** Dưới 3 tiêu đề ## thì bài không có mục lục. */
export const coMucLuc = (muc: Muc[]) => muc.length >= 3;
export const dsMucLuc = (muc: Muc[]) => `<ol>${muc.map((m) => `<li><a href="#${m.id}">${m.html}</a></li>`).join('')}</ol>`;

/** Hộp mục lục thu gọn cho màn hình hẹp, đặt ở chỗ đánh dấu trong bài; không đánh dấu thì đặt trước tiêu đề đầu tiên. */
export function chenMucLuc(html: string, muc: Muc[]) {
  if (!coMucLuc(muc)) return html.replace(DAU_MUC_LUC, '');
  const ds = `<details class="tc"><summary>${TEN_MUC_LUC}</summary>${dsMucLuc(muc)}</details>`;
  return html.includes(DAU_MUC_LUC) ? html.replace(DAU_MUC_LUC, () => ds) : html.replace('<h2 ', () => `${ds}<h2 `);
}

/** Bản cho RSS: link và ảnh dùng địa chỉ đầy đủ, không có mục lục. */
export const choFeed = (html: string) =>
  html.replace(DAU_MUC_LUC, '')
    .replace(/ (?:srcset|sizes|loading|decoding|tabindex|role|aria-label)="[^"]*"/g, '')
    .replace(/(href|src)="(\/[^"]*)"/g, (_, t, u) => `${t}="${tuyetDoi(u)}"`);
