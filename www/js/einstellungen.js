// einstellungen.js – Einstellungen (über das Zahnrad auf der Startseite)

function einstellungenZeichnen() {
  unterseiteOeffnen();
  app.innerHTML = `
    ${zurueckKnopf("Start")}
    ${kopfZeile("Einstellungen", "Testtermine und Lernfortschritt")}
    <div class="card">
      <label class="tgl einstellung"><span>Befehlstest</span><input type="date" id="befehlstest" value="${einstellungen.befehlstest}"></label>
      <label class="tgl einstellung"><span>Theorietest</span><input type="date" id="theorietest" value="${einstellungen.theorietest}"></label>
      <div class="tgl einstellung"><span>Tagesziel</span>
        <div class="seg" style="margin:0;width:190px">${[20, 40, 60].map((n) =>
          `<button data-ziel="${n}" class="${einstellungen.tagesziel === n ? "on" : ""}">${n}</button>`).join("")}</div>
      </div>
    </div>
    <div class="card mut" style="font-size:15px">
      Der Lernfortschritt bleibt nur auf diesem Gerät gespeichert. Es gibt keinen Server und kein Konto.
      ★ = laut OneNote vom Lehrer betont. „Ergänzt“ = stand nicht in den Unterlagen, wurde hinzugefügt.
    </div>
    <button class="btn mitte" id="loeschen" style="color:var(--bad)">Lernfortschritt löschen</button>
    <p class="version">Version ${APP_VERSION} · Stand ${APP_STAND}</p>`;

  document.getElementById("zurueck").onclick = zurueck;
  for (const feld of ["befehlstest", "theorietest"]) {
    document.getElementById(feld).onchange = (e) => {
      if (!e.target.value) return;
      einstellungen[feld] = e.target.value;
      einstellungenSpeichern();
    };
  }
  app.querySelectorAll("[data-ziel]").forEach((k) => (k.onclick = () => {
    einstellungen.tagesziel = Number(k.dataset.ziel);
    einstellungenSpeichern();
    app.querySelectorAll("[data-ziel]").forEach((x) => x.classList.toggle("on", x === k));
  }));
  document.getElementById("loeschen").onclick = () => {
    if (confirm("Wirklich den gesamten Lernfortschritt löschen?")) { allesLoeschen(); zurueck(); }
  };
}
