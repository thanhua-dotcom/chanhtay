export const SITE = 'https://chanhtay.top';
export const TEN = 'Chanh Tây';
export const GA4 = 'G-7KB38FY5CF';
export const ANH_CHIA_SE = '/wp-content/uploads/2026/10/anh-bia.webp';
export const MOI_TRANG = 12;
/** Chủ đề có bài luôn đứng đầu trang chủ. */
export const TAG_GHIM = 'tai-lieu';
/** Bài luôn nằm ở ô cuối cùng của trang chủ. */
export const BAI_CUOI = 'dieu-kien-du-hoc-nghe-dinh-cu-phan-lan';

export const KENH = {
  YouTube: 'https://www.youtube.com/@Chanhtaay',
  TikTok: 'https://www.tiktok.com/@chanh.taay',
  Facebook: 'https://www.facebook.com/chanhtay.top',
  Instagram: 'https://www.instagram.com/chanh.taay/',
};

/** Khóa là phần đuôi của đường link /tag/.../, không đổi. */
export const TAGS: Record<string, { ngan: string; ten: string; seoTitle: string; moTa: string }> = {
  'du-hoc-dinh-cu': {
    ngan: 'Du học',
    ten: 'Du học và định cư Phần Lan',
    seoTitle: 'Du Học & Định Cư Phần Lan - Chanh Tây',
    moTa: 'Kinh nghiệm thực tế về visa, Kela, giấy tờ Migri, tìm nhà, đi chợ và hòa nhập cuộc sống mới cho người Việt du học, định cư ở Phần Lan.',
  },
  'viec-lam': {
    ngan: 'Việc làm',
    ten: 'Việc làm tại Phần Lan',
    seoTitle: 'Việc làm tại Phần Lan - Chanh Tây',
    moTa: 'Kinh nghiệm làm việc tại Phần Lan — quyền lợi lao động, hợp đồng TES, các ngành nghề phổ biến và những điều người lao động nhập cư cần biết trước khi đi làm.',
  },
  'loi-song': {
    ngan: 'Đời sống',
    ten: 'Kinh nghiệm và lối sống tại Phần Lan',
    seoTitle: 'Kinh nghiệm & lối sống tại Phần Lan - Chanh Tây',
    moTa: 'Kinh nghiệm sống ở Phần Lan giúp người Việt hiểu văn hóa, luật lệ, thói quen của người Phần Lan và hòa nhập nhanh hơn với cuộc sống Bắc Âu.',
  },
  'tai-lieu': {
    ngan: 'Thủ tục',
    ten: 'Tài liệu và thủ tục giấy tờ Phần Lan',
    seoTitle: 'Tài Liệu & thủ tục giấy tờ Phần Lan - Chanh Tây',
    moTa: 'Tổng hợp tài liệu và giấy tờ hữu ích cho người Việt tại Phần Lan - học tiếng Phần Lan, ôn thi vệ sinh an toàn thực phẩm, và các chứng chỉ nghề thực tế...',
  },
  'du-lich': {
    ngan: 'Du lịch',
    ten: 'Du lịch Phần Lan',
    seoTitle: 'Du Lịch Phần Lan - Chanh Tây',
    moTa: 'Khám phá Phần Lan — địa điểm đẹp, mẹo đi lại, kinh nghiệm đặt vé và những hành trình đáng nhớ từ góc nhìn người Việt sống tại Bắc Âu.',
  },
};

export const ngayVN = (d: Date) => `${d.getUTCDate()}/${d.getUTCMonth() + 1}/${d.getUTCFullYear()}`;
export const iso = (d: Date) => d.toISOString().replace('.000Z', '+00:00');
export const tuyetDoi = (duongDan: string) => new URL(duongDan, SITE).href;

/** Thuộc tính cho thẻ <a>. Link ngoài mở tab mới, dofollow; Shopee là link tiếp thị; Trimto (dự án của chủ site) gắn mã theo dõi. Link trong site giữ nguyên tab. */
export function linkNgoai(href: string): { href: string; target?: '_blank'; rel?: string } {
  if (!/^https?:/.test(href) || new URL(href).origin === SITE) return { href };
  const { hostname, search, hash } = new URL(href);
  if (hostname === 'trimto.net' && !search && !hash) href += '?utm_source=chanhtay&utm_medium=referral';
  return { href, target: '_blank', rel: /(^|\.)shopee\.[a-z.]+$/.test(hostname) ? 'sponsored nofollow noopener' : 'noopener' };
}
