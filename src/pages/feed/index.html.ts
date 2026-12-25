import { capNhat, link, moiNhat, tatCa } from '../../lib/bai-viet';
import { choFeed, hoanThien } from '../../lib/noi-dung';
import { SITE, TAGS, TEN, tuyetDoi } from '../../lib/site';

const an = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const cdata = (s: string) => `<![CDATA[${s.replace(/]]>/g, ']]]]><![CDATA[>')}]]>`;
const ngay = (d: Date) => d.toUTCString().replace('GMT', '+0000');

// Địa chỉ /feed/ giữ từ site cũ. Kiểu nội dung RSS đặt trong public/_headers.
export async function GET() {
  const ds = await tatCa();
  const muc = await Promise.all(ds.slice(0, 10).map(async (b) => {
    const { html } = await hoanThien(b.rendered!.html);
    return `<item>
<title>${an(b.data.title)}</title>
<link>${tuyetDoi(link(b))}</link>
<dc:creator>${cdata('Thanh (Chanh Tây)')}</dc:creator>
<pubDate>${ngay(b.data.date)}</pubDate>
<atom:updated>${capNhat(b).toISOString()}</atom:updated>
${b.data.tags.map((t) => `<category>${cdata(TAGS[t].ten)}</category>`).join('')}
<guid isPermaLink="${!b.data.guid}">${an(b.data.guid ?? tuyetDoi(link(b)))}</guid>
<description>${cdata(b.data.description)}</description>
<content:encoded>${cdata(choFeed(html))}</content:encoded>
</item>`;
  }));
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>${TEN}</title>
<atom:link href="${SITE}/feed/" rel="self" type="application/rss+xml" />
<link>${SITE}</link>
<description>Du học, định cư, việc làm và cuộc sống ở Phần Lan</description>
<lastBuildDate>${ngay(moiNhat(ds))}</lastBuildDate>
<language>vi</language>
${muc.join('\n')}
</channel>
</rss>
`, { headers: { 'Content-Type': 'application/rss+xml; charset=UTF-8' } });
}
