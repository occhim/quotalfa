---
id: deposit-ladder-laddering
order: 44
title: "Scala di depositi vincolati: come funziona il laddering"
description: "Come funziona una scala di depositi vincolati: dividere la liquidità su scadenze sfalsate per avere tassi più alti e soldi disponibili a intervalli regolari."
date: "2026-12-30"
pillar: fp
coverAlt: "Scala astratta di blocchi impilati che salgono a gradini regolari su uno sfondo sfumato"
---

Un deposito vincolato rende di più di un conto libero, ma chiede qualcosa in cambio: i soldi restano bloccati fino alla scadenza. Se vincoli tutto per quattro anni ottieni il tasso più alto ma perdi flessibilità. Se tieni tutto su scadenze brevi resti flessibile, ma accetti tassi più bassi e il rischio che al rinnovo siano scesi. La **scala di depositi vincolati**, in inglese *laddering* o *CD ladder*, è un modo semplice per avere un po' di entrambe le cose: invece di un unico deposito, dividi la somma su più depositi che scadono a intervalli regolari.

Se devi ancora decidere tra vincolo e liquidità, parti dal confronto tra [conto deposito vincolato e svincolabile](/it/blog/conto-deposito-vincolato-o-svincolabile).

## Come funziona la scala

Dividi la somma in parti uguali, i **gradini**, e metti ciascuna in un deposito con una durata diversa. Una scala classica a quattro gradini è fatta così:

- gradino 1: deposito a 1 anno
- gradino 2: deposito a 2 anni
- gradino 3: deposito a 3 anni
- gradino 4: deposito a 4 anni

Dopo il primo anno scade il gradino 1. Se quei soldi non ti servono, li reinvesti in un nuovo deposito a **4 anni**, la durata più lunga. L'anno dopo scade il gradino 2 e fai lo stesso. Dopo quattro anni tutti i gradini sono depositi a 4 anni e ne scade uno ogni dodici mesi.

È questo il senso della struttura: alla fine incassi il tasso della scadenza più lunga su tutta la somma, ma un quarto del capitale torna disponibile ogni anno.

## Un esempio con i numeri

I tassi della tabella sono **ipotesi** a scopo didattico, non offerte reali: verifica quelli praticati dalle banche del tuo paese.

| Gradino | Importo | Durata | Tasso annuo (ipotesi) | Valore a scadenza | Interessi |
|---|---|---|---|---|---|
| 1 | 5.000 € | 1 anno | 2,0% | 5.100,00 € | 100,00 € |
| 2 | 5.000 € | 2 anni | 2,3% | 5.232,64 € | 232,64 € |
| 3 | 5.000 € | 3 anni | 2,6% | 5.400,23 € | 400,23 € |
| 4 | 5.000 € | 4 anni | 2,9% | 5.605,72 € | 605,72 € |

Ogni valore viene dalla formula del deposito con interessi accreditati una volta l'anno:

**Valore a scadenza = Capitale × (1 + r)^t**

Per il gradino 4: 5.000 × 1,029^4 = 5.605,72 €.

### Scala contro un unico deposito a 1 anno

Con 20.000 € tutti in un deposito a 1 anno al 2,0% incassi 400 € il primo anno. I gradini della scala maturano invece 5.000 × (2,0% + 2,3% + 2,6% + 2,9%) = **490 €** di interessi nel primo anno, un tasso medio del 2,45%. Quando la scala è completa e ogni gradino è al tasso ipotizzato per i 4 anni, il 2,9%, l'intera somma rende circa **580 € l'anno**, e 5.000 € tornano comunque liberi ogni dodici mesi.

Questi numeri valgono solo se la curva dei tassi resta come l'abbiamo ipotizzata. Se i tassi a lungo scendono, i nuovi gradini verranno reinvestiti a tassi più bassi: la scala non evita il problema, lo distribuisce nel tempo.

## Perché la scala aiuta

### Riduce il rischio di reinvestimento

Con un deposito unico, tutta la somma si rinnova in un solo giorno, al tasso disponibile quel giorno. Con la scala si rinnova un gradino alla volta. Se i tassi scendono, all'inizio ne risente solo una parte della liquidità; se salgono, il prossimo gradino in scadenza li può cogliere.

### Crea liquidità programmata

Un gradino che scade ogni anno, o ogni trimestre se costruisci una scala più corta, è una fonte di denaro con una data certa. Serve per spese note, come un premio assicurativo o un acquisto pianificato, senza dover svincolare in anticipo e pagare una penale.

## Limiti e costi

- **Svincolo anticipato.** Se ti serve più del gradino in scadenza, potresti dover rompere un deposito. A seconda del prodotto puoi perdere parte o tutti gli interessi maturati: leggi le condizioni prima di aprire ogni gradino.
- **Curva dei tassi invertita.** A volte le scadenze brevi rendono quanto o più di quelle lunghe. In quel caso i gradini lunghi ti danno meno, e una scala di sole scadenze brevi può avere più senso.
- **Inflazione.** Il tasso fisso è un tasso nominale. Il **rendimento reale = (1 + tasso nominale) ÷ (1 + inflazione) − 1**. Al 2,9% con inflazione al 2,5% il rendimento reale è circa lo 0,39% l'anno. Prova i tuoi numeri con il [calcolatore dell'inflazione](/it/tools/calcolatore-inflazione).
- **Imposte e garanzie.** La tassazione degli interessi e i limiti dei sistemi di garanzia dei depositi cambiano da paese a paese. Verifica le regole locali e tieni il totale presso ciascuna banca entro l'importo garantito dove vivi.
- **Gestione.** Più gradini significano più scadenze da seguire: non lasciare che un deposito si rinnovi in automatico a un tasso che non hai controllato.

## Come costruire la tua scala

1. **Prima metti da parte il fondo di emergenza.** La scala è per soldi che non ti serviranno all'improvviso; la liquidità immediata viene prima, come spiegato nel nostro [sistema completo per risparmiare](/it/blog/come-risparmiare-sistema-completo).
2. **Scegli la somma totale e la durata più lunga.** Il gradino più lungo è l'orizzonte per cui sei disposto a vincolare il denaro.
3. **Scegli il numero di gradini.** Più gradini significano accesso più frequente: quattro gradini annuali, oppure otto semestrali su quattro anni.
4. **Confronta i tassi per ogni durata**, insieme a come vengono accreditati gli interessi e alle regole di svincolo.
5. **Reinvesti ogni gradino in scadenza alla durata più lunga**, a meno che i soldi non ti servano o la curva dei tassi sia cambiata abbastanza da rivedere il piano.

## In sintesi

La scala di depositi vincolati trasforma un unico vincolo in una serie di depositi più piccoli con scadenze sfalsate. Ti avvicini ai tassi delle durate lunghe, rinnovi solo una parte della somma alla volta e hai un flusso regolare di liquidità disponibile. Non protegge da tassi in calo o dall'inflazione, ma ne rende l'effetto graduale e prevedibile.

**Calcola gli interessi di ogni gradino con il [calcolatore degli interessi del conto deposito](/it/tools/calcolatore-interessi-conto-deposito) e scopri quanto renderebbe la tua scala.**
