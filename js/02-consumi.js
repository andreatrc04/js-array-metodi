// Traccia 02 · I consumi di casa
// La consegna è nel README, alla voce "02 · I consumi di casa".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const consumiKwh = [8.2, 12.5, 15.1, 9.8, 22.4, 7.3, 18.9];
const sogliaAllarme = 15;


consumiKwh.forEach((consumi, indice) => {
  if (consumi > sogliaAllarme) {
    console.warn(`Giorno ${indice + 1}: ${consumi} kWh, consumo alto!`);
  } else {
    console.log(`Giorno ${indice + 1}: ${consumi} kWh`);
  }
})

