// wiederholung.js – das Wiederholungssystem (wie in der Fischer-App)
//
// r = wie oft eine Karte zuletzt hintereinander richtig war.
// - Ab r = 2 gilt die Karte als „sicher“.
// - Eine Karte ist wieder fällig nach 2^(r-1) Tagen (1, 2, 4, 8 … Tage).
// - Falsch beantwortet → r = 0, die Karte kommt bald wieder.
// Reihenfolge beim Lernen: falsch → fällig → einmal richtig → neu → sicher.

const TAG_MS = 86400000;

function standVon(karte) {
  return fortschritt[karte.id] || { r: 0, richtig: 0, falsch: 0, zuletzt: 0 };
}

function istSicher(karte) { return standVon(karte).r >= 2; }
function istNeu(karte) { return !fortschritt[karte.id]; }
function istFalsch(karte) { const s = standVon(karte); return s.falsch > 0 && s.r === 0; }

function istFaellig(karte) {
  const s = standVon(karte);
  if (s.r === 0) return false;
  return Date.now() - s.zuletzt >= Math.pow(2, s.r - 1) * TAG_MS;
}

// Gruppe für die Reihenfolge (kleiner = früher dran)
function lernGruppe(karte) {
  if (istNeu(karte)) return 3;
  if (istFalsch(karte)) return 0;
  if (istFaellig(karte)) return 1;
  if (standVon(karte).r === 1) return 2;
  return 4;
}

// Ergebnis einer Antwort speichern: "richtig", "teilweise" oder "falsch"
function bewerten(karte, ergebnis) {
  const s = Object.assign({ r: 0, richtig: 0, falsch: 0 }, fortschritt[karte.id]);
  if (ergebnis === "richtig") { s.r += 1; s.richtig += 1; }
  if (ergebnis === "falsch") { s.r = 0; s.falsch += 1; }
  if (ergebnis === "teilweise" && s.r === 0) { s.r = 1; }
  s.zuletzt = Date.now();
  fortschritt[karte.id] = s;
  fortschrittSpeichern();
  heuteGelernt();
}

// Die nächsten Karten zum Lernen: erst nach Gruppe, innerhalb der Gruppe zufällig
function naechsteKarten(karten, anzahl) {
  const sortiert = mischen(karten).sort((a, b) => lernGruppe(a) - lernGruppe(b));
  return mischen(sortiert.slice(0, anzahl));
}

// Karten, die gerade „Fehler“ sind
function fehlerKarten() {
  return KARTEN.filter(istFalsch);
}
