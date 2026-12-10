---
id: expert-advisor-what-it-is
order: 29
title: "Expert Advisor: cos'è e cosa può (e non può) fare"
description: "Cos'è un Expert Advisor, come esegue una strategia su MetaTrader, cosa migliora davvero l'automazione e quali limiti nessun robot di trading può eliminare."
date: "2026-12-10"
pillar: trading
coverAlt: "Griglia astratta di nodi collegati e sottili linee simili a un circuito su uno sfondo sfumato"
---

Un Expert Advisor (EA) è un programma che gira dentro la piattaforma MetaTrader e opera secondo regole scritte nel codice. Legge i prezzi, applica le sue condizioni, apre, gestisce e chiude le posizioni senza che nessuno prema i pulsanti. Nonostante il nome, un EA non è un esperto né un consulente: è una serie di istruzioni eseguite con coerenza.

Il tema conta oggi perché procurarsi una strategia automatica non è mai stato così facile. Marketplace, forum e strumenti di programmazione basati sull'IA permettono di scaricare o generare un EA in pochi minuti. Non è diventato più facile, invece, capire se la logica che contiene abbia un vantaggio reale. Sapere cos'è un EA, e cosa non è, è il primo filtro.

## Come funziona un Expert Advisor

Un EA è scritto di solito in MQL4 (per MetaTrader 4) o in MQL5 (per MetaTrader 5). Il codice reagisce a eventi, quasi sempre l'arrivo di un nuovo tick di prezzo o la chiusura di una barra. A ogni evento ripete lo stesso ciclo:

1. **Legge i dati**: prezzi correnti, valori degli indicatori, posizioni aperte, saldo del conto.
2. **Verifica le condizioni**: per esempio, "la media mobile veloce ha incrociato al rialzo quella lenta e non ci sono posizioni aperte".
3. **Agisce**: invia un ordine, sposta uno stop, chiude un trade oppure non fa nulla.

Tutto ciò che l'EA fa deve essere espresso come regola esplicita. Se il metodo di un trader si basa su "sembra un livello forte", quel giudizio va tradotto in qualcosa di misurabile, come un prezzo entro una certa distanza da un massimo precedente, prima che un programma possa usarlo.

### I componenti tipici

| Componente | Cosa decide |
| --- | --- |
| Logica di ingresso | Quando un segnale è valido |
| Logica di uscita | Stop loss, take profit, trailing o uscita a tempo |
| Dimensionamento | Lotti per operazione, fissi o in base al rischio |
| Filtri | Sessioni, limite di spread, finestre di notizie, condizioni di trend |
| Regole di sicurezza | Numero massimo di trade aperti, perdita massima giornaliera, comportamento dopo una disconnessione |

## Cosa può fare davvero un EA

**Applicare le regole senza esitazioni.** Un EA non salta un segnale valido dopo tre perdite e non allarga lo stop sperando in un'inversione. Per molti trader la distanza tra il piano e ciò che fanno davvero è la prima causa di risultati scadenti: l'automazione la elimina.

**Rendere possibile il test.** Poiché le regole sono esplicite, la strategia può essere eseguita sui dati storici nello Strategy Tester. Si ottengono così metriche come numero di trade, percentuale di vincite, profit factor e drawdown massimo, che un metodo discrezionale raramente ha.

**Dimensionare le posizioni con precisione.** La formula standard del rischio è semplice da programmare:

> lotti = (saldo × rischio %) ÷ (distanza dello stop in punti × valore del punto per lotto)

Con un saldo di 10.000 €, rischio dell'1%, stop di 200 punti e 1 € per punto per lotto, il risultato è 100 € ÷ 200 € = 0,5 lotti. La nostra guida al [position sizing e alla regola dell'1%](/it/blog/position-sizing-regola-dell-1-per-cento) spiega perché questo conta più del segnale di ingresso.

## Cosa un EA non può fare

**Creare un vantaggio che le regole non hanno.** L'automazione esegue una strategia, non la migliora. Se l'expectancy delle regole è negativa, l'EA perderà soldi in modo più efficiente. L'expectancy per operazione è:

> E = (percentuale di vincite × vincita media) − (percentuale di perdite × perdita media)

Un sistema che vince il 70% delle volte con vincita media di 40 € e perdita media di 120 € ha E = (0,70 × 40) − (0,30 × 120) = 28 − 36 = −8 € a operazione. Un win rate alto da solo dice poco, come mostra il nostro articolo su [expectancy e win rate](/it/blog/expectancy-rischio-rendimento-win-rate).

**Garantire che il passato si ripeta.** Un backtest descrive come le regole si sarebbero comportate su un certo insieme di dati. I mercati cambiano volatilità, spread e comportamento. Backtest e test su demo non garantiscono risultati futuri, e una strategia adattata troppo alla storia (overfitting) spesso cede proprio sui dati nuovi.

**Eliminare costi e rischi di esecuzione.** Spread, commissioni, swap, slippage e requote pesano sui risultati reali. Un EA può anche fallire per motivi tecnici: terminale disconnesso, server riavviato, intermediario che modifica le specifiche dei contratti.

**Sostituire la supervisione.** Un robot lasciato solo può continuare a operare in condizioni per cui le sue regole non sono mai state pensate. Qualcuno deve controllare i log, confrontare il comportamento reale con il test e decidere quando spegnerlo.

## Segnali d'allarme quando valuti un EA

- Una curva dei profitti troppo regolare, quasi senza fasi negative: spesso indica logiche martingala o grid che nascondono un rischio estremo.
- Risultati mostrati senza numero di trade, periodo di test, costi o drawdown massimo.
- Rendimenti mensili promessi o la frase "non perde mai".
- Solo un backtest, senza test in avanti su demo o su un piccolo conto reale.

Se un EA opera su CFD o forex con leva, ricorda che la maggior parte dei conti retail perde denaro con questi prodotti. La leva amplifica sia i difetti della strategia sia il costo di un guasto tecnico.

## In sintesi

Un Expert Advisor è uno strumento per eseguire regole con disciplina e per misurarle attraverso i test. Non fornisce un vantaggio, non fa ripetere il passato e ha comunque bisogno di supervisione. Valuta ogni EA per la sua logica, l'expectancy, il drawdown e il comportamento su dati diversi da quelli su cui è stato costruito. **Prima di avviare una strategia automatica, verifica i numeri con il [calcolatore di expectancy](/it/tools#expectancy), poi leggi come documentiamo gli EA nella [pagina Expert Advisor](/it/ea).**
