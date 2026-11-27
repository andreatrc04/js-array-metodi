// Traccia 06 · Sotto zero
// La consegna è nel README, alla voce "06 · Sotto zero".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const temperatureMedie = [3.5, 1.2, -0.8, 2.1, 4, -2.3, 0.5];

const almeno1SottoZero = temperatureMedie.some((temperatura) => temperatura < 0);
const temperaturaSottoZero = temperatureMedie.filter((temperature) => temperature < 0);
console.log(almeno1SottoZero);
console.log(temperaturaSottoZero.length);

