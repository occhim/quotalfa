'use client';
import { useState } from 'react';

// Calcolatori aggiuntivi: margine CFD, rischio di rovina (simulazione Monte Carlo), fondo di emergenza.

const n = (v) => (Number.isFinite(+v) ? +v : 0);
const loc = (lang) => (lang === 'it' ? 'it-IT' : 'en-GB');
const money = (v, lang) => v.toLocaleString(loc(lang), { maximumFractionDigits: 2, minimumFractionDigits: 2, useGrouping: 'always' });
const pct = (v, lang) => v.toLocaleString(loc(lang), { style: 'percent', maximumFractionDigits: 1, minimumFractionDigits: 1 });
const num = (v, lang, d = 2) => v.toLocaleString(loc(lang), { maximumFractionDigits: d, minimumFractionDigits: d });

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

function Shell({ id, title, intro, children, results, note }) {
  return (
    <section id={id} className='card scroll-mt-24 p-6 sm:p-7'>
      <h3 className='font-display text-2xl tracking-tight'>{title}</h3>
      <p className='mt-2 text-sm text-mute'>{intro}</p>
      <div className='mt-6 grid gap-6 md:grid-cols-2'>
        <div className='grid grid-cols-2 gap-4 content-start'>{children}</div>
        <div className='rounded-md border border-line bg-ink px-4 py-2' aria-live='polite'>{results}</div>
      </div>
      {note && <p className='mt-4 text-xs leading-relaxed text-mute'>{note}</p>}
    </section>
  );
}

export function CfdMargin({ lang }) {
  const it = lang === 'it';
  const [account, setAccount] = useState(5000), [price, setPrice] = useState(1.1), [size, setSize] = useState(100000), [lots, setLots] = useState(0.1);
  const [lev, setLev] = useState(30), [stop, setStop] = useState(0.002), [fin, setFin] = useState(6), [days, setDays] = useState(5);
  const units = n(size) * n(lots);
  const notional = units * n(price);
  const margin = n(lev) > 0 ? notional / n(lev) : notional;
  const point = units;
  const loss = units * Math.abs(n(stop));
  const overnight = notional * n(fin) / 100 / 365 * Math.max(n(days), 0);
  const exposure = n(account) > 0 ? notional / n(account) : 0;
  return (
    <Shell id='cfd-margin' title={it ? 'Margine e rischio di un CFD' : 'CFD margin and risk'}
      intro={it ? 'Esposizione reale, margine richiesto, perdita allo stop e costo di finanziamento di una posizione a leva. Funziona per forex, indici, materie prime e azioni.' : 'Real exposure, required margin, loss at the stop and financing cost of a leveraged position. Works for forex, indices, commodities and shares.'}
      results={<>
        <Out label={it ? 'Valore nominale della posizione' : 'Notional value'} value={money(notional, lang)} />
        <Out label={it ? 'Margine richiesto' : 'Margin required'} value={money(margin, lang)} />
        <Out label={it ? 'Leva effettiva sul conto' : 'Effective leverage on the account'} value={`${num(exposure, lang, 1)}×`} tone={exposure > 10 ? 'down' : undefined} />
        <Out label={it ? 'Valore di 1 punto di prezzo' : 'Value of a 1.0 price move'} value={money(point, lang)} />
        <Out label={it ? 'Perdita se scatta lo stop' : 'Loss if the stop is hit'} value={`${money(loss, lang)} (${pct(n(account) > 0 ? loss / n(account) : 0, lang)})`} tone='down' />
        <Out label={it ? 'Costo overnight stimato' : 'Estimated overnight cost'} value={money(overnight, lang)} tone='down' />
      </>}
      note={it ? 'I CFD sono prodotti complessi con leva: la maggior parte dei conti retail perde denaro. Margini, tassi di finanziamento e dimensioni dei contratti cambiano da broker a broker: usa i valori del tuo.' : 'CFDs are complex leveraged products and most retail accounts lose money with them. Margins, financing rates and contract sizes differ between brokers: use your own broker’s figures.'}>
      <Field label={it ? 'Capitale del conto' : 'Account balance'} value={account} onChange={setAccount} />
      <Field label={it ? 'Prezzo dello strumento' : 'Instrument price'} value={price} onChange={setPrice} />
      <Field label={it ? 'Unità per lotto' : 'Units per lot'} value={size} onChange={setSize} />
      <Field label={it ? 'Lotti' : 'Lots'} value={lots} onChange={setLots} />
      <Field label={it ? 'Leva (es. 30 = 1:30)' : 'Leverage (e.g. 30 = 1:30)'} value={lev} onChange={setLev} />
      <Field label={it ? 'Distanza dello stop (prezzo)' : 'Stop distance (price)'} value={stop} onChange={setStop} />
      <Field label={it ? 'Tasso di finanziamento annuo' : 'Annual financing rate'} value={fin} onChange={setFin} suffix='%' />
      <Field label={it ? 'Notti di detenzione' : 'Nights held'} value={days} onChange={setDays} step='1' />
    </Shell>
  );
}

// Generatore pseudo-casuale con seme fisso: stesso risultato sul server e nel browser.
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function simulate({ win, rr, risk, ruin, trades, runs = 2000 }) {
  const rand = rng(20261218);
  let ruined = 0;
  const finals = [];
  const dds = [];
  for (let r = 0; r < runs; r++) {
    let eq = 1, peak = 1, maxDd = 0, dead = false;
    for (let i = 0; i < trades; i++) {
      const stake = eq * risk;
      eq += rand() < win ? stake * rr : -stake;
      if (eq > peak) peak = eq;
      const dd = 1 - eq / peak;
      if (dd > maxDd) maxDd = dd;
      if (!dead && dd >= ruin) dead = true;
    }
    if (dead) ruined++;
    finals.push(eq);
    dds.push(maxDd);
  }
  finals.sort((a, b) => a - b);
  dds.sort((a, b) => a - b);
  return { pRuin: ruined / runs, median: finals[Math.floor(runs / 2)], dd95: dds[Math.floor(runs * 0.95)] };
}

