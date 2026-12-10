import Link from 'next/link';
import PostCard from '@/components/PostCard';
import LeadBand from '@/components/LeadBand';
import HeroCalc from '@/components/HeroCalc';
import { getPosts, card } from '@/lib/posts';
import { getEAs } from '@/lib/ea';
import { meta } from '@/lib/seo';
import { site } from '@/lib/site';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return meta({
    lang,
    title: lang === 'it' ? 'QuotAlfa — Finanza personale, trading ed Expert Advisor misurati sul rischio' : 'QuotAlfa — Personal finance, trading and Expert Advisors, measured by risk',
    description: lang === 'it'
      ? 'Guide, calcolatori e schede di Expert Advisor per investire e fare trading con metodo: gestione del rischio, price action, investimenti passivi, dati macro e sistemi automatici.'
      : 'Guides, calculators and Expert Advisor fact sheets for investing and trading with method: risk management, price action, passive investing, macro data and automated systems.',
  });
}

const PATHS = [
  {
    key: 'start',
    it: ['Inizia da qui', 'Le basi da mettere in ordine prima di investire un euro.'],
    en: ['Start here', 'The groundwork to get right before you invest a single euro.'],
    ids: ['emergency-fund', 'budget-50-30-20', 'deposit-account-fixed-vs-easy-access', 'etf-savings-plan'],
  },
  {
    key: 'risk',
    it: ['Gestione del rischio', 'Quanto rischiare, dove uscire e come capire se un sistema regge.'],
    en: ['Risk management', 'How much to risk, where to get out and whether a system holds up.'],
    ids: ['position-sizing', 'stop-loss-placement', 'atr-stop-loss-volatility', 'expectancy'],
  },
  {
    key: 'market',
    it: ['Mercati e mentalità', 'Leggere il grafico e il calendario, e tenere sotto controllo te stesso.'],
    en: ['Markets and mindset', 'Reading the chart and the calendar, and keeping yourself in check.'],
    ids: ['price-action', 'macro-calendar', 'trading-journal-weekly-review', 'money-biases'],
  },
];

