import { getCollection, type CollectionEntry } from 'astro:content';
import { BAI_CUOI, MOI_TRANG, TAG_GHIM } from './site';

export type BaiViet = CollectionEntry<'baiViet'>;

/** Mọi bài đã xuất bản, mới nhất đứng đầu. */
export const tatCa = async () =>
  (await getCollection('baiViet', ({ data }) => !data.nhap)).sort((a, b) => +b.data.date - +a.data.date || (a.id < b.id ? -1 : 1));

export const laGhim = (b: BaiViet) => b.data.tags.includes(TAG_GHIM);

/** Thứ tự trên trang chủ và /bai-viet/page/N/: chủ đề ghim đứng đầu, sau đó tới các bài còn lại, mỗi nhóm mới nhất trước. BAI_CUOI đóng trang 1. */
export const choTrangChu = async () => {
  const tat = await tatCa();
  const ds = tat.filter((b) => b.id !== BAI_CUOI);
  const xep = [...ds.filter(laGhim), ...ds.filter((b) => !laGhim(b))];
  xep.splice(MOI_TRANG - 1, 0, ...tat.filter((b) => b.id === BAI_CUOI));
  return xep;
};

export const link = (b: BaiViet) => `/${b.id}/`;
/** Tên bài trên thẻ, giữ "Phần Lan" không bị ngắt làm hai dòng. */
export const tenThe = (b: BaiViet) => b.data.title.replaceAll('Phần Lan', 'Phần\u00a0Lan');
export const capNhat = (b: BaiViet) => b.data.updated ?? b.data.date;
export const moiNhat = (ds: BaiViet[]) => new Date(Math.max(...ds.map((b) => +capNhat(b))));

/** Các trang của một danh sách: goc/, goc/page/2/, ... */
export function chiaTrang(ds: BaiViet[]) {
  const tong = Math.max(1, Math.ceil(ds.length / MOI_TRANG));
  return Array.from({ length: tong }, (_, i) => ({
    path: i ? `page/${i + 1}` : undefined,
    so: i + 1,
    tong,
    bai: ds.slice(i * MOI_TRANG, (i + 1) * MOI_TRANG),
  }));
}
/** Trang 1 của danh sách mọi bài chính là trang chủ. */
export const linkTrang = (goc: string, so: number) => (so > 1 ? `${goc}page/${so}/` : goc === '/bai-viet/' ? '/' : goc);

/** Bài đọc tiếp: cùng chủ đề trước, thiếu thì lấy bài mới nhất. */
export function docTiep(bai: BaiViet, ds: BaiViet[]) {
  const khac = ds.filter((b) => b.id !== bai.id);
  const cung = khac.filter((b) => b.data.tags.includes(bai.data.tags[0]));
  return [...new Set([...cung, ...khac])].slice(0, 3);
}
