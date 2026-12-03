// nachschlagen.js – Tab „Nachschlagen“: Lernzettel pro Thema und Suche
//
// Ohne Suchbegriff: Liste der Themen. Ein Thema zeigt Merksätze, alle Befehle
// und alle Theoriefragen mit Musterantwort (zum Aufklappen).
// Mit Suchbegriff: alle passenden Befehle und Fragen aus allen Themen.

let suchbegriff = "";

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

function nachschlagenZeichnen() {
  app.innerHTML = `
    ${kopfZeile("Nachschlagen", "Lernzettel, alle Befehle und Musterantworten")}
    <label class="suche">${symbol("nachschlagen")}<input id="suche" type="search" placeholder="Befehl oder Begriff suchen" value="${esc(suchbegriff)}" autocomplete="off" autocapitalize="off" spellcheck="false"></label>
    <div id="treffer"></div>`;
  const eingabe = document.getElementById("suche");
  eingabe.oninput = () => { suchbegriff = eingabe.value; trefferZeichnen(); };
  trefferZeichnen();
}

function trefferZeichnen() {
  const bereich = document.getElementById("treffer");
  const s = suchbegriff.trim().toLowerCase();

  if (!s) {
    bereich.innerHTML = `<div class="card">${THEMEN.map((t) => `
      <button class="thema" data-thema="${t.id}"><div class="row">
        <span><span class="nr">${t.nr}</span><span>${esc(t.title)}<small>${kartenAuswahl(["befehl"], t.id).length} Befehle · ${kartenAuswahl(["theorie"], t.id).length} Fragen</small></span></span>
        <span>›</span></div></button>`).join("")}</div>`;
    bereich.querySelectorAll("[data-thema]").forEach((k) => (k.onclick = () => themaZeigen(k.dataset.thema)));
    return;
  }

  const passt = (text) => String(text).toLowerCase().includes(s);
  const befehle = kartenAuswahl(["befehl"]).filter((k) => passt(k.frage) || k.antworten.some(passt) || passt(k.erklaerung));
  const fragen = kartenAuswahl(["theorie"]).filter((k) => passt(k.frage) || passt(k.musterantwort));
  bereich.innerHTML = (befehle.length || fragen.length)
    ? (befehle.length ? `<div class="card"><p class="cap">Befehle (${befehle.length})</p>${befehle.slice(0, 80).map(befehlEintrag).join("")}</div>` : "") +
      (fragen.length ? `<div class="card"><p class="cap">Theorie (${fragen.length})</p>${fragen.slice(0, 40).map(frageEintrag).join("")}</div>` : "")
    : `<div class="leer">Nichts gefunden für „${esc(suchbegriff)}“.</div>`;
}

// Lernzettel eines Themas (Unterseite)
function themaZeigen(id) {
  const t = themaVon(id);
  const befehle = kartenAuswahl(["befehl"], id);
  const fragen = kartenAuswahl(["theorie"], id);
  unterseiteOeffnen();
  app.innerHTML = `
    ${zurueckKnopf("Zurück")}
    ${kopfZeile(`${t.icon} ${esc(t.title)}`, `${befehle.length} Befehle · ${fragen.length} Theoriefragen`)}
    <button class="btn pri" id="befehleUeben">Befehle üben<small>20 Aufgaben aus diesem Thema eintippen</small></button>
    <button class="btn" id="theorieUeben">Theorie üben<small>Offene Fragen und Multiple Choice</small></button>
    <div class="card"><p class="cap">Merksätze</p>${t.notes.map((n) => `<div class="merksatz">${formatieren(n)}</div>`).join("")}</div>
    <div class="card"><p class="cap">Befehle</p>${befehle.map(befehlEintrag).join("")}</div>
    <div class="card"><p class="cap">Theoriefragen</p>${fragen.map(frageEintrag).join("")}</div>`;

  document.getElementById("zurueck").onclick = zurueck;
  document.getElementById("befehleUeben").onclick = () =>
    rundeStarten(naechsteKarten(befehle, 20), { titel: t.short, modus: "tippen" }, true);
  document.getElementById("theorieUeben").onclick = () =>
    rundeStarten(naechsteKarten(kartenAuswahl(["theorie", "auswahl"], id), 15), { titel: t.short }, true);
}
