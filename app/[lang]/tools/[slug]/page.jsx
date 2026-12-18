import Link from 'next/link';
import { notFound } from 'next/navigation';
import { marked } from 'marked';
import { PositionSize, Expectancy, Compound, Drawdown } from '@/components/Calculators';
import { EtfPlan, EtfCost, Savings, Inflation, SavingsGoal } from '@/components/SavingsCalculators';
import { CfdMargin, RiskOfRuin, EmergencyFund } from '@/components/MoreCalculators';
import PostCard from '@/components/PostCard';
import LeadBand from '@/components/LeadBand';
import { tools, getTool, toolHref } from '@/lib/catalog';
import { getPosts, card } from '@/lib/posts';
import { meta } from '@/lib/seo';
import { site } from '@/lib/site';
import { seoFor } from '@/lib/seo-overrides';

const Calc = { PositionSize, Expectancy, Compound, Drawdown, EtfPlan, EtfCost, Savings, Inflation, SavingsGoal, CfdMargin, RiskOfRuin, EmergencyFund };

export const dynamicParams = false;
export function generateStaticParams() {
  return site.langs.flatMap((lang) => tools.map((t) => ({ lang, slug: t.slug[lang] })));
}

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  const t = getTool(lang, slug);
  if (!t) return {};
  const other = lang === 'it' ? 'en' : 'it';
  const o = seoFor(lang, `tools/${slug}`) || {};
  return meta({ lang, path: `/tools/${slug}`, alt: `/tools/${t.slug[other]}`, title: o.title || t[lang].title, description: o.description || t[lang].description });
}

export default async function ToolPage({ params }) {
  const { lang, slug } = await params;
  const t = getTool(lang, slug);
  if (!t) notFound();
  const it = lang === 'it';
  const c = t[lang];
  const Widget = Calc[t.key];
  const html = marked.parse(c.body).split('<table>').join('<div class=table-wrap><table>').split('</table>').join('</table></div>');
  const posts = getPosts(lang);
  const related = t.related[lang].map((s) => posts.find((p) => p.slug === s)).filter(Boolean).map(card);
  const url = `${site.url}/${lang}/tools/${slug}`;
  const jsonLd = [
    {
      '@context': 'https://schema.org', '@type': 'WebApplication', name: c.name, url, description: c.description,
      applicationCategory: 'FinanceApplication', operatingSystem: 'Any', inLanguage: lang,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
      publisher: { '@type': 'Organization', name: site.name, url: site.url },
    },
    {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: c.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
    {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: site.name, item: `${site.url}/${lang}` },
        { '@type': 'ListItem', position: 2, name: it ? 'Strumenti' : 'Tools', item: `${site.url}/${lang}/tools` },
        { '@type': 'ListItem', position: 3, name: c.name, item: url },
      ],
    },
  ];
  const embed = `<iframe src='${site.url}/embed/${lang}/${slug}' title='${c.name}' width='100%' height='${t.key === 'EtfPlan' ? 1000 : 820}' style='border:0;max-width:960px' loading='lazy'></iframe>\n<p style='font:13px sans-serif'><a href='${url}'>${c.name}</a> ${it ? 'di' : 'by'} QuotAlfa</p>`;
  const others = tools.filter((x) => x.key !== t.key && x.group === t.group);

  return (
    <div className='wrap py-14'>
      <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className='text-sm text-mute' aria-label='Breadcrumb'>
        <Link href={`/${lang}/tools`} className='hover:text-brand'>{it ? 'Strumenti' : 'Tools'}</Link> / <span>{c.name}</span>
      </nav>
      <h1 className='h1 mt-5 max-w-4xl !text-4xl sm:!text-5xl'>{c.h1}</h1>
      <p className='mt-5 max-w-3xl text-lg text-soft'>{c.lead}</p>

      <div className='mt-10'><Widget lang={lang} /></div>

      <div className='mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_17rem]'>
        <div className='min-w-0'>
          <div className='article' dangerouslySetInnerHTML={{ __html: html }} />
          <section className='card mt-14 p-6'>
            <h2 className='font-display text-xl'>{it ? 'Inserisci questo calcolatore nel tuo sito' : 'Add this calculator to your site'}</h2>
            <p className='mt-2 text-sm text-mute'>
              {it
                ? 'Gratis, senza registrazione: copia il codice e incollalo nella tua pagina. Si aggiorna da solo e mostra un link a questa guida.'
                : 'Free, no sign-up: copy the code and paste it into your page. It stays up to date and shows a link back to this guide.'}
            </p>
            <textarea readOnly value={embed} rows={4} aria-label={it ? 'Codice da incorporare' : 'Embed code'} className='field num mt-4 w-full resize-y text-xs' />
          </section>
          <section className='mt-14'>
            <h2 className='h2 mb-6'>{it ? 'Domande frequenti' : 'Frequently asked questions'}</h2>
            <div className='space-y-3'>
              {c.faq.map(([q, a]) => (
                <details key={q} className='card group p-5'>
                  <summary className='cursor-pointer list-none font-display text-lg marker:hidden'>{q}</summary>
                  <p className='mt-3 text-sm leading-relaxed text-soft'>{a}</p>
                </details>
              ))}
            </div>
          </section>
          <p className='mt-10 rounded-md border border-line bg-panel p-4 text-xs leading-relaxed text-mute'>
            {it
              ? 'Strumento a scopo informativo e didattico. I risultati sono stime al lordo di costi e imposte e non costituiscono consulenza finanziaria. Investire e fare trading comporta il rischio di perdere capitale.'
              : 'For information and education only. Results are estimates before costs and taxes and are not financial advice. Investing and trading carry the risk of losing capital.'}
          </p>
        </div>
        <aside>
          <div className='sticky top-24 space-y-3'>
            <p className='eyebrow mb-1'>{it ? 'Altri calcolatori' : 'Other calculators'}</p>
            {others.map((o) => (
              <Link key={o.key} href={toolHref(lang, o)} className='card block p-4 text-sm transition hover:border-brand'>
                {o[lang].name} →
              </Link>
            ))}
            <Link href={`/${lang}/tools`} className='block px-1 pt-2 text-sm font-bold text-brand hover:underline'>{it ? 'Tutti i calcolatori' : 'All calculators'} →</Link>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className='mt-16'>
          <h2 className='h2 mb-8'>{it ? 'Approfondisci' : 'Learn more'}</h2>
          <div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
            {related.map((p) => <PostCard key={p.slug} post={p} lang={lang} />)}
          </div>
        </section>
      )}

      <div className='mt-16'><LeadBand lang={lang} /></div>
    </div>
  );
}
