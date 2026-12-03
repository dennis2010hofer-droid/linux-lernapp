// karten.js – macht aus den Lerninhalten (Ordner daten/) einheitliche Karten
//
// Es gibt drei Arten von Karten:
//   befehl   Aufgabe → Befehl eintippen        (daten/befehle.js)
//   theorie  offene Frage → Musterantwort       (daten/theorie.js)
//   auswahl  Multiple Choice mit 4 Antworten   (daten/auswahl.js)

const KARTEN = [];

// Kurze, feste Nummer aus dem Fragetext (damit der Fortschritt zur Frage passt)
function kartenNummer(text) {
  let h = 5381;
  for (let i = 0; i < text.length; i++) h = ((h << 5) + h + text.charCodeAt(i)) | 0;
  return (h >>> 0).toString(36);
}

for (const thema of THEMEN) {
  for (const [frage, antwort, erklaerung, fokus] of BEFEHLE[thema.id] || []) {
    KARTEN.push({ id: "c" + kartenNummer(frage), art: "befehl", thema: thema.id, frage,
      antworten: [].concat(antwort), erklaerung: erklaerung || "", fokus: !!fokus });
  }
  for (const [frage, antwort, fokus] of THEORIE[thema.id] || []) {
    KARTEN.push({ id: "t" + kartenNummer(frage), art: "theorie", thema: thema.id, frage,
      musterantwort: antwort, fokus: !!fokus });
  }
  for (const [frage, optionen, fokus] of AUSWAHL[thema.id] || []) {
    KARTEN.push({ id: "m" + kartenNummer(frage), art: "auswahl", thema: thema.id, frage,
      optionen, fokus: !!fokus }); // optionen[0] ist die richtige Antwort
  }
}

// Alle Karten bestimmter Arten, optional nur ein Thema / nur Lehrer-Fokus
function kartenAuswahl(arten, themaId = null, nurFokus = false) {
  return KARTEN.filter((k) =>
    arten.includes(k.art) &&
    (!themaId || k.thema === themaId) &&
    (!nurFokus || k.fokus));
}

function themaVon(id) {
  return THEMEN.find((t) => t.id === id);
}
