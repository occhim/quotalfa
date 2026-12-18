import Link from 'next/link';
import { PositionSize, Expectancy, Compound, Drawdown } from '@/components/Calculators';
import { EtfPlan, EtfCost, Savings, Inflation, SavingsGoal } from '@/components/SavingsCalculators';
import { CfdMargin, RiskOfRuin, EmergencyFund } from '@/components/MoreCalculators';
import { meta } from '@/lib/seo';
import { tools, toolGroups, toolHref } from '@/lib/catalog';

const Calc = { PositionSize, Expectancy, Compound, Drawdown, EtfPlan, EtfCost, Savings, Inflation, SavingsGoal, CfdMargin, RiskOfRuin, EmergencyFund };

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return meta({
    lang, path: '/tools',
    title: lang === 'it' ? 'Calcolatori gratuiti per risparmio, ETF e trading' : 'Free calculators for saving, ETFs and trading',
    description: lang === 'it'
      ? `${tools.length} calcolatori gratuiti: PAC in ETF, costi degli ETF, depositi, inflazione, fondo di emergenza, position size, rischio di rovina e margine CFD.`
      : `${tools.length} free calculators: ETF savings plans, ETF fees, deposits, inflation, emergency fund, position size, risk of ruin and CFD margin. No sign-up.`,
  });
}

export default async function Tools({ params }) {
  const { lang } = await params;
  const it = lang === 'it';
  const groups = toolGroups(lang);
  return (
    <div className='wrap py-14'>
      <p className='eyebrow'>{it ? 'Strumenti' : 'Tools'}</p>
      <h1 className='h1 mt-4 max-w-3xl !text-4xl sm:!text-5xl'>{it ? 'Calcola prima di decidere' : 'Calculate before you decide'}</h1>
      <p className='mt-4 max-w-2xl text-soft'>
        {it
          ? `${tools.length} calcolatori gratuiti per risparmiare, investire in ETF e gestire il rischio. Funzionano con qualsiasi valuta e per qualsiasi paese: le imposte le inserisci tu, con l’aliquota che ti riguarda.`
          : `${tools.length} free calculators to save, invest in ETFs and manage risk. They work in any currency and for any country: you enter taxes yourself, at the rate that applies to you.`}
      </p>

      <div className='mt-10 grid gap-6 lg:grid-cols-2'>
        {groups.map((g) => (
          <section key={g.id} className='card p-6 sm:p-7'>
            <h2 className='font-display text-xl tracking-tight'>{g.title}</h2>
            <ul className='mt-4 divide-y divide-line'>
              {g.items.map((t) => (
                <li key={t.key} className='flex items-center justify-between gap-4 py-3'>
                  <Link href={toolHref(lang, t)} className='font-semibold text-text hover:text-brand'>{t[lang].name}</Link>
                  <a href={`#${t.anchor}`} className='shrink-0 text-xs text-mute hover:text-brand'>{it ? 'Usa qui ↓' : 'Use here ↓'}</a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      {groups.map((g) => (
        <section key={g.id} className='mt-16'>
          <h2 className='h2 mb-6'>{g.title}</h2>
          <div className='space-y-6'>
            {g.items.map((t) => {
              const Widget = Calc[t.key];
              return (
                <div key={t.key}>
                  <Widget lang={lang} />
                  <Link href={toolHref(lang, t)} className='mt-3 inline-block px-1 text-sm font-bold text-brand hover:underline'>
                    {it ? `Guida completa: ${t[lang].name}` : `Full guide: ${t[lang].name}`} →
                  </Link>
                </div>
              );
            })}
          </div>
        </section>
      ))}

      <section className='card mt-16 grid gap-6 p-7 sm:p-10 md:grid-cols-[1fr_auto] md:items-center'>
        <div>
          <p className='eyebrow'>Expert Advisor</p>
          <h2 className='h2 mt-3'>{it ? 'Stessi numeri, applicati ai sistemi automatici' : 'The same numbers, applied to automated systems'}</h2>
          <p className='mt-3 max-w-2xl text-sm text-soft'>
            {it
              ? 'Expectancy, drawdown e dimensionamento sono anche i criteri con cui leggiamo i report degli Expert Advisor per MetaTrader.'
              : 'Expectancy, drawdown and sizing are also the criteria we use to read MetaTrader Expert Advisor reports.'}
          </p>
        </div>
        <Link href={`/${lang}/ea`} className='btn-ghost'>{it ? 'Vai alla sezione EA' : 'Go to the EA section'} →</Link>
      </section>
    </div>
  );
}
