---
id: false-breakouts-filter
order: 23
title: "Breakout: come filtrare le false rotture prima che ti costino"
description: "Perché tanti breakout falliscono e come filtrarli: chiusura oltre il livello, buffer di volatilità, retest, volumi e contesto, con i calcoli di rischio."
date: "2026-12-04"
pillar: trading
coverAlt: "Linea astratta che supera una fascia orizzontale e rientra subito sotto"
---

Il breakout è il setup più intuitivo che esista. Il prezzo resta per giorni sotto un livello, poi finalmente lo supera, e chi stava guardando entra. Il problema è che proprio quella folla rende il livello fragile: gli stop si accumulano appena oltre, gli ordini si concentrano sulla rottura e, una volta esaurita quella fiammata di liquidità, il prezzo spesso rientra nel range. Chi ha comprato la rottura si ritrova intrappolato, e le sue uscite spingono il movimento ancora più contro di lui.

Le false rotture non si possono eliminare. Si può però decidere in anticipo quali rotture tradare e assicurarsi che quelle scelte abbiano un rapporto rischio/rendimento che regge anche quando una buona parte fallisce. Di questo parla la guida.

## Cosa rende falsa una rottura

Una rottura è falsa quando il prezzo supera un livello ben definito, non riesce a mantenersi oltre e chiude di nuovo dentro il range precedente. Nella pratica, quasi tutte le false rotture hanno alcuni tratti in comune:

- **Il livello è ovvio.** Numeri tondi, massimi e minimi precedenti, bordi di un range stretto attirano stop da entrambi i lati e vengono testati da ordini che cercano esecuzione, non trend.
- **La rottura avviene con un picco dentro la candela.** Un'ombra oltre il livello che sparisce in chiusura è un test, non un breakout.
- **Manca la prosecuzione.** Un breakout vero tende ad allontanarsi dal livello; uno falso resta lì vicino e perde slancio.
- **Il contesto è sbagliato.** Una rottura contro il trend del timeframe superiore, o diretta contro il livello importante successivo, ha poco spazio.

Se vuoi ripassare come si individuano i livelli, parti dalla guida su [supporti, resistenze e struttura di mercato](/it/blog/price-action-supporti-resistenze-struttura-di-mercato).

## Cinque filtri che eliminano le rotture più deboli

Ogni filtro scambia segnali in meno con segnali migliori, ma nessuno è gratuito: significa entrare più tardi, allargare lo stop o perdere qualche movimento. L'importante è sceglierlo in modo consapevole.

### 1. Aspetta la chiusura oltre il livello

Il filtro più semplice è ignorare ciò che accade dentro la candela e agire solo sulla chiusura del timeframe scelto. Un'ombra sopra la resistenza che chiude sotto non è un segnale. Il costo: l'ingresso è più lontano dal livello e lo stop si allarga.

### 2. Aggiungi un buffer di volatilità

Una chiusura pochi tick oltre il livello vale poco più di nessuna rottura. Un margine legato alla volatilità si adatta al mercato. Un approccio diffuso usa l'Average True Range:

**Soglia = Livello + (k × ATR)**

Con livello a 100,00, ATR di 0,80 e k = 0,25, la soglia è 100,00 + 0,20 = 100,20. Una chiusura sotto 100,20 non conta. L'articolo sullo [stop loss con l'ATR](/it/blog/atr-stop-loss-volatilita-dimensionare-lo-stop) spiega come leggere l'ATR sui diversi timeframe.

### 3. Entra sul retest, non sulla rottura

Molti trader saltano la rottura iniziale e aspettano che il prezzo torni sul livello. Se l'ex resistenza tiene come supporto e il prezzo riparte, entrano con lo stop appena sotto il minimo del retest. Di solito lo stop è più stretto e il rapporto migliore. Il compromesso è chiaro: i breakout più forti spesso non tornano indietro, e alcuni dei movimenti migliori si perdono.

### 4. Verifica la partecipazione

Sui mercati in cui il volume è significativo (borse centralizzate come azioni e futures), una rottura con volumi nettamente sopra la media recente indica partecipazione reale. Sui mercati decentralizzati come il forex spot il tick volume è solo un'approssimazione: usalo al massimo come conferma secondaria.

### 5. Guarda il timeframe superiore

Un breakout nella direzione del trend superiore ha il vento a favore. Uno che corre dritto verso un livello importante del timeframe superiore ha un tetto a breve distanza. Prima di entrare misura la distanza dal livello successivo: se è inferiore allo stop, il trade non ha spazio.

## I conti: un filtro deve migliorare l'expectancy, non solo la percentuale di vincita

Un filtro che alza il win rate ma riduce il guadagno medio può peggiorare il risultato. Confronta il risultato per trade con la formula dell'expectancy:

**Expectancy (R) = (Win rate × Vincita media) − (Loss rate × Perdita media)**

| Approccio | Win rate | Vincita media | Perdita media | Expectancy |
|---|---|---|---|---|
| Rottura grezza, stop stretto | 35% | 2,0R | 1R | 0,35 × 2 − 0,65 × 1 = **+0,05R** |
| Chiusura + buffer, stop più largo | 45% | 1,5R | 1R | 0,45 × 1,5 − 0,55 × 1 = **+0,125R** |
| Ingresso sul retest | 40% | 2,5R | 1R | 0,40 × 2,5 − 0,60 × 1 = **+0,40R** |

Sono valori di esempio, non risultati misurati: inserisci i numeri del tuo diario o del tuo backtest. La lezione è strutturale. Un filtro merita di restare solo se i trade che elimina erano, in media, peggiori di quelli che conserva, e solo i tuoi dati possono dirlo. Ricorda anche che backtest e test su demo non garantiscono risultati futuri.

Poiché i filtri cambiano la distanza dello stop, ricalcola ogni volta la dimensione della posizione. Con un rischio percentuale fisso, uno stop più largo deve tradursi in una posizione più piccola, altrimenti il filtro aumenta di nascosto il rischio per trade. Se operi con CFD, forex o prodotti a leva, tieni presente che la maggior parte dei conti retail perde denaro.

## In sintesi

Le false rotture sono parte del costo del trading sui breakout, non la prova che il metodo non funziona. Scrivi quali filtri usi, applicali sempre, dimensiona ogni trade sulla distanza reale dello stop e valuta il risultato con l'expectancy su un campione ampio, non sugli ultimi trade.

**Metti alla prova i numeri dei tuoi breakout con il [calcolatore di expectancy](/it/tools#expectancy) prima di rischiare denaro reale.**
