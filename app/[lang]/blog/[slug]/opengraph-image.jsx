import { getPosts, getPost } from '@/lib/posts';
import { site } from '@/lib/site';
import { ogImage, ogSize } from '@/lib/og';

export const size = ogSize;
export const contentType = 'image/png';
export const alt = 'QuotAlfa';
export function generateStaticParams() {
  return site.langs.flatMap((lang) => getPosts(lang).map((p) => ({ lang, slug: p.slug })));
}
export default async function Image({ params }) {
  const { lang, slug } = await params;
  const post = getPost(lang, slug);
  return ogImage({ title: post?.title || 'QuotAlfa', kind: post?.pillar, lang });
}
