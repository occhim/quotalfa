import Link from 'next/link';
import { notFound } from 'next/navigation';
import PostCard, { fmtDate } from '@/components/PostCard';
import LeadBand from '@/components/LeadBand';
import { getPosts, getPost, renderPost, card } from '@/lib/posts';
import { meta } from '@/lib/seo';
import { pillars, site } from '@/lib/site';
import { toolHref } from '@/lib/catalog';
import { toolsForPost } from '@/lib/post-tools';
import { seoFor } from '@/lib/seo-overrides';

export const dynamicParams = false;
export function generateStaticParams() {
  return site.langs.flatMap((lang) => getPosts(lang).map((p) => ({ lang, slug: p.slug })));
}

const twin = (post) => getPosts(post.lang === 'it' ? 'en' : 'it').find((p) => p.id === post.id);

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  const post = getPost(lang, slug);
  if (!post) return {};
  const t = twin(post);
  const o = seoFor(lang, slug) || {};
  return meta({
    lang, path: `/blog/${slug}`, alt: t ? `/blog/${t.slug}` : '/blog',
    title: o.title || post.seoTitle || post.title, description: o.description || post.description, type: 'article',
  });
}

function ToolCard({ lang, post }) {
  const it = lang === 'it';
  const [main, ...rest] = toolsForPost(post, 4);
  if (!main) return null;
  return (
    <aside className='card not-prose my-10 p-5 sm:p-6' aria-label={it ? 'Calcolatori' : 'Calculators'}>
      <p className='eyebrow'>{it ? 'Calcolatori gratuiti' : 'Free calculators'}</p>
      <p className='mt-1.5 font-display text-xl'>{it ? 'Metti i tuoi numeri al posto degli esempi' : 'Put your own numbers in place of the examples'}</p>
      <Link href={toolHref(lang, main)} className='mt-4 block rounded-md border border-brand bg-panel px-4 py-4 transition hover:bg-brand/10'>
        <span className='block text-base font-bold text-brand'>{main[lang].name} →</span>
        <span className='mt-1 block text-sm text-soft'>{main[lang].description}</span>
      </Link>
      <div className='mt-3 grid gap-2 sm:grid-cols-2'>
        {rest.map((t) => (
          <Link key={t.key} href={toolHref(lang, t)} className='rounded-md border border-line px-4 py-3 text-sm font-semibold text-text transition hover:border-brand hover:text-brand'>{t[lang].name} →</Link>
        ))}
      </div>
      <Link href={`/${lang}/tools`} className='mt-4 inline-block text-sm font-bold text-brand hover:underline'>{it ? 'Tutti i calcolatori' : 'All calculators'} →</Link>
    </aside>
  );
}

export default async function Post({ params }) {
  const { lang, slug } = await params;
  const post = getPost(lang, slug);
  if (!post) notFound();
  const it = lang === 'it';
  const { toc, a, b } = renderPost(post);
  const related = getPosts(lang).filter((p) => p.slug !== slug)
    .sort((x, y) => (y.pillar === post.pillar) - (x.pillar === post.pillar)).slice(0, 3).map(card);
  const jsonLd = {
    '@context': 'https://schema.org', '@type': 'Article', headline: post.title, description: post.description,
    datePublished: post.date, dateModified: post.updated || post.date, inLanguage: lang,
    image: `${site.url}${post.cover}`, mainEntityOfPage: `${site.url}/${lang}/blog/${slug}`,
    author: { '@type': 'Organization', name: 'QuotAlfa' }, publisher: { '@type': 'Organization', name: 'QuotAlfa' },
  };

  return (
    <article>
      <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className='wrap pt-12'>
        <nav className='text-sm text-mute' aria-label='Breadcrumb'>
          <Link href={`/${lang}/blog`} className='hover:text-brand'>Blog</Link> / <span>{pillars[post.pillar][lang]}</span>
        </nav>
        <h1 className='h1 mt-5 max-w-4xl !text-4xl sm:!text-5xl'>{post.title}</h1>
        <p className='mt-5 max-w-3xl text-lg text-soft'>{post.description}</p>
        <p className='num mt-5 text-xs text-mute'>
          {fmtDate(post.date, lang)}{post.updated && post.updated > post.date ? ` · ${it ? 'aggiornato il' : 'updated'} ${fmtDate(post.updated, lang)}` : ''} · {post.minutes} min · {it ? 'Redazione QuotAlfa' : 'QuotAlfa editorial team'}
        </p>
        <img src={post.cover} alt={post.coverAlt || ''} width='1200' height='630' className='mt-8 aspect-[1200/630] w-full rounded-lg border border-line object-cover' fetchPriority='high' />
      </header>

      <div className='wrap mt-10 grid gap-12 lg:grid-cols-[minmax(0,1fr)_17rem]'>
        <div className='min-w-0'>
          <div className='article' dangerouslySetInnerHTML={{ __html: a }} />
          <ToolCard lang={lang} post={post} />
          {b && <div className='article' dangerouslySetInnerHTML={{ __html: b }} />}
          <p className='mt-10 rounded-md border border-line bg-panel p-4 text-xs leading-relaxed text-mute'>
            {it
              ? 'Contenuto a scopo informativo e didattico. Non è consulenza finanziaria personalizzata. Fiscalità e regole variano da paese a paese. Investire e fare trading comporta il rischio di perdere capitale.'
              : 'For information and education only. Not personalised financial advice. Tax and regulation vary by country. Investing and trading carry the risk of losing capital.'}
          </p>
        </div>
        <aside className='hidden lg:block'>
          <div className='sticky top-24 space-y-6'>
            <nav className='card p-5' aria-label={it ? 'Indice' : 'Contents'}>
              <p className='eyebrow mb-3'>{it ? 'In questo articolo' : 'In this article'}</p>
              <ul className='space-y-2 text-sm text-soft'>
                {toc.map((h) => <li key={h.id}><a href={`#${h.id}`} className='hover:text-brand'>{h.text}</a></li>)}
              </ul>
            </nav>
            <Link href={`/${lang}/ea`} className='card block p-5 transition hover:border-brand'>
              <p className='eyebrow'>Expert Advisor</p>
              <p className='mt-1.5 font-display text-lg'>{it ? 'Sistemi automatici, letti con i numeri' : 'Automated systems, read by the numbers'}</p>
              <p className='mt-1.5 text-sm text-mute'>{it ? 'Schede, test e il metodo per valutare un EA.' : 'Fact sheets, tests and how to assess an EA.'}</p>
            </Link>
          </div>
        </aside>
      </div>

      <div className='wrap mt-16'><LeadBand lang={lang} /></div>

      <section className='wrap mt-16'>
        <h2 className='h2 mb-8'>{it ? 'Continua a leggere' : 'Keep reading'}</h2>
        <div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
          {related.map((p) => <PostCard key={p.slug} post={p} lang={lang} />)}
        </div>
      </section>
    </article>
  );
}
