import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';

export default defineConfig({
  site: 'https://chanhtay.top',
  trailingSlash: 'always',
  build: { format: 'directory' },
  // Giữ nguyên dấu câu như bài gốc
  markdown: { processor: satteri({ features: { smartPunctuation: false } }), syntaxHighlight: false },
});
