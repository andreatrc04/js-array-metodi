// Traccia 10 · Le ore in minuti
// La consegna è nel README, alla voce "10 · Le ore in minuti".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const giorniSettimana = ['lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì'];
const oreLavorate = [8, 7.5, 9, 6, 8.25];
let totaleMinutiSettimanali = 0;
const minutiLavorati = oreLavorate.map((giorni) => {
  return 60 * giorni;
})
minutiLavorati.forEach((minuti) => { totaleMinutiSettimanali += minuti });
minutiLavorati.forEach((minuti, indice) => console.log(`${giorniSettimana[indice]}: ${minutiLavorati[indice]} minuti`));
console.log(minutiLavorati)
console.log("Totale: " + totaleMinutiSettimanali + " minuti");


