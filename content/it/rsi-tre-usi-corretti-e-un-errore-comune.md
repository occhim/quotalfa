---
id: rsi-three-correct-uses-one-common-mistake
order: 37
title: "RSI: tre usi corretti e un errore comune"
description: "Come si calcola l'RSI, tre modi solidi per usarlo nel trading e l'errore dell'ipercomprato che costa di più ai trader."
date: "2026-12-18"
pillar: trading
coverAlt: "Linea astratta che oscilla tra due bande orizzontali su una griglia scura"
---

L'RSI (Relative Strength Index) è uno degli indicatori più usati nel trading e anche uno dei più fraintesi. È preinstallato su qualsiasi piattaforma, compare in moltissimi modelli di Expert Advisor, e la prima regola che quasi tutti imparano, vendere sopra 70 e comprare sotto 30, è proprio quella che fa più danni quando il mercato è in trend. Capire che cosa misura davvero è il modo più rapido per usarlo bene. Qui trovi il calcolo, tre utilizzi che reggono alla prova e l'errore da eliminare.

## Che cosa misura l'RSI

L'RSI, proposto da J. Welles Wilder nel 1978, confronta l'ampiezza dei rialzi recenti con quella dei ribassi recenti. Non misura il livello del prezzo né se un titolo sia "caro" o "a sconto". Misura il **momentum**: quanto sono stati sbilanciati in una direzione i movimenti più recenti.

### La formula

**RS = Media dei guadagni su N periodi / Media delle perdite su N periodi**

**RSI = 100 − 100 / (1 + RS)**

Il valore standard di N è 14. Le medie usano il livellamento di Wilder: **nuova media = (media precedente × 13 + valore attuale) / 14**.

Esempio: media dei guadagni 1,2, media delle perdite 0,8. RS = 1,2 / 0,8 = 1,5. RSI = 100 − 100 / 2,5 = **60**.

La scala va da 0 a 100. Un RSI di 50 significa che guadagni e perdite medi si equivalgono. Un RSI di 80 significa che i guadagni sono stati quattro volte le perdite (RS = 4, quindi RSI = 100 − 100 / 5 = 80).

### La conseguenza pratica

Un RSI alto dice che negli ultimi 14 periodi hanno dominato i compratori. Non dice che il movimento stia per finire. I trend forti generano momentum forte, e il momentum forte tiene l'RSI alto a lungo. Da questo fatto derivano sia gli usi corretti sia l'errore più diffuso.

## Uso 1: leggere l'RSI in base al trend

L'RSI si comporta in modo diverso a seconda della fase di mercato. Prima stabilisci il trend con uno strumento oggettivo, per esempio la posizione del prezzo rispetto a una [media mobile](/it/blog/medie-mobili-a-cosa-servono-e-a-cosa-no) lunga.

| Fase | Comportamento tipico dell'RSI | Come leggerlo |
| --- | --- | --- |
| Trend rialzista | Oscilla soprattutto nella metà alta, le discese spesso si fermano tra 40 e 50 | Valori alti confermano forza, non esaurimento |
| Trend ribassista | Oscilla soprattutto nella metà bassa, i rimbalzi spesso si fermano tra 50 e 60 | Valori bassi confermano debolezza, non un'occasione |
| Laterale | Percorre tutta la scala | 70 e 30 diventano più significativi come estremi |

Queste fasce sono indicazioni di osservazione, non leggi fisse. Il punto è che lo stesso valore di RSI ha un significato diverso in ogni fase. Verificale sul tuo mercato e sul tuo timeframe prima di usarle.

## Uso 2: cronometrare i pullback dentro un trend

In un trend rialzista consolidato, una discesa dell'RSI verso la parte bassa della sua fascia abituale indica che la pressione in vendita di breve si è accumulata mentre il trend principale è ancora intatto. È il momento di cercare un segnale d'ingresso, non un segnale in sé.

Una procedura ordinata:

1. Conferma il trend con il tuo filtro.
2. Aspetta che l'RSI torni nella zona definita dai tuoi test, per esempio 40-50 in un trend rialzista.
3. Entra solo con un innesco sul prezzo: un minimo crescente, la rottura di un piccolo massimo, una candela di inversione su un supporto.
4. Metti lo stop oltre il minimo del pullback e dimensiona la posizione su quella distanza.

Così l'RSI diventa un filtro temporale per una [strategia di pullback](/it/blog/pullback-trading-entrare-in-un-trend-senza-inseguirlo), non una previsione autonoma.

## Uso 3: la divergenza come avvertimento, non come innesco

Si ha divergenza ribassista quando il prezzo segna un massimo più alto mentre l'RSI segna un massimo più basso; la divergenza rialzista è l'opposto. Indica che il momentum si sta indebolendo anche se il prezzo continua a estendersi.

La divergenza è un buon motivo per:

- stringere un trailing stop o prendere un profitto parziale su una posizione aperta;
- evitare per un po' nuove operazioni nella direzione del trend;
- osservare con più attenzione le rotture di struttura.

Non è invece un buon motivo, da sola, per aprire un'operazione contro trend. In un trend forte le divergenze possono ripetersi più volte prima di qualsiasi inversione, e ognuna sembra convincente col senno di poi.

## L'errore comune: vendere perché l'RSI è in ipercomprato

"Ipercomprato" suona come un segnale di vendita, ma matematicamente un RSI sopra 70 dice soltanto che i guadagni recenti sono stati almeno 2,33 volte le perdite recenti (RS = 7 / 3 ≈ 2,33). In un trend rialzista forte questa condizione può durare settimane. Chi vende ogni volta che la linea supera 70 finisce per combattere il trend di continuo, accumulando molte piccole perdite e ogni tanto una grande.

Il rimedio è semplice:

- Non usare mai una soglia di RSI senza un filtro di trend.
- In un mercato in trend, usa gli estremi per gestire le posizioni aperte, non per aprirne di opposte.
- Se testi una regola sull'RSI, includi spread e commissioni realistici e giudicala sull'expectancy, non solo sul win rate.

Se automatizzi regole sull'RSI in un Expert Advisor, ricorda che backtest e test su demo non garantiscono risultati futuri. Se operi con CFD, forex o altri prodotti a leva, tieni presente che la maggior parte dei conti retail perde denaro.

## In sintesi

L'RSI misura il momentum, non suona l'allarme dell'inversione. Leggilo alla luce del trend, usalo per cronometrare i pullback e tratta la divergenza come un invito a gestire il rischio. Abbandona il riflesso di vendere solo perché la linea è sopra 70: in un trend, la forza tende a durare più di quanto ci si aspetti.

**Prima di fidarti di una regola basata sull'RSI, inserisci win rate, guadagno medio e perdita media nel [calcolatore di expectancy](/it/tools/calcolatore-expectancy-trading) e verifica se il vantaggio regge.**
