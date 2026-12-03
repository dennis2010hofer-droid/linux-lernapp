// quiz.js – eine Übungsrunde: Karten nacheinander zeigen, prüfen, auswerten
//
// Je nach Karte und Modus wird die Karte anders gezeigt:
//   tippen     Befehl eintippen, die App prüft (pruefen.js)
//   karte      Karteikarte zum Umdrehen, man bewertet sich selbst
//   umgekehrt  Befehl sehen → erklären, was er macht
//   theorie    offene Frage, Musterantwort anzeigen, selbst bewerten
//   auswahl    Multiple Choice

let runde = null;

function rundeStarten(karten, optionen, ohneVerlauf = false) {
  if (!karten.length) return;
  if (!ohneVerlauf) unterseiteOeffnen();
  runde = { karten, nr: 0, ergebnisse: [], optionen };
  karteZeigen();
}

function anzeigeArt(karte) {
  if (karte.art === "auswahl") return "auswahl";
  if (karte.art === "theorie") return "theorie";
  const modus = runde.optionen.modus;
  return modus === "karte" || modus === "umgekehrt" ? modus : "tippen";
}

// Knöpfe fest unten anzeigen: [[text, klasse, aktion], ...]
function fussKnoepfe(knoepfe) {
  fuss.innerHTML = "<div>" + knoepfe.map(([text, klasse], i) =>
    `<button class="btn ${klasse}" data-i="${i}">${text}</button>`).join("") + "</div>";
  fuss.querySelectorAll("button").forEach((k) => (k.onclick = knoepfe[k.dataset.i][2]));
  fuss.classList.remove("hidden");
}

function ergebnisMerken(karte, ergebnis) {
  bewerten(karte, ergebnis);
  runde.ergebnisse.push({ karte, ergebnis });
}

function naechsteKarte() {
  runde.nr++;
  karteZeigen();
}

function karteZeigen() {
  if (runde.nr >= runde.karten.length) return auswertungZeigen();
  const karte = runde.karten[runde.nr];
  const art = anzeigeArt(karte);
  const thema = themaVon(karte.thema);
  const kopf = `
    <div class="top">
      <button class="x" id="schliessen" aria-label="Beenden">×</button>
      <div class="bar"><i style="width:${prozent(runde.nr, runde.karten.length)}%"></i></div>
      <span class="cnt">${runde.nr + 1}/${runde.karten.length}</span>
    </div>
    <div class="qmeta"><span>${thema.icon} ${esc(thema.short)}</span>${karte.fokus ? '<span class="tag">★ Lehrer-Fokus</span>' : ""}</div>`;

  if (art === "tippen") tippenZeigen(karte, kopf);
  if (art === "karte" || art === "umgekehrt") karteikarteZeigen(karte, kopf, art);
  if (art === "theorie") theorieZeigen(karte, kopf);
  if (art === "auswahl") auswahlZeigen(karte, kopf);

  document.getElementById("schliessen").onclick = () => {
    if (runde.nr === 0 || confirm("Übung beenden? Deine Antworten sind schon gespeichert.")) zurueck();
  };
  window.scrollTo(0, 0);
}

// ---------- Befehl eintippen ----------
function tippenZeigen(karte, kopf) {
  app.innerHTML = `${kopf}
    <p class="qtext">${formatieren(karte.frage)}</p>
    <form id="formular" autocomplete="off">
      <label class="terminal" id="terminal"><span>$</span>
        <input id="eingabe" placeholder="Befehl eingeben" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="go" aria-label="Deine Antwort">
      </label>
    </form>
    <div id="rueckmeldung"></div>`;
  const eingabe = document.getElementById("eingabe");
  let geprueft = false;
  const pruefen = () => {
    if (geprueft) return;
    geprueft = true;
    tippenAuswerten(karte, eingabe.value);
  };
  document.getElementById("formular").onsubmit = (e) => {
    e.preventDefault();
    if (!geprueft) pruefen();
    else if (fuss.querySelector(".pri")) fuss.querySelector(".pri").click(); // Enter = Weiter
  };
  fussKnoepfe([["Weiß nicht", "", () => { eingabe.value = ""; pruefen(); }], ["Prüfen", "pri", pruefen]]);
  setTimeout(() => eingabe.focus(), 50);
}

