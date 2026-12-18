// Calcolatori aggiuntivi: margine CFD, rischio di rovina, fondo di emergenza.
// Stessa struttura di lib/tools-savings.js: key = componente in components/MoreCalculators.jsx.

export const moreTools = [
  {
    key: 'CfdMargin',
    anchor: 'cfd-margin',
    group: 'trading',
    slug: { en: 'cfd-margin-calculator', it: 'calcolatore-margine-cfd' },
    related: {
      en: ['position-sizing-one-percent-rule', 'stop-loss-placement-where-to-put-it', 'atr-stop-loss-how-to-use-volatility'],
      it: ['position-sizing-regola-dell-1-per-cento', 'stop-loss-dove-metterlo-e-dove-no', 'atr-stop-loss-volatilita-dimensionare-lo-stop'],
    },
    en: {
      name: 'CFD margin calculator',
      title: 'CFD Margin Calculator: Leverage, Pip Value and Overnight Cost',
      description: 'Free CFD and forex calculator: notional value, required margin, effective leverage, loss at the stop and overnight financing cost of a position.',
      h1: 'CFD margin and leverage calculator',
      lead: 'Leverage hides the size of a position behind a small margin. Enter the instrument, the lots and your broker’s leverage to see the real exposure, what the margin covers, how much you lose if the stop is hit and what holding the trade overnight costs.',
      body: `## How the calculation works

A CFD position controls a quantity of the underlying instrument:

**Units = Units per lot × Lots**

**Notional value = Units × Price**

The broker only asks for a fraction of that value as margin:

**Margin = Notional value ÷ Leverage**

The **effective leverage** on your account compares the exposure with your whole balance, not with the margin:

**Effective leverage = Notional value ÷ Account balance**

The loss at the stop depends on the units and on the stop distance, not on the leverage:

**Loss at stop = Units × Stop distance**

Positions held overnight usually pay a financing charge, roughly:

**Overnight cost ≈ Notional value × Annual rate ÷ 365 × Nights**

## Worked example

- Account of 5,000; 0.1 lots of a currency pair priced at 1.1000 with 100,000 units per lot
- Units: 10,000; notional value: **11,000**
- With 1:30 leverage the margin is about **367**, but the effective leverage on the account is **2.2×**
- A stop 0.0020 away (20 pips) loses **20**, that is 0.4% of the account
- At a 6% annual financing rate, five nights cost about **9**

## What leverage does and does not change

- It changes **how much margin** is locked, not **how much you lose** when price moves against you
- A small margin can tempt you into a size that is far too large: always size from the stop and the risk you accept, then check the margin
- Financing costs add up on positions held for weeks and can turn a small gain into a loss

CFDs are complex leveraged products and most retail accounts lose money with them. Leverage limits, contract sizes and financing rates depend on the broker and on the rules of your country.`,
      faq: [
        ['Does higher leverage mean higher risk?', 'Not by itself. The risk of a trade is the money lost at the stop, which depends on units and stop distance. Higher leverage only lowers the margin, which makes it easier to open positions that are too large for the account.'],
        ['What is the value of a pip?', 'For most currency pairs a pip is 0.0001. Its value is units × 0.0001: with 10,000 units a pip is worth 1 in the quote currency. Enter a price move of 1.0 to see the value per whole point and scale it.'],
        ['Why is the overnight cost only an estimate?', 'Brokers apply their own rate, which usually combines a benchmark interest rate with a markup, and can charge triple on some days of the week. Check your broker’s financing figures for the exact amount.'],
        ['In which currency are the results?', 'In the currency of the price and of the values you enter. If the account is in another currency, convert at the current exchange rate.'],
      ],
    },
    it: {
      name: 'Calcolatore margine CFD',
      title: 'Calcolatore margine CFD: leva, valore del pip e costo overnight',
      description: 'Calcolatore gratuito per CFD e forex: valore nominale, margine richiesto, leva effettiva, perdita allo stop e costo di finanziamento della posizione.',
      h1: 'Calcolatore di margine e leva per CFD',
      lead: 'La leva nasconde la dimensione di una posizione dietro un margine piccolo. Inserisci strumento, lotti e leva del broker per vedere l’esposizione reale, cosa copre il margine, quanto perdi se scatta lo stop e quanto costa tenere la posizione aperta di notte.',
      body: `## Come funziona il calcolo

Una posizione in CFD controlla una quantità dello strumento sottostante:

**Unità = Unità per lotto × Lotti**

**Valore nominale = Unità × Prezzo**

Il broker chiede come margine solo una parte di quel valore:

**Margine = Valore nominale ÷ Leva**

La **leva effettiva** sul conto confronta l’esposizione con tutto il capitale, non con il margine:

**Leva effettiva = Valore nominale ÷ Capitale del conto**

La perdita allo stop dipende dalle unità e dalla distanza dello stop, non dalla leva:

**Perdita allo stop = Unità × Distanza dello stop**

Le posizioni tenute aperte di notte pagano di solito un finanziamento, circa:

**Costo overnight ≈ Valore nominale × Tasso annuo ÷ 365 × Notti**

## Esempio pratico

- Conto da 5.000; 0,1 lotti di una coppia di valute a 1,1000 con 100.000 unità per lotto
- Unità: 10.000; valore nominale: **11.000**
- Con leva 1:30 il margine è circa **367**, ma la leva effettiva sul conto è **2,2×**
- Uno stop a 0,0020 di distanza (20 pip) costa **20**, cioè lo 0,4% del conto
- Con un tasso di finanziamento del 6% annuo, cinque notti costano circa **9**

## Cosa cambia la leva e cosa no

- Cambia **quanto margine** resta bloccato, non **quanto perdi** quando il prezzo va contro di te
- Un margine piccolo spinge ad aprire posizioni troppo grandi: dimensiona sempre partendo dallo stop e dal rischio che accetti, poi controlla il margine
- I costi di finanziamento si sommano sulle posizioni tenute per settimane e possono trasformare un piccolo guadagno in una perdita

I CFD sono prodotti complessi con leva: la maggior parte dei conti retail perde denaro. Limiti di leva, dimensioni dei contratti e tassi di finanziamento dipendono dal broker e dalle regole del tuo paese.`,
      faq: [
        ['Una leva più alta significa più rischio?', 'Non di per sé. Il rischio di un trade è il denaro perso allo stop, che dipende da unità e distanza dello stop. Una leva più alta abbassa solo il margine, e così rende più facile aprire posizioni troppo grandi per il conto.'],
        ['Quanto vale un pip?', 'Per la maggior parte delle coppie di valute un pip è 0,0001. Il suo valore è unità × 0,0001: con 10.000 unità un pip vale 1 nella valuta di quotazione. Il calcolatore mostra il valore di un movimento di 1,0: dividilo per 10.000 per avere quello del pip.'],
        ['Perché il costo overnight è solo una stima?', 'Ogni broker applica il proprio tasso, che di solito combina un tasso di riferimento e un ricarico, e in alcuni giorni della settimana può addebitarlo triplo. Controlla i dati di finanziamento del tuo broker per la cifra esatta.'],
        ['In quale valuta sono i risultati?', 'Nella valuta del prezzo e dei valori che inserisci. Se il conto è in un’altra valuta, converti al cambio corrente.'],
      ],
    },
  },
  {
    key: 'RiskOfRuin',
    anchor: 'risk-of-ruin',
    group: 'trading',
    slug: { en: 'risk-of-ruin-calculator', it: 'calcolatore-rischio-di-rovina' },
    related: {
      en: ['expectancy-risk-reward-win-rate', 'position-sizing-one-percent-rule', 'trading-journal-recurring-mistake-how-to-find-it'],
      it: ['expectancy-rischio-rendimento-win-rate', 'position-sizing-regola-dell-1-per-cento', 'diario-del-trader-errore-che-si-ripete-come-individuarlo'],
    },
    en: {
      name: 'Risk of ruin calculator',
      title: 'Risk of Ruin Calculator: Monte Carlo Drawdown Simulation',
      description: 'Free risk of ruin calculator: simulate 2,000 sequences of trades to see how often your win rate, reward/risk and risk per trade hit a drawdown limit.',
      h1: 'Risk of ruin calculator',
      lead: 'A strategy can make money on average and still wipe out an account if the risk per trade is too high. Enter your statistics and the drawdown you could not accept: the calculator replays 2,000 possible sequences of trades and counts how many cross that line.',
      body: `## What risk of ruin means

Risk of ruin is the probability that an account falls by a set amount before the edge of the strategy has time to work. Here “ruin” is the drawdown you choose: 30%, 50% or whatever would make you stop.

## How the calculation works

First the calculator shows the expectancy of each trade, in units of risk (R):

**Expectancy = Win rate × Reward/risk − (1 − Win rate)**

Then it runs a **Monte Carlo simulation**: 2,000 sequences of trades, each trade won or lost at random with your win rate. Every trade risks the chosen percentage of the **current** equity, so stakes shrink after losses and grow after gains. For each sequence it records the deepest drawdown from a previous peak.

The results show:

- the share of sequences that touched your drawdown limit
- the drawdown reached in the worst 5% of sequences
- the median final equity, starting from 100

The random numbers come from a fixed seed, so the same inputs always give the same result.

## How to use it

- Keep win rate and reward/risk fixed and change only the **risk per trade**: try 0.5%, 1%, 2% and 5%. The probability of a deep drawdown rises much faster than the risk
- A **negative expectancy** cannot be saved by sizing: lower risk only slows the decline
- Use statistics from at least 100 real or properly tested trades; a few dozen trades can overstate the win rate

## Limits

Real trades are not independent: losses tend to cluster in difficult market phases, and win rate and reward/risk change over time. Treat the result as a comparison between risk levels, not as a prediction. Backtests and demo results do not guarantee future results.`,
      faq: [
        ['What drawdown should I enter as ruin?', 'The level at which you would stop trading the strategy or could no longer follow it calmly. Many traders use 20% to 50%. Lower thresholds make the result more demanding and more realistic for most people.'],
        ['Why use a simulation instead of a formula?', 'Classic formulas assume fixed stakes and an account that goes to zero. A simulation handles risk as a percentage of current equity, any drawdown threshold and a finite number of trades.'],
        ['Is 1% risk per trade always safe?', 'It is a common starting point, not a guarantee. With a low win rate or a small edge, even 1% can produce deep drawdowns over a long sequence. Run your own numbers.'],
        ['Why does the median final equity matter?', 'It shows the typical outcome. A strategy can have a positive average result driven by a few lucky sequences while most sequences end lower.'],
      ],
    },
    it: {
      name: 'Calcolatore rischio di rovina',
      title: 'Calcolatore rischio di rovina: simulazione Monte Carlo del drawdown',
      description: 'Calcolatore gratuito del rischio di rovina: simula 2.000 sequenze di trade per vedere quanto spesso win rate, rapporto e rischio toccano il drawdown limite.',
      h1: 'Calcolatore del rischio di rovina',
      lead: 'Una strategia può guadagnare in media e svuotare comunque un conto se il rischio per trade è troppo alto. Inserisci le tue statistiche e il drawdown che non potresti accettare: il calcolatore ripete 2.000 sequenze possibili di trade e conta quante superano quella soglia.',
      body: `## Cosa significa rischio di rovina

Il rischio di rovina è la probabilità che un conto scenda di una certa quantità prima che il vantaggio della strategia abbia il tempo di funzionare. Qui la “rovina” è il drawdown che scegli tu: 30%, 50% o il livello che ti farebbe smettere.

## Come funziona il calcolo

Prima il calcolatore mostra l’expectancy di ogni trade, in unità di rischio (R):

**Expectancy = Win rate × Rapporto rendimento/rischio − (1 − Win rate)**

Poi esegue una **simulazione Monte Carlo**: 2.000 sequenze di trade, ciascun trade vinto o perso a caso con il tuo win rate. Ogni trade rischia la percentuale scelta del capitale **corrente**, quindi le puntate si riducono dopo le perdite e crescono dopo i guadagni. Per ogni sequenza registra il drawdown più profondo da un massimo precedente.

I risultati mostrano:

- la quota di sequenze che hanno toccato il tuo drawdown limite
- il drawdown raggiunto nel 5% delle sequenze peggiori
- il capitale finale mediano, partendo da 100

I numeri casuali partono da un seme fisso, quindi gli stessi dati danno sempre lo stesso risultato.

## Come usarlo

- Tieni fermi win rate e rapporto e cambia solo il **rischio per trade**: prova 0,5%, 1%, 2% e 5%. La probabilità di un drawdown profondo cresce molto più in fretta del rischio
- Un’**expectancy negativa** non si salva con il dimensionamento: un rischio più basso rallenta solo la discesa
- Usa statistiche di almeno 100 trade reali o testati correttamente; poche decine di trade possono sovrastimare il win rate

## Limiti

I trade reali non sono indipendenti: le perdite tendono ad arrivare in gruppo nelle fasi di mercato difficili, e win rate e rapporto cambiano nel tempo. Usa il risultato per confrontare livelli di rischio, non come previsione. Backtest e risultati su demo non garantiscono risultati futuri.`,
      faq: [
        ['Quale drawdown devo inserire come rovina?', 'Il livello al quale smetteresti di usare la strategia o non riusciresti più a seguirla con calma. Molti trader usano soglie tra il 20% e il 50%. Soglie più basse rendono il risultato più severo e più realistico per la maggior parte delle persone.'],
        ['Perché una simulazione invece di una formula?', 'Le formule classiche assumono puntate fisse e un conto che arriva a zero. Una simulazione gestisce il rischio come percentuale del capitale corrente, qualsiasi soglia di drawdown e un numero finito di trade.'],
        ['Rischiare l’1% per trade è sempre sicuro?', 'È un punto di partenza comune, non una garanzia. Con un win rate basso o un vantaggio piccolo, anche l’1% può produrre drawdown profondi su una sequenza lunga. Prova con i tuoi numeri.'],
        ['Perché conta il capitale finale mediano?', 'Mostra il risultato tipico. Una strategia può avere un risultato medio positivo grazie a poche sequenze fortunate mentre la maggior parte delle sequenze finisce più in basso.'],
      ],
    },
  },
  {
    key: 'EmergencyFund',
    anchor: 'emergency-fund',
    group: 'invest',
    slug: { en: 'emergency-fund-calculator', it: 'calcolatore-fondo-di-emergenza' },
    related: {
      en: ['emergency-fund-how-much-where-to-keep-it', '50-30-20-budget-rule-how-to-adapt-it', 'fixed-term-deposit-vs-easy-access-savings'],
      it: ['fondo-di-emergenza-quanto-serve-dove-tenerlo', 'budget-50-30-20-come-adattarlo', 'conto-deposito-vincolato-o-svincolabile'],
    },
    en: {
      name: 'Emergency fund calculator',
      title: 'Emergency Fund Calculator: How Much and How Fast',
      description: 'Free emergency fund calculator: work out your target from essential spending, see how much is missing and how many months it takes to complete.',
      h1: 'Emergency fund calculator',
      lead: 'An emergency fund turns a job loss, a repair or a medical bill into an inconvenience instead of a debt. Enter your essential monthly spending and the months you want covered to see the target, the gap and when you will reach it.',
      body: `## How the calculation works

The target is based on **essential** spending, not on income: rent or mortgage, utilities, food, transport, insurance and minimum debt payments.

**Fund target = Essential monthly spending × Months to cover**

The calculator then adds your monthly saving to what you already have, with interest on the balance at the account rate, until the target is reached:

**Balance next month = Balance × (1 + monthly rate) + Monthly saving**

where the monthly rate is (1 + annual rate)^(1/12) − 1.

## Worked example

- Essential spending 1,800 a month, 6 months to cover
- Target: 1,800 × 6 = **10,800**
- Already set aside 3,000, so **7,800** is missing
- Saving 400 a month at 2% interest completes the fund in **19 months**

## How many months to choose

- **Three months** can be enough with a stable job, a second income in the household and no dependants
- **Six months** is a common middle ground
- **Nine to twelve months** suits the self-employed, variable incomes, single-income households or sectors where finding work takes longer

Keep the fund in an account you can reach within a day or two, separate from your everyday account. It is insurance, not an investment: its job is to be there, not to earn a high return.`,
      faq: [
        ['Should the fund be based on income or spending?', 'On essential spending. If income stops, what matters is how long you can cover the costs you cannot cut. Discretionary spending can usually be reduced quickly.'],
        ['Should I invest before the fund is complete?', 'Many people complete at least part of the fund first, because without it an emergency can force them to sell investments at a bad moment or borrow at a high rate. High-interest debt is usually worth paying down early too.'],
        ['Where should I keep the money?', 'In an easy-access savings account or a short-term deposit you can break without large penalties, at an institution covered by a deposit guarantee scheme. Rules and limits differ by country.'],
        ['What if I use part of the fund?', 'That is what it is for. Afterwards, return to a monthly saving amount until it is back to the target, using this calculator to plan how long it takes.'],
      ],
    },
    it: {
      name: 'Calcolatore fondo di emergenza',
      title: 'Calcolatore fondo di emergenza: quanto serve e in quanto tempo',
      description: 'Calcolatore gratuito del fondo di emergenza: obiettivo in base alle spese essenziali, cifra mancante e mesi necessari per completarlo.',
      h1: 'Calcolatore del fondo di emergenza',
      lead: 'Un fondo di emergenza trasforma la perdita del lavoro, una riparazione o una spesa medica in un fastidio invece che in un debito. Inserisci le spese essenziali al mese e quanti mesi vuoi coprire per vedere l’obiettivo, quanto manca e quando lo raggiungi.',
      body: `## Come funziona il calcolo

L’obiettivo si basa sulle spese **essenziali**, non sul reddito: affitto o mutuo, utenze, cibo, trasporti, assicurazioni e rate minime dei debiti.

**Obiettivo del fondo = Spese essenziali al mese × Mesi da coprire**

Il calcolatore aggiunge poi il risparmio mensile a ciò che hai già, con gli interessi sul saldo al tasso del conto, finché l’obiettivo è raggiunto:

**Saldo del mese successivo = Saldo × (1 + tasso mensile) + Risparmio mensile**

dove il tasso mensile è (1 + tasso annuo)^(1/12) − 1.

## Esempio pratico

- Spese essenziali 1.800 al mese, 6 mesi da coprire
- Obiettivo: 1.800 × 6 = **10.800**
- Già messi da parte 3.000, quindi ne mancano **7.800**
- Risparmiando 400 al mese con interessi al 2% il fondo è completo in **19 mesi**

## Quanti mesi scegliere

- **Tre mesi** possono bastare con un lavoro stabile, un secondo reddito in famiglia e nessuno a carico
- **Sei mesi** sono una via di mezzo comune
- **Da nove a dodici mesi** sono adatti a lavoratori autonomi, redditi variabili, famiglie monoreddito o settori dove trovare lavoro richiede più tempo

Tieni il fondo su un conto raggiungibile in uno o due giorni, separato dal conto di tutti i giorni. È un’assicurazione, non un investimento: il suo compito è esserci, non rendere molto.`,
      faq: [
        ['Il fondo va calcolato sul reddito o sulle spese?', 'Sulle spese essenziali. Se il reddito si ferma, conta per quanto tempo puoi coprire i costi che non puoi tagliare. Le spese non necessarie di solito si riducono in fretta.'],
        ['Devo investire prima di aver completato il fondo?', 'Molte persone completano prima almeno una parte del fondo, perché senza di esso un imprevisto può costringere a vendere investimenti nel momento sbagliato o a indebitarsi a tassi alti. Anche i debiti a tasso alto di solito conviene ridurli presto.'],
        ['Dove tenere il denaro?', 'Su un conto di risparmio libero o un deposito a breve termine svincolabile senza grosse penali, presso un intermediario coperto da un sistema di garanzia dei depositi. Regole e limiti cambiano da paese a paese.'],
        ['E se uso una parte del fondo?', 'È a questo che serve. Dopo, torna a un risparmio mensile finché il fondo non è di nuovo completo, usando questo calcolatore per pianificare i tempi.'],
      ],
    },
  },
];
