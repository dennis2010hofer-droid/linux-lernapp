// speicher.js – Lernfortschritt auf dem Gerät speichern (localStorage)
//
// Es gibt keinen Server und keine Konten: alles bleibt nur auf diesem Gerät.
// Schlüssel:
//   linux-lernen-v1         Fortschritt pro Karte  { id: { r, richtig, falsch, zuletzt } }
//   linux-lernen-v1-tage    Anzahl Antworten pro Tag  { "2026-12-03": 12 }
//   linux-lernen-v1-einst   Einstellungen (Testtermine, Tagesziel, gewählte Modi)
//   linux-lernen-v1-gelesen Welche Themen gelesen sind  { t0: true }
// Diese Schlüssel nicht umbenennen, sonst ist der Lernfortschritt weg.

const SPEICHER = "linux-lernen-v1";

function laden(schluessel, standard) {
  try {
    const text = localStorage.getItem(schluessel);
    return text ? JSON.parse(text) : standard;
  } catch (fehler) {
    return standard; // z. B. privater Modus
  }
}

function speichern(schluessel, wert) {
  try {
    localStorage.setItem(schluessel, JSON.stringify(wert));
  } catch (fehler) {
    // Speicher voll oder gesperrt – die App läuft trotzdem weiter
  }
}

let fortschritt = laden(SPEICHER, null);
let lerntage = laden(SPEICHER + "-tage", {});
let gelesen = laden(SPEICHER + "-gelesen", {});
const einstellungen = Object.assign({
  befehlstest: "2026-12-10",
  theorietest: "2026-12-17",
  tagesziel: 40,
  befehleModus: "tippen",
  theorieModus: "karte",
  nurFokus: false,
  listeZu: "keine",      // Liste: "keine", "befehl" oder "aufgabe" zugedeckt
  listeTausch: false     // Liste: Spalten getauscht (Befehl links)
}, laden(SPEICHER + "-einst", {}));

// Übernahme aus der ersten Version der App (anderer Schlüssel, andere Feldnamen)
if (fortschritt === null) {
  fortschritt = {};
  const alt = laden("lx.progress", {});
  for (const id in alt) {
    fortschritt[id] = { r: alt[id].b || 0, richtig: alt[id].ok || 0, falsch: alt[id].bad || 0, zuletzt: alt[id].seen || 0 };
  }
  speichern(SPEICHER, fortschritt);
}

function fortschrittSpeichern() { speichern(SPEICHER, fortschritt); }
function einstellungenSpeichern() { speichern(SPEICHER + "-einst", einstellungen); }

// Thema als gelesen markieren oder die Markierung wieder entfernen
function gelesenUmschalten(themaId) {
  if (gelesen[themaId]) delete gelesen[themaId];
  else gelesen[themaId] = true;
  speichern(SPEICHER + "-gelesen", gelesen);
}

// Eine Antwort für heute zählen (für Tagesziel und Wochenübersicht)
function heuteGelernt() {
  const tag = datumSchluessel();
  lerntage[tag] = (lerntage[tag] || 0) + 1;
  speichern(SPEICHER + "-tage", lerntage);
}

function allesLoeschen() {
  fortschritt = {};
  lerntage = {};
  gelesen = {};
  fortschrittSpeichern();
  speichern(SPEICHER + "-gelesen", gelesen);
  speichern(SPEICHER + "-tage", lerntage);
}
