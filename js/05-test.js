// Traccia 05 · Tutti i test superati?
// La consegna è nel README, alla voce "05 · Tutti i test superati?".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const esitiTest = [true, true, false, true];

const tuttiSuperati = esitiTest.every((esito) => esito === true);
console.log(tuttiSuperati);
const almenoUnoFallito = esitiTest.some((esito) => esito === false);
console.log(almenoUnoFallito);