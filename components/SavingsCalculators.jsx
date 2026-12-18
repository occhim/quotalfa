'use client';
import { useState } from 'react';

// Calcolatori per risparmio e investimento con ETF. Funzionano in qualsiasi valuta.
// Convenzione: i rendimenti annui diventano mensili con (1 + r)^(1/12) − 1, il TER si sottrae dal rendimento annuo lordo.

const n = (v) => (Number.isFinite(+v) ? +v : 0);
const loc = (lang) => (lang === 'it' ? 'it-IT' : 'en-GB');
const money = (v, lang) => v.toLocaleString(loc(lang), { maximumFractionDigits: 2, minimumFractionDigits: 2, useGrouping: 'always' });
const pct = (v, lang) => v.toLocaleString(loc(lang), { style: 'percent', maximumFractionDigits: 2, minimumFractionDigits: 2 });

function Field({ label, value, onChange, step = 'any', suffix }) {
  return (
    <label className='block'>
      <span className='label'>{label}</span>
      <span className='relative block'>
        <input type='number' inputMode='decimal' step={step} value={value} onChange={(e) => onChange(e.target.value)} className='field num pr-10' />
        {suffix && <span className='pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 font-mono text-xs text-mute'>{suffix}</span>}
      </span>
    </label>
  );
}

function Out({ label, value, tone }) {
  return (
    <div className='flex items-baseline justify-between gap-4 border-b border-line py-2.5 last:border-0'>
      <span className='text-sm text-mute'>{label}</span>
      <span className={`num text-base ${tone === 'up' ? 'text-up' : tone === 'down' ? 'text-down' : 'text-text'}`}>{value}</span>
    </div>
  );
}

function Shell({ id, title, intro, children, results, extra }) {
  return (
    <section id={id} className='card scroll-mt-24 p-6 sm:p-7'>
      <h3 className='font-display text-2xl tracking-tight'>{title}</h3>
      <p className='mt-2 text-sm text-mute'>{intro}</p>
      <div className='mt-6 grid gap-6 md:grid-cols-2'>
        <div className='grid grid-cols-2 gap-4 content-start'>{children}</div>
        <div className='rounded-md border border-line bg-ink px-4 py-2' aria-live='polite'>{results}</div>
      </div>
      {extra}
    </section>
  );
}

const monthlyRate = (annual) => Math.pow(1 + annual, 1 / 12) - 1;
const whole = (v, lang) => Math.round(v).toLocaleString(loc(lang), { useGrouping: 'always' });

// Valore di un piano: capitale iniziale + versamento mensile (con eventuale costo d'acquisto % su ogni versamento).
function planPath({ init, monthly, years, annual, buyCost = 0 }) {
  const r = monthlyRate(annual);
  const months = Math.max(0, Math.round(years * 12));
  let v = init * (1 - buyCost);
  const byYear = [v];
  for (let m = 1; m <= months; m++) {
    v = v * (1 + r) + monthly * (1 - buyCost);
    if (m % 12 === 0) byYear.push(v);
  }
  return { value: v, byYear, months };
}

function Select({ label, value, onChange, options }) {
  return (
    <label className='block'>
      <span className='label'>{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)} className='field'>
        {options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select>
    </label>
  );
}