function tippenAuswerten(karte, text) {
  const ergebnis = antwortPruefen(text, karte.antworten);
  document.getElementById("eingabe").readOnly = true;
  document.getElementById("terminal").classList.add(ergebnis === "richtig" ? "ok" : ergebnis === "fast" ? "fast" : "bad");

  const loesung = `<div class="loesung">${esc(karte.antworten[0])}</div>` +
    (karte.antworten.length > 1 ? `<div class="mut">auch richtig: ${karte.antworten.slice(1).map(esc).join(" · ")}</div>` : "") +
    (karte.erklaerung ? `<div class="mut">${esc(karte.erklaerung)}</div>` : "");
  const box = document.getElementById("rueckmeldung");

  if (ergebnis === "richtig") {
    box.innerHTML = `<div class="exp"><strong class="titel">Richtig</strong>${loesung}</div>`;
    ergebnisMerken(karte, "richtig");
    fussKnoepfe([["Weiter", "pri", naechsteKarte]]);
  } else if (ergebnis === "fast") {
    box.innerHTML = `<div class="exp fast"><strong class="titel">Fast – der Befehl stimmt, Details weichen ab</strong>${loesung}</div>`;
    fussKnoepfe([
      ["Zählt als falsch", "rot", () => { ergebnisMerken(karte, "falsch"); naechsteKarte(); }],
      ["Zählt als richtig", "gruen", () => { ergebnisMerken(karte, "richtig"); naechsteKarte(); }]
    ]);
  } else {
    box.innerHTML = `<div class="exp no"><strong class="titel">${text.trim() ? "Nicht ganz" : "Lösung"}</strong>${loesung}</div>`;
    const knoepfe = [["Weiter", "pri", () => { ergebnisMerken(karte, "falsch"); naechsteKarte(); }]];
    // Falls die eigene Antwort auch stimmt (andere Schreibweise): selbst als richtig werten
    if (text.trim()) knoepfe.unshift(["Ich hatte recht", "", () => { ergebnisMerken(karte, "richtig"); naechsteKarte(); }]);
    fussKnoepfe(knoepfe);
  }
}

// ---------- Karteikarte (normal und umgekehrt) ----------
function karteikarteZeigen(karte, kopf, art) {
  const vorne = art === "karte"
    ? `<p class="qtext" style="margin:0">${formatieren(karte.frage)}</p>`
    : `<p class="mut" style="margin:0 0 10px">Was macht dieser Befehl?</p><div class="befehl">${esc(karte.antworten[0])}</div>`;
  const hinten = art === "karte"
    ? `<div class="befehl">${esc(karte.antworten[0])}</div>`
    : `<p class="qtext" style="margin:0">${formatieren(karte.frage)}</p>`;

  app.innerHTML = `${kopf}<div class="karte" id="karte">${vorne}<p class="mut">Antippen zum Umdrehen</p></div>`;
  const umdrehen = () => {
    document.getElementById("karte").innerHTML = hinten +
      (karte.erklaerung ? `<p class="mut">${esc(karte.erklaerung)}</p>` : "");
    document.getElementById("karte").onclick = null;
    fussKnoepfe([
      ["Nochmal", "rot", () => { ergebnisMerken(karte, "falsch"); naechsteKarte(); }],
      ["Gewusst", "gruen", () => { ergebnisMerken(karte, "richtig"); naechsteKarte(); }]
    ]);
  };
  document.getElementById("karte").onclick = umdrehen;
  fussKnoepfe([["Umdrehen", "pri", umdrehen]]);
}

// ---------- Offene Theoriefrage ----------
function theorieZeigen(karte, kopf) {
  app.innerHTML = `${kopf}
    <p class="qtext">${formatieren(karte.frage)}</p>
    <textarea class="notiz" placeholder="Deine Antwort (freiwillig) – Aufschreiben hilft beim Merken"></textarea>
    <div id="rueckmeldung"></div>`;
  fussKnoepfe([["Antwort zeigen", "pri", () => {
    document.getElementById("rueckmeldung").innerHTML =
      `<div class="exp neutral"><strong class="titel">Musterantwort</strong>${formatieren(karte.musterantwort)}</div>`;
    fussKnoepfe([
      ["Nochmal", "rot", () => { ergebnisMerken(karte, "falsch"); naechsteKarte(); }],
      ["Teilweise", "gelb", () => { ergebnisMerken(karte, "teilweise"); naechsteKarte(); }],
      ["Gewusst", "gruen", () => { ergebnisMerken(karte, "richtig"); naechsteKarte(); }]
    ]);
  }]]);
}

