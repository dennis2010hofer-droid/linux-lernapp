// probetest.js – Tab „Probetest“: Testsimulation für beide Tests
//
// Befehlstest: 25 zufällige Befehle zum Eintippen. Lehrer-Fokus-Karten kommen doppelt so oft dran.
// Theorietest: 10 offene Fragen + 10 Multiple-Choice-Fragen.
// Bestanden ab 60 % (nur zur Orientierung – die echte Bewertung macht der Lehrer).

// Zufällige Auswahl, bei der Lehrer-Fokus-Karten doppelt zählen
function gewichteteAuswahl(karten, anzahl) {
  const topf = [];
  for (const k of karten) {
    topf.push(k);
    if (k.fokus) topf.push(k);
  }
  const gewaehlt = new Set();
  for (const k of mischen(topf)) {
    if (gewaehlt.size >= anzahl) break;
    gewaehlt.add(k);
  }
  return [...gewaehlt];
}

function probetestZeichnen() {
  app.innerHTML = `
    ${kopfZeile("Probetest", "So wie im echten Test")}
    <button class="btn pri" id="befehlstest">Befehlstest<small>25 zufällige Aufgaben – Befehl eintippen · ${datumKurz(einstellungen.befehlstest)}</small></button>
    <button class="btn" id="theorietest">Theorietest<small>10 offene Fragen + 10 Multiple Choice · ${datumKurz(einstellungen.theorietest)}</small></button>
    <div class="card mut" style="font-size:15px">
      Im Befehlstest steht z. B. „Wie erstelle ich ein Verzeichnis?“ und man schreibt <code>mkdir</code>.
      Im Theorietest kommen offene Fragen wie „Wie ist der Linux-Kernel aufgebaut?“.
      Karten mit ★ hat der Lehrer im Unterricht besonders betont – sie kommen im Probetest öfter dran.
    </div>`;

  document.getElementById("befehlstest").onclick = () =>
    rundeStarten(gewichteteAuswahl(kartenAuswahl(["befehl"]), 25), { titel: "Probetest Befehle", modus: "tippen", probetest: true });
  document.getElementById("theorietest").onclick = () =>
    rundeStarten(mischen([
      ...gewichteteAuswahl(kartenAuswahl(["theorie"]), 10),
      ...gewichteteAuswahl(kartenAuswahl(["auswahl"]), 10)
    ]), { titel: "Probetest Theorie", probetest: true });
}
