import { site } from '@/lib/site';
import { ogImage, ogSize } from '@/lib/og';

export const size = ogSize;
export const contentType = 'image/png';
export const alt = 'QuotAlfa';
export function generateStaticParams() {
  return site.langs.map((lang) => ({ lang }));
}
export default async function Image({ params }) {
  const { lang } = await params;
  return ogImage({ title: site.tagline[lang] || site.tagline.en, lang });
}