// ---------- Multiple Choice ----------
function auswahlZeigen(karte, kopf) {
  const optionen = mischen(karte.optionen.map((text, i) => ({ text, richtig: i === 0 })));
  app.innerHTML = `${kopf}
    <p class="qtext">${formatieren(karte.frage)}</p>
    ${optionen.map((o, i) => `<button class="opt" data-i="${i}"><span class="l">${"ABCD"[i]}</span><span>${formatieren(o.text)}</span></button>`).join("")}
    <div id="rueckmeldung"></div>`;
  fuss.classList.add("hidden");
  app.querySelectorAll(".opt").forEach((knopf) => (knopf.onclick = () => {
    const gewaehlt = optionen[knopf.dataset.i];
    app.querySelectorAll(".opt").forEach((k, i) => {
      k.disabled = true;
      if (optionen[i].richtig) k.classList.add("ok");
    });
    if (!gewaehlt.richtig) knopf.classList.add("bad");
    ergebnisMerken(karte, gewaehlt.richtig ? "richtig" : "falsch");
    document.getElementById("rueckmeldung").innerHTML = gewaehlt.richtig
      ? `<div class="exp"><strong class="titel">Richtig</strong></div>`
      : `<div class="exp no"><strong class="titel">Leider falsch</strong>Richtig ist: ${formatieren(karte.optionen[0])}</div>`;
    fussKnoepfe([["Weiter", "pri", naechsteKarte]]);
  }));
}

// ---------- Auswertung am Ende ----------
function auswertungZeigen() {
  const anzahl = (e) => runde.ergebnisse.filter((x) => x.ergebnis === e).length;
  const richtig = anzahl("richtig"), teilweise = anzahl("teilweise");
  const falsche = runde.ergebnisse.filter((x) => x.ergebnis === "falsch").map((x) => x.karte);
  const p = prozent(richtig + teilweise / 2, runde.ergebnisse.length);
  const lob = p >= 90 ? "Hervorragend!" : p >= 70 ? "Sehr gut!" : p >= 50 ? "Gut dabei" : "Dranbleiben";

  app.innerHTML = `
    <div class="top"><button class="x" id="schliessen" aria-label="Schließen">×</button><div class="bar"><i style="width:100%"></i></div><span class="cnt">fertig</span></div>
    <div class="ergebnis">
      <div class="big">${p}<small>%</small></div>
      <h2>${lob}</h2>
      <p class="mut">${runde.optionen.titel}${runde.optionen.probetest ? " · " + (p >= 60 ? "bestanden" : "noch nicht bestanden") + " (ab 60 %)" : ""}</p>
    </div>
    <div class="stats" style="margin-bottom:var(--gap)">
      <div><b style="color:var(--ok)">${richtig}</b><span>richtig</span></div>
      <div><b style="color:var(--warn)">${teilweise}</b><span>teilweise</span></div>
      <div><b style="color:var(--bad)">${falsche.length}</b><span>falsch</span></div>
    </div>
    ${falsche.length ? `<div class="card fehler-liste"><p class="cap">Das solltest du dir nochmal ansehen</p>
      ${falsche.map((k) => `<div class="eintrag"><p>${formatieren(k.frage)}</p>${
        k.art === "befehl" ? `<code>${esc(k.antworten[0])}</code>` :
        k.art === "auswahl" ? `<span class="mut">${formatieren(k.optionen[0])}</span>` :
        `<span class="mut">siehe Musterantwort im Tab Nachschlagen</span>`}</div>`).join("")}</div>` : ""}`;

  document.getElementById("schliessen").onclick = zurueck;
  const knoepfe = [["Fertig", "pri", zurueck]];
  if (falsche.length) {
    knoepfe.unshift(["Fehler üben", "", () =>
      rundeStarten(mischen(falsche), Object.assign({}, runde.optionen, { probetest: false }), true)]);
  }
  fussKnoepfe(knoepfe);
}
