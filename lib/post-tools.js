// Calcolatori collegati a ogni articolo (chiave = id del frontmatter, uguale in IT e EN).
// Il primo della lista è quello messo più in evidenza. Gli articoli non elencati qui
// usano i calcolatori che li citano in `related` (lib/tools*.js) e poi quelli della loro categoria.
import { tools } from '@/lib/catalog';

export const postTools = {
  'pillar-risk-management': ['RiskOfRuin', 'PositionSize', 'CfdMargin', 'Drawdown'],
  'pillar-etf-investing': ['EtfPlan', 'EtfCost', 'Compound', 'Inflation'],
  'pillar-saving-system': ['SavingsGoal', 'EmergencyFund', 'Savings', 'Inflation'],
  'how-to-choose-your-first-etf': ['EtfCost', 'EtfPlan', 'Compound'],
  'government-bonds-yield-risk': ['Inflation', 'Savings', 'Compound'],
  'expert-advisor-what-it-is': ['Drawdown', 'RiskOfRuin', 'Expectancy'],
  'trading-journal-when-not-to-trade': ['Expectancy', 'Drawdown', 'RiskOfRuin'],
  'candlestick-patterns-five-that-matter': ['PositionSize', 'Expectancy', 'CfdMargin'],
  'pin-bar-engulfing-when-they-work': ['PositionSize', 'Expectancy', 'CfdMargin'],
  'false-breakouts-filter': ['PositionSize', 'Expectancy', 'RiskOfRuin'],
  'moving-averages-trading-what-they-do': ['PositionSize', 'Expectancy', 'CfdMargin'],
  'rsi-three-correct-uses-one-common-mistake': ['PositionSize', 'Expectancy', 'CfdMargin'],
  'price-action': ['PositionSize', 'CfdMargin', 'Expectancy'],
  'pullback-trading-enter-trend': ['PositionSize', 'CfdMargin', 'RiskOfRuin'],
  'trend-following-basic-rules': ['PositionSize', 'Drawdown', 'RiskOfRuin'],
  'macro-calendar': ['Inflation', 'Savings', 'EtfPlan'],
};

const fallback = { trading: ['PositionSize', 'RiskOfRuin', 'CfdMargin', 'Expectancy'], fp: ['EtfPlan', 'EtfCost', 'Compound', 'Inflation'], macro: ['Inflation', 'Savings', 'EtfPlan', 'Compound'] };
const byKey = (k) => tools.find((t) => t.key === k);

// Fino a `n` calcolatori per un articolo, senza doppioni.
export function toolsForPost(post, n = 4) {
  const keys = [
    ...(postTools[post.id] || []),
    ...tools.filter((t) => t.related[post.lang]?.includes(post.slug)).map((t) => t.key),
    ...(fallback[post.pillar] || fallback.fp),
  ];
  return [...new Set(keys)].map(byKey).filter(Boolean).slice(0, n);
}

// Id degli articoli che indicano questo calcolatore in postTools (per la sezione "Approfondisci").
export const postIdsForTool = (key) => Object.keys(postTools).filter((id) => postTools[id].includes(key));
