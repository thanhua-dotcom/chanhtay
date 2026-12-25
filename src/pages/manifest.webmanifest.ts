export const GET = () => new Response(JSON.stringify({
  id: '/',
  name: 'Chanh Tây',
  short_name: 'Chanh Tây',
  description: 'Du học, định cư, việc làm và cuộc sống ở Phần Lan',
  lang: 'vi',
  start_url: '/',
  scope: '/',
  display: 'standalone',
  background_color: '#f9fbfa',
  theme_color: '#f9fbfa',
  icons: [
    { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    { src: '/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
  ],
  shortcuts: [{ name: 'Bài viết', url: '/bai-viet/' }, { name: 'Dự án', url: '/du-an/' }],
}), { headers: { 'Content-Type': 'application/manifest+json' } });
