import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { TAGS } from './lib/site';

const slugTheoTenFile = ({ entry }: { entry: string }) => entry.replace(/\.md$/, '');
const chung = {
  title: z.string(),
  /** Tiêu đề trên Google. Bỏ trống thì dùng "title - Chanh Tây". */
  seoTitle: z.string().optional(),
  description: z.string(),
  date: z.coerce.date(),
  updated: z.coerce.date().optional(),
};

export const collections = {
  baiViet: defineCollection({
    loader: glob({ pattern: '*.md', base: './src/content/bai-viet', generateId: slugTheoTenFile }),
    schema: z.object({
      ...chung,
      /** Chủ đề chính đứng đầu. */
      tags: z.array(z.enum(Object.keys(TAGS) as [string, ...string[]])).min(1),
      /** Ảnh bìa trong public/, ví dụ /wp-content/uploads/2026/12/ten-anh.webp */
      cover: z.string().startsWith('/'),
      /** Link YouTube/TikTok. Có thì hiện nút "Xem video", không có thì thôi. */
      video: z.url().optional(),
      /** Mã bài trong feed cũ, giữ để trình đọc RSS không báo bài trùng. */
      guid: z.string().optional(),
      /** true: bài nháp, không xuất bản. */
      nhap: z.boolean().default(false),
    }),
  }),
  trang: defineCollection({
    loader: glob({ pattern: '*.md', base: './src/content/trang', generateId: slugTheoTenFile }),
    schema: z.object(chung),
  }),
};
