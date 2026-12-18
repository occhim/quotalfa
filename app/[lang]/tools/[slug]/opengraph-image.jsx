import { tools, getTool } from '@/lib/catalog';
import { site } from '@/lib/site';
import { ogImage, ogSize } from '@/lib/og';

export const size = ogSize;
export const contentType = 'image/png';
export const alt = 'QuotAlfa';
export function generateStaticParams() {
  return site.langs.flatMap((lang) => tools.map((t) => ({ lang, slug: t.slug[lang] })));
}
export default async function Image({ params }) {
  const { lang, slug } = await params;
  const t = getTool(lang, slug);
  return ogImage({ title: t ? t[lang].h1 : 'QuotAlfa', kind: 'tools', lang });
}
