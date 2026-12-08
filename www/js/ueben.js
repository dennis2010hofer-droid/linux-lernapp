// ueben.js – die Tabs „Befehle“ und „Theorie“
//
// Oben wählt man den Modus, darunter alle Themen mit Fortschritt.
// Ein Thema antippen startet eine Übungsrunde nur mit diesem Thema.

const UEBEN = {
  befehle: {
    titel: "Befehle",
    test: "befehlstest",
    hinweis: "Aufgabe lesen, Befehl eintippen – wie im Test",
    modusFeld: "befehleModus",
    modi: [["tippen", "Eintippen"], ["karte", "Karteikarte"], ["umgekehrt", "Umgekehrt"]],
    arten: () => ["befehl"]
  },
  theorie: {
    titel: "Theorie",
    test: "theorietest",
    hinweis: "Offene Fragen mit Musterantwort und Multiple Choice",
    modusFeld: "theorieModus",
    modi: [["karte", "Karteikarte"], ["auswahl", "Multiple Choice"], ["gemischt", "Gemischt"]],
    arten: (modus) => (modus === "karte" ? ["theorie"] : modus === "auswahl" ? ["auswahl"] : ["theorie", "auswahl"])
  }
};

function uebenZeichnen(tab) {
  const u = UEBEN[tab];
  const modus = einstellungen[u.modusFeld];
  const arten = u.arten(modus);
  const nurFokus = einstellungen.nurFokus;
  const alle = kartenAuswahl(arten, null, nurFokus);

  const themenListe = THEMEN.map((t) => {
    const k = kartenAuswahl(arten, t.id, nurFokus);
    if (!k.length) return "";
    const sicher = k.filter(istSicher).length;
    return `<button class="thema" data-thema="${t.id}">
      <div class="row"><span><span class="nr">${t.nr}</span><span>${esc(t.title)}<small>${k.length} Karten · ${k.filter((x) => x.fokus).length} ★</small></span></span><span>${sicher}/${k.length}</span></div>
      <div class="bar"><i style="width:${prozent(sicher, k.length)}%"></i></div></button>`;
  }).join("");

  app.innerHTML = `
    ${kopfZeile(u.titel, `${u.hinweis} · Test am ${datumKurz(einstellungen[u.test])}`)}
    <div class="seg">${u.modi.map(([wert, text]) => `<button data-modus="${wert}" class="${modus === wert ? "on" : ""}">${text}</button>`).join("")}</div>
    <div class="card"><label class="tgl"><span><span class="stern">★</span> Nur Lehrer-Fokus</span><input type="checkbox" id="nurFokus" ${nurFokus ? "checked" : ""}></label></div>
    <button class="btn pri" id="alle" ${alle.length ? "" : "disabled"}>Alle Themen üben<small>20 Karten – zuerst Fehler und fällige Wiederholungen</small></button>
    ${tab === "befehle" ? `<button class="btn" id="liste">Liste zum Abdecken<small>Aufgabe und Befehl nebeneinander, immer 20 – eine Seite zudecken und antippen</small></button>` : ""}
    <div class="card">${themenListe}</div>`;

  app.querySelectorAll("[data-modus]").forEach((k) => (k.onclick = () => {
    einstellungen[u.modusFeld] = k.dataset.modus;
    einstellungenSpeichern();
    uebenZeichnen(tab);
  }));
  document.getElementById("nurFokus").onchange = (e) => {
    einstellungen.nurFokus = e.target.checked;
    einstellungenSpeichern();
    uebenZeichnen(tab);
  };
  document.getElementById("alle").onclick = () =>
    rundeStarten(naechsteKarten(alle, 20), { titel: u.titel, modus });
  const listeKnopf = document.getElementById("liste");
  if (listeKnopf) listeKnopf.onclick = () => listeOeffnen();
  app.querySelectorAll("[data-thema]").forEach((k) => (k.onclick = () =>
    rundeStarten(naechsteKarten(kartenAuswahl(arten, k.dataset.thema, nurFokus), 20), { titel: themaVon(k.dataset.thema).short, modus })));
}