export default async function Home({ params }) {
  const { lang } = await params;
  const it = lang === 'it';
  const posts = getPosts(lang).map(card);
  const byId = Object.fromEntries(posts.map((p) => [p.id, p]));
  const href = (id, fallback) => (byId[id] ? `/${lang}/blog/${byId[id].slug}` : fallback);
  const [lead, ...rest] = posts;
  const hasEAs = getEAs(lang).length > 0;

  const formulas = [
    {
      name: it ? 'Dimensione della posizione' : 'Position size',
      f: it ? 'Unità = (C × r%) ÷ |ingresso − stop|' : 'Units = (A × r%) ÷ |entry − stop|',
      vars: it ? 'C = capitale, r% = rischio per trade' : 'A = account, r% = risk per trade',
      note: it ? 'Il rischio lo decidi tu; la size è una conseguenza.' : 'You choose the risk; the size follows from it.',
      link: href('position-sizing', `/${lang}/tools#position-size`),
    },
    {
      name: 'Expectancy',
      f: 'E = W × G − (1 − W) × L',
      vars: it ? 'W = % vincenti, G = guadagno medio, L = perdita media (in R)' : 'W = win rate, G = average win, L = average loss (in R)',
      note: it ? 'Un win rate alto non basta se le perdite pesano di più.' : 'A high win rate is not enough if losses weigh more.',
      link: href('expectancy', `/${lang}/tools#expectancy`),
    },
    {
      name: it ? 'Stop sulla volatilità' : 'Volatility stop',
      f: it ? 'Stop = ingresso − k × ATR' : 'Stop = entry − k × ATR',
      vars: it ? 'k = moltiplicatore, ATR = Average True Range' : 'k = multiplier, ATR = Average True Range',
      note: it ? 'Lo stop si adatta a quanto si muove davvero il mercato.' : 'The stop adapts to how much the market actually moves.',
      link: href('atr-stop-loss-volatility', `/${lang}/blog`),
    },
    {
      name: it ? 'Recupero dal drawdown' : 'Drawdown recovery',
      f: it ? 'Rialzo necessario = DD ÷ (1 − DD)' : 'Gain needed = DD ÷ (1 − DD)',
      vars: it ? 'DD = drawdown in decimali (0,20 = 20%)' : 'DD = drawdown as a decimal (0.20 = 20%)',
      note: it ? 'Perdere il 20% richiede un +25% per tornare in pari.' : 'Losing 20% takes a 25% gain to get back to even.',
      link: `/${lang}/tools#drawdown`,
    },
  ];

  const paths = PATHS.map((p) => ({ ...p, items: p.ids.map((id) => byId[id]).filter(Boolean) })).filter((p) => p.items.length);
  const jsonLd = { '@context': 'https://schema.org', '@type': 'WebSite', name: site.name, url: `${site.url}/${lang}`, inLanguage: lang };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="night -mt-px pb-28">
        <div className="glow-blue -right-44 -top-64 h-[980px] w-[980px]" aria-hidden="true" />
        <div className="glow-teal right-[18%] top-28 h-[620px] w-[620px]" aria-hidden="true" />
        <div className="night-grid" aria-hidden="true" />
        <div className="wrap relative grid items-center gap-14 pt-16 lg:grid-cols-[1fr_1fr] lg:pt-24">
          <div>
            <span className="chip-glass">
              <span className="rounded-full bg-teal px-2.5 py-0.5 text-xs font-bold text-[#052019]">{it ? 'Gratis' : 'Free'}</span>
              {it ? '4 calcolatori di rischio, senza registrazione' : '4 risk calculators, no sign-up'}
            </span>
            <h1 className="mt-7 font-display text-5xl font-extrabold leading-[1.0] tracking-[-0.045em] sm:text-6xl lg:text-[4.75rem]">
              {it ? <>Fai trading con i numeri, <span className="text-grad">non con l’istinto.</span></> : <>Trade by the numbers, <span className="text-grad">not by instinct.</span></>}
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-nightmute sm:text-xl">
              {it
                ? 'Calcolatori, guide e schede di Expert Advisor per gestire il rischio come un professionista. Formule in chiaro, zero promesse.'
                : 'Calculators, guides and Expert Advisor fact sheets to manage risk like a professional. Formulas in plain view, zero promises.'}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href={`/${lang}/tools`} className="btn !min-h-[56px] !px-7 !text-base">{it ? 'Calcola il tuo rischio' : 'Calculate your risk'} →</Link>
              <a href="#paths" className="btn-glass !min-h-[56px] !px-7 !text-base">{it ? 'Da dove iniziare' : 'Where to start'}</a>
            </div>
            <ul className="mt-11 flex flex-wrap gap-x-10 gap-y-4 text-sm text-nightmute">
              <li><span className="block text-2xl font-extrabold text-white">{posts.length}</span>{it ? 'guide pubblicate' : 'guides published'}</li>
              <li><span className="block text-2xl font-extrabold text-white">{it ? '1 al giorno' : '1 a day'}</span>{it ? 'nuovi articoli' : 'new articles'}</li>
              <li><span className="block text-2xl font-extrabold text-white">0</span>{it ? 'link di affiliazione' : 'affiliate links'}</li>
            </ul>
          </div>

          <div className="relative lg:pb-24">
            <div className="overflow-hidden rounded-[22px] bg-panel text-text shadow-[0_40px_100px_rgba(0,0,0,0.5)]">
              <div className="flex items-center gap-2 border-b border-line px-5 py-3.5">
                <span className="h-3 w-3 rounded-full bg-[#FF6B6B]" /><span className="h-3 w-3 rounded-full bg-[#FFC24B]" /><span className="h-3 w-3 rounded-full bg-[#2BD68F]" />
                <span className="ml-3 truncate text-xs text-mute">quotalfa.com/{lang}/tools</span>
              </div>
              <div className="[&>div]:rounded-none [&>div]:border-0 [&>div]:shadow-none"><HeroCalc lang={lang} /></div>
            </div>
            <div className="float-slow absolute -bottom-20 -left-16 hidden w-[280px] rounded-[20px] bg-panel p-5 text-text shadow-[0_30px_80px_rgba(0,0,0,0.45)] lg:block">
              <p className="text-xs text-mute">{it ? 'Interesse composto · 200 €/mese' : 'Compound interest · 200/month'}</p>
              <p className="mt-1 text-2xl font-extrabold tracking-[-0.02em]">82.207 <span className="text-[13px] font-bold text-up">{it ? 'in 20 anni' : 'in 20 years'}</span></p>
              <svg viewBox="0 0 300 140" className="mt-2 h-auto w-full" aria-hidden="true">
                <polyline fill="none" stroke="#CBD5E3" strokeWidth="2" strokeDasharray="4 4" points="10,130 24,126.8 38,123.6 52,120.4 66,117.2 80,113.9 94,110.7 108,107.5 122,104.3 136,101.1 150,97.9 164,94.7 178,91.5 192,88.3 206,85 220,81.8 234,78.6 248,75.4 262,72.2 276,69 290,65.8" />
                <polyline fill="none" stroke="#1E5EFF" strokeWidth="3" strokeLinecap="round" points="10,130 24,126.7 38,123.3 52,119.6 66,115.8 80,111.8 94,107.6 108,103.2 122,98.5 136,93.6 150,88.4 164,83 178,77.3 192,71.4 206,65.1 220,58.5 234,51.5 248,44.2 262,36.5 276,28.5 290,20" />
              </svg>
              <p className="text-[11px] text-mute">{it ? 'Tratteggio: totale versato (48.000). Rendimento ipotetico 5% annuo.' : 'Dashed: total paid in (48,000). Hypothetical 5% a year.'}</p>
            </div>
            <div className="float-slower absolute -right-6 -top-14 hidden rounded-[14px] border border-white/25 bg-white/10 px-4 py-3 backdrop-blur lg:block">
              <p className="text-[11px] text-nightmute">Expectancy</p>
              <p className="text-xl font-extrabold text-[#1FD1A5]">+0,20 R</p>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap relative -mt-14">
        <div className="grid gap-5 lg:grid-cols-3">
          <div className="card p-8 shadow-lift lg:col-span-2">
            <p className="eyebrow">{it ? 'Drawdown e recupero' : 'Drawdown and recovery'}</p>
            <h2 className="mt-2 font-display text-3xl font-extrabold leading-tight tracking-[-0.035em]">
              {it ? 'Perdere il 50% richiede il +100% per tornare in pari.' : 'Losing 50% takes a 100% gain to get back to even.'}
            </h2>
            <div className="mt-6 flex h-40 items-end gap-3">
              {[[10, 11.1, '#DCE3EE'], [20, 25, '#B9C8E6'], [30, 42.9, '#8FAAE6'], [40, 66.7, '#5C86F0'], [50, 100, '#1E5EFF']].map(([d, g, c]) => (
                <div key={d} className="flex h-full flex-1 flex-col justify-end gap-2">
                  <div className="rounded-[10px]" style={{ height: `${(g / 150) * 100}%`, background: c }} />
                  <span className="text-center text-xs text-mute">−{d}% → +{String(g).replace('.', it ? ',' : '.')}%</span>
                </div>
              ))}
            </div>
            <Link href={`/${lang}/tools/${it ? 'calcolatore-drawdown-recupero' : 'drawdown-recovery-calculator'}`} className="mt-6 inline-block text-sm font-bold text-brand hover:underline">{it ? 'Apri il calcolatore di drawdown →' : 'Open the drawdown calculator →'}</Link>
          </div>
          <div className="rounded-[22px] bg-gradient-to-br from-[#12C29A] to-[#0B7F65] p-8 text-white shadow-[0_20px_60px_rgba(18,194,154,0.25)]">
            <p className="text-[13px] font-bold text-[#D3FFF2]">Expectancy</p>
            <p className="mt-5 font-display text-6xl font-extrabold leading-none tracking-[-0.04em]">33,3%</p>
            <p className="mt-4 text-base leading-relaxed text-[#E8FFF8]">
              {it ? 'Il win rate minimo per guadagnare con un rapporto rischio/rendimento di 1 a 2.' : 'The minimum win rate to make money with a 1:2 risk/reward ratio.'}
            </p>
            <Link href={`/${lang}/tools/${it ? 'calcolatore-expectancy-trading' : 'trading-expectancy-calculator'}`} className="mt-6 inline-block font-bold text-white hover:underline">{it ? 'Prova il calcolatore →' : 'Try the calculator →'}</Link>
          </div>
        </div>
      </section>

      <section className="wrap py-24">
        <div className="max-w-2xl">
          <p className="eyebrow">{it ? 'Il metodo in quattro righe' : 'The method in four lines'}</p>
          <h2 className="h2 mt-2">{it ? 'Le formule dietro ogni decisione' : 'The formulas behind every decision'}</h2>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {formulas.map((x) => (
            <Link key={x.name} href={x.link} className="card group flex flex-col p-6">
              <p className="text-lg font-bold tracking-[-0.02em] text-text group-hover:text-brand">{x.name}</p>
              <p className="num mt-4 rounded-[12px] bg-night px-4 py-3 text-[13px] leading-relaxed text-[#1FD1A5]">{x.f}</p>
              <p className="num mt-2 text-[11px] leading-relaxed text-mute">{x.vars}</p>
              <p className="mt-4 text-sm text-mute">{x.note}</p>
              <p className="mt-auto pt-4 text-sm font-bold text-brand">{it ? 'Approfondisci →' : 'Learn more →'}</p>
            </Link>
          ))}
        </div>
      </section>

      <section id="paths" className="scroll-mt-24 border-y border-line bg-panel2/60">
        <div className="wrap py-16">
          <div className="max-w-2xl">
            <p className="eyebrow">{it ? 'Percorsi di lettura' : 'Reading paths'}</p>
            <h2 className="h2 mt-3">{it ? 'Leggi nell’ordine giusto' : 'Read in the right order'}</h2>
            <p className="mt-3 text-soft">
              {it ? 'Ogni percorso è una sequenza breve: ogni guida prepara la successiva.' : 'Each path is a short sequence: every guide sets up the next one.'}
            </p>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {paths.map((p) => (
              <div key={p.key} className="card flex flex-col p-6">
                <h3 className="font-display text-2xl font-extrabold tracking-[-0.03em]">{p[lang][0]}</h3>
                <p className="mt-2 text-sm text-mute">{p[lang][1]}</p>
                <ol className="mt-6 space-y-1">
                  {p.items.map((post, i) => (
                    <li key={post.slug}>
                      <Link href={`/${lang}/blog/${post.slug}`} className="group flex gap-4 rounded-[12px] px-3 py-3 hover:bg-panel2">
                        <span className="num pt-0.5 text-sm font-semibold text-brand">{String(i + 1).padStart(2, '0')}</span>
                        <span className="text-sm leading-snug text-soft group-hover:text-text">{post.title}</span>
                      </Link>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap py-24">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div><p className="eyebrow">Academy</p><h2 className="h2 mt-2">{it ? 'Impara un concetto al giorno' : 'Learn one concept a day'}</h2></div>
          <Link href={`/${lang}/blog`} className="text-sm font-bold text-brand hover:underline">{it ? 'Tutti gli articoli →' : 'All articles →'}</Link>
        </div>
        {lead && <div className="mb-6"><PostCard post={lead} lang={lang} wide /></div>}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.slice(0, 3).map((p) => <PostCard key={p.slug} post={p} lang={lang} />)}
        </div>
      </section>

      <section className="wrap pb-16">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="card flex flex-col p-7 sm:p-10">
            <p className="eyebrow">Expert Advisor</p>
            <h2 className="h2 mt-3">{it ? 'Sistemi automatici, letti con i numeri' : 'Automated systems, read by the numbers'}</h2>
            <p className="mt-3 max-w-2xl text-sm text-soft">
              {hasEAs
                ? (it
                  ? 'Schede di Expert Advisor per MetaTrader con backtest, forward test e limiti dichiarati, più i sei criteri per valutarne uno.'
                  : 'MetaTrader Expert Advisor fact sheets with backtests, forward tests and stated limits, plus six criteria for assessing one.')
                : (it
                  ? 'I sei criteri per valutare un Expert Advisor per MetaTrader. Le prime schede, con backtest, forward test e limiti dichiarati, sono in preparazione.'
                  : 'Six criteria for assessing a MetaTrader Expert Advisor. The first fact sheets, with backtests, forward tests and stated limits, are in preparation.')}
            </p>
            <Link href={`/${lang}/ea`} className="btn-ghost mt-6 self-start">{it ? 'Vai agli EA' : 'See the EAs'} →</Link>
          </div>
          <div className="card flex flex-col p-7 sm:p-10">
            <p className="eyebrow">{it ? 'Strumenti' : 'Tools'}</p>
            <h2 className="h2 mt-3">{it ? 'Quattro calcolatori per decidere con i numeri' : 'Four calculators to decide by the numbers'}</h2>
            <p className="mt-3 max-w-2xl text-sm text-soft">
              {it
                ? 'Dimensione della posizione, expectancy, interesse composto e recupero dal drawdown. Gratuiti, senza registrazione.'
                : 'Position size, expectancy, compound interest and drawdown recovery. Free, no sign-up.'}
            </p>
            <ul className="mt-6 grid grid-cols-2 gap-2 border-t border-line pt-5 text-sm">
              {[['position-size', it ? 'Position size' : 'Position size'], ['expectancy', 'Expectancy'], ['compound', it ? 'Interesse composto' : 'Compound interest'], ['drawdown', 'Drawdown']].map(([a, l]) => (
                <li key={a}><Link href={`/${lang}/tools#${a}`} className="text-soft hover:text-brand">→ {l}</Link></li>
              ))}
            </ul>
            <Link href={`/${lang}/tools`} className="btn-ghost mt-6 self-start">{it ? 'Apri gli strumenti' : 'Open the tools'} →</Link>
          </div>
        </div>
      </section>

      <section className="wrap pb-8"><LeadBand lang={lang} /></section>
    </>
  );
}
