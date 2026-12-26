# Hướng dẫn làm việc với repo chanhtay.top

Trả lời chủ site bằng tiếng Việt. Repo này công khai: không commit khóa, mật khẩu, mã tài khoản.

## Quy tắc không được phá

- Không đổi hoặc xóa đường link đã xuất bản. Nếu bắt buộc phải đổi, thêm dòng vào `public/_redirects`.
- Ảnh giữ địa chỉ `/wp-content/uploads/NĂM/THÁNG/ten-anh.webp`. Ảnh mới cũng đặt theo cách này.
- Trước khi push: `npm run build && npm test && npm run lint && npm run typecheck`, tất cả phải qua.
- Đổi giao diện: cho chủ site xem trước rồi mới đưa lên `main`.
- Trang chủ `/` chính là danh sách bài: các bài thuộc chủ đề `tai-lieu` đứng đầu (`TAG_GHIM` trong `src/lib/site.ts`), sau đó tới các bài còn lại; mỗi nhóm mới nhất trước. 6 bài ghim đầu hiện ở khối đầu trang (bài đầu tiên hiện to, tên khối chỉ dành cho trình đọc màn hình), phần còn lại ở "Bài mới". Bài `BAI_CUOI` luôn ở ô cuối trang chủ. `/bai-viet/` chuyển 301 về `/`; các trang sau vẫn là `/bai-viet/page/2/`...
- Menu trên cùng: Tất cả, 5 chủ đề, Về mình. Tự lấy tên chủ đề từ `src/lib/site.ts`. Trang `/du-an/` vẫn mở được bằng link, nhưng mục "Dự án" ở cuối trang đang tạm tắt (`src/components/Chan.astro`).

## Đăng bài mới

1. Ảnh: webp, bề ngang khoảng 1600px, tên không dấu. Có thể thêm bản nhỏ `ten-anh-768x512.webp` cùng tỉ lệ, site sẽ tự dùng cho điện thoại.
2. Tạo `src/content/bai-viet/duong-link-bai.md`:

```md
---
title: "Tên bài hiện trên trang"
seoTitle: "Tiêu đề trên Google - Chanh Tây"
description: "Mô tả 120 đến 155 ký tự"
date: 2026-12-26T08:00:00+00:00
tags: [viec-lam]
cover: /wp-content/uploads/2026/12/ten-anh.webp
video: https://www.youtube.com/shorts/ID
---

Mở bài.

<!-- mục lục -->

## Tiêu đề phần

![Mô tả ảnh](/wp-content/uploads/2026/12/anh-2.webp "Chú thích hiện dưới ảnh")
```

- `tags`: chủ đề chính đứng đầu. Có 5 chủ đề: `du-hoc-dinh-cu`, `viec-lam`, `loi-song`, `tai-lieu`, `du-lich`.
- `video`: chỉ thêm khi bài thật sự có video. Có thì hiện nút "Xem video", không có thì bỏ dòng này.
- `updated`: thêm khi sửa nội dung bài cũ.
- `nhap: true`: bài nháp, không xuất bản.
- `<!-- mục lục -->` đặt ở đâu thì hộp mục lục trên điện thoại hiện ở đó; máy tính hiện mục lục ở cột trái. Bài có dưới 3 tiêu đề `##` thì không hiện mục lục, chỉ có thanh tiến độ.
- Ô ghi chú: dùng `>`. Nút: `<p class="nut"><a class="bt" href="...">Chữ</a></p>`.
- Trong bài chỉ cần viết link thường, khi build link tự được xử lý (`linkNgoai` trong `src/lib/site.ts`):
  - Link trong site mở cùng tab, không gắn mã. Viết dạng `/duong-link-bai/`, có dấu `/` ở cuối.
  - Link ngoài mở tab mới, có mũi tên ↗, `rel="noopener"`, vẫn dofollow.
  - Link Shopee thêm `rel="sponsored nofollow"`. Trong bài ghi "(link tiếp thị)" cạnh link.
  - Link trimto.net thêm `?utm_source=chanhtay&utm_medium=referral`.

Trang chủ, chủ đề, tìm kiếm, feed và sitemap tự cập nhật khi build.
