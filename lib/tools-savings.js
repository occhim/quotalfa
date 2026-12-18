// Calcolatori di risparmio e investimento (ETF, depositi, inflazione, obiettivi).
// Stessa struttura di lib/tools.js: key = componente in components/SavingsCalculators.jsx.

export const savingsTools = [
  {
    key: 'EtfPlan',
    anchor: 'etf-plan',
    group: 'invest',
    slug: { en: 'etf-savings-plan-calculator', it: 'calcolatore-pac-etf' },
    related: {
      en: ['etf-savings-plan-how-it-works', 'etf-costs-ter-spread-fees-true-cost', 'accumulating-vs-distributing-etfs-which-is-better'],
      it: ['pac-etf-come-funziona-piano-di-accumulo', 'costi-etf-ter-spread-commissioni', 'etf-accumulazione-o-distribuzione-quale-conviene'],
    },
    en: {
      name: 'ETF savings plan calculator',
      title: 'ETF Savings Plan Calculator (DCA) With Fees and Inflation',
      description: 'Free ETF savings plan calculator: monthly investing with TER, inflation and a year-by-year chart. See what fees and time really do to your money.',
      h1: 'ETF savings plan calculator',
      lead: 'Enter a starting amount, a monthly contribution and an expected return. The calculator shows what the plan could be worth, how much the ETF’s ongoing fee costs you over the years, and what the result is worth in today’s money.',
      body: `## How the calculation works

A savings plan, also called dollar-cost averaging (DCA), invests the same amount every month. Each contribution grows for the months that remain until the end of the plan.

The ETF’s ongoing charge (TER) is taken from the fund’s assets every year, so it is subtracted from the gross return:

**Net annual return = (1 + gross return) × (1 − TER) − 1**

The annual return is turned into a monthly one so that 12 monthly steps give exactly the annual figure:

**Monthly return = (1 + net annual return)^(1/12) − 1**

Each month the balance grows by that rate and the new contribution is added. To express the final value in today’s money, it is divided by the cumulative inflation:

**Value in today’s money = Final value ÷ (1 + inflation)^years**

## Worked example

- Starting amount 1,000, then 200 a month for 20 years
- Gross return 6% a year, TER 0.20%, inflation 2%
- Total contributed: 1,000 + 200 × 240 = **49,000**

Small differences in the TER look negligible in one year and become thousands over two decades, because the fee is charged every year on a growing balance. Use the result as a scenario, not a forecast: markets do not deliver a constant return, and the order of good and bad years changes the final figure.

## What the calculator leaves out

- **Taxes** on gains and dividends, which depend on your country and on the type of account
- **Purchase costs** such as spreads and commissions: compare them with the [ETF fee calculator](/en/tools/etf-fee-calculator)
- **Currency risk** when the ETF invests in assets priced in another currency
- **Volatility**: a plan with the same average return can end higher or lower depending on when the falls happen`,
      faq: [
        ['What return should I use?', 'Use a range rather than one number. Run the plan at a cautious, a middle and an optimistic return and look at all three results. Past returns of an index are not a guarantee of future returns.'],
        ['Why does the TER matter so much?', 'Because it is charged every year on the whole balance, including past gains. Over 20 or 30 years a difference of a few tenths of a percent compounds into a noticeable share of the final value.'],
        ['Is investing monthly better than investing a lump sum?', 'Not necessarily. With money already available, investing it at once has historically often done better, because markets rise more often than they fall. A monthly plan fits money that arrives with your income and reduces the risk of investing everything just before a fall.'],
        ['Does it work in any currency?', 'Yes. Enter all amounts in the same currency and every result comes out in that currency.'],
      ],
    },
    it: {
      name: 'Calcolatore PAC in ETF',
      title: 'Calcolatore PAC in ETF: piano di accumulo con TER e inflazione',
      description: 'Calcolatore gratuito del piano di accumulo in ETF: versamento mensile, TER, inflazione e grafico anno per anno. Quanto pesano costi e tempo.',
      h1: 'Calcolatore PAC in ETF',
      lead: 'Inserisci un capitale iniziale, un versamento mensile e un rendimento atteso. Il calcolatore mostra quanto potrebbe valere il piano, quanto ti costa negli anni il TER dell’ETF e quanto vale il risultato in denaro di oggi.',
      body: `## Come funziona il calcolo

Un piano di accumulo (PAC) investe la stessa cifra ogni mese. Ogni versamento cresce per i mesi che mancano alla fine del piano.

Il costo corrente dell’ETF (TER) viene prelevato ogni anno dal patrimonio del fondo, quindi si sottrae dal rendimento lordo:

**Rendimento annuo netto = (1 + rendimento lordo) × (1 − TER) − 1**

Il rendimento annuo diventa mensile in modo che 12 passi mensili diano esattamente la cifra annua:

**Rendimento mensile = (1 + rendimento annuo netto)^(1/12) − 1**

Ogni mese il saldo cresce di quel tasso e si aggiunge il nuovo versamento. Per esprimere il valore finale in denaro di oggi si divide per l’inflazione cumulata:

**Valore in denaro di oggi = Valore finale ÷ (1 + inflazione)^anni**

## Esempio pratico

- Capitale iniziale 1.000, poi 200 al mese per 20 anni
- Rendimento lordo 6% annuo, TER 0,20%, inflazione 2%
- Totale versato: 1.000 + 200 × 240 = **49.000**

Piccole differenze di TER sembrano trascurabili in un anno e diventano migliaia in vent’anni, perché il costo si paga ogni anno su un saldo che cresce. Usa il risultato come scenario, non come previsione: i mercati non danno un rendimento costante e l’ordine degli anni buoni e cattivi cambia la cifra finale.

## Cosa non considera il calcolatore

- **Le imposte** su guadagni e dividendi, che dipendono dal paese e dal tipo di conto
- **I costi di acquisto** come spread e commissioni: confrontali con il [calcolatore dei costi degli ETF](/it/tools/calcolatore-costi-etf)
- **Il rischio di cambio** quando l’ETF investe in titoli quotati in un’altra valuta
- **La volatilità**: un piano con lo stesso rendimento medio può finire più in alto o più in basso a seconda di quando arrivano i ribassi`,
      faq: [
        ['Quale rendimento devo inserire?', 'Meglio un intervallo che un numero solo. Prova il piano con un rendimento prudente, uno medio e uno ottimista e guarda tutti e tre i risultati. I rendimenti passati di un indice non garantiscono quelli futuri.'],
        ['Perché il TER conta così tanto?', 'Perché si paga ogni anno su tutto il saldo, guadagni passati compresi. Su 20 o 30 anni una differenza di pochi decimi di punto diventa una parte visibile del valore finale.'],
        ['Il PAC è meglio di un investimento unico?', 'Non per forza. Con una somma già disponibile, investirla subito storicamente ha spesso reso di più, perché i mercati salgono più spesso di quanto scendano. Il PAC è adatto al denaro che arriva con lo stipendio e riduce il rischio di investire tutto poco prima di un ribasso.'],
        ['Funziona in qualsiasi valuta?', 'Sì. Inserisci tutti gli importi nella stessa valuta e ogni risultato sarà in quella valuta.'],
      ],
    },
  },
  {
    key: 'EtfCost',
    anchor: 'etf-cost',
    group: 'invest',
    slug: { en: 'etf-fee-calculator', it: 'calcolatore-costi-etf' },
    related: {
      en: ['etf-costs-ter-spread-fees-true-cost', 'how-to-read-an-etf-kid-in-five-minutes', 'etf-savings-plan-how-it-works'],
      it: ['costi-etf-ter-spread-commissioni', 'come-leggere-il-kid-di-un-etf', 'pac-etf-come-funziona-piano-di-accumulo'],
    },
    en: {
      name: 'ETF fee calculator',
      title: 'ETF Fee Calculator: Compare the Real Cost of Two ETFs',
      description: 'Compare two ETFs side by side: TER and purchase costs over 10, 20 or 30 years. See in money how much a cheaper fund leaves in your pocket.',
      h1: 'ETF fee calculator',
      lead: 'Two funds can track the same index and still leave you with very different amounts. Enter the same plan for ETF A and ETF B, with their TER and purchase costs, and see the difference in money at the end.',
      body: `## Which costs are compared

- **TER (total expense ratio)**: the annual ongoing charge, taken from the fund’s assets. It reduces the return every year.
- **Purchase cost**: what you pay each time you buy, as a percentage of the amount. It includes the broker’s commission and the bid-ask spread. A fixed commission of 2 on a 200 contribution is 1%.

## How the calculation works

For each ETF the TER is removed from the gross return:

**Net annual return = (1 + gross return) × (1 − TER) − 1**

Each contribution, including the starting amount, is reduced by the purchase cost before it is invested. The plan then grows month by month at the net return. The **total costs** shown are the difference between the result with no costs at all and the result of each ETF, so they include the growth that the money paid in fees would have earned.

## Worked example

Same plan for both: 10,000 to start, 300 a month for 20 years, 6% gross return.

- ETF A: TER 0.07%, purchase cost 0.10%
- ETF B: TER 0.60%, purchase cost 0.10%

The only difference is about half a percentage point of TER a year, yet over 20 years it becomes a gap of several thousand. Try changing only the years: the gap grows faster than the time, because fees compound like returns.

## Before choosing on cost alone

- Check that the two ETFs track the **same index**, or a comparable one
- Look at the **tracking difference**: how far the fund’s actual return was from its index, which can be better or worse than the TER suggests
- Consider **size and liquidity**: very small funds can have wider spreads and a higher risk of being closed
- Where it matters for your taxes, check the **domicile** and whether the fund distributes or accumulates income`,
      faq: [
        ['Where do I find the TER and the costs of an ETF?', 'In the fund’s factsheet and in its key information document (KID). Purchase costs depend on your broker: look at its fee schedule and at the bid-ask spread shown when you place an order.'],
        ['Is the cheapest ETF always the best?', 'Not always. Two funds on the same index can differ in tracking difference, size, liquidity and tax treatment. Cost is the starting point of the comparison, not the only criterion.'],
        ['Why are total costs higher than the fees I pay each year?', 'Because they include the lost growth: money taken as a fee in year one would have grown for all the following years. That is the real cost of a fee over a long plan.'],
        ['Does a monthly plan with a fixed commission make sense?', 'Divide the commission by the monthly amount: 2 on 100 is 2% of every contribution, which is high. Many investors lower the impact with larger, less frequent purchases or with brokers that offer free savings plans.'],
      ],
    },
    it: {
      name: 'Calcolatore costi ETF',
      title: 'Calcolatore costi ETF: confronta TER e commissioni di due fondi',
      description: 'Confronta due ETF fianco a fianco: TER e costi di acquisto su 10, 20 o 30 anni. Vedi in denaro quanto ti lascia in tasca il fondo più economico.',
      h1: 'Calcolatore dei costi degli ETF',
      lead: 'Due fondi possono replicare lo stesso indice e lasciarti cifre molto diverse. Inserisci lo stesso piano per l’ETF A e l’ETF B, con TER e costi di acquisto, e guarda la differenza in denaro alla fine.',
      body: `## Quali costi confronta

- **TER (total expense ratio)**: il costo corrente annuo, prelevato dal patrimonio del fondo. Riduce il rendimento ogni anno.
- **Costo di acquisto**: quanto paghi ogni volta che compri, in percentuale dell’importo. Comprende la commissione del broker e lo spread denaro-lettera. Una commissione fissa di 2 su un versamento di 200 vale l’1%.

## Come funziona il calcolo

Per ogni ETF il TER si sottrae dal rendimento lordo:

**Rendimento annuo netto = (1 + rendimento lordo) × (1 − TER) − 1**

Ogni versamento, capitale iniziale compreso, viene ridotto del costo di acquisto prima di essere investito. Poi il piano cresce mese per mese al rendimento netto. I **costi totali** mostrati sono la differenza tra il risultato senza alcun costo e quello di ciascun ETF: comprendono quindi anche la crescita che il denaro pagato in costi avrebbe prodotto.

## Esempio pratico

Stesso piano per entrambi: 10.000 iniziali, 300 al mese per 20 anni, rendimento lordo 6%.

- ETF A: TER 0,07%, costo di acquisto 0,10%
- ETF B: TER 0,60%, costo di acquisto 0,10%

L’unica differenza è circa mezzo punto di TER all’anno, ma in 20 anni diventa uno scarto di diverse migliaia. Prova a cambiare solo gli anni: lo scarto cresce più in fretta del tempo, perché i costi si capitalizzano come i rendimenti.

## Prima di scegliere solo in base al costo

- Verifica che i due ETF replichino lo **stesso indice**, o uno confrontabile
- Guarda la **tracking difference**: quanto il rendimento reale del fondo si è discostato dall’indice, che può essere migliore o peggiore di quanto suggerisce il TER
- Considera **dimensione e liquidità**: i fondi molto piccoli possono avere spread più larghi e un rischio maggiore di chiusura
- Dove conta per le tue imposte, controlla il **domicilio** e se il fondo distribuisce o accumula i proventi`,
      faq: [
        ['Dove trovo il TER e i costi di un ETF?', 'Nella scheda del fondo e nel documento con le informazioni chiave (KID). I costi di acquisto dipendono dal broker: guarda il suo foglio commissioni e lo spread denaro-lettera mostrato quando inserisci un ordine.'],
        ['L’ETF più economico è sempre il migliore?', 'Non sempre. Due fondi sullo stesso indice possono differire per tracking difference, dimensione, liquidità e trattamento fiscale. Il costo è il punto di partenza del confronto, non l’unico criterio.'],
        ['Perché i costi totali superano le commissioni pagate ogni anno?', 'Perché comprendono la crescita persa: il denaro prelevato come costo il primo anno sarebbe cresciuto per tutti gli anni successivi. È questo il costo reale di una commissione su un piano lungo.'],
        ['Ha senso un PAC mensile con una commissione fissa?', 'Dividi la commissione per l’importo mensile: 2 su 100 è il 2% di ogni versamento, una cifra alta. Molti investitori riducono l’impatto con acquisti più grandi e meno frequenti o con broker che offrono piani di accumulo senza commissioni.'],
      ],
    },
  },
  {
    key: 'Savings',
    anchor: 'savings-interest',
    group: 'invest',
    slug: { en: 'savings-interest-calculator', it: 'calcolatore-interessi-conto-deposito' },
    related: {
      en: ['fixed-term-deposit-vs-easy-access-savings', 'emergency-fund-how-much-where-to-keep-it', 'inflation-savings-purchasing-power-cash'],
      it: ['conto-deposito-vincolato-o-svincolabile', 'fondo-di-emergenza-quanto-serve-dove-tenerlo', 'inflazione-risparmi-potere-d-acquisto-conto'],
    },
    en: {
      name: 'Savings interest calculator',
      title: 'Savings Interest Calculator: Deposit Return After Tax',
      description: 'Free savings and term deposit calculator: gross and net interest, effective annual yield and real return after inflation. Any currency, any tax rate.',
      h1: 'Savings and term deposit interest calculator',
      lead: 'Enter the amount, the rate, the term and how often interest is credited. You get gross and net interest, the effective yield per year and what the deposit really earns once inflation is taken into account.',
      body: `## How the calculation works

With interest credited **k** times a year at an annual rate **r**, the balance after **t** years is:

**Final balance = Deposit × (1 + r ÷ k)^(k × t)**

If interest is paid only at maturity, there is no compounding during the term:

**Final balance = Deposit × (1 + r × t)**

Tax is applied to the interest at the rate you enter, because withholding rules differ from country to country. Leave it at 0 if your account is tax-free or if you want the gross figure.

The **net annual yield** puts deposits of different lengths on the same footing:

**Net annual yield = (Net final balance ÷ Deposit)^(1 ÷ t) − 1**

and the **real yield** removes inflation:

**Real yield = (1 + net yield) ÷ (1 + inflation) − 1**

## Worked example

10,000 at 3% for 12 months, interest credited monthly, no tax, inflation 2%. The effective yield is slightly above 3% because interest earns interest, while the real yield is only about 1%. With a tax rate on interest the real yield shrinks further and can turn negative.

## What to check before you deposit

- **Gross or net rate**: offers usually advertise the gross rate
- **Account fees** and any stamp duty or wealth taxes in your country
- **Early withdrawal rules** on fixed-term deposits: some lose the interest, others cannot be broken at all
- **Deposit guarantee**: check which scheme covers the bank and up to what amount, per person and per bank`,
      faq: [
        ['What is the difference between nominal rate and effective yield?', 'The nominal rate is the annual figure the bank quotes. The effective yield includes the effect of interest being credited during the year and earning interest itself. With monthly crediting the effective yield is slightly higher than the nominal rate.'],
        ['What tax rate should I enter?', 'The rate that applies to interest on savings in your country and for your situation. It differs widely: some countries withhold tax at source, others tax interest as income, and some accounts are tax-free up to a limit.'],
        ['Why can a deposit with positive interest lose money?', 'Because of inflation. If prices rise faster than the net interest, the balance buys less at the end than at the start, even though the number is bigger.'],
        ['Is a longer term always better?', 'Longer terms often pay a higher rate but lock the money in. Keep in an easy-access account what you may need soon, such as an emergency fund, and tie up only what you are sure you will not touch.'],
      ],
    },
    it: {
      name: 'Calcolatore interessi conto deposito',
      title: 'Calcolatore interessi conto deposito: rendimento netto e reale',
      description: 'Calcolatore gratuito per conti deposito e di risparmio: interessi lordi e netti, rendimento annuo effettivo e reale dopo l’inflazione. Qualsiasi aliquota.',
      h1: 'Calcolatore degli interessi su conto deposito e conto di risparmio',
      lead: 'Inserisci importo, tasso, durata e frequenza di accredito degli interessi. Ottieni interessi lordi e netti, il rendimento effettivo annuo e quanto rende davvero il deposito tenendo conto dell’inflazione.',
      body: `## Come funziona il calcolo

Con interessi accreditati **k** volte l’anno a un tasso annuo **r**, il saldo dopo **t** anni è:

**Saldo finale = Deposito × (1 + r ÷ k)^(k × t)**

Se gli interessi sono pagati solo a scadenza, durante il periodo non c’è capitalizzazione:

**Saldo finale = Deposito × (1 + r × t)**

L’imposta si applica agli interessi con l’aliquota che inserisci, perché le regole cambiano da paese a paese. Lasciala a 0 se il conto è esente o se vuoi il dato lordo.

Il **rendimento annuo netto** mette sullo stesso piano depositi di durata diversa:

**Rendimento annuo netto = (Saldo finale netto ÷ Deposito)^(1 ÷ t) − 1**

e il **rendimento reale** toglie l’inflazione:

**Rendimento reale = (1 + rendimento netto) ÷ (1 + inflazione) − 1**

## Esempio pratico

10.000 al 3% per 12 mesi, interessi accreditati ogni mese, nessuna imposta, inflazione al 2%. Il rendimento effettivo supera di poco il 3% perché gli interessi producono altri interessi, mentre il rendimento reale è solo intorno all’1%. Con un’imposta sugli interessi il rendimento reale si riduce ancora e può diventare negativo.

## Cosa verificare prima di depositare

- **Tasso lordo o netto**: le offerte di solito pubblicizzano il tasso lordo
- **Costi del conto** ed eventuali imposte di bollo o patrimoniali nel tuo paese
- **Regole per lo svincolo anticipato** nei depositi vincolati: alcuni perdono gli interessi, altri non si possono interrompere
- **Garanzia dei depositi**: verifica quale fondo copre la banca e fino a quale importo, per persona e per banca`,
      faq: [
        ['Che differenza c’è tra tasso nominale e rendimento effettivo?', 'Il tasso nominale è la cifra annua indicata dalla banca. Il rendimento effettivo include l’effetto degli interessi accreditati durante l’anno, che producono a loro volta interessi. Con accredito mensile il rendimento effettivo è leggermente superiore al nominale.'],
        ['Quale aliquota devo inserire?', 'Quella che si applica agli interessi sul risparmio nel tuo paese e nella tua situazione. Cambia molto: alcuni paesi trattengono l’imposta alla fonte, altri tassano gli interessi come reddito, e alcuni conti sono esenti fino a un limite.'],
        ['Perché un deposito con interessi positivi può far perdere denaro?', 'Per l’inflazione. Se i prezzi salgono più degli interessi netti, alla fine il saldo compra meno di prima, anche se il numero è più grande.'],
        ['Una durata più lunga è sempre meglio?', 'Le durate lunghe spesso pagano un tasso più alto ma bloccano il denaro. Tieni su un conto libero quello che potrebbe servirti presto, come il fondo di emergenza, e vincola solo ciò che sei sicuro di non toccare.'],
      ],
    },
  },
  {
    key: 'Inflation',
    anchor: 'inflation',
    group: 'invest',
    slug: { en: 'inflation-calculator', it: 'calcolatore-inflazione' },
    related: {
      en: ['inflation-savings-purchasing-power-cash', 'fixed-term-deposit-vs-easy-access-savings', 'asset-allocation-by-age-stocks-bonds-split'],
      it: ['inflazione-risparmi-potere-d-acquisto-conto', 'conto-deposito-vincolato-o-svincolabile', 'asset-allocation-per-eta-azioni-obbligazioni'],
    },
    en: {
      name: 'Inflation calculator',
      title: 'Inflation Calculator: What Your Savings Will Be Worth',
      description: 'Free inflation calculator: see how much purchasing power your savings lose, how much you will need in future and your real return after inflation.',
      h1: 'Inflation and purchasing power calculator',
      lead: 'Inflation is a silent cost: the number on your account stays the same while what it buys shrinks. Enter an amount, a time span and an inflation rate to see the loss, and a return to see whether you are keeping up.',
      body: `## How the calculation works

With average inflation **i** for **n** years, prices rise by a factor of:

**Price factor = (1 + i)^n**

The purchasing power of an amount kept idle is therefore:

**Purchasing power = Amount ÷ (1 + i)^n**

and the amount needed in future to buy what the original amount buys today is:

**Amount needed = Amount × (1 + i)^n**

To compare a return with inflation, subtracting the two numbers is only an approximation. The exact real return is:

**Real return = (1 + nominal return) ÷ (1 + inflation) − 1**

## Worked example

10,000 kept in cash for 10 years with 3% average inflation keeps its face value but buys what about 7,440 buy today: roughly a quarter of its purchasing power is gone. To buy the same things in 10 years you would need about 13,440. A 2% return on the same money leaves a real return of about −1% a year.

## How to use it

- Use the **average** inflation you expect over the period, not this year’s figure, which can be unusually high or low
- Your personal inflation can differ from the official index, depending on what you spend on: housing, energy and food weigh differently for each household
- Run the same amount with the [savings interest calculator](/en/tools/savings-interest-calculator) to see whether a deposit actually beats inflation after tax`,
      faq: [
        ['What inflation rate should I use?', 'An average you consider realistic for the whole period. Many central banks target around 2% a year over the medium term, but actual inflation can stay above or below target for years. Trying two or three rates gives a useful range.'],
        ['Why is the real return not just return minus inflation?', 'Because both act multiplicatively. The simple difference is a good approximation at low rates, but it becomes inaccurate when inflation or returns are high.'],
        ['Does inflation affect debts too?', 'Yes, in the opposite direction: a fixed debt becomes lighter in real terms when prices rise, because it is repaid with money that buys less.'],
        ['Is cash ever the right choice?', 'Yes, for money you may need soon, such as an emergency fund, where stability matters more than return. For long-term money, keeping it all in cash means accepting a slow, predictable loss of purchasing power.'],
      ],
    },
    it: {
      name: 'Calcolatore inflazione',
      title: 'Calcolatore inflazione: quanto varranno i tuoi risparmi',
      description: 'Calcolatore gratuito dell’inflazione: quanto potere d’acquisto perdono i risparmi, quanto servirà in futuro e qual è il tuo rendimento reale.',
      h1: 'Calcolatore dell’inflazione e del potere d’acquisto',
      lead: 'L’inflazione è un costo silenzioso: la cifra sul conto resta uguale mentre quello che compra si riduce. Inserisci un importo, un periodo e un tasso di inflazione per vedere la perdita, e un rendimento per capire se stai tenendo il passo.',
      body: `## Come funziona il calcolo

Con un’inflazione media **i** per **n** anni, i prezzi crescono di un fattore:

**Fattore prezzi = (1 + i)^n**

Il potere d’acquisto di una somma lasciata ferma è quindi:

**Potere d’acquisto = Importo ÷ (1 + i)^n**

e la somma necessaria in futuro per comprare ciò che l’importo compra oggi è:

**Somma necessaria = Importo × (1 + i)^n**

Per confrontare un rendimento con l’inflazione, sottrarre i due numeri è solo un’approssimazione. Il rendimento reale esatto è:

**Rendimento reale = (1 + rendimento nominale) ÷ (1 + inflazione) − 1**

## Esempio pratico

10.000 lasciati in liquidità per 10 anni con un’inflazione media del 3% mantengono il valore nominale ma comprano quanto circa 7.440 di oggi: se ne è andato circa un quarto del potere d’acquisto. Per comprare le stesse cose tra 10 anni servirebbero circa 13.440. Un rendimento del 2% sulla stessa somma lascia un rendimento reale di circa −1% annuo.

## Come usarlo

- Usa l’inflazione **media** attesa sul periodo, non il dato di quest’anno, che può essere insolitamente alto o basso
- La tua inflazione personale può essere diversa dall’indice ufficiale, a seconda di come spendi: casa, energia e cibo pesano in modo diverso per ogni famiglia
- Inserisci la stessa somma nel [calcolatore degli interessi su conto deposito](/it/tools/calcolatore-interessi-conto-deposito) per vedere se un deposito batte davvero l’inflazione dopo le imposte`,
      faq: [
        ['Quale tasso di inflazione devo usare?', 'Una media che ritieni realistica per tutto il periodo. Molte banche centrali puntano a circa il 2% annuo nel medio periodo, ma l’inflazione effettiva può restare sopra o sotto l’obiettivo per anni. Provare due o tre tassi dà un intervallo utile.'],
        ['Perché il rendimento reale non è rendimento meno inflazione?', 'Perché entrambi agiscono in modo moltiplicativo. La semplice differenza è una buona approssimazione con tassi bassi, ma diventa imprecisa quando inflazione o rendimenti sono alti.'],
        ['L’inflazione riguarda anche i debiti?', 'Sì, in senso opposto: un debito fisso pesa meno in termini reali quando i prezzi salgono, perché si rimborsa con denaro che compra meno.'],
        ['Tenere liquidità è mai la scelta giusta?', 'Sì, per il denaro che potrebbe servire presto, come il fondo di emergenza, dove conta più la stabilità del rendimento. Per il denaro di lungo periodo, tenere tutto in liquidità significa accettare una perdita lenta e prevedibile di potere d’acquisto.'],
      ],
    },
  },
  {
    key: 'SavingsGoal',
    anchor: 'savings-goal',
    group: 'invest',
    slug: { en: 'savings-goal-calculator', it: 'calcolatore-obiettivo-di-risparmio' },
    related: {
      en: ['50-30-20-budget-rule-how-to-adapt-it', 'emergency-fund-how-much-where-to-keep-it', 'etf-savings-plan-how-it-works'],
      it: ['budget-50-30-20-come-adattarlo', 'fondo-di-emergenza-quanto-serve-dove-tenerlo', 'pac-etf-come-funziona-piano-di-accumulo'],
    },
    en: {
      name: 'Savings goal calculator',
      title: 'Savings Goal Calculator: How Much to Save Each Month',
      description: 'Free savings goal calculator: how much to save each month to reach a target by a date, with expected return and inflation. Any currency.',
      h1: 'Savings goal calculator',
      lead: 'Start from the goal, not from what is left at the end of the month. Enter how much you want, by when, what you already have and an expected return: the calculator tells you the monthly amount that gets you there.',
      body: `## How the calculation works

The goal is entered in today’s money, so the first step is to express it in the money of the target year:

**Goal in future money = Goal × (1 + inflation)^years**

What you have already saved grows on its own at the monthly rate **r**, derived from the annual return as (1 + annual return)^(1/12) − 1. The monthly saving covers the rest, over **m** months:

**Monthly saving = (Goal in future money − Savings × (1 + r)^m) × r ÷ ((1 + r)^m − 1)**

With a return of 0 the formula becomes a simple division of the missing amount by the number of months.

## Worked example

A goal of 50,000 in today’s money in 10 years, 2,000 already saved, 4% expected return and 2% inflation. Inflation lifts the target to about 61,000 in ten years’ money, and the calculator works out the monthly amount needed. Lower the return to 0% to see how much more you would need to save from income alone.

## Choosing the return

- For goals **under three to five years**, a cautious return is safer: money that must be available on a date should not depend on markets being up that year
- For **long goals**, a diversified portfolio can justify a higher expected return, but with real ups and downs along the way
- Review the plan once a year and adjust the monthly amount to what actually happened`,
      faq: [
        ['Should I enter the goal in today’s money?', 'Yes. It is easier to think in today’s prices, for example the current cost of a car or a deposit on a home. The calculator then adds the expected inflation.'],
        ['What if I cannot afford the monthly amount?', 'You can extend the time, lower the goal or accept a higher return with more risk. The first two are usually safer levers than the third.'],
        ['Does the calculator include taxes?', 'No. If returns are taxed in your situation, use a lower net return to keep the plan realistic.'],
        ['How is this different from a savings plan calculator?', 'A savings plan calculator starts from the monthly amount and shows the result. This one starts from the result you want and works back to the monthly amount.'],
      ],
    },
    it: {
      name: 'Calcolatore obiettivo di risparmio',
      title: 'Calcolatore obiettivo di risparmio: quanto risparmiare al mese',
      description: 'Calcolatore gratuito dell’obiettivo di risparmio: quanto mettere da parte ogni mese per raggiungere una cifra entro una data, con rendimento e inflazione.',
      h1: 'Calcolatore dell’obiettivo di risparmio',
      lead: 'Parti dall’obiettivo, non da quello che avanza a fine mese. Inserisci quanto vuoi, entro quando, quanto hai già e un rendimento atteso: il calcolatore ti dice la cifra mensile che ti porta lì.',
      body: `## Come funziona il calcolo

L’obiettivo si inserisce in denaro di oggi, quindi il primo passo è esprimerlo nel denaro dell’anno obiettivo:

**Obiettivo in denaro futuro = Obiettivo × (1 + inflazione)^anni**

Ciò che hai già risparmiato cresce da solo al tasso mensile **r**, ricavato dal rendimento annuo come (1 + rendimento annuo)^(1/12) − 1. Il risparmio mensile copre il resto, in **m** mesi:

**Risparmio mensile = (Obiettivo in denaro futuro − Risparmi × (1 + r)^m) × r ÷ ((1 + r)^m − 1)**

Con rendimento 0 la formula diventa una semplice divisione della cifra mancante per il numero di mesi.

## Esempio pratico

Un obiettivo di 50.000 in denaro di oggi tra 10 anni, 2.000 già risparmiati, rendimento atteso 4% e inflazione 2%. L’inflazione porta l’obiettivo a circa 61.000 in denaro di dieci anni dopo, e il calcolatore ricava la cifra mensile necessaria. Abbassa il rendimento a 0% per vedere quanto in più dovresti risparmiare contando solo sullo stipendio.

## Come scegliere il rendimento

- Per obiettivi **sotto i tre-cinque anni** è più sicuro un rendimento prudente: il denaro che deve essere disponibile a una data non dovrebbe dipendere dall’andamento dei mercati in quell’anno
- Per **obiettivi lunghi**, un portafoglio diversificato può giustificare un rendimento atteso più alto, ma con salite e discese reali lungo la strada
- Rivedi il piano una volta l’anno e adegua la cifra mensile a ciò che è successo davvero`,
      faq: [
        ['Devo inserire l’obiettivo in denaro di oggi?', 'Sì. È più facile ragionare con i prezzi di oggi, per esempio il costo attuale di un’auto o dell’anticipo per una casa. Il calcolatore aggiunge poi l’inflazione attesa.'],
        ['E se non posso permettermi la cifra mensile?', 'Puoi allungare il tempo, ridurre l’obiettivo o accettare un rendimento più alto con più rischio. Le prime due leve di solito sono più sicure della terza.'],
        ['Il calcolatore considera le imposte?', 'No. Se nella tua situazione i rendimenti sono tassati, usa un rendimento netto più basso per mantenere il piano realistico.'],
        ['In cosa è diverso da un calcolatore di PAC?', 'Un calcolatore di PAC parte dalla cifra mensile e mostra il risultato. Questo parte dal risultato che vuoi e risale alla cifra mensile.'],
      ],
    },
  },
];
