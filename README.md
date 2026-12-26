# chanhtay.top

Mã nguồn và bài viết của [chanhtay.top](https://chanhtay.top): du học, định cư, việc làm và cuộc sống ở Phần Lan.

Site tĩnh dựng bằng [Astro](https://astro.build), chạy trên Cloudflare Workers. Cài được lên điện thoại như một app và đọc lại được bài đã mở khi mất mạng.

## Chạy trên máy

Cần Node 22.23.4 trở lên.

```sh
npm install
npm run dev      # xem thử tại http://localhost:4321
npm run build    # tạo thư mục dist/
npm test         # kiểm tra link cũ, link nội bộ, ảnh, thẻ SEO trong dist/
npm run lint     # ESLint
npm run typecheck # kiểm tra kiểu (astro check)
```

## Cấu trúc

| Đường dẫn | Nội dung |
| --- | --- |
| `src/content/bai-viet/` | Bài viết. Tên file là đường link: `kela-la-gi.md` thành `/kela-la-gi/` |
| `src/content/trang/` | Giới thiệu, Liên hệ, Bảo mật, Điều khoản |
| `src/data/du-an.json` | Danh sách dự án |
| `src/lib/site.ts` | Chủ đề, mạng xã hội, mã Google Analytics |
| `src/styles/site.css` | Giao diện |
| `public/wp-content/uploads/` | Ảnh, giữ nguyên địa chỉ từ site cũ |
| `public/_redirects` | Chuyển hướng link cũ |
| `scripts/link-cu.csv` | Link cũ phải luôn hoạt động |

## Bản quyền

Bài viết, ảnh và logo thuộc về Chanh Tây. Vui lòng hỏi trước khi đăng lại.
