// Kiểm tra dist/ sau khi build: link cũ còn sống, link nội bộ và ảnh không hỏng, mỗi trang đủ thẻ SEO.
// Chạy: npm run build && npm test
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const DIST = 'dist';
const SITE = 'https://chanhtay.top';
const loi = [];
const doc = (f) => readFileSync(f, 'utf8');

const luat = doc(join(DIST, '_redirects')).split('\n').map((d) => d.trim()).filter((d) => d && !d.startsWith('#')).map((d) => {
  const [tu, den] = d.split(/\s+/);
  const mau = tu.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace('*', '(?<splat>.*)').replace(/:(\w+)/g, '(?<$1>[^/]+)');
  return { tu, re: new RegExp(`^${mau}$`), den };
});
const file = (p) => {
  const f = join(DIST, decodeURIComponent(p));
  return p.endsWith('/') ? join(f, 'index.html') : f;
};
/** Trả về đường dẫn cuối cùng nếu tồn tại, ngược lại undefined. */
function toi(p, lan = 0) {
  const l = luat.map((x) => [x, p.match(x.re)]).find(([, m]) => m);
  if (l && lan < 5) {
    const den = l[0].den.replace(/:(\w+)/g, (_, k) => l[1].groups[k]);
    return /^https?:/.test(den) ? den : toi(den, lan + 1);
  }
  const f = file(p);
  return existsSync(f) && statSync(f).isFile() ? p : undefined;
}

// 1. Link cũ
const cu = doc('scripts/link-cu.csv').trim().split(/\r?\n/).slice(1).map((d) => d.split(','));
// Ảnh của bài hướng dẫn landing page đã gỡ: site WordPress cũng không còn các file này
const DA_MAT = /^\/content\/images\/2026\/08\//;
for (const [tu, den] of cu) {
  if (DA_MAT.test(tu)) continue;
  const kq = toi(tu);
  if (!kq) loi.push(`Link cũ hỏng: ${tu}`);
  else if (kq !== den && toi(den) !== kq) loi.push(`Link cũ ${tu} tới ${kq}, cần tới ${den}`);
}

// Nguồn chuyển hướng có "/" ở cuối thì dạng không "/" cũng phải chạy (trang thật đã được Cloudflare tự thêm "/")
for (const { tu } of luat) {
  if (tu === '/' || !tu.endsWith('/')) continue;
  const co = tu.replace(/:\w+/g, '2'), khong = co.slice(0, -1);
  const laTrang = existsSync(join(DIST, khong, 'index.html'));
  if (!laTrang && (!toi(khong) || toi(khong) !== toi(co))) loi.push(`Chuyển hướng thiếu dạng không có "/": ${khong}`);
}

// 2. Từng trang
const html = readdirSync(DIST, { recursive: true }).filter((f) => f.endsWith('.html') && !f.startsWith('feed')).map((f) => join(DIST, f));
const neo = new Map(html.map((f) => [f, new Set([...doc(f).matchAll(/ id="([^"]*)"/g)].map((m) => m[1]))]));
const tieuDe = new Map();
let soLink = 0;
for (const f of html) {
  const ten = relative(DIST, f), s = doc(f);
  const an = /name="robots" content="noindex/.test(s);
  for (const [nhan, re] of [['title', /<title>[^<]+<\/title>/], ['mô tả', /name="description" content="[^"]+"/], ['og:image', /property="og:image" content="https:/], ['GA4', /G-7KB38FY5CF/]])
    if (!re.test(s)) loi.push(`${ten}: thiếu ${nhan}`);
  if ((s.match(/<h1[\s>]/g) ?? []).length !== 1) loi.push(`${ten}: phải có đúng một h1`);
  if (!an) {
    const t = s.match(/<title>([^<]+)/)?.[1];
    if (tieuDe.has(t)) loi.push(`${ten}: trùng title với ${tieuDe.get(t)}`);
    tieuDe.set(t, ten);
    const dung = `${SITE}/${ten.replace(/index\.html$/, '')}`;
    if (!s.includes(`rel="canonical" href="${dung}"`)) loi.push(`${ten}: canonical sai`);
  }
  for (const m of s.matchAll(/ (?:href|src|content)="([^"]+)"/g)) {
    const u = m[1].replace(/&amp;/g, '&');
    const p = u.startsWith(SITE) ? u.slice(SITE.length) || '/' : u;
    if (!/^[/#]/.test(p) || p.startsWith('//') || m[0].startsWith(' content="#')) continue;
    soLink++;
    const [duong, dau] = p.split('#');
    const sach = duong.split('?')[0];
    if (sach && !toi(sach)) { loi.push(`${ten}: link hỏng ${u}`); continue; }
    const dich = sach ? file(toi(sach)) : f;
    if (dau && neo.has(dich) && !neo.get(dich).has(dau) && !neo.get(dich).has(decodeURIComponent(dau))) loi.push(`${ten}: không có mục #${dau}`);
  }
  for (const [the, u] of s.matchAll(/<a [^>]*?href="([^"]+)"[^>]*>/g)) {
    const ngoai = /^https?:/.test(u) && !u.startsWith(SITE), rel = the.match(/ rel="([^"]*)"/)?.[1].split(' ') ?? [];
    if (ngoai !== the.includes('target="_blank"')) loi.push(`${ten}: ${ngoai ? 'link ngoài phải' : 'link trong site không được'} mở tab mới: ${u}`);
    if (ngoai && !rel.includes('noopener')) loi.push(`${ten}: link ngoài thiếu noopener: ${u}`);
    if (ngoai && /^https?:\/\/([\w-]+\.)*shopee\./.test(u) !== rel.includes('sponsored')) loi.push(`${ten}: sponsored sai chỗ: ${u}`);
  }
  for (const m of s.matchAll(/srcset="([^"]+)"/g)) for (const a of m[1].split(', ')) if (!toi(a.split(' ')[0])) loi.push(`${ten}: ảnh hỏng ${a}`);
}

// 3. Sitemap
for (const f of readdirSync(DIST).filter((x) => /sitemap.*\.xml$/.test(x)))
  for (const m of doc(join(DIST, f)).matchAll(/<(?:image:)?loc>([^<]+)</g)) if (!toi(m[1].replace(SITE, ''))) loi.push(`${f}: link hỏng ${m[1]}`);
// sitemap_index.xml phải có đủ mọi trang cho Google đọc (trừ trang 2, 3... của danh sách), và không có trang noindex
const soDo = [...doc(join(DIST, 'sitemap_index.xml')).matchAll(/<loc>([^<]+)</g)].map((m) => m[1].replace(SITE, ''));
const choGoogle = html.filter((f) => !/name="robots" content="noindex/.test(doc(f))).map((f) => `/${relative(DIST, f).replace(/index\.html$/, '')}`).filter((p) => !/\/page\/\d+\/$/.test(p));
for (const p of choGoogle) if (!soDo.includes(p)) loi.push(`sitemap_index.xml: thiếu ${p}`);
for (const p of soDo) if (!choGoogle.includes(p)) loi.push(`sitemap_index.xml: thừa ${p}`);
if (new Set(soDo).size !== soDo.length) loi.push('sitemap_index.xml: có link lặp');

console.log(`${cu.length} link cũ, ${html.length} trang, ${soLink} link nội bộ và ảnh, ${soDo.length} trang trong sitemap.`);
if (loi.length) { console.error([...new Set(loi)].join('\n')); process.exit(1); }
console.log('Không có lỗi.');
