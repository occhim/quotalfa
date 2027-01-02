---
id: position-sizing
order: 1
title: "Position sizing: la regola dell’1% che tiene in vita il tuo conto"
description: "Come calcolare la dimensione di ogni posizione partendo dal rischio: formula, esempio numerico e l’effetto di dieci stop consecutivi sul capitale."
date: "2026-11-12"
updated: '2027-01-02'
pillar: trading
cover: /images/cover-position-sizing.svg
coverAlt: "Griglia di cento quadrati con uno solo evidenziato: l’1% del capitale a rischio"
---

Il position sizing è la scelta di quante unità negoziare perché, se scatta lo stop, tu perda una quota fissa del conto, per esempio l’1%. È la decisione che controlla quanto può farti male una serie di perdite.

Dieci operazioni perse di fila capitano a qualunque sistema, anche a quelli che guadagnano. La differenza tra chi sopravvive e chi azzera il conto non sta nell’ingresso: sta nella quantità comprata. Se oggi apri posizioni «a occhio», stai lasciando al caso la variabile che decide quanto durerai sul mercato. Si sistema in cinque minuti, prima del prossimo ordine.

## Cos’è il position sizing

Il position sizing è il calcolo di quante unità negoziare perché, se scatta lo stop loss, la perdita sia esattamente quella che hai deciso in anticipo. Non parte dal capitale che «ti senti» di investire: parte dal rischio.

### La regola dell’1%

Su ogni operazione rischi al massimo l’1% del capitale. Con 10.000 € significa accettare di perdere 100 €, non di investire 100 €. La posizione può valere molto di più: quello che conta è la distanza tra ingresso e stop.

## La formula, passo per passo

**Unità = (Capitale × Rischio %) ÷ (Prezzo di ingresso − Prezzo di stop)**

1. Stabilisci il rischio in denaro: capitale × percentuale.
2. Individua lo stop su un livello tecnico che invalida l’idea.
3. Misura il rischio per unità: ingresso meno stop.
4. Dividi il primo numero per il terzo.

### Esempio numerico

- Capitale: 10.000 €
- Rischio per trade: 1% → 100 €
- Ingresso a 50 €, stop a 48 € → rischio per azione 2 €
- Unità: 100 ÷ 2 = **50 azioni**, per un controvalore di 2.500 €

Se lo stop fosse a 49 € il rischio per azione scenderebbe a 1 € e potresti comprarne 100. Stop stretto, posizione grande; stop largo, posizione piccola. La perdita massima resta 100 € in entrambi i casi.

## Perché proprio l’1%

Perché le perdite si compongono, e il recupero è asimmetrico.

![Drawdown dopo dieci stop consecutivi in base al rischio per trade](/images/fig-position-sizing-it.svg)

| Rischio per trade | Capitale perso dopo 10 stop | Guadagno necessario per tornare in pari |
|---|---|---|
| 1% | 9,6% | 10,6% |
| 2% | 18,3% | 22,4% |
| 5% | 40,1% | 67,0% |
| 10% | 65,1% | 186,8% |

Con l’1% una serie nera è un fastidio. Con il 10% è la fine: per recuperare devi quasi triplicare ciò che resta.

### L’asimmetria del recupero

Chi perde il 20% deve guadagnare il 25% per tornare in pari. Chi perde il 50% deve guadagnare il 100%. Più il drawdown è profondo, più il recupero richiede rendimenti che nessun sistema produce con continuità. Limitare la perdita non è prudenza: è aritmetica.

## Tre errori che annullano la regola

### Spostare lo stop dopo l’ingresso

Se allarghi lo stop a posizione aperta, il rischio non è più l’1%. Lo stop si decide prima e si sposta solo a favore.

### Ignorare la correlazione

Cinque posizioni all’1% su titoli dello stesso settore non sono cinque rischi indipendenti: sono un’unica scommessa al 5%. Fissa anche un tetto al rischio totale aperto, per esempio il 3%.

### Dimenticare costi e gap

Commissioni, spread e aperture in gap possono rendere la perdita reale superiore a quella calcolata. Su strumenti che chiudono la notte o il weekend, riduci la dimensione.

## Esempio: quando la perdita reale si allontana dal piano

Riprendi le 50 azioni dell’esempio, ingresso 50 €, stop 48 €, rischio previsto 100 €.

- **Spread:** uno spread di 0,05 € su 50 azioni aggiunge circa 2,50 €, quindi la perdita allo stop è di circa 102,50 €.
- **Gap:** se il titolo apre a 46,50 €, sotto lo stop, l’ordine viene eseguito lì. La perdita diventa 50 × 3,50 € = 175 €, cioè l’1,75% del conto invece dell’1%.
- **Tetto al rischio aperto:** con un limite del 3% su 10.000 € puoi tenere al massimo tre rischi da 100 € contemporaneamente. Il quarto trade aspetta che uno si chiuda o che il suo stop arrivi a pareggio.

La regola funziona comunque: serve solo un margine per costi e gap e un limite a quanti rischi porti insieme.

## Domande frequenti

**Chi inizia deve rischiare l’1% o meno?** L’1% è un tetto comune, non un obiettivo. Mentre impari, o finché le statistiche si basano su pochi trade, lo 0,5% o meno è una scelta ragionevole.

**La regola cambia con la leva?** La formula è la stessa, ma la leva permette di aprire posizioni molto più grandi del capitale, quindi un errore nella dimensione costa di più. Con CFD, forex e altri prodotti a leva la maggior parte dei conti retail perde denaro.

**Devo ricalcolare la dimensione a ogni trade?** Sì. Capitale e distanza dello stop cambiano da un’operazione all’altra, quindi deve cambiare anche il numero di unità.

## In sintesi

Il position sizing trasforma il trading da serie di scommesse a processo ripetibile: decidi il rischio, trovi lo stop, la quantità esce da una divisione. Non ti farà vincere di più, ma ti garantisce di essere ancora operativo quando il tuo sistema tornerà a funzionare.

Per collegare la dimensione della posizione a stop, expectancy e drawdown, leggi la [guida completa alla gestione del rischio nel trading](/it/blog/gestione-del-rischio-trading-guida-completa).

**Fallo adesso:** apri il [calcolatore di position size](/it/tools/calcolatore-position-size), inserisci i dati della tua prossima operazione e confronta il risultato con la quantità che avresti comprato d’istinto. Poi scarica la [Checklist Pre-Trade](/it/checklist) e rendilo un’abitudine.
