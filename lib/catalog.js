// Catalogo completo dei calcolatori: risparmio ed ETF (lib/tools-savings.js) + rischio nel trading (lib/tools.js).
import { tools as base } from '@/lib/tools';
import { savingsTools } from '@/lib/tools-savings';
import { moreTools } from '@/lib/tools-more';
import { extraRelated } from '@/lib/related-extra';

const order = ['EtfPlan', 'EtfCost', 'Savings', 'Inflation', 'SavingsGoal', 'EmergencyFund', 'Compound', 'PositionSize', 'Expectancy', 'Drawdown', 'RiskOfRuin', 'CfdMargin'];

const withExtra = (t) => {
  const x = extraRelated[t.key];
  return x ? { ...t, related: { en: [...t.related.en, ...x.en], it: [...t.related.it, ...x.it] } } : t;
};

export const tools = [...savingsTools, ...moreTools, ...base.map((t) => ({ ...t, group: t.key === 'Compound' ? 'invest' : 'trading' }))]
  .map(withExtra)
  .sort((a, b) => order.indexOf(a.key) - order.indexOf(b.key));

export const toolGroups = (lang) => [
  { id: 'invest', title: lang === 'it' ? 'Risparmio, ETF e investimento' : 'Saving, ETFs and investing', items: tools.filter((t) => t.group === 'invest') },
  { id: 'trading', title: lang === 'it' ? 'Rischio nel trading' : 'Trading risk', items: tools.filter((t) => t.group === 'trading') },
];

export const getTool = (lang, slug) => tools.find((t) => t.slug[lang] === slug);
export const toolHref = (lang, t) => `/${lang}/tools/${t.slug[lang]}`;
