// Pagine dedicate ai calcolatori: testi, FAQ e collegamenti per lingua.
// key = componente in components/Calculators.jsx; anchor = id della sezione in /tools.

export const tools = [
  {
    key: 'PositionSize',
    anchor: 'position-size',
    slug: { en: 'position-size-calculator', it: 'calcolatore-position-size' },
    related: {
      en: ['position-sizing-one-percent-rule', 'stop-loss-placement-where-to-put-it', 'atr-stop-loss-how-to-use-volatility'],
      it: ['position-sizing-regola-dell-1-per-cento', 'stop-loss-dove-metterlo-e-dove-no', 'atr-stop-loss-volatilita-dimensionare-lo-stop'],
    },
    en: {
      name: 'Position size calculator',
      title: 'Position Size Calculator: How Many Units to Buy for Your Risk',
      description: 'Free position size calculator: enter capital, risk % and stop loss to get units, position value and money at risk. Formula and worked example.',
      h1: 'Position size calculator',
      lead: 'Enter your capital, the share of it you are willing to lose on one trade and your stop loss. The calculator tells you how many units to buy so that a stopped-out trade costs exactly what you planned.',
      body: `## How the calculation works

Position sizing starts from the loss, not from the amount you want to invest. You first decide how much of the account a single trade may cost, then you let the distance to the stop decide how big the position is.

**Money at risk = Capital × Risk %**

**Units = Money at risk ÷ |Entry − Stop|**

The position value is simply units × entry price. If it is larger than your capital, the trade only works with leverage, and that is worth knowing before you click.

## Worked example

- Capital: 10,000
- Risk per trade: 1% → 100 at risk
- Entry: 50, stop: 48 → 2 of risk per unit
- Units: 100 ÷ 2 = **50 units**, worth 2,500 (25% of the account)

If the stop is hit you lose 100, plus costs. Move the stop to 45 and the same 1% buys only 20 units: a wider stop means a smaller position, never a bigger risk.

## Forex and CFDs: the same logic in lots

With currency pairs the risk per unit is expressed in pips. The formula becomes:

**Lots = Money at risk ÷ (Stop in pips × Pip value per lot)**

On EUR/USD with a USD account a standard lot is worth about 10 USD per pip. Risking 100 with a 25-pip stop gives 100 ÷ (25 × 10) = **0.4 lots**. Check the pip value your platform shows for your account currency, because it changes from instrument to instrument.

## Common mistakes

- **Choosing the size first and the stop later.** The stop then ends up where it hurts least, not where the trade idea is proven wrong.
- **Ignoring costs.** Spread, commissions and slippage make the real loss slightly larger than the planned one.
- **Using the same size on every instrument.** A volatile market needs a wider stop and therefore fewer units.`,
      faq: [
        ['What percentage should I risk per trade?', 'Many traders use between 0.5% and 2% of the account per trade. The lower the figure, the longer you survive a losing streak: with 1% risk, ten consecutive losses cost about 9.6% of the account.'],
        ['Does the calculator work in any currency?', 'Yes. Enter capital, entry and stop in the same currency, the one of your account, and every result comes out in that currency.'],
        ['Why is my position value larger than my capital?', 'Because the stop is very close to the entry. The risk is still the percentage you chose, but the position needs leverage. Check your broker margin requirements before trading it.'],
        ['Are costs included?', 'No. The result excludes spread, commissions, swaps and slippage, so the real loss on a stopped trade will be slightly higher.'],
      ],
    },
    it: {
      name: 'Calcolatore di position size',
      title: 'Calcolatore Position Size: quante unità comprare in base al rischio',
      description: 'Calcolatore gratuito di position size: inserisci capitale, rischio % e stop loss e ottieni unità, controvalore e rischio in denaro. Formula ed esempio.',
      h1: 'Calcolatore di position size',
      lead: 'Inserisci il capitale, la quota che sei disposto a perdere su un singolo trade e lo stop loss. Il calcolatore ti dice quante unità comprare perché uno stop costi esattamente quanto avevi deciso.',
      body: `## Come funziona il calcolo

Il dimensionamento parte dalla perdita, non dalla cifra che vuoi investire. Prima decidi quanto del conto può costare un trade, poi è la distanza dello stop a stabilire quanto è grande la posizione.

**Rischio in denaro = Capitale × Rischio %**

**Unità = Rischio in denaro ÷ |Ingresso − Stop|**

Il controvalore è unità × prezzo di ingresso. Se supera il capitale, il trade si può fare solo con la leva: meglio saperlo prima di cliccare.

## Esempio pratico

- Capitale: 10.000
- Rischio per trade: 1% → 100 a rischio
- Ingresso: 50, stop: 48 → 2 di rischio per unità
- Unità: 100 ÷ 2 = **50 unità**, per un controvalore di 2.500 (25% del conto)

Se scatta lo stop perdi 100, più i costi. Sposta lo stop a 45 e lo stesso 1% compra solo 20 unità: uno stop più largo significa una posizione più piccola, mai un rischio più grande.

## Forex e CFD: la stessa logica in lotti

Sulle coppie di valute il rischio per unità si misura in pip. La formula diventa:

**Lotti = Rischio in denaro ÷ (Stop in pip × Valore del pip per lotto)**

Su EUR/USD con un conto in dollari un lotto standard vale circa 10 USD per pip. Rischiando 100 con uno stop di 25 pip ottieni 100 ÷ (25 × 10) = **0,4 lotti**. Controlla il valore del pip che mostra la tua piattaforma nella valuta del conto, perché cambia da strumento a strumento.

## Errori frequenti

- **Scegliere prima la size e poi lo stop.** Lo stop finisce dove fa meno male, non dove l’idea del trade risulta sbagliata.
- **Dimenticare i costi.** Spread, commissioni e slippage rendono la perdita reale un po’ più grande di quella pianificata.
- **Usare la stessa size su ogni strumento.** Un mercato più volatile richiede uno stop più ampio e quindi meno unità.`,
      faq: [
        ['Che percentuale conviene rischiare per trade?', 'Molti trader usano tra lo 0,5% e il 2% del conto per operazione. Più la cifra è bassa, più a lungo resisti a una serie negativa: con l’1% di rischio, dieci perdite consecutive costano circa il 9,6% del conto.'],
        ['Il calcolatore funziona con qualsiasi valuta?', 'Sì. Inserisci capitale, ingresso e stop nella stessa valuta, quella del conto, e ogni risultato sarà espresso in quella valuta.'],
        ['Perché il controvalore supera il mio capitale?', 'Perché lo stop è molto vicino all’ingresso. Il rischio resta la percentuale scelta, ma la posizione richiede leva. Verifica i requisiti di margine del tuo intermediario prima di aprirla.'],
        ['I costi sono inclusi?', 'No. Il risultato esclude spread, commissioni, swap e slippage: la perdita reale su uno stop sarà leggermente superiore.'],
      ],
    },
  },
  {
    key: 'Expectancy',
    anchor: 'expectancy',
    slug: { en: 'trading-expectancy-calculator', it: 'calcolatore-expectancy-trading' },
    related: {
      en: ['expectancy-risk-reward-win-rate', 'trading-journal-weekly-review-20-minutes', 'trading-journal-recurring-mistake-how-to-find-it'],
      it: ['expectancy-rischio-rendimento-win-rate', 'diario-del-trader-revisione-settimanale-20-minuti', 'diario-del-trader-errore-che-si-ripete-come-individuarlo'],
    },
    en: {
      name: 'Trading expectancy calculator',
      title: 'Trading Expectancy Calculator: Win Rate, Risk/Reward and Breakeven',
      description: 'Free expectancy calculator: combine win rate, average win and average loss to see what each trade is worth in R and the breakeven win rate you need.',
      h1: 'Trading expectancy calculator',
      lead: 'Win rate alone says nothing. Combine it with your average win and average loss to see what one trade of your system is worth on average, and the minimum win rate it needs to stay profitable.',
      body: `## The formula

Expectancy measures the average result per trade, expressed in R, where 1R is the amount you risk on a trade.

**Expectancy = Win rate × Average win − (1 − Win rate) × Average loss**

**Breakeven win rate = Average loss ÷ (Average win + Average loss)**

A positive expectancy means the system makes money over many trades, before costs. A negative one means it loses money however disciplined you are.

## Worked example

- Win rate: 40%
- Average win: 2R, average loss: 1R
- Expectancy: 0.40 × 2 − 0.60 × 1 = **+0.20R per trade**
- Breakeven win rate: 1 ÷ (2 + 1) = **33.3%**
- Over 100 trades: about +20R, before costs

Six losers out of ten and the system still earns, because winners are twice the size of losers. Flip it round, with a 70% win rate, 0.5R wins and 1.5R losses, and expectancy is 0.70 × 0.5 − 0.30 × 1.5 = −0.10R: a high win rate that loses money.

## How to get reliable inputs

- **Use a trading journal**, not memory. Record risk, result and R for every trade.
- **Wait for a meaningful sample.** Twenty trades can produce almost any win rate by chance; a few hundred tell you much more.
- **Measure R after costs.** Spread and commissions shrink wins and enlarge losses, especially on short-term systems.

## What expectancy does not tell you

It says nothing about how bumpy the ride is. Two systems with the same expectancy can have very different losing streaks and drawdowns, so read it together with the drawdown calculator.`,
      faq: [
        ['What is a good expectancy in trading?', 'Any value reliably above zero after costs is a working edge. What matters is that it is measured on a large enough sample and that it survives costs, not the size of the number alone.'],
        ['What does R mean?', 'R is the amount risked on a trade, from entry to stop. A trade that gains twice the risk is +2R; a full stop is −1R. Using R lets you compare trades of different sizes.'],
        ['Can a system with a low win rate be profitable?', 'Yes, if average wins are large enough. With 2R wins and 1R losses, any win rate above 33.3% is profitable before costs.'],
        ['Are costs included?', 'No. Subtract spread, commissions and slippage from your average win and add them to your average loss before entering the values.'],
      ],
    },
    it: {
      name: 'Calcolatore di expectancy',
      title: 'Calcolatore Expectancy Trading: win rate, rischio/rendimento e pareggio',
      description: 'Calcolatore gratuito di expectancy: combina win rate, vincita media e perdita media per sapere quanto vale ogni trade in R e il win rate di pareggio.',
      h1: 'Calcolatore di expectancy',
      lead: 'Il win rate da solo non dice nulla. Combinalo con vincita media e perdita media per sapere quanto vale in media un trade del tuo sistema e qual è il win rate minimo per restare in guadagno.',
      body: `## La formula

L’expectancy misura il risultato medio per trade espresso in R, dove 1R è la cifra che rischi su un’operazione.

**Expectancy = Win rate × Vincita media − (1 − Win rate) × Perdita media**

**Win rate di pareggio = Perdita media ÷ (Vincita media + Perdita media)**

Un’expectancy positiva significa che il sistema guadagna su molti trade, al lordo dei costi. Una negativa significa che perde, per quanto tu sia disciplinato.

## Esempio pratico

- Win rate: 40%
- Vincita media: 2R, perdita media: 1R
- Expectancy: 0,40 × 2 − 0,60 × 1 = **+0,20R per trade**
- Win rate di pareggio: 1 ÷ (2 + 1) = **33,3%**
- Su 100 trade: circa +20R, al lordo dei costi

Sei perdite su dieci e il sistema guadagna lo stesso, perché le vincite sono il doppio delle perdite. Al contrario, con win rate del 70%, vincite da 0,5R e perdite da 1,5R l’expectancy è 0,70 × 0,5 − 0,30 × 1,5 = −0,10R: un win rate alto che perde soldi.

## Come ottenere dati affidabili

- **Usa un diario di trading**, non la memoria. Registra rischio, risultato e R di ogni operazione.
- **Aspetta un campione significativo.** Venti trade possono dare quasi qualsiasi win rate per puro caso; qualche centinaio dice molto di più.
- **Misura gli R al netto dei costi.** Spread e commissioni riducono le vincite e aumentano le perdite, soprattutto nei sistemi di breve periodo.

## Cosa l’expectancy non dice

Non dice quanto è accidentato il percorso. Due sistemi con la stessa expectancy possono avere serie negative e drawdown molto diversi: leggila insieme al calcolatore di drawdown.`,
      faq: [
        ['Qual è una buona expectancy nel trading?', 'Qualsiasi valore stabilmente sopra zero al netto dei costi indica un vantaggio reale. Conta che sia misurata su un campione abbastanza ampio e che resista ai costi, più della grandezza del numero.'],
        ['Cosa significa R?', 'R è la cifra rischiata su un trade, dall’ingresso allo stop. Un trade che guadagna il doppio del rischio vale +2R; uno stop pieno vale −1R. Gli R permettono di confrontare trade di dimensioni diverse.'],
        ['Un sistema con win rate basso può guadagnare?', 'Sì, se le vincite medie sono abbastanza grandi. Con vincite da 2R e perdite da 1R, qualsiasi win rate sopra il 33,3% è profittevole al lordo dei costi.'],
        ['I costi sono inclusi?', 'No. Sottrai spread, commissioni e slippage dalla vincita media e aggiungili alla perdita media prima di inserire i valori.'],
      ],
    },
  },
  {
    key: 'Compound',
    anchor: 'compound',
    slug: { en: 'compound-interest-calculator', it: 'calcolatore-interesse-composto' },
    related: {
      en: ['etf-savings-plan-how-it-works', 'etf-costs-ter-spread-fees-true-cost', 'inflation-savings-purchasing-power-cash'],
      it: ['pac-etf-come-funziona-piano-di-accumulo', 'costi-etf-ter-spread-commissioni', 'inflazione-risparmi-potere-d-acquisto-conto'],
    },
    en: {
      name: 'Compound interest calculator',
      title: 'Compound Interest Calculator with Monthly Contributions',
      description: 'Free compound interest calculator with monthly contributions: see total paid in, final value and growth for any amount, return and number of years.',
      h1: 'Compound interest calculator',
      lead: 'See how a starting amount plus a regular monthly contribution can grow at a constant hypothetical return, and how much of the final value comes from growth rather than from what you paid in.',
      body: `## The formula

With monthly compounding and a monthly contribution C, a monthly rate r (annual return ÷ 12) and n months:

**Final value = Initial × (1 + r)ⁿ + C × [(1 + r)ⁿ − 1] ÷ r**

The first part grows the starting capital; the second adds up every contribution, each compounding for the months it stays invested.

## Worked example

- Starting capital: 0
- Monthly contribution: 200
- Years: 20 (240 months)
- Annual return: 5%
- Total paid in: 48,000
- Final value: about **82,207**, of which about 34,207 is growth

Raise the horizon to 30 years with 300 a month at 7% and the total paid in is 108,000, while the final value is about 366,000. Time does most of the work: growth earns growth.

## Read the result with care

- **Returns are not constant.** Real markets alternate good and bad years; the calculator shows a smooth path that never happens in practice.
- **Costs compound too.** An annual fee of 1% instead of 0.2% removes a large slice of the final value over decades. Lower the return by your total costs to see the effect.
- **Inflation.** To see the result in today’s money, use a real return: roughly the expected return minus expected inflation.
- **Taxes** depend on your country and on the product. Check local rules.

## Use it to compare scenarios

The value of the tool is in the comparisons: starting five years earlier, adding 50 a month, or cutting costs by half a point. Change one input at a time and look at the difference.`,
      faq: [
        ['Is the return in the calculator guaranteed?', 'No. It is a hypothetical constant return used to illustrate compounding. Real investments fluctuate and can lose value.'],
        ['Does it compound monthly or yearly?', 'Monthly: the annual return is divided by 12 and applied each month, and contributions are added at the end of each month.'],
        ['How do I include costs and inflation?', 'Subtract total annual costs and expected inflation from the return before entering it. The result is then an estimate in today’s money, net of costs.'],
        ['Can I use it for a savings plan in ETFs?', 'Yes, it models a regular monthly investment. Remember that ETF prices move, so the real result will differ from the smooth line of the calculator.'],
      ],
    },
    it: {
      name: 'Calcolatore di interesse composto',
      title: 'Calcolatore Interesse Composto con versamenti mensili (PAC)',
      description: 'Calcolatore gratuito di interesse composto con versamenti mensili: totale versato, valore finale e rendimento per qualsiasi importo, tasso e durata.',
      h1: 'Calcolatore di interesse composto',
      lead: 'Guarda come un capitale iniziale più un versamento mensile può crescere a un rendimento ipotetico costante, e quanta parte del valore finale arriva dal rendimento e non da ciò che hai versato.',
      body: `## La formula

Con capitalizzazione mensile, un versamento mensile V, un tasso mensile r (rendimento annuo ÷ 12) e n mesi:

**Valore finale = Iniziale × (1 + r)ⁿ + V × [(1 + r)ⁿ − 1] ÷ r**

La prima parte fa crescere il capitale iniziale; la seconda somma tutti i versamenti, ognuno capitalizzato per i mesi in cui resta investito.

## Esempio pratico

- Capitale iniziale: 0
- Versamento mensile: 200
- Anni: 20 (240 mesi)
- Rendimento annuo: 5%
- Totale versato: 48.000
- Valore finale: circa **82.207**, di cui circa 34.207 di rendimento

Porta l’orizzonte a 30 anni con 300 al mese al 7%: il totale versato è 108.000, il valore finale circa 366.000. Il tempo fa quasi tutto il lavoro: il rendimento produce altro rendimento.

## Leggi il risultato con attenzione

- **I rendimenti non sono costanti.** I mercati alternano anni buoni e cattivi; il calcolatore mostra un percorso regolare che nella realtà non esiste.
- **Anche i costi si capitalizzano.** Una commissione annua dell’1% invece dello 0,2% si mangia una fetta importante del valore finale in qualche decennio. Riduci il rendimento dei costi totali per vederne l’effetto.
- **Inflazione.** Per vedere il risultato in moneta di oggi usa un rendimento reale: grosso modo rendimento atteso meno inflazione attesa.
- **Le imposte** dipendono dal paese e dallo strumento. Verifica le regole locali.

## Usalo per confrontare scenari

Il valore dello strumento sta nei confronti: iniziare cinque anni prima, aggiungere 50 al mese, tagliare i costi di mezzo punto. Cambia un dato alla volta e guarda la differenza.`,
      faq: [
        ['Il rendimento del calcolatore è garantito?', 'No. È un rendimento ipotetico costante usato per mostrare l’effetto della capitalizzazione. Gli investimenti reali oscillano e possono perdere valore.'],
        ['La capitalizzazione è mensile o annuale?', 'Mensile: il rendimento annuo viene diviso per 12 e applicato ogni mese, e i versamenti si aggiungono alla fine di ogni mese.'],
        ['Come includo costi e inflazione?', 'Sottrai al rendimento i costi annui totali e l’inflazione attesa prima di inserirlo. Il risultato diventa una stima in moneta di oggi, al netto dei costi.'],
        ['Posso usarlo per un PAC in ETF?', 'Sì, simula un investimento mensile regolare. Ricorda che il prezzo degli ETF oscilla, quindi il risultato reale sarà diverso dalla linea regolare del calcolatore.'],
      ],
    },
  },
  {
    key: 'Drawdown',
    anchor: 'drawdown',
    slug: { en: 'drawdown-recovery-calculator', it: 'calcolatore-drawdown-recupero' },
    related: {
      en: ['position-sizing-one-percent-rule', 'trading-journal-how-to-stick-to-your-stop-loss', 'money-psychology-investor-biases'],
      it: ['position-sizing-regola-dell-1-per-cento', 'diario-del-trader-rispettare-lo-stop-tecniche-pratiche', 'psicologia-del-denaro-bias-cognitivi-investitore'],
    },
    en: {
      name: 'Drawdown recovery calculator',
      title: 'Drawdown Recovery Calculator: Gain Needed to Break Even',
      description: 'Free drawdown calculator: see the gain needed to recover from any loss and how much a losing streak costs at your risk per trade. Formula and table.',
      h1: 'Drawdown recovery calculator',
      lead: 'Losses and gains are not symmetrical. Find out how much you need to gain to get back to even after a drawdown, and how deep a streak of consecutive stops can take your account.',
      body: `## The formulas

**Gain needed to break even = 1 ÷ (1 − Drawdown) − 1**

**Drawdown after k straight losses = 1 − (1 − Risk per trade)ᵏ**

The deeper the hole, the faster the required recovery grows: it is not linear.

## Recovery table

| Drawdown | Gain needed to recover |
|---|---|
| 10% | 11.1% |
| 20% | 25.0% |
| 30% | 42.9% |
| 40% | 66.7% |
| 50% | 100% |
| 60% | 150% |

Lose half the account and you need to double what is left just to get back to where you started.

## Losing streaks and risk per trade

Streaks happen even to good systems. Ten consecutive losses:

- at **1%** risk per trade cost about **9.6%** of the account (10.6% needed to recover)
- at **2%** risk per trade cost about **18.3%** (22.4% needed to recover)

That is why position size matters more than entry signals for long-term survival. A system with positive expectancy can still blow up an account if each trade risks too much.

## How to use it

- Before trading a strategy, estimate the longest losing streak you can realistically expect and check the drawdown it produces at your chosen risk.
- Decide in advance the drawdown at which you will stop and review the system, rather than deciding in the middle of it.
- Compare it with the maximum drawdown of a backtest: past figures are a floor for what can happen, not a ceiling.`,
      faq: [
        ['Why do I need a bigger gain than the loss to recover?', 'Because the gain is calculated on a smaller balance. After a 20% loss, 10,000 becomes 8,000 and you need 2,000 more, which is 25% of 8,000.'],
        ['What is a dangerous drawdown?', 'It depends on the strategy and on you, but beyond 20-30% the recovery required grows fast and the psychological pressure to change rules usually grows with it.'],
        ['How long can a losing streak be?', 'Longer than most people expect. With a 50% win rate, a streak of six or more losses is common over a few hundred trades. A lower win rate makes long streaks more likely.'],
        ['Does the streak calculation assume fixed percentage risk?', 'Yes. Each loss is the chosen percentage of the current balance, so every stop costs slightly less in money than the previous one.'],
      ],
    },
    it: {
      name: 'Calcolatore di drawdown',
      title: 'Calcolatore Drawdown: quanto serve guadagnare per recuperare',
      description: 'Calcolatore gratuito di drawdown: il guadagno necessario per recuperare qualsiasi perdita e quanto costa una serie di stop al tuo rischio per trade.',
      h1: 'Calcolatore di drawdown e recupero',
      lead: 'Perdite e guadagni non sono simmetrici. Scopri quanto devi guadagnare per tornare in pari dopo un drawdown e quanto può scendere il conto con una serie di stop consecutivi.',
      body: `## Le formule

**Guadagno per il pareggio = 1 ÷ (1 − Drawdown) − 1**

**Drawdown dopo k perdite di fila = 1 − (1 − Rischio per trade)ᵏ**

Più è profonda la buca, più cresce in fretta il recupero necessario: la relazione non è lineare.

## Tabella di recupero

| Drawdown | Guadagno per recuperare |
|---|---|
| 10% | 11,1% |
| 20% | 25,0% |
| 30% | 42,9% |
| 40% | 66,7% |
| 50% | 100% |
| 60% | 150% |

Perdi metà del conto e devi raddoppiare ciò che resta solo per tornare al punto di partenza.

## Serie negative e rischio per trade

Le serie negative capitano anche ai buoni sistemi. Dieci perdite consecutive:

- con l’**1%** di rischio per trade costano circa il **9,6%** del conto (serve il 10,6% per recuperare)
- con il **2%** di rischio per trade costano circa il **18,3%** (serve il 22,4% per recuperare)

Per questo, nel lungo periodo, la dimensione della posizione conta più dei segnali di ingresso. Anche un sistema con expectancy positiva può bruciare il conto se ogni trade rischia troppo.

## Come usarlo

- Prima di usare una strategia, stima la serie negativa più lunga che puoi ragionevolmente aspettarti e guarda il drawdown che produce al rischio scelto.
- Decidi in anticipo a quale drawdown ti fermerai per rivedere il sistema, invece di deciderlo mentre ci sei dentro.
- Confrontalo con il drawdown massimo di un backtest: i dati passati sono un minimo di ciò che può succedere, non un massimo.`,
      faq: [
        ['Perché per recuperare serve un guadagno più grande della perdita?', 'Perché il guadagno si calcola su un saldo più piccolo. Dopo una perdita del 20%, 10.000 diventano 8.000 e servono altri 2.000, cioè il 25% di 8.000.'],
        ['Qual è un drawdown pericoloso?', 'Dipende dalla strategia e da te, ma oltre il 20-30% il recupero necessario cresce rapidamente e di solito cresce anche la tentazione di cambiare le regole.'],
        ['Quanto può durare una serie negativa?', 'Più di quanto si pensi. Con un win rate del 50%, una serie di sei o più perdite è frequente su qualche centinaio di trade. Un win rate più basso rende più probabili serie lunghe.'],
        ['Il calcolo della serie assume un rischio percentuale fisso?', 'Sì. Ogni perdita è la percentuale scelta del saldo del momento, quindi ogni stop costa in denaro un po’ meno del precedente.'],
      ],
    },
  },
];

export const getTool = (lang, slug) => tools.find((t) => t.slug[lang] === slug);
export const toolHref = (lang, t) => `/${lang}/tools/${t.slug[lang]}`;
