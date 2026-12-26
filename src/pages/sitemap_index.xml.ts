import { sitemap, urlBai, urlChuDe, urlTacGia, urlTrang } from '../lib/sitemap';

/** Mọi trang nằm thẳng trong một file: khi còn là chỉ mục, Google chỉ đọc 2 trên 4 sơ đồ con và bỏ sót toàn bộ bài viết.
 *  Giữ tên file cũ vì địa chỉ này đã gửi cho Google. Các file *-sitemap.xml vẫn mở được. */
export const GET = async () => sitemap((await Promise.all([urlTrang(), urlBai(), urlChuDe(), urlTacGia()])).flat());
