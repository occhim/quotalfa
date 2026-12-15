---
id: moving-averages-trading-what-they-do
order: 34
title: "Medie mobili: a cosa servono e a cosa no nel trading"
description: "Come funzionano la media mobile semplice ed esponenziale, quanto ritardo portano, cosa fanno bene nel trading e gli errori da evitare."
date: "2026-12-15"
pillar: trading
coverAlt: "Linea curva e morbida che scorre su un campo di tratti verticali irregolari"
---

La media mobile è il primo indicatore che quasi tutti mettono sul grafico e spesso l'ultimo che capiscono davvero. Compare nei filtri di trend, nei sistemi a incrocio, nelle uscite mobili e nelle impostazioni predefinite di quasi ogni piattaforma e modello di Expert Advisor. Proprio perché è ovunque conviene guardarla da vicino: uno strumento che usano tutti è uno strumento di cui si dimenticano facilmente i limiti. Vediamo come si costruisce una media mobile, in cosa aiuta davvero e dove le si chiede un lavoro che non può fare.

## Come si calcola una media mobile

Una media mobile sostituisce ogni prezzo con la media degli ultimi N prezzi. A ogni nuova chiusura, la barra più vecchia esce e la finestra avanza.

### Media mobile semplice (SMA)

**SMA = (P1 + P2 + … + PN) / N**

Ogni barra della finestra pesa allo stesso modo. Esempio con cinque chiusure giornaliere di 100, 102, 101, 104 e 108: SMA(5) = 515 / 5 = 103.

### Media mobile esponenziale (EMA)

**EMA di oggi = Prezzo × k + EMA di ieri × (1 − k), con k = 2 / (N + 1)**

Per una EMA a 20 periodi, k = 2 / 21 ≈ 0,095: l'ultima chiusura pesa circa il 9,5% e i prezzi più vecchi perdono peso gradualmente, invece di uscire tutti insieme. La EMA reagisce prima di una SMA della stessa lunghezza, ma reagisce prima anche al rumore.

## Il ritardo è il prezzo da pagare

Fare la media attenua il rumore, e attenuare significa sempre arrivare in ritardo. In una SMA il centro della finestra si trova **(N − 1) / 2 barre** indietro: circa 10 barre per una media a 20 periodi, circa 100 per una a 200. Puoi verificarlo da solo: la media descrive dove si trovava il prezzo, in media, mezza finestra fa.

Non è un difetto da correggere con un'impostazione furba. Le medie corte ritardano meno ma danno più falsi segnali; quelle lunghe sono più stabili ma girano tardi. Ogni lunghezza è un compromesso tra questi due costi.

| Lunghezza | Uso tipico | Ritardo (SMA, barre) | Punto debole |
|---|---|---|---|
| 10–20 | Momentum di breve, uscite mobili | 4,5–9,5 | Molti falsi segnali in laterale |
| 50 | Trend intermedio | 24,5 | Gira tardi dopo inversioni rapide |
| 200 | Filtro di fondo | 99,5 | Molto lenta nei grandi punti di svolta |

## A cosa servono le medie mobili

### 1. Definire il trend in modo oggettivo

Una regola come "cerco solo acquisti finché il prezzo chiude sopra la media a 200 periodi" trasforma un'opinione in qualcosa di verificabile. Non prenderà minimi e massimi, ma ti tiene dalla parte del movimento dominante. Le [regole di base del trend following](/it/blog/trend-following-regole-di-base) si appoggiano proprio a questo tipo di filtro.

### 2. Riassumere direzione e inclinazione

L'inclinazione della media spesso conta più dell'attraversamento del prezzo. Una media piatta dice che il mercato non va da nessuna parte; una che sale con costanza conferma una pressione in acquisto persistente. Molti trader usano l'inclinazione, non l'incrocio, per decidere se operare o no.

### 3. Inquadrare i ritracciamenti

In un trend sano il prezzo torna spesso verso una media di breve o medio periodo prima di ripartire. La media non è un supporto magico, ma offre una zona di riferimento coerente. Per combinarla con la struttura di mercato vedi [come entrare in un trend con i pullback](/it/blog/pullback-trading-entrare-in-un-trend-senza-inseguirlo).

### 4. Uscite mobili

Chiudere la posizione quando il prezzo chiude oltre una media è un modo semplice e meccanico per lasciar correre i profitti e uscire quando lo slancio si esaurisce. È lento per costruzione, e per questo si adatta alle strategie di trend.

## A cosa non servono

- **Prevedere il prezzo.** La media è costruita solo con chiusure passate. Riassume, non anticipa.
- **I mercati laterali.** Quando il prezzo oscilla intorno a una media piatta, gli incroci si alternano in continuazione. Ogni segnale costa spread, commissioni e una piccola perdita: è qui che la maggior parte dei sistemi a incrocio restituisce i guadagni.
- **Supporti e resistenze precisi.** Il prezzo si ferma raramente proprio sulla media a 50 o a 200. Considerala un'area, mai un livello dietro cui mettere uno stop stretto.
- **Trovare la lunghezza "migliore".** Ottimizzare il periodo sui dati storici porta quasi sempre a un valore che si adattava al passato. Una media a 47 periodi che in backtest batte quella a 50 è rumore, non un vantaggio.

## Errori comuni

1. **Accumulare medie.** Cinque linee sul grafico non sono cinque conferme: sono la stessa informazione calcolata cinque volte.
2. **Ignorare la fase di mercato.** Una regola a incrocio che funziona nei trend perde nei laterali. Aggiungi un filtro (inclinazione, volatilità, timeframe superiore) oppure accetta i drawdown.
3. **Dimenticare i costi.** Le medie veloci generano molte operazioni. Inserisci spread e commissioni realistici prima di giudicare un sistema.
4. **Fidarsi troppo del backtest.** Se automatizzi una regola basata sulle medie in un Expert Advisor, ricorda che backtest e test su demo non garantiscono risultati futuri. Se operi con CFD, forex o prodotti a leva, tieni presente che la maggior parte dei conti retail perde denaro.

## In sintesi

La media mobile è una lente, non una sfera di cristallo. Trasforma un prezzo rumoroso in una direzione leggibile, offre un filtro di trend oggettivo e una regola di uscita coerente, e arriva sempre in ritardo. Usala per decidere **da che parte operare** e **quando stare fuori**, non per individuare l'ingresso perfetto o prevedere il prossimo movimento. Scegli una lunghezza coerente con il tuo orizzonte, resta semplice e giudica ogni regola dai numeri, non da quanto sembra bella sul grafico.

**Prima di fidarti di una regola basata sulle medie mobili, inserisci win rate, guadagno medio e perdita media nel [calcolatore di expectancy](/it/tools/calcolatore-expectancy-trading) e verifica se il vantaggio regge.**
