---
id: risk-of-ruin
order: 45
title: "Risk of ruin: perché il rischio per trade decide tutto"
description: "Cos'è il rischio di rovina, come stimarlo con una simulazione Monte Carlo e perché raddoppiare il rischio per trade può moltiplicare i drawdown profondi."
date: "2027-01-01"
pillar: trading
coverAlt: "Un ventaglio di linee di capitale divergenti, alcune in salita e poche che attraversano una soglia rossa orizzontale"
---

Quasi tutti i trader dedicano il loro tempo agli ingressi: quale setup, quale indicatore, quale timeframe. Eppure due trader con la stessa strategia, lo stesso win rate e lo stesso rapporto rendimento/rischio possono chiudere l'anno in posti completamente diversi. Uno opera ancora; l'altro ha smesso dopo un drawdown che non riusciva a sopportare. La differenza sta in un solo numero, scelto prima di ogni ordine: **la percentuale del conto rischiata su ogni trade**. Il rischio di rovina (risk of ruin) è il concetto che rende visibile questa differenza, e puoi metterlo alla prova con il [calcolatore del rischio di rovina](/it/tools/calcolatore-rischio-di-rovina).

## Cosa significa rischio di rovina

Il rischio di rovina è la probabilità che un conto scenda di una certa quantità prima che il vantaggio della strategia abbia il tempo di emergere. Nella versione da manuale "rovina" vuol dire zero. Nella pratica arriva molto prima: è il drawdown al quale smetti di seguire le tue regole, cambi strategia in preda al panico o chiudi il conto. Per molte persone si trova tra il 20% e il 50%.

La domanda utile quindi non è "posso perdere tutto?", ma **"quanto spesso una strategia come la mia tocca il drawdown che non posso accettare?"**

### Vantaggio e dimensionamento sono due problemi diversi

Il vantaggio si misura con l'expectancy, in unità di rischio (R):

**Expectancy = Win rate × Rapporto rendimento/rischio − (1 − Win rate)**

Con un win rate del 45% e un rapporto di 1,5 l'expectancy è 0,45 × 1,5 − 0,55 = **+0,125 R** per trade. In media la strategia guadagna. Il dimensionamento decide se sopravvivi al percorso che porta a quella media. Ne parliamo in dettaglio in [expectancy, rapporto rischio/rendimento e win rate](/it/blog/expectancy-rischio-rendimento-win-rate).

## Perché le serie di perdite fanno più male di quanto sembri

Se rischi una percentuale fissa del capitale corrente, una serie di perdite riduce il conto in modo geometrico:

**Drawdown dopo n perdite = 1 − (1 − rischio)^n**

E ogni drawdown richiede un guadagno più grande per essere recuperato:

**Guadagno necessario per recuperare = Drawdown ÷ (1 − Drawdown)**

| Rischio per trade | Drawdown dopo 10 perdite di fila | Guadagno per recuperare |
|---|---|---|
| 1% | 9,6% | 10,6% |
| 2% | 18,3% | 22,4% |
| 5% | 40,1% | 67,0% |

Dieci perdite consecutive non sono un evento raro per una strategia che vince il 45% delle volte e fa centinaia di operazioni. All'1% sono un fastidio; al 5% sono una crisi.

## Stimare il rischio di rovina con una simulazione

Le formule classiche assumono puntate fisse e rovina a zero. Una simulazione Monte Carlo è più realistica: ripete migliaia di sequenze casuali di trade con le tue statistiche e conta quante superano il tuo limite. Il calcolatore di Quotalfa esegue **2.000 sequenze**, con ogni trade che rischia una percentuale del capitale **corrente**, e registra il drawdown più profondo da un massimo precedente.

### Il caso base

| Dato | Valore |
|---|---|
| Win rate | 45% |
| Rapporto rendimento/rischio | 1,5 |
| Drawdown inaccettabile | 30% |
| Numero di trade | 200 |

Abbiamo eseguito la stessa simulazione in Python, con lo stesso metodo e lo stesso seme del calcolatore, cambiando solo il rischio per trade:

