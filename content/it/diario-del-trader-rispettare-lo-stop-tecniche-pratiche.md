---
id: trading-journal-respect-stop-loss
order: 25
title: "Diario del trader: rispettare lo stop loss, tecniche pratiche"
description: "Perché si sposta o si toglie lo stop loss, quanto costa davvero in R e le tecniche pratiche per rispettarlo senza affidarsi alla forza di volontà."
date: "2026-12-06"
pillar: trading
coverAlt: "Linea orizzontale astratta che resiste a un'onda di forme sfumate"
---

Quasi tutti i trader sanno dove andrebbe messo lo stop loss. La parte difficile è lasciarlo lì. Uno stop allargato "solo per questa volta", cancellato perché "tanto torna", oppure colpito e seguito subito da un nuovo ingresso non è più gestione del rischio: è un suggerimento.

Il punto è che tutti gli altri numeri del piano dipendono dallo stop. La [dimensione della posizione](/it/tools#position-size), il rischio per operazione e l'expectancy si calcolano a partire dalla distanza tra ingresso e stop. Se sposti lo stop, li cambi tutti insieme senza accorgertene. La sessione di diario di questa domenica si concentra su un solo comportamento: **lasciare lo stop dove l'ha messo il piano.**

## Quanto costa davvero uno stop spostato

Il modo più chiaro per vedere il danno è misurarlo in R, dove 1R è la somma che avevi deciso di rischiare sull'operazione.

Un esempio semplice. Il piano prevede un rischio di 1R a trade. Su dieci operazioni rispetti lo stop nove volte. Alla decima lo allarghi due volte e chiudi infine a -3R.

- Perdita prevista su quel trade: -1R
- Perdita effettiva: -3R
- Costo extra: 2R

Se il tuo trade vincente medio vale +2R, quella sola decisione ha cancellato un'intera operazione in utile. Ripetila una volta al mese e può trasformare un'expectancy positiva in negativa. La formula è questa:

**Costo delle violazioni = somma di (perdita effettiva − perdita prevista) su tutti i trade in cui lo stop non è stato rispettato**

Il tuo diario contiene già questo numero. Basta tirarlo fuori.

## Passo 1: etichetta ogni violazione

Aggiungi al diario una colonna "Stop rispettato?" con tre valori possibili:

| Etichetta | Significato |
|---|---|
| Sì | Stop inserito prima dell'ingresso e mai toccato |
| Spostato | Stop allargato o cancellato dopo l'ingresso |
| Rientro | Stop colpito, poi nuovo ingresso fuori dal piano |

Stringere lo stop per proteggere un profitto, se lo prevedono le tue regole, non è una violazione. Allontanarlo dal prezzo sì.

Rivedi gli ultimi 20-50 trade, conta ogni etichetta e calcola il costo extra in R con la formula sopra. Leggere "Spostato: 4 trade, costo extra 5,5R" convince molto più di qualsiasi consiglio generico.

## Passo 2: trova il fattore scatenante

Le violazioni dello stop quasi mai sono casuali. Nel [metodo per individuare l'errore che si ripete](/it/blog/diario-del-trader-errore-che-si-ripete-come-individuarlo) cercavamo schemi ricorrenti: qui vale la stessa logica. Per ogni trade violato annota:

- **Contesto**: orario, sessione, strumento, eventuali notizie in arrivo
- **Stato**: stanchezza, reduce da una perdita o da un grosso guadagno, size più grande del solito
- **Pensiero**: la frase esatta che avevi in testa, per esempio "è solo una spike" o "oggi non posso permettermi un'altra perdita"

Di solito uno o due fattori spiegano la maggior parte delle violazioni. Sono il punto su cui intervenire.

## Passo 3: tecniche pratiche che tolgono la decisione

Sotto pressione la forza di volontà non è affidabile. L'obiettivo è costruire il processo in modo che rispettare lo stop non richieda alcuna decisione.

### Inserisci lo stop prima o insieme all'ingresso

Usa un tipo di ordine che collega lo stop nel momento stesso dell'ingresso. Se lo stop ancora non c'è, stai ancora decidendo, e le decisioni prese mentre il prezzo va contro di te raramente sono buone. Ricorda che l'ordine stop limita la perdita solo in condizioni normali: gap e mercati veloci possono causare slippage oltre il livello impostato.

### Calcola la size dallo stop, mai il contrario

Prima scegli dove va lo stop guardando il grafico, poi calcola la dimensione della posizione in modo che, se colpito, costi esattamente il rischio previsto. Se lo stop corretto rende la size troppo piccola per valerne la pena, salta il trade. Accorciare lo stop per far entrare una size più grande è il modo in cui gli stop finiscono dove il mercato arriva facilmente. Per scegliere il livello giusto puoi ripassare [dove mettere lo stop loss e dove no](/it/blog/stop-loss-dove-metterlo-e-dove-no).

**Dimensione = (capitale × rischio %) ÷ (distanza dello stop × valore per punto)**

### Scrivi l'invalidazione, non solo il prezzo

Prima di entrare scrivi una frase: "L'idea è sbagliata se il prezzo chiude sotto l'ultimo minimo di swing". Quando il prezzo arriva lì, quella frase chiarisce che a fallire è il trade, non tu.

### Rendi scomodo ogni cambiamento

Datti una regola personale: qualsiasi modifica che aumenta il rischio va scritta nel diario, con il motivo, *prima* di farla. Spesso è proprio scrivendola che ti accorgi che il motivo è solo speranza.

### Allontanati dopo aver piazzato l'ordine

Se guardare ogni tick ti spinge a intervenire, imposta degli alert e chiudi il grafico. Non puoi trascinare uno stop che non stai guardando.

### Una pausa obbligatoria dopo lo stop

Per evitare i rientri impulsivi, stabilisci una pausa fissa, per esempio una candela intera sul tuo timeframe operativo oppure 30 minuti, prima di qualsiasi nuovo trade sullo stesso strumento.

## Passo 4: tieni il conto della serie

Nella revisione settimanale aggiungi un contatore: trade consecutivi con lo stop rispettato. Le metriche di processo dipendono da te, il profitto no, e rafforzano il comportamento che vuoi. Se la serie si interrompe, annota il fattore scatenante e riparti da zero. Nessuna punizione, solo dati.

## In sintesi

Lo stop loss ti protegge solo se resta dove l'ha messo il piano. Misura in R il costo extra delle violazioni, individua cosa le provoca e usa tecniche che eliminano la decisione nel momento critico: stop collegato all'ingresso, size calcolata dallo stop, invalidazione scritta e attrito prima di ogni modifica.

**Prima del prossimo trade usa il [calcolatore di position size](/it/tools#position-size) per dimensionare la posizione partendo dallo stop: la perdita che hai previsto sarà quella che accetti.**
