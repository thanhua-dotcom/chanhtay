import { SITE, TEN, KENH, iso, tuyetDoi } from './site';
import type { ThongTinAnh } from './anh';

const NGUOI = `${SITE}/#person`;
const nen = [
  { '@type': ['Person', 'Organization'], '@id': NGUOI, name: TEN, url: SITE, sameAs: Object.values(KENH) },
  {
    '@type': 'WebSite', '@id': `${SITE}/#website`, url: SITE, name: TEN, publisher: { '@id': NGUOI }, inLanguage: 'vi',
    potentialAction: { '@type': 'SearchAction', target: `${SITE}/?s={search_term_string}`, 'query-input': 'required name=search_term_string' },
  },
];
export const TAC_GIA = {
  '@type': 'Person', '@id': `${SITE}/author/admin/`, name: 'Thanh (Chanh Tây)', url: `${SITE}/author/admin/`,
  description: 'Các bài viết của Thanh (Chanh Tây) về du học, định cư, việc làm và cuộc sống ở Phần Lan, viết từ trải nghiệm thực tế.',
  sameAs: [SITE, 'https://www.linkedin.com/in/thanhhv-fin/'],
};

interface Trang { loai: string; url: string; ten: string; anh?: ThongTinAnh; date?: Date; updated?: Date; them?: Record<string, unknown> }

export function schema(t: Trang, khac: Record<string, unknown>[] = []) {
  const url = tuyetDoi(t.url);
  const hinh = t.anh && { '@type': 'ImageObject', '@id': tuyetDoi(t.anh.src), url: tuyetDoi(t.anh.src), width: t.anh.width, height: t.anh.height, inLanguage: 'vi' };
  return {
    '@context': 'https://schema.org',
    '@graph': [
      ...nen,
      ...(hinh ? [hinh] : []),
      {
        '@type': t.loai, '@id': `${url}#webpage`, url, name: t.ten, isPartOf: { '@id': `${SITE}/#website` },
        ...(t.date && { datePublished: iso(t.date) }), ...(t.updated && { dateModified: iso(t.updated) }),
        ...(hinh && { primaryImageOfPage: { '@id': hinh['@id'] } }), inLanguage: 'vi', ...t.them,
      },
      ...khac,
    ],
  };
}

export function baiViet(b: { url: string; title: string; moTa: string; date: Date; updated: Date; muc: string; anh: ThongTinAnh }) {
  const url = tuyetDoi(b.url);
  return [TAC_GIA, {
    '@type': 'BlogPosting', '@id': `${url}#richSnippet`, headline: b.title, name: b.title, description: b.moTa,
    datePublished: iso(b.date), dateModified: iso(b.updated), articleSection: b.muc,
    author: { '@id': TAC_GIA['@id'], name: TAC_GIA.name }, publisher: { '@id': NGUOI },
    image: { '@id': tuyetDoi(b.anh.src) }, inLanguage: 'vi',
    isPartOf: { '@id': `${url}#webpage` }, mainEntityOfPage: { '@id': `${url}#webpage` },
  }];
}
