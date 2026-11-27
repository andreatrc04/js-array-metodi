// Traccia 04 · Le recensioni migliori
// La consegna è nel README, alla voce "04 · Le recensioni migliori".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const stelleRecensioni = [5, 3, 4, 5, 2, 5, 1, 4];

const almeno4Stelle = stelleRecensioni.filter((stelle) => stelle >= 4);
const piuDi4Stelle = stelleRecensioni.filter((stelle) => stelle > 4);
const piuDi5Stelle = stelleRecensioni.filter((stelle) => stelle > 5);

console.log(`Recensioni da almeno 4 stelle in su: ${almeno4Stelle.length}`);
console.log(piuDi4Stelle);
console.log(piuDi5Stelle);
console.log(`Recensioni più di 4 stelle: ${piuDi4Stelle.length}`);
console.log(`Recensioni più di 5 stelle: ${piuDi5Stelle.length}`);


