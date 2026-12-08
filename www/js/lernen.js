// lernen.js – Tab „Lernen“: Lesetexte pro Thema, Lernzettel und Suche
//
// Ohne Suchbegriff: Liste der Themen (mit Haken, wenn gelesen).
// Ein Thema öffnet das Kapitel: Lesetext aus daten/kapitel.js, dann Merksätze,
// alle Befehle und alle Theoriefragen mit Musterantwort (zum Aufklappen).
// Mit Suchbegriff: passende Abschnitte, Befehle und Fragen aus allen Themen.

let suchbegriff = "";

// Wie viele Themen sind schon gelesen?
function anzahlGelesen() {
  return THEMEN.filter((t) => gelesen[t.id]).length;
}

// Erstes noch nicht gelesenes Thema (für „Weiterlesen“ auf der Startseite)
function naechstesUngelesen() {
  return THEMEN.find((t) => !gelesen[t.id]);
}

// Ein Abschnitt des Lesetextes als Karte
function abschnittKarte(abschnitt) {
  return `<div class="card lesetext"><h2>${esc(abschnitt.titel)}</h2>${formatieren(abschnitt.text.join("\n"))}</div>`;
}

function befehlEintrag(k) {
  return `<div class="eintrag-befehl">
    <div class="mut">${k.fokus ? '<span class="stern">★</span> ' : ""}${esc(k.frage)}</div>
    <div class="loesung">${esc(k.antworten[0])}${k.antworten.length > 1 ? ` <span class="alt">· ${k.antworten.slice(1).map(esc).join(" · ")}</span>` : ""}</div>
    ${k.erklaerung ? `<div class="mut">${esc(k.erklaerung)}</div>` : ""}</div>`;
}

function frageEintrag(k) {
  return `<details class="frage"><summary>${k.fokus ? '<span class="stern">★</span> ' : ""}${esc(k.frage)}</summary>
    <div class="antwort">${formatieren(k.musterantwort)}</div></details>`;
}

// Tab „Lernen“
function lernenZeichnen() {
  app.innerHTML = `
    ${kopfZeile("Lernen", `Erst lesen, dann üben · ${anzahlGelesen()} von ${THEMEN.length} Themen gelesen`)}
    <label class="suche">${symbol("suche")}<input id="suche" type="search" placeholder="Befehl oder Begriff suchen" value="${esc(suchbegriff)}" autocomplete="off" autocapitalize="off" spellcheck="false"></label>
    <div id="treffer"></div>`;
  const eingabe = document.getElementById("suche");
  eingabe.oninput = () => { suchbegriff = eingabe.value; trefferZeichnen(); };
  trefferZeichnen();
}

function themenListe() {
  return `<div class="card">${THEMEN.map((t) => `
    <button class="thema" data-thema="${t.id}"><div class="row">
      <span><span class="nr">${t.nr}</span><span>${esc(t.title)}<small>${KAPITEL[t.id].length} Abschnitte · ${kartenAuswahl(["befehl"], t.id).length} Befehle</small></span></span>
      <span>${gelesen[t.id] ? '<span class="haken">✓</span>' : "›"}</span></div></button>`).join("")}</div>`;
}

function trefferZeichnen() {
  const bereich = document.getElementById("treffer");
  const s = suchbegriff.trim().toLowerCase();

  if (!s) {
    bereich.innerHTML = themenListe();
  } else {
    bereich.innerHTML = suchergebnis(s);
  }
  bereich.querySelectorAll("[data-thema]").forEach((k) => (k.onclick = () => themaZeigen(k.dataset.thema)));
}

// Alles finden, was den Suchbegriff enthält
function suchergebnis(s) {
  const passt = (text) => String(text).toLowerCase().includes(s);
  const abschnitte = [];
  for (const t of THEMEN) {
    for (const a of KAPITEL[t.id]) {
      if (passt(a.titel) || a.text.some(passt)) abschnitte.push({ t, a });
    }
  }
  const befehle = kartenAuswahl(["befehl"]).filter((k) => passt(k.frage) || k.antworten.some(passt) || passt(k.erklaerung));
  const fragen = kartenAuswahl(["theorie"]).filter((k) => passt(k.frage) || passt(k.musterantwort));

  if (!abschnitte.length && !befehle.length && !fragen.length) {
    return `<div class="leer">Nichts gefunden für „${esc(suchbegriff)}“.</div>`;
  }
  let html = "";
  if (abschnitte.length) {
    html += `<div class="card"><p class="cap">Im Lesetext (${abschnitte.length})</p>${abschnitte.slice(0, 30).map(({ t, a }) => `
      <button class="thema" data-thema="${t.id}"><div class="row"><span>${esc(a.titel)}<small>${esc(t.title)}</small></span><span>›</span></div></button>`).join("")}</div>`;
  }
  if (befehle.length) html += `<div class="card"><p class="cap">Befehle (${befehle.length})</p>${befehle.slice(0, 80).map(befehlEintrag).join("")}</div>`;
  if (fragen.length) html += `<div class="card"><p class="cap">Theorie (${fragen.length})</p>${fragen.slice(0, 40).map(frageEintrag).join("")}</div>`;
  return html;
}

// Kapitel eines Themas (Unterseite)
function themaZeigen(id) {
  const t = themaVon(id);
  const befehle = kartenAuswahl(["befehl"], id);
  const fragen = kartenAuswahl(["theorie"], id);
  unterseiteOeffnen();
  app.innerHTML = `
    ${zurueckKnopf("Zurück")}
    ${kopfZeile(`${t.icon} ${esc(t.title)}`, `Thema ${t.nr} · ${KAPITEL[id].length} Abschnitte zum Lesen`)}
    ${KAPITEL[id].map(abschnittKarte).join("")}
    <button class="btn ${gelesen[id] ? "" : "pri"} mitte" id="gelesen">${gelesen[id] ? "✓ Gelesen" : "Als gelesen markieren"}</button>

    <div class="card"><p class="cap">Kurz gemerkt</p>${t.notes.map((n) => `<div class="merksatz">${formatieren(n)}</div>`).join("")}</div>
    <button class="btn pri" id="befehleUeben">Befehle üben<small>20 Aufgaben aus diesem Thema eintippen</small></button>
    <button class="btn" id="befehleListe">Befehle als Liste<small>Aufgabe und Befehl nebeneinander – zudecken und aufdecken</small></button>
    <button class="btn" id="theorieUeben">Theorie üben<small>Offene Fragen und Multiple Choice</small></button>
    <div class="card"><details class="frage"><summary>Alle Befehle (${befehle.length})</summary>${befehle.map(befehlEintrag).join("")}</details></div>
    <div class="card"><p class="cap">Theoriefragen mit Musterantwort</p>${fragen.map(frageEintrag).join("")}</div>`;

  document.getElementById("zurueck").onclick = zurueck;
  document.getElementById("gelesen").onclick = (e) => {
    gelesenUmschalten(id);
    e.target.textContent = gelesen[id] ? "✓ Gelesen" : "Als gelesen markieren";
    e.target.classList.toggle("pri", !gelesen[id]);
  };
  document.getElementById("befehleUeben").onclick = () =>
    rundeStarten(naechsteKarten(befehle, 20), { titel: t.short, modus: "tippen" }, true);
  document.getElementById("befehleListe").onclick = () => listeOeffnen(id, true);
  document.getElementById("theorieUeben").onclick = () =>
    rundeStarten(naechsteKarten(kartenAuswahl(["theorie", "auswahl"], id), 15), { titel: t.short }, true);
}
