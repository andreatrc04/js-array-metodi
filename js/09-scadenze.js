// Traccia 09 · Il documento che scade
// La consegna è nel README, alla voce "09 · Il documento che scade".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const giorniAllaScadenza = [30, 12, 5, 60, 2];
const giorniAllaScadenza1 = [30, 40]
const scadenzaVicina1 = giorniAllaScadenza1.find((giorni) => giorni <= 7);
const documentoConScadenzaVicina1 = giorniAllaScadenza1.indexOf(scadenzaVicina1);
if (scadenzaVicina1 === undefined) {
  console.log("Nessun Documento in scadenza")
} else {
  console.log(`Il documento ${documentoConScadenzaVicina1 + 1} scade tra ${scadenzaVicina1} giorni`)
}

const scadenzaVicina = giorniAllaScadenza.find((giorni) => giorni <= 7);
const documentoConScadenzaVicina = giorniAllaScadenza.indexOf(scadenzaVicina);
if (scadenzaVicina === undefined) {
  console.log("Nessun Documento in scadenza")
} else {
  console.log(`Il documento ${documentoConScadenzaVicina + 1} scade tra ${scadenzaVicina} giorni`)
}
const quantiDocumentiInScadenza = giorniAllaScadenza.filter((giorni) => giorni <= 7);
console.log(quantiDocumentiInScadenza.length);
