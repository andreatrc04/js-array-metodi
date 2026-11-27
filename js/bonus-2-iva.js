// Bonus 2 · Lo scontrino con l'IVA
// La consegna è nel README, alla voce "Bonus 2 · Lo scontrino con l'IVA".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const prezziSupermercato = [1.2, 3.5, 0.99, 12, 2.49];
let totale = 0;
const prezziAllaCassa = prezziSupermercato.map((prezzo) => prezzo + (prezzo * 22 / 100))
prezziAllaCassa.forEach((prezzo) => {
  totale += prezzo;
  console.log(`${prezzo.toFixed(2)} €`);
})
console.log("Totale: " + totale.toFixed(2) + " €");