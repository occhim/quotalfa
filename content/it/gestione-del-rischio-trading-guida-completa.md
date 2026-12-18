---
id: pillar-risk-management
order: 40
title: 'Gestione del rischio nel trading: la guida completa'
description: 'Come gestire il rischio nel trading passo per passo: position sizing, stop loss, stop con ATR, expectancy, drawdown, rischio di rovina e leva, con calcolatori gratuiti.'
date: '2026-12-18'
pillar: trading
coverAlt: 'Una linea di prezzo contenuta tra un tetto e un pavimento di livelli di protezione'
---

La maggior parte dei trader passa il tempo a cercare ingressi migliori. Quelli che durano lo passano sul rischio. Un ingresso nella media con un rischio disciplinato può reggere per anni; un ingresso brillante senza limite alle perdite chiude il conto alla prima serie negativa. Questa guida raccoglie ogni pezzo della gestione del rischio nell’ordine in cui si applica, ciascuno con un articolo di approfondimento e un calcolatore per verificare i tuoi numeri.

## 1. Parti dalla perdita che accetti

Ogni trade inizia da una decisione: quanta parte del conto sei disposto a perdere se hai torto. Un intervallo comune va dallo 0,5% al 2% per trade. Non conta il numero esatto, ma che sia fissato prima dell’ingresso e non cambi perché ti senti sicuro.

Leggi perché un rischio piccolo e fisso è la base: [position sizing e la regola dell’1%](/it/blog/position-sizing-regola-dell-1-per-cento).

## 2. Metti lo stop dove l’idea è sbagliata

Lo stop loss non è un numero di punti che puoi permetterti: è il prezzo al quale il motivo del trade non vale più. Sotto la struttura che giustificava un acquisto, sopra quella che giustificava una vendita, con un margine per il rumore normale.

- Dove metterlo e dove no: [stop loss: dove metterlo](/it/blog/stop-loss-dove-metterlo-e-dove-no)
- Come adattare lo stop alla volatilità attuale del mercato: [stop loss con l’ATR](/it/blog/atr-stop-loss-volatilita-dimensionare-lo-stop)
- Come leggere la struttura: [price action, supporti e resistenze](/it/blog/price-action-supporti-resistenze-struttura-di-mercato)

## 3. Ricava la size da rischio e stop

Fissati rischio e stop, la dimensione della posizione non è una scelta ma un calcolo:

**Unità = (Capitale × Rischio %) ÷ |Ingresso − Stop|**

Uno stop più largo significa una posizione più piccola, uno stop più stretto una più grande, e il denaro a rischio resta lo stesso. Il [calcolatore di position size](/it/tools/calcolatore-position-size) fa il conto per qualsiasi mercato.

## 4. Controlla cosa fa davvero la leva

Con CFD, futures e conti a margine, la leva decide quanto margine resta bloccato, non quanto perdi allo stop. Il pericolo è indiretto: un margine piccolo rende facile aprire posizioni molto più grandi di quanto il conto possa sostenere. Dopo aver dimensionato dallo stop, controlla margine, leva effettiva sull’intero conto e finanziamento overnight con il [calcolatore del margine CFD](/it/tools/calcolatore-margine-cfd).

## 5. Verifica se il sistema guadagna davvero

Il controllo del rischio non può salvare una strategia che in media perde. L’expectancy combina win rate e dimensione di guadagni e perdite:

**Expectancy = Win rate × Guadagno medio − Tasso di perdita × Perdita media**

Un win rate del 40% è profittevole se i guadagni sono il doppio delle perdite; un win rate del 70% perde se le perdite sono il triplo dei guadagni. Vedi [expectancy, rapporto rischio/rendimento e win rate](/it/blog/expectancy-rischio-rendimento-win-rate) e inserisci le tue statistiche nel [calcolatore di expectancy](/it/tools/calcolatore-expectancy-trading).

## 6. Capisci i drawdown prima che arrivino

Le perdite non sono simmetriche rispetto ai guadagni necessari per recuperarle:

**Rialzo necessario = Drawdown ÷ (1 − Drawdown)**

Un drawdown del 20% richiede un +25% per tornare in pari; uno del 50% richiede il +100%. Usa il [calcolatore di drawdown e recupero](/it/tools/calcolatore-drawdown-recupero) per vedere quanto tempo richiede il recupero con un rendimento realistico.

## 7. Misura il rischio di rovina

Anche una strategia con expectancy positiva può toccare un drawdown inaccettabile, se il rischio per trade è troppo alto o il vantaggio è sottile. Il [calcolatore del rischio di rovina](/it/tools/calcolatore-rischio-di-rovina) simula 2.000 sequenze di trade con le tue statistiche e mostra quanto spesso superano il tuo limite. Prova la stessa strategia con rischio all’1%, al 2% e al 5%: la probabilità di un drawdown profondo cresce molto più in fretta del rischio.

## 8. Aggiungi regole per le giornate storte

Il rischio è anche comportamentale. La maggior parte delle perdite che chiudono un conto nasce dalla violazione delle regole, non da un singolo trade sfortunato.

- Un limite di perdita giornaliero: smetti dopo due o tre trade in perdita o una percentuale fissata.
- Una revisione settimanale per scovare l’errore che si ripete: [la revisione settimanale in 20 minuti](/it/blog/diario-del-trader-revisione-settimanale-20-minuti) e [come individuare l’errore che si ripete](/it/blog/diario-del-trader-errore-che-si-ripete-come-individuarlo)
- Tecniche per non spostare lo stop: [rispettare lo stop](/it/blog/diario-del-trader-rispettare-lo-stop-tecniche-pratiche)
- Giorni in cui non operare affatto: [quando non operare](/it/blog/diario-del-trader-quando-non-operare), comprese le uscite ad alto impatto del [calendario macroeconomico](/it/blog/calendario-macroeconomico-dati-che-muovono-i-mercati)

## 9. Applica gli stessi test ai sistemi automatici

Un Expert Advisor è una strategia scritta in codice, e gli stessi numeri decidono se regge: expectancy, drawdown massimo, rischio per trade e numero di trade alla base delle statistiche. Leggi [cosa può e non può fare un Expert Advisor](/it/blog/expert-advisor-cos-e-cosa-puo-e-non-puo-fare) prima di fidarti di qualsiasi backtest.

## La checklist prima di ogni trade

1. Rischio per trade fissato in anticipo.
2. Stop al livello che invalida l’idea.
3. Size calcolata da rischio e stop.
4. Margine e leva effettiva controllati.
5. Nessun dato ad alto impatto nell’ora successiva, a meno che sia la tua strategia.
6. Limite di perdita giornaliero non raggiunto.
7. Trade registrato nel diario.

## Domande frequenti

**Rischiare l’1% per trade è sempre giusto?** È un punto di partenza sensato. Meno è meglio mentre impari o quando le statistiche si basano su pochi trade.

**Devo portare subito lo stop a pareggio?** Spostarlo troppo presto trasforma molti trade che avrebbero funzionato in piccole perdite. Spostalo secondo una regola decisa prima, non per calmare l’ansia.

**Quanti trade servono per fidarsi delle statistiche?** Almeno 100 è un minimo comune; con meno, il win rate può sembrare molto migliore o peggiore di quello che è.

I CFD e i prodotti a leva sono complessi e la maggior parte dei conti retail perde denaro. Questa guida ha scopo informativo e didattico e non costituisce consulenza finanziaria. I risultati passati, backtest compresi, non garantiscono quelli futuri.
