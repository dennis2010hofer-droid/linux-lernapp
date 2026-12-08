// liste.js – Befehle als Liste zum Abdecken (wie die Vokabelliste im Englisch-Trainer)
//
// Aufgabe und Befehl stehen nebeneinander, immer 20 auf einer Seite.
// Oben wählt man: beide zeigen, Befehl zudecken oder Aufgabe zudecken.
// Ein zugedecktes Feld antippen deckt es auf, nochmal antippen deckt es wieder zu.

const LISTE_GROESSE = 20;
const liste = { thema: null, teil: 0, nurFokus: false, offen: new Set(), ohneVerlauf: false };

// Liste öffnen – optional gleich mit einem Thema
function listeOeffnen(themaId = null, ohneVerlauf = false) {
  liste.thema = themaId;
  liste.teil = 0;
  liste.offen = new Set();
  liste.ohneVerlauf = ohneVerlauf;
  if (!ohneVerlauf) unterseiteOeffnen();
  else window.scrollTo(0, 0);
  listeZeichnen();
}

function listeKarten() {
  return kartenAuswahl(["befehl"], liste.thema, liste.nurFokus);
}

// Status-Punkt: sicher (grün), falsch (rot), einmal richtig (grau gefüllt), neu (leer)
function statusPunkt(karte) {
  if (istSicher(karte)) return '<span class="punkt sicher" title="sicher">✓</span>';
  if (istFalsch(karte)) return '<span class="punkt falsch" title="falsch">!</span>';
  if (!istNeu(karte)) return '<span class="punkt halb" title="einmal richtig"></span>';
  return '<span class="punkt" title="neu"></span>';
}

// Inhalt einer Zelle: Aufgabe als Text, Befehl in Terminal-Schrift
function zellenText(karte, seite) {
  if (seite === "aufgabe") return (karte.fokus ? '<span class="stern">★</span> ' : "") + esc(karte.frage);
  const weitere = karte.antworten.slice(1);
  return `<span class="befehl-text">${esc(karte.antworten[0])}</span>${weitere.length ? `<span class="alt"> · ${weitere.map(esc).join(" · ")}</span>` : ""}`;
}