export function RiskOfRuin({ lang }) {
  const it = lang === 'it';
  const [win, setWin] = useState(45), [rr, setRr] = useState(1.5), [risk, setRisk] = useState(2), [ruin, setRuin] = useState(30), [trades, setTrades] = useState(200);
  const W = Math.min(Math.max(n(win), 0), 100) / 100, R = Math.max(n(rr), 0), K = Math.min(Math.max(n(risk), 0), 100) / 100;
  const T = Math.min(Math.max(Math.round(n(trades)), 1), 1000), D = Math.min(Math.max(n(ruin), 1), 100) / 100;
  const s = simulate({ win: W, rr: R, risk: K, ruin: D, trades: T });
  const exp = W * R - (1 - W);
  return (
    <Shell id='risk-of-ruin' title={it ? 'Rischio di rovina' : 'Risk of ruin'}
      intro={it ? 'Quante volte, su 2.000 simulazioni, una strategia con queste statistiche tocca il drawdown che consideri inaccettabile. Rischio in percentuale del capitale corrente.' : 'How often, out of 2,000 simulations, a strategy with these statistics hits the drawdown you consider unacceptable. Risk as a percentage of current equity.'}
      results={<>
        <Out label={it ? 'Expectancy per trade' : 'Expectancy per trade'} value={`${num(exp, lang)} R`} tone={exp >= 0 ? 'up' : 'down'} />
        <Out label={it ? 'Probabilità di toccare il drawdown limite' : 'Probability of hitting the drawdown limit'} value={pct(s.pRuin, lang)} tone={s.pRuin > 0.1 ? 'down' : 'up'} />
        <Out label={it ? 'Drawdown massimo nel 5% dei casi peggiori' : 'Max drawdown in the worst 5% of runs'} value={pct(s.dd95, lang)} tone='down' />
        <Out label={it ? 'Capitale finale mediano (inizio = 100)' : 'Median final equity (start = 100)'} value={num(s.median * 100, lang, 1)} tone={s.median >= 1 ? 'up' : 'down'} />
      </>}
      note={it ? 'Simulazione con risultati indipendenti e statistiche costanti: nella realtà win rate e rapporto cambiano e le perdite possono arrivare in serie più lunghe. Usala per confrontare livelli di rischio, non come previsione.' : 'Simulation with independent trades and constant statistics: in reality win rate and reward/risk change, and losses can cluster in longer streaks. Use it to compare risk levels, not as a forecast.'}>
      <Field label='Win rate' value={win} onChange={setWin} suffix='%' />
      <Field label={it ? 'Rapporto rendimento/rischio' : 'Reward/risk ratio'} value={rr} onChange={setRr} />
      <Field label={it ? 'Rischio per trade' : 'Risk per trade'} value={risk} onChange={setRisk} suffix='%' />
      <Field label={it ? 'Drawdown inaccettabile' : 'Unacceptable drawdown'} value={ruin} onChange={setRuin} suffix='%' />
      <Field label={it ? 'Numero di trade' : 'Number of trades'} value={trades} onChange={setTrades} step='1' />
    </Shell>
  );
}

export function EmergencyFund({ lang }) {
  const it = lang === 'it';
  const [spend, setSpend] = useState(1800), [months, setMonths] = useState(6), [have, setHave] = useState(3000), [save, setSave] = useState(400), [rate, setRate] = useState(2);
  const target = n(spend) * Math.max(n(months), 0);
  const gap = Math.max(target - n(have), 0);
  const r = Math.pow(1 + n(rate) / 100, 1 / 12) - 1;
  let bal = n(have), m = 0;
  while (bal < target && m < 600 && n(save) > 0) { bal = bal * (1 + r) + n(save); m++; }
  const reach = bal >= target;
  return (
    <Shell id='emergency-fund' title={it ? 'Fondo di emergenza' : 'Emergency fund'}
      intro={it ? 'Quanto deve valere il tuo fondo di emergenza, quanto ti manca e in quanti mesi lo completi con il risparmio mensile.' : 'How big your emergency fund should be, how much is missing and how many months it takes to complete it with your monthly saving.'}
      results={<>
        <Out label={it ? 'Obiettivo del fondo' : 'Fund target'} value={money(target, lang)} />
        <Out label={it ? 'Già coperto' : 'Already covered'} value={pct(target > 0 ? Math.min(n(have) / target, 1) : 1, lang)} tone='up' />
        <Out label={it ? 'Cifra mancante' : 'Amount missing'} value={money(gap, lang)} tone={gap > 0 ? 'down' : 'up'} />
        <Out label={it ? 'Mesi per completarlo' : 'Months to complete it'} value={gap === 0 ? (it ? 'Completo' : 'Complete') : reach ? String(m) : (it ? 'Oltre 50 anni' : 'Over 50 years')} />
      </>}>
      <Field label={it ? 'Spese essenziali al mese' : 'Essential monthly spending'} value={spend} onChange={setSpend} />
      <Field label={it ? 'Mesi da coprire' : 'Months to cover'} value={months} onChange={setMonths} step='1' />
      <Field label={it ? 'Già messo da parte' : 'Already set aside'} value={have} onChange={setHave} />
      <Field label={it ? 'Risparmio mensile' : 'Monthly saving'} value={save} onChange={setSave} />
      <Field label={it ? 'Tasso del conto' : 'Account interest rate'} value={rate} onChange={setRate} suffix='%' />
    </Shell>
  );
}