// Barre orizzontali: versato e crescita a intervalli regolari.
function Growth({ rows, lang, it }) {
  const max = Math.max(...rows.map((r) => r.value), 1);
  return (
    <div className='mt-6 border-t border-line pt-5'>
      <div className='mb-3 flex flex-wrap items-center gap-4 text-xs text-mute'>
        <span className='flex items-center gap-1.5'><span className='inline-block h-2.5 w-2.5 rounded-sm bg-brand' />{it ? 'Versato' : 'Contributed'}</span>
        <span className='flex items-center gap-1.5'><span className='inline-block h-2.5 w-2.5 rounded-sm bg-brand2' />{it ? 'Crescita' : 'Growth'}</span>
      </div>
      <div className='space-y-2'>
        {rows.map((r) => (
          <div key={r.year} className='grid grid-cols-[4.5rem_1fr_7rem] items-center gap-3 text-xs'>
            <span className='text-mute'>{it ? `Anno ${r.year}` : `Year ${r.year}`}</span>
            <span className='flex h-3.5 overflow-hidden rounded-sm bg-panel2'>
              <span className='h-full bg-brand' style={{ width: `${(Math.min(r.paid, r.value) / max) * 100}%` }} />
              <span className='h-full bg-brand2' style={{ width: `${(Math.max(r.value - r.paid, 0) / max) * 100}%` }} />
            </span>
            <span className='num text-right text-text'>{whole(r.value, lang)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function milestones(years) {
  const y = Math.max(1, Math.round(years));
  const step = Math.max(1, Math.ceil(y / 6));
  const out = [];
  for (let k = step; k < y; k += step) out.push(k);
  out.push(y);
  return out;
}

export function EtfPlan({ lang }) {
  const it = lang === 'it';
  const [init, setInit] = useState(1000), [monthly, setMonthly] = useState(200), [years, setYears] = useState(20);
  const [ret, setRet] = useState(6), [ter, setTer] = useState(0.2), [inf, setInf] = useState(2);
  const Y = Math.min(Math.max(n(years), 0), 60);
  const gross = n(ret) / 100, cost = n(ter) / 100;
  const net = (1 + gross) * (1 - cost) - 1;
  const withFees = planPath({ init: n(init), monthly: n(monthly), years: Y, annual: net });
  const noFees = planPath({ init: n(init), monthly: n(monthly), years: Y, annual: gross });
  const paid = n(init) + n(monthly) * withFees.months;
  const real = withFees.value / Math.pow(1 + n(inf) / 100, Y);
  const rows = Y >= 1 ? milestones(Y).map((y) => ({ year: y, value: withFees.byYear.at(y) ?? withFees.value, paid: n(init) + n(monthly) * 12 * y })) : [];
  return (
    <Shell id='etf-plan' title={it ? 'Piano di accumulo in ETF' : 'ETF savings plan'}
      intro={it ? 'Quanto può valere un versamento mensile in un ETF, al netto del TER e in potere d’acquisto di oggi. Rendimento ipotetico costante, imposte escluse.' : 'What a monthly investment in an ETF could be worth, after the TER and in today’s money. Constant hypothetical return, taxes excluded.'}
      results={<>
        <Out label={it ? 'Totale versato' : 'Total contributed'} value={money(paid, lang)} />
        <Out label={it ? 'Valore finale (netto TER)' : 'Final value (after TER)'} value={money(withFees.value, lang)} />
        <Out label={it ? 'Di cui crescita' : 'Of which growth'} value={money(withFees.value - paid, lang)} tone={withFees.value >= paid ? 'up' : 'down'} />
        <Out label={it ? 'Costo del TER nel periodo' : 'Cost of the TER over the period'} value={money(noFees.value - withFees.value, lang)} tone='down' />
        <Out label={it ? 'Valore in denaro di oggi' : 'Value in today’s money'} value={money(real, lang)} />
      </>}
      extra={rows.length > 0 && <Growth rows={rows} lang={lang} it={it} />}>
      <Field label={it ? 'Capitale iniziale' : 'Starting amount'} value={init} onChange={setInit} />
      <Field label={it ? 'Versamento mensile' : 'Monthly contribution'} value={monthly} onChange={setMonthly} />
      <Field label={it ? 'Anni' : 'Years'} value={years} onChange={setYears} step='1' />
      <Field label={it ? 'Rendimento annuo lordo' : 'Gross annual return'} value={ret} onChange={setRet} suffix='%' />
      <Field label={it ? 'TER dell’ETF' : 'ETF TER'} value={ter} onChange={setTer} suffix='%' />
      <Field label={it ? 'Inflazione annua' : 'Annual inflation'} value={inf} onChange={setInf} suffix='%' />
    </Shell>
  );
}

export function EtfCost({ lang }) {
  const it = lang === 'it';
  const [init, setInit] = useState(10000), [monthly, setMonthly] = useState(300), [years, setYears] = useState(20), [ret, setRet] = useState(6);
  const [terA, setTerA] = useState(0.07), [buyA, setBuyA] = useState(0.1), [terB, setTerB] = useState(0.6), [buyB, setBuyB] = useState(0.1);
  const Y = Math.min(Math.max(n(years), 0), 60), gross = n(ret) / 100;
  const run = (ter, buy) => planPath({ init: n(init), monthly: n(monthly), years: Y, annual: (1 + gross) * (1 - n(ter) / 100) - 1, buyCost: n(buy) / 100 }).value;
  const ideal = planPath({ init: n(init), monthly: n(monthly), years: Y, annual: gross }).value;
  const a = run(terA, buyA), b = run(terB, buyB);
  return (
    <Shell id='etf-cost' title={it ? 'Confronto costi tra due ETF' : 'ETF fee comparison'}
      intro={it ? 'Lo stesso piano in due ETF con costi diversi: quanto ti costa davvero ogni decimale di TER e di costo d’acquisto.' : 'The same plan in two ETFs with different costs: what every decimal of TER and purchase cost really takes from you.'}
      results={<>
        <Out label={it ? 'Valore finale ETF A' : 'Final value ETF A'} value={money(a, lang)} />
        <Out label={it ? 'Valore finale ETF B' : 'Final value ETF B'} value={money(b, lang)} />
        <Out label={it ? 'Differenza A − B' : 'Difference A − B'} value={money(a - b, lang)} tone={a - b >= 0 ? 'up' : 'down'} />
        <Out label={it ? 'Costi totali ETF A' : 'Total costs ETF A'} value={money(ideal - a, lang)} tone='down' />
        <Out label={it ? 'Costi totali ETF B' : 'Total costs ETF B'} value={money(ideal - b, lang)} tone='down' />
      </>}>
      <Field label={it ? 'Capitale iniziale' : 'Starting amount'} value={init} onChange={setInit} />
      <Field label={it ? 'Versamento mensile' : 'Monthly contribution'} value={monthly} onChange={setMonthly} />
      <Field label={it ? 'Anni' : 'Years'} value={years} onChange={setYears} step='1' />
      <Field label={it ? 'Rendimento annuo lordo' : 'Gross annual return'} value={ret} onChange={setRet} suffix='%' />
      <Field label='ETF A: TER' value={terA} onChange={setTerA} suffix='%' />
      <Field label={it ? 'ETF A: costo acquisto' : 'ETF A: purchase cost'} value={buyA} onChange={setBuyA} suffix='%' />
      <Field label='ETF B: TER' value={terB} onChange={setTerB} suffix='%' />
      <Field label={it ? 'ETF B: costo acquisto' : 'ETF B: purchase cost'} value={buyB} onChange={setBuyB} suffix='%' />
    </Shell>
  );
}

export function Savings({ lang }) {
  const it = lang === 'it';
  const [dep, setDep] = useState(10000), [rate, setRate] = useState(3), [months, setMonths] = useState(12), [freq, setFreq] = useState('12');
  const [tax, setTax] = useState(0), [inf, setInf] = useState(2);
  const P = n(dep), r = n(rate) / 100, t = Math.max(n(months), 0) / 12;
  const k = n(freq);
  const final = k > 0 ? P * Math.pow(1 + r / k, k * t) : P * (1 + r * t);
  const gross = final - P, taxAmt = Math.max(gross, 0) * Math.min(Math.max(n(tax), 0), 100) / 100, netInt = gross - taxAmt;
  const netYield = P > 0 && t > 0 ? Math.pow((P + netInt) / P, 1 / t) - 1 : 0;
  const realYield = (1 + netYield) / (1 + n(inf) / 100) - 1;
  return (
    <Shell id='savings-interest' title={it ? 'Interessi su conto risparmio o deposito' : 'Savings account and term deposit interest'}
      intro={it ? 'Interessi lordi e netti di un deposito, rendimento annuo effettivo e rendimento reale dopo l’inflazione.' : 'Gross and net interest on a deposit, effective annual yield and real yield after inflation.'}
      results={<>
        <Out label={it ? 'Interessi lordi' : 'Gross interest'} value={money(gross, lang)} />
        <Out label={it ? 'Imposte sugli interessi' : 'Tax on interest'} value={money(taxAmt, lang)} tone={taxAmt > 0 ? 'down' : undefined} />
        <Out label={it ? 'Interessi netti' : 'Net interest'} value={money(netInt, lang)} tone='up' />
        <Out label={it ? 'Saldo finale netto' : 'Final net balance'} value={money(P + netInt, lang)} />
        <Out label={it ? 'Rendimento annuo netto' : 'Net annual yield'} value={pct(netYield, lang)} />
        <Out label={it ? 'Rendimento reale (dopo inflazione)' : 'Real yield (after inflation)'} value={pct(realYield, lang)} tone={realYield >= 0 ? 'up' : 'down'} />
      </>}>
      <Field label={it ? 'Importo depositato' : 'Amount deposited'} value={dep} onChange={setDep} />
      <Field label={it ? 'Tasso annuo lordo' : 'Gross annual rate'} value={rate} onChange={setRate} suffix='%' />
      <Field label={it ? 'Durata in mesi' : 'Term in months'} value={months} onChange={setMonths} step='1' />
      <Select label={it ? 'Capitalizzazione' : 'Compounding'} value={freq} onChange={setFreq}
        options={it ? [['12', 'Mensile'], ['4', 'Trimestrale'], ['1', 'Annuale'], ['0', 'A scadenza']] : [['12', 'Monthly'], ['4', 'Quarterly'], ['1', 'Annually'], ['0', 'At maturity']]} />
      <Field label={it ? 'Imposta sugli interessi' : 'Tax on interest'} value={tax} onChange={setTax} suffix='%' />
      <Field label={it ? 'Inflazione annua' : 'Annual inflation'} value={inf} onChange={setInf} suffix='%' />
    </Shell>
  );
}

export function Inflation({ lang }) {
  const it = lang === 'it';
  const [amt, setAmt] = useState(10000), [years, setYears] = useState(10), [inf, setInf] = useState(3), [ret, setRet] = useState(2);
  const Y = Math.max(n(years), 0), i = n(inf) / 100, g = n(ret) / 100;
  const factor = Math.pow(1 + i, Y);
  const power = n(amt) / factor;
  const realRet = (1 + g) / (1 + i) - 1;
  const grown = n(amt) * Math.pow(1 + g, Y);
  return (
    <Shell id='inflation' title={it ? 'Inflazione e potere d’acquisto' : 'Inflation and purchasing power'}
      intro={it ? 'Quanto perde una somma ferma, quanto serve in futuro per comprare le stesse cose e qual è il tuo rendimento reale.' : 'How much idle money loses, how much you will need to buy the same things, and what your real return is.'}
      results={<>
        <Out label={it ? 'Potere d’acquisto se resta fermo' : 'Purchasing power if left idle'} value={money(power, lang)} tone='down' />
        <Out label={it ? 'Perdita di potere d’acquisto' : 'Loss of purchasing power'} value={pct(1 - 1 / factor, lang)} tone='down' />
        <Out label={it ? 'Somma necessaria tra ' + Y + ' anni' : `Amount needed in ${Y} years`} value={money(n(amt) * factor, lang)} />
        <Out label={it ? 'Rendimento reale annuo' : 'Real annual return'} value={pct(realRet, lang)} tone={realRet >= 0 ? 'up' : 'down'} />
        <Out label={it ? 'Valore investito, in denaro di oggi' : 'Invested value in today’s money'} value={money(grown / factor, lang)} />
      </>}>
      <Field label={it ? 'Importo di oggi' : 'Amount today'} value={amt} onChange={setAmt} />
      <Field label={it ? 'Anni' : 'Years'} value={years} onChange={setYears} step='1' />
      <Field label={it ? 'Inflazione annua media' : 'Average annual inflation'} value={inf} onChange={setInf} suffix='%' />
      <Field label={it ? 'Rendimento annuo nominale' : 'Nominal annual return'} value={ret} onChange={setRet} suffix='%' />
    </Shell>
  );
}

export function SavingsGoal({ lang }) {
  const it = lang === 'it';
  const [goal, setGoal] = useState(50000), [years, setYears] = useState(10), [start, setStart] = useState(2000), [ret, setRet] = useState(4), [inf, setInf] = useState(2);
  const Y = Math.max(n(years), 0), m = Math.round(Y * 12), r = monthlyRate(n(ret) / 100);
  const target = n(goal) * Math.pow(1 + n(inf) / 100, Y);
  const fromStart = n(start) * Math.pow(1 + r, m);
  const gap = Math.max(target - fromStart, 0);
  const pmt = m > 0 ? (r === 0 ? gap / m : gap * r / (Math.pow(1 + r, m) - 1)) : gap;
  const paid = n(start) + pmt * m;
  return (
    <Shell id='savings-goal' title={it ? 'Obiettivo di risparmio' : 'Savings goal'}
      intro={it ? 'Quanto mettere da parte ogni mese per raggiungere una cifra, espressa in denaro di oggi, entro una data.' : 'How much to put aside each month to reach a sum, expressed in today’s money, by a given date.'}
      results={<>
        <Out label={it ? 'Risparmio mensile necessario' : 'Monthly saving needed'} value={money(pmt, lang)} tone='up' />
        <Out label={it ? 'Obiettivo in denaro futuro' : 'Goal in future money'} value={money(target, lang)} />
        <Out label={it ? 'Totale versato' : 'Total contributed'} value={money(paid, lang)} />
        <Out label={it ? 'Di cui dal rendimento' : 'Of which from returns'} value={money(Math.max(target - paid, 0), lang)} />
      </>}>
      <Field label={it ? 'Obiettivo (denaro di oggi)' : 'Goal (today’s money)'} value={goal} onChange={setGoal} />
      <Field label={it ? 'Anni' : 'Years'} value={years} onChange={setYears} step='1' />
      <Field label={it ? 'Già risparmiato' : 'Already saved'} value={start} onChange={setStart} />
      <Field label={it ? 'Rendimento annuo atteso' : 'Expected annual return'} value={ret} onChange={setRet} suffix='%' />
      <Field label={it ? 'Inflazione annua' : 'Annual inflation'} value={inf} onChange={setInf} suffix='%' />
    </Shell>
  );
}
