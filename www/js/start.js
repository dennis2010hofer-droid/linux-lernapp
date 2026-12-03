// start.js – die Startseite
//
// Zeigt, wie gut man für den nächsten Test vorbereitet ist (prüfungsreif in %),
// das Tagesziel, die Wochenübersicht und schlägt vor, was man als Nächstes lernt.

// Welcher Test kommt als Nächstes? Vor dem Befehlstest zählen die Befehle, danach die Theorie.
function naechsterTest() {
  if (tageBis(einstellungen.befehlstest) >= 0) {
    return { name: "Befehlstest", datum: einstellungen.befehlstest, arten: ["befehl"] };
  }
  return { name: "Theorietest", datum: einstellungen.theorietest, arten: ["theorie", "auswahl"] };
}

function tageText(iso) {
  const tage = tageBis(iso);
  if (tage > 1) return tage + " Tage";
  if (tage === 1) return "Morgen";
  if (tage === 0) return "Heute";
  return "vorbei";
}

// Untertitel auf der Startseite, z. B. "Noch 7 Tage bis zum Befehlstest (Do., 10.12.)"
function countdownText(test) {
  const tage = tageBis(test.datum);
  const datum = `(${datumKurz(test.datum)})`;
  if (tage > 1) return `Noch ${tage} Tage bis zum ${test.name} ${datum}`;
  if (tage === 1) return `Morgen ist der ${test.name} ${datum}`;
  if (tage === 0) return `Heute ist der ${test.name} – viel Erfolg!`;
  return `Der ${test.name} ist vorbei`;
}

function wocheZeichnen() {
  const heute = new Date();
  const montag = new Date(heute);
  montag.setDate(heute.getDate() - ((heute.getDay() + 6) % 7));
  let tage = "";
  for (let i = 0; i < 7; i++) {
    const tag = new Date(montag);
    tag.setDate(montag.getDate() + i);
    const gelernt = (lerntage[datumSchluessel(tag)] || 0) > 0;
    const istHeute = datumSchluessel(tag) === datumSchluessel(heute);
    tage += `<div class="${istHeute ? "now" : ""}"><i class="${gelernt ? "on" : ""}">${gelernt ? "✓" : ""}</i>${"MDMDFSS"[i]}</div>`;
  }
  return tage;
}

// Wie viele Tage hintereinander wurde gelernt (bis heute bzw. gestern)?
function lernSerie() {
  let serie = 0;
  const tag = new Date();
  if (!lerntage[datumSchluessel(tag)]) tag.setDate(tag.getDate() - 1);
  while (lerntage[datumSchluessel(tag)]) { serie++; tag.setDate(tag.getDate() - 1); }
  return serie;
}

function startZeichnen() {
  const test = naechsterTest();
  const karten = kartenAuswahl(test.arten);
  const sicher = karten.filter(istSicher).length;
  const falsch = karten.filter(istFalsch).length;
  const neu = karten.filter(istNeu).length;
  const heute = lerntage[datumSchluessel()] || 0;
  const fehler = fehlerKarten();

  // Themen mit dem wenigsten Fortschritt
  const schwach = THEMEN
    .map((t) => { const k = kartenAuswahl(test.arten, t.id); return { t, sicher: k.filter(istSicher).length, alle: k.length }; })
    .filter((x) => x.alle > 0)
    .sort((a, b) => a.sicher / a.alle - b.sicher / b.alle)
    .slice(0, 3);

  app.innerHTML = `
    ${kopfZeile("Linux-Test", countdownText(test), true)}

    <div class="card">
      <div class="row" style="align-items:flex-start">
        <div><div class="big">${prozent(sicher, karten.length)}<small>%</small></div><div class="mut">prüfungsreif · ${test.name}</div></div>
        <span class="pill">Heute ${heute}/${einstellungen.tagesziel}</span>
      </div>
      <div class="bar"><i style="width:${prozent(sicher, karten.length)}%"></i></div>
      <div class="stats">
        <div><b>${sicher}</b><span>sicher</span></div>
        <div><b>${falsch}</b><span>falsch</span></div>
        <div><b>${neu}</b><span>neu</span></div>
      </div>
    </div>

    <div class="termine">
      <div class="card"><p class="cap">Befehlstest</p><b>${tageText(einstellungen.befehlstest)}</b><span class="mut">${datumKurz(einstellungen.befehlstest)}</span></div>
      <div class="card"><p class="cap">Theorietest</p><b>${tageText(einstellungen.theorietest)}</b><span class="mut">${datumKurz(einstellungen.theorietest)}</span></div>
    </div>

    <div class="card">
      <div class="row"><b>Diese Woche</b><span class="flamme">${lernSerie()} 🔥</span></div>
      <div class="week">${wocheZeichnen()}</div>
    </div>

    <button class="btn pri" id="weiter">Weiterlernen<small>20 ${test.arten[0] === "befehl" ? "Befehle" : "Fragen"}: Fehler, fällige Wiederholungen, dann neue</small></button>
    ${naechstesUngelesen() ? `<button class="btn" id="lesen">Weiterlesen<small>Thema ${naechstesUngelesen().nr}: ${esc(naechstesUngelesen().title)}</small></button>` : ""}
    ${fehler.length ? `<button class="btn" id="fehler">Fehler wiederholen<small>${fehler.length} Karten, die noch nicht sitzen</small></button>` : ""}
    <button class="btn" id="fokus"><span class="stern">★</span> Lehrer-Fokus<small>Was laut OneNote sicher im Test kommt</small></button>

    <div class="card">
      <p class="cap">Hier solltest du üben</p>
      ${schwach.map((x) => `<button class="thema" data-thema="${x.t.id}"><div class="row"><span>${esc(x.t.title)}</span><span>${x.sicher}/${x.alle} ›</span></div></button>`).join("")}
    </div>`;

  document.getElementById("zahnrad").onclick = einstellungenZeichnen;
  if (naechstesUngelesen()) {
    document.getElementById("lesen").onclick = () => { aktuellerTab = "lernen"; themaZeigen(naechstesUngelesen().id); };
  }
  document.getElementById("weiter").onclick = () =>
    rundeStarten(naechsteKarten(karten, 20), { titel: "Weiterlernen" });
  if (fehler.length) {
    document.getElementById("fehler").onclick = () =>
      rundeStarten(mischen(fehler).slice(0, 30), { titel: "Fehler" });
  }
  document.getElementById("fokus").onclick = () =>
    rundeStarten(naechsteKarten(kartenAuswahl(test.arten, null, true), 20), { titel: "Lehrer-Fokus" });
  app.querySelectorAll("[data-thema]").forEach((k) => (k.onclick = () => themaZeigen(k.dataset.thema)));
}
