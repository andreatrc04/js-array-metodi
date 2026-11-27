// Traccia 08 · Nomi da 3 a 5 lettere
// La consegna è nel README, alla voce "08 · Nomi da 3 a 5 lettere".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const nomiIscritti = ['Al', 'Ugo', 'Marta', 'Federico', 'Lia', 'Giovanni', 'Elena', 'Bo'];

const nomiPerIlBadge = nomiIscritti.filter((nomi) => nomi.length <= 5 && nomi.length >= 3);
console.log(nomiPerIlBadge);

