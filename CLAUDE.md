# Hướng dẫn làm việc với repo chanhtay.top

Trả lời chủ site bằng tiếng Việt. Repo này công khai: không commit khóa, mật khẩu, mã tài khoản.

## Quy tắc không được phá

- Không đổi hoặc xóa đường link đã xuất bản. Nếu bắt buộc phải đổi, thêm dòng vào `public/_redirects`.
- Ảnh giữ địa chỉ `/wp-content/uploads/NĂM/THÁNG/ten-anh.webp`. Ảnh mới cũng đặt theo cách này.
- Trước khi push: `npm run build && npm test`, cả hai phải qua.
- Đổi giao diện: cho chủ site xem trước rồi mới đưa lên `main`.
- Trang chủ `/` đang tạm chuyển (302) sang `/bai-viet/`, và mục Video, Dự án trên menu đang tắt bấm, theo ý chủ site ngày 2026-12-25. Trang `/du-an/` vẫn mở được bằng link.
- Khi trang chủ bật lại: khung lớn luôn là bài mới nhất, tự động theo `date`.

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
- `<!-- mục lục -->` đặt ở đâu thì mục lục hiện ở đó. Bài có dưới 3 tiêu đề `##` thì không hiện mục lục.
- Ô ghi chú: dùng `>`. Nút: `<p class="nut"><a class="bt" href="...">Chữ</a></p>`.
- Link Shopee tự được gắn `rel="sponsored nofollow"`.

Trang chủ, danh sách, chủ đề, tìm kiếm, feed và sitemap tự cập nhật khi build.