function listeZeichnen(scrollBehalten = false) {
  const y = window.scrollY;
  const alle = listeKarten();
  const teile = Math.max(1, Math.ceil(alle.length / LISTE_GROESSE));
  liste.teil = Math.min(liste.teil, teile - 1);
  const start = liste.teil * LISTE_GROESSE;
  const seite = alle.slice(start, start + LISTE_GROESSE);
  const zu = einstellungen.listeZu;       // "keine", "befehl" oder "aufgabe"
  const reihenfolge = einstellungen.listeTausch ? ["befehl", "aufgabe"] : ["aufgabe", "befehl"];
  const NAME = { aufgabe: "Aufgabe", befehl: "Befehl" };
  const aufgedeckt = seite.filter((k) => liste.offen.has(k.id)).length;

  const themenChips = [`<button class="chip ${!liste.thema ? "on" : ""}" data-thema="">Alle</button>`]
    .concat(THEMEN.filter((t) => kartenAuswahl(["befehl"], t.id).length)
      .map((t) => `<button class="chip ${liste.thema === t.id ? "on" : ""}" data-thema="${t.id}">${t.nr} · ${esc(t.short)}</button>`))
    .join("");

  const teilChips = teile > 1
    ? `<div class="chips">${Array.from({ length: teile }, (_, i) =>
        `<button class="chip ${i === liste.teil ? "on" : ""}" data-teil="${i}">${i * LISTE_GROESSE + 1}–${Math.min((i + 1) * LISTE_GROESSE, alle.length)}</button>`).join("")}</div>`
    : "";

  const zeilen = seite.map((k) => {
    const zellen = reihenfolge.map((s, i) => {
      const verdeckt = zu === s;
      const klasse = `zelle ${s}${i === 0 ? " erste" : ""}`;
      if (!verdeckt) return `<div class="${klasse}">${zellenText(k, s)}</div>`;
      const offen = liste.offen.has(k.id);
      return `<button class="${klasse}${offen ? "" : " zu"}" data-offen="${k.id}" aria-label="${offen ? "Wieder zudecken" : "Aufdecken"}"><span>${zellenText(k, s)}</span></button>`;
    }).join("");
    return `<div class="vzeile">${zellen}${statusPunkt(k)}</div>`;
  }).join("");

  app.innerHTML = `
    <div class="top"><button class="x" id="schliessen" aria-label="Zurück">×</button><span class="mut" style="flex:1">${liste.thema ? esc(themaVon(liste.thema).title) : "Alle Themen"}</span></div>
    <h1 style="margin-top:8px">Liste</h1>
    <p class="sub">Aufgabe und Befehl nebeneinander, immer ${LISTE_GROESSE} auf einmal</p>
    <div class="chips">${themenChips}</div>
    <div class="chips"><button class="chip ${liste.nurFokus ? "on" : ""}" id="nurFokusListe"><span class="stern">★</span> Nur Lehrer-Fokus</button><span class="mut" style="align-self:center;white-space:nowrap">${alle.length} Befehle</span></div>
    ${teilChips}
    <div class="row liste-steuer">
      <div class="seg">${[["keine", "Beide zeigen"], ["befehl", "Befehl zu"], ["aufgabe", "Aufgabe zu"]].map(([w, t]) =>
        `<button data-zu="${w}" class="${zu === w ? "on" : ""}">${t}</button>`).join("")}</div>
      <button class="rund" id="tauschen" aria-label="Spalten tauschen" title="Spalten tauschen">⇄</button>
    </div>
    ${zu !== "keine" && seite.length ? `<div class="row" style="margin:0 2px 10px;gap:8px"><span class="mut" style="white-space:nowrap">${aufgedeckt}/${seite.length} aufgedeckt</span>
      <span style="display:flex;gap:6px"><button class="chip klein" id="alleAuf">Alle aufdecken</button><button class="chip klein" id="alleZu">Alle zu</button></span></div>` : ""}
    ${seite.length ? `<div class="card vliste" style="--spalten:${einstellungen.listeTausch ? "minmax(0,1fr) minmax(0,1.5fr)" : "minmax(0,1.5fr) minmax(0,1fr)"}">
      <div class="vzeile vkopf">${reihenfolge.map((s) => `<div>${NAME[s]}${zu === s ? " · antippen" : ""}</div>`).join("")}<div></div></div>
      ${zeilen}
    </div>` : `<div class="leer">Keine Befehle für diese Auswahl.</div>`}
    ${teile > 1 ? `<div class="knopfreihe">
      <button class="btn mitte" id="vorher" ${liste.teil === 0 ? "disabled" : ""}>‹ Vorherige ${LISTE_GROESSE}</button>
      <button class="btn mitte" id="weiter" ${liste.teil === teile - 1 ? "disabled" : ""}>Nächste ${LISTE_GROESSE} ›</button></div>` : ""}
    ${seite.length ? `<button class="btn pri" id="ueben">Diese ${seite.length} üben<small>${zu === "aufgabe" ? "Befehl sehen und erklären" : "Aufgabe lesen, Befehl eintippen"}</small></button>` : ""}`;

  listeVerbinden(seite);
  window.scrollTo(0, scrollBehalten ? y : 0);
}

function listeVerbinden(seite) {
  const klick = (id, aktion) => { const el = document.getElementById(id); if (el) el.onclick = aktion; };
  klick("schliessen", zurueck);
  app.querySelectorAll("[data-thema]").forEach((k) => (k.onclick = () => {
    liste.thema = k.dataset.thema || null; liste.teil = 0; liste.offen = new Set(); listeZeichnen();
  }));
  klick("nurFokusListe", () => { liste.nurFokus = !liste.nurFokus; liste.teil = 0; listeZeichnen(true); });
  app.querySelectorAll("[data-teil]").forEach((k) => (k.onclick = () => {
    liste.teil = +k.dataset.teil; liste.offen = new Set(); listeZeichnen();
  }));
  app.querySelectorAll("[data-zu]").forEach((k) => (k.onclick = () => {
    einstellungen.listeZu = k.dataset.zu; einstellungenSpeichern(); liste.offen = new Set(); listeZeichnen(true);
  }));
  klick("tauschen", () => { einstellungen.listeTausch = !einstellungen.listeTausch; einstellungenSpeichern(); listeZeichnen(true); });
  app.querySelectorAll("[data-offen]").forEach((k) => (k.onclick = () => {
    const id = k.dataset.offen;
    if (liste.offen.has(id)) liste.offen.delete(id); else liste.offen.add(id);
    listeZeichnen(true);
  }));
  klick("alleAuf", () => { seite.forEach((k) => liste.offen.add(k.id)); listeZeichnen(true); });
  klick("alleZu", () => { liste.offen = new Set(); listeZeichnen(true); });
  klick("vorher", () => { liste.teil--; liste.offen = new Set(); listeZeichnen(); });
  klick("weiter", () => { liste.teil++; liste.offen = new Set(); listeZeichnen(); });
  klick("ueben", () => rundeStarten(mischen(seite), {
    titel: "Liste", modus: einstellungen.listeZu === "aufgabe" ? "umgekehrt" : "tippen"
  }, true));
}