| Rischio per trade | Sequenze che toccano −30% | Drawdown massimo, 5% peggiore | Capitale finale mediano (inizio 100) |
|---|---|---|---|
| 0,5% | 0,0% | 11,0% | 112,9 |
| 1% | 0,2% | 21,2% | 126,4 |
| 2% | 20,1% | 38,5% | 155,0 |
| 3% | 58,4% | 52,6% | 184,2 |
| 5% | 96,9% | 73,2% | 237,9 |

Passare dall'1% al 2% raddoppia il rischio, ma porta la quota di sequenze che toccano −30% dallo 0,2% a circa una su cinque. Al 5% quasi ogni sequenza supera la soglia. Il capitale finale mediano continua a salire con il rischio, ed è proprio questa la trappola: il risultato "tipico" migliora mentre esplode la probabilità di attraversare un drawdown insopportabile. Pochi trader arrivano davvero in fondo a una sequenza che lungo la strada è passata per −50%.

## Varianti: cosa cambia il quadro

### Un vantaggio più piccolo

Stesso rapporto, win rate al 40%: l'expectancy diventa esattamente 0 R. Con l'1% di rischio il 6,8% delle sequenze tocca −30%; con il 2% il 58,6%; e il capitale finale mediano scende sotto 100 in ogni caso (98,5 all'1%, 94,2 al 2%). **Il dimensionamento non crea un vantaggio**: con expectancy nulla o negativa, un rischio più basso rallenta solo la discesa.

### Un profilo diverso, vantaggio simile

Win rate del 55% con rapporto 1,0 dà +0,10 R, vicino al caso base. Con il 2% di rischio l'8,1% delle sequenze tocca −30%, contro il 20,1% del caso base. Un win rate più alto produce serie di perdite più corte, quindi lo stesso vantaggio regge un rischio un po' maggiore. Il 5% resta comunque pericoloso: l'88,0% delle sequenze supera il limite.

### Cosa insegnano queste varianti

- Il rischio di rovina cresce molto più in fretta del rischio per trade: non è lineare.
- Più il vantaggio è sottile, più basso deve essere il rischio.
- Le statistiche misurate su pochi trade sono incerte: se il tuo win rate reale è 40% e non 45%, la tabella sopra cambia completamente.

## I limiti del modello

La simulazione assume trade indipendenti e statistiche costanti. I mercati reali sono diversi: le perdite tendono ad arrivare in gruppo nelle fasi difficili, win rate e rapporto cambiano nel tempo, e gap o slippage possono rendere una perdita superiore a 1 R. Usa il risultato per **confrontare livelli di rischio**, non come previsione. Backtest e test su demo non garantiscono risultati futuri. Se operi con CFD, forex o altri prodotti a leva, ricorda che la maggior parte dei conti retail perde denaro, e la leva rende più veloci gli errori di dimensionamento descritti sopra.

## Una routine pratica

1. Misura win rate e rapporto su almeno 100 trade, reali o testati correttamente.
2. Decidi il drawdown che non accetteresti, prima che accada.
3. Prova 0,5%, 1% e 2% nel simulatore e scegli il livello in cui la probabilità di toccare il limite è bassa.
4. Trasforma quella percentuale in quantità su ogni ordine con il [calcolatore di position size](/it/tools/calcolatore-position-size).

Per il quadro completo, dagli stop ai limiti di esposizione, leggi la [guida completa alla gestione del rischio nel trading](/it/blog/gestione-del-rischio-trading-guida-completa).

## In sintesi

L'ingresso decide se un trade guadagna; il rischio per trade decide se l'anno prossimo starai ancora operando. Raddoppiare il rischio non raddoppia il pericolo: può moltiplicarlo molte volte. **[Inserisci le tue statistiche nel calcolatore del rischio di rovina](/it/tools/calcolatore-rischio-di-rovina) e scegli il tuo rischio per trade prima che lo scelga il mercato.**
