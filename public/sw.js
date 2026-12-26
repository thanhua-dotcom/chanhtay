// Cho phép cài site như app và đọc lại bài đã mở khi mất mạng.
// Trang: luôn lấy bản mới từ mạng, chỉ dùng bản lưu khi mất mạng.
const TRANG = 'trang-v3', TINH = 'tinh-v1', ANH = 'anh-v1';
const GIOI_HAN = { [TRANG]: 60, [TINH]: 40, [ANH]: 120 };

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(TRANG).then((c) => c.addAll(['/offline/', '/'])).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (!(k in GIOI_HAN)) await caches.delete(k);
    await self.clients.claim();
  })());
});

async function luu(ten, req, res) {
  const c = await caches.open(ten);
  await c.put(req, res);
  const ds = (await c.keys()).filter((r) => new URL(r.url).pathname !== '/offline/');
  await Promise.all(ds.slice(0, Math.max(0, ds.length - GIOI_HAN[ten])).map((r) => c.delete(r)));
}
async function mangTruoc(e) {
  try {
    const res = await fetch(e.request);
    if (res.ok && !res.redirected) e.waitUntil(luu(TRANG, e.request, res.clone()));
    return res;
  } catch (loi) {
    const cu = await caches.match(e.request, { ignoreSearch: true });
    if (cu) return cu;
    if (e.request.mode === 'navigate') return caches.match('/offline/');
    throw loi;
  }
}
async function luuTruoc(e, ten) {
  const cu = await caches.match(e.request);
  if (cu) return cu;
  const res = await fetch(e.request);
  if (res.status === 200) e.waitUntil(luu(ten, e.request, res.clone()));
  return res;
}

// Ảnh có thể được thay mà giữ nguyên tên: trả bản lưu ngay, đồng thời tải bản mới cho lần sau
async function luuRoiLamMoi(e, ten) {
  const cu = await caches.match(e.request);
  const moi = fetch(e.request, cu ? { cache: 'no-cache' } : undefined);
  e.waitUntil(moi.then((res) => res.status === 200 && luu(ten, e.request, res.clone())).catch(() => {}));
  return cu || moi;
}

self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (e.request.mode === 'navigate' || u.pathname === '/tim-kiem.json') e.respondWith(mangTruoc(e));
  else if (u.pathname.startsWith('/_astro/')) e.respondWith(luuTruoc(e, TINH));
  else if (u.pathname.startsWith('/wp-content/uploads/')) e.respondWith(luuRoiLamMoi(e, ANH));
});
