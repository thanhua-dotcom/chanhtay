// Thanh tiến độ đọc và đánh dấu mục đang đọc. Mục lục đã dựng sẵn trong HTML (lib/noi-dung.ts).

/** Phần đã đọc, 0 tới 1. */
const daDoc = (tren: number, cao: number, man: number) => {
  const toiDa = cao - man;
  if (cao <= 0) return 0;
  if (toiDa <= 0) return tren <= 0 ? 1 : 0;
  return Math.min(1, Math.max(0, -tren / toiDa));
};

/** Mục đang đọc. `moc` là chỗ tiêu đề dừng lại sau khi bấm; `vuaBam` là mục vừa bấm (-1 nếu không). */
function mucDangDoc(cac: number[], moc: number, vuaBam: number, hetBai: boolean) {
  if (vuaBam >= 0 && Math.abs(cac[vuaBam] - moc) <= 2) return vuaBam;
  let o = -1;
  cac.forEach((tren, i) => {
    if (tren <= moc + 72 && (o < 0 || tren > cac[o] + 1)) o = i;
  });
  // Cuối bài: tiêu đề cuối không lên tới mốc được nữa
  if (hetBai) return vuaBam > o ? vuaBam : cac.length - 1;
  return o;
}

export function theoDoiDoc(khung: HTMLElement) {
  const bai = khung.querySelector<HTMLElement>('.ar')!;
  const links = [...khung.querySelectorAll<HTMLAnchorElement>('.ml a, .tc a')];
  const idCua = (a: HTMLAnchorElement) => decodeURIComponent(a.hash.slice(1));
  const cacId = [...new Set(links.map(idCua))];
  const tieuDe = cacId.map((id) => document.getElementById(id)).filter((h) => h !== null);
  const viTri = (a: HTMLAnchorElement) => tieuDe.findIndex((h) => h.id === idCua(a));

  // Nằm ngoài .pg vì .pg là container, có thể làm lệch position: fixed
  const thanh = document.createElement('span');
  thanh.className = 'td';
  thanh.setAttribute('aria-hidden', 'true');
  document.body.append(thanh);

  let vuaBam = -1;
  let khungHinh = 0;
  const so = (s: string) => parseFloat(s) || 0;

  const ve = () => {
    khungHinh = 0;
    const o = bai.getBoundingClientRect();
    const phan = daDoc(o.top, o.height, innerHeight);
    thanh.style.transform = `scaleX(${phan})`;
    if (!tieuDe.length) return;
    const moc = so(getComputedStyle(tieuDe[0]).scrollMarginTop) + so(getComputedStyle(document.documentElement).scrollPaddingTop);
    const dang = mucDangDoc(tieuDe.map((h) => h.getBoundingClientRect().top), moc, vuaBam, phan >= 1);
    for (const a of links) {
      const i = viTri(a);
      a.classList.toggle('qua', i < dang);
      if (i === dang) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    }
  };
  const hen = () => { khungHinh ||= requestAnimationFrame(ve); };
  // Khách tự cuộn thì quên mục vừa bấm
  const quen = () => { vuaBam = -1; };

  for (const a of links) a.addEventListener('click', () => {
    vuaBam = viTri(a);
    a.closest('details')?.removeAttribute('open');
    hen();
  });
  // Ảnh nạp chậm làm bài cao thêm mà không có sự kiện cuộn
  new ResizeObserver(hen).observe(bai);
  addEventListener('scroll', hen, { passive: true });
  addEventListener('resize', hen);
  addEventListener('wheel', quen, { passive: true });
  addEventListener('touchmove', quen, { passive: true });
  ve();
}
