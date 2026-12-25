---
id: etf-plan-200-a-month-20-years
order: 41
title: "Calcolo pratico: 200 al mese in ETF per 20 anni"
description: "Quanto può valere un PAC in ETF da 200 al mese dopo 20 anni: dati, formule, risultati al netto di TER e inflazione e tre varianti che cambiano l'esito."
date: "2026-12-25"
pillar: fp
coverAlt: "Blocchi astratti impilati che salgono lungo una curva morbida su uno sfondo sfumato, a suggerire una crescita mensile costante"
---

Duecento al mese è una cifra alla portata di molte famiglie: abbastanza da fare la differenza, abbastanza contenuta da poterla mantenere negli anni buoni e in quelli difficili. La domanda che quasi tutti si pongono è semplice: quanto potrebbe valere dopo 20 anni? La risposta onesta è un intervallo, non un numero, perché dipende da rendimenti che nessuno può garantire, da costi che puoi controllare e da un'inflazione che erode il risultato senza farsi notare.

In questo articolo risolviamo il caso passo per passo con il [calcolatore PAC in ETF](/it/tools/calcolatore-pac-etf), mostriamo la formula dietro ogni cifra e poi cambiamo un dato alla volta per capire che cosa sposta davvero il risultato. Se il piano di accumulo è una novità per te, parti da [come funziona un PAC in ETF](/it/blog/pac-etf-come-funziona-piano-di-accumulo).

## I dati di partenza

Tutti i rendimenti sono ipotesi, mantenute costanti per l'intero periodo. I mercati reali non seguono mai una linea regolare.

| Dato | Valore |
| --- | --- |
| Capitale iniziale | 0 |
| Versamento mensile | 200 |
| Durata | 20 anni (240 versamenti) |
| Rendimento annuo lordo (ipotesi) | 6% |
| TER dell'ETF | 0,20% |
| Inflazione annua (ipotesi) | 2% |

## Le formule

Il calcolatore segue tre passaggi, e puoi rifarli tutti.

**1. Rendimento annuo netto = (1 + rendimento lordo) × (1 − TER) − 1**

(1,06 × 0,998) − 1 = **5,788%** l'anno.

**2. Rendimento mensile = (1 + rendimento annuo netto)^(1/12) − 1**

1,05788^(1/12) − 1 = **0,4700%** al mese. La radice dodicesima, invece della semplice divisione per 12, fa sì che dodici passi mensili diano esattamente il tasso annuo.

**3. Ogni mese: saldo = saldo × (1 + rendimento mensile) + 200**

Si ripete per 240 mesi. Infine, per capire quanto vale il risultato in termini di oggi:

**Valore in denaro di oggi = valore finale ÷ (1 + inflazione)^anni**

## I risultati

| Risultato | Importo |
| --- | --- |
| Totale versato | 48.000 |
| Valore finale al netto del TER | 88.566 |
| Di cui crescita | 40.566 |
| Costo del TER in 20 anni | 2.122 |
| Valore in denaro di oggi (inflazione 2%) | 59.602 |

Tre cose saltano all'occhio.

La prima: la crescita vale quasi quanto i versamenti. Degli 88.566 finali, circa il 46% viene dai rendimenti e non dalle tue tasche. È l'interesse composto, e lavora soprattutto alla fine: dopo 10 anni lo stesso piano vale circa 32.143, dopo 15 anni circa 56.412. Circa un terzo del valore finale si forma negli ultimi cinque anni.

La seconda: un TER dello 0,20% sembra irrilevante, eppure costa 2.122 rispetto allo stesso piano senza costi. Il TER si paga ogni anno sull'intero patrimonio, compresi i guadagni già accumulati.

La terza: qui l'inflazione pesa più dei costi. Al 2% annuo, 88.566 tra vent'anni comprano più o meno quanto 59.602 oggi. Sempre ben sopra i 48.000 versati, ma un quadro diverso dalla cifra nominale. Puoi provare altri tassi con il [calcolatore dell'inflazione](/it/tools/calcolatore-inflazione).

## Tre varianti e che cosa insegnano

Ogni variante cambia un solo dato e lascia tutto il resto come nel caso base.

| Scenario | Valore finale | Crescita | Costo TER | Denaro di oggi |
| --- | --- | --- | --- | --- |
| Caso base (6%, TER 0,20%, 20 anni) | 88.566 | 40.566 | 2.122 | 59.602 |
| Rendimento più basso: 4% lordo | 71.152 | 23.152 | 1.616 | 47.883 |
| Costi più alti: TER 1,00% | 80.627 | 32.627 | 10.061 | 54.260 |
| Orizzonte più lungo: 30 anni | 187.607 | 115.607 | 7.295 | 103.572 |

### Rendimento più basso: 4% invece del 6%

Due punti di rendimento in meno tolgono circa 17.400 al valore finale e oltre il 40% alla crescita. Il punto non è stabilire se il 4% sia probabile, ma pianificare con un'ipotesi prudente. Se un obiettivo regge solo con un rendimento ottimistico, non è un obiettivo solido. Far girare il calcolatore con due o tre livelli di rendimento ti dà un intervallo su cui contare davvero.

### Costi più alti: TER all'1%

Passare dallo 0,20% all'1,00% porta il costo da 2.122 a 10.061, quasi cinque volte tanto, e il valore finale scende di circa 7.900. A differenza dei rendimenti, i costi si conoscono in anticipo e dipendono solo da te: per questo confrontare i costi correnti è una delle poche scelte con un beneficio certo. Con il [calcolatore dei costi degli ETF](/it/tools/calcolatore-costi-etf) puoi mettere a confronto due livelli di costo.

### Più tempo: 30 anni invece di 20

Dieci anni in più con gli stessi 200 al mese aggiungono 24.000 di versamenti ma più che raddoppiano il valore finale, da 88.566 a 187.607. La crescita passa da 40.566 a 115.607. Il tempo è il dato con l'effetto maggiore, ed è l'unico che non si recupera. Nota anche che il costo del TER cresce più dell'orizzonte: 7.295 in 30 anni, perché si applica a un patrimonio sempre più grande.

## Che cosa il calcolo non considera

- **Volatilità.** Un 6% costante è una semplificazione. Con rendimenti reali conta l'ordine degli anni buoni e cattivi, soprattutto verso la fine, quando il capitale è più alto.
- **Imposte.** La tassazione di guadagni e dividendi dipende dal paese e dal tipo di conto: verifica le regole locali prima di confrontare i risultati netti.
- **Costi di acquisto.** Commissioni e spread su ogni acquisto mensile riducono la somma realmente investita, e una commissione fissa pesa di più su un importo piccolo come 200.
- **Rischio di cambio.** Un ETF che replica un indice globale come l'MSCI World contiene titoli in più valute, quindi il risultato nella tua valuta può differire da quello dell'indice.

Per un quadro completo su scelta, gestione e costi degli ETF, leggi la [guida completa per investire in ETF](/it/blog/investire-in-etf-guida-completa).

## In sintesi

Con un rendimento lordo ipotetico del 6% e un TER dello 0,20%, 200 al mese per 20 anni trasformano 48.000 di versamenti in circa 88.566, pari a circa 59.602 in denaro di oggi con un'inflazione del 2%. Rendimenti più bassi e costi più alti tolgono migliaia di euro; dieci anni in più fanno più che raddoppiare il risultato. I rendimenti sono incerti, ma costi e tempo sono scelte tue.

**Fai i tuoi conti con il [calcolatore PAC in ETF](/it/tools/calcolatore-pac-etf) e prova un rendimento prudente, uno intermedio e uno ottimistico.**
