import { notFound } from 'next/navigation';
import { PositionSize, Expectancy, Compound, Drawdown } from '@/components/Calculators';
import { EtfPlan, EtfCost, Savings, Inflation, SavingsGoal } from '@/components/SavingsCalculators';
import { CfdMargin, RiskOfRuin, EmergencyFund } from '@/components/MoreCalculators';
import { tools, getTool, toolHref } from '@/lib/catalog';
import { site } from '@/lib/site';

const Calc = { PositionSize, Expectancy, Compound, Drawdown, EtfPlan, EtfCost, Savings, Inflation, SavingsGoal, CfdMargin, RiskOfRuin, EmergencyFund };

export const dynamicParams = false;
export function generateStaticParams() {
  return site.langs.flatMap((lang) => tools.map((t) => ({ lang, slug: t.slug[lang] })));
}

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  const t = getTool(lang, slug);
  if (!t) return {};
  return {
    title: `${t[lang].name} | QuotAlfa`,
    robots: { index: false, follow: true },
    alternates: { canonical: `${site.url}${toolHref(lang, t)}` },
  };
}

export default async function Embed({ params }) {
  const { lang, slug } = await params;
  const t = getTool(lang, slug);
  if (!t) notFound();
  const Widget = Calc[t.key];
  return (
    <div className='p-2'>
      <Widget lang={lang} />
      <p className='mt-2 px-2 text-right text-xs text-mute'>
        <a href={`${site.url}${toolHref(lang, t)}`} target='_blank' rel='noopener' className='hover:text-brand'>
          {t[lang].name} · QuotAlfa →
        </a>
      </p>
    </div>
  );
}
