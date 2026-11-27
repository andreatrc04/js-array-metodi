// Traccia 01 · Lo sconto del 20%
// La consegna è nel README, alla voce "01 · Lo sconto del 20%".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const prezziOriginali = [10, 25, 4.5, 80, 12];

const prezziScontati = prezziOriginali.map((prezzo) => prezzo - ((prezzo * 20) / 100));

console.log(prezziScontati);
console.log(prezziOriginali);
