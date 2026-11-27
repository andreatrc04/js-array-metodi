// Traccia 03 · Il primo esame non superato
// La consegna è nel README, alla voce "03 · Il primo esame non superato".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const votiEsami = [24, 28, 17, 30, 15];

const primoEsameNonSuperato = votiEsami.find((voto) => voto < 18);
console.log(primoEsameNonSuperato);
