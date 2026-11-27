// Bonus 1 · Città di più parole
// La consegna è nel README, alla voce "Bonus 1 · Città di più parole".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const elencoCitta = ['Roma', 'New York', 'Milano', 'Los Angeles', 'Napoli'];

const cittaConPiuParole = elencoCitta.some((citta) => citta.includes(" "));
console.log(cittaConPiuParole)
const listaCittaConPiuParole = elencoCitta.filter((citta) => citta.includes(" "))
console.log(listaCittaConPiuParole)