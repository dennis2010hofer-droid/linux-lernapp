// navigation.js – Tab-Leiste unten, Unterseiten und Zurück-Taste
//
// Jeder Tab hat eine Funktion, die seinen Inhalt in <div id="app"> zeichnet.
// Unterseiten (Einstellungen, Thema, Übungsrunde) legen einen Eintrag in den
// Browser-Verlauf. So schließt die Zurück-Taste (Handy, Browser, Android) die Unterseite.

const app = document.getElementById("app");
const tabLeiste = document.getElementById("tabs");
const fuss = document.getElementById("foot");

// Symbole im Stil der Fischer-App (Linien, keine Füllung)
const SYMBOL = {
  start: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  befehle: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="m7 9 3 3-3 3M12.5 15H17"/>',
  lernen: '<path d="M12 6c-2-1.5-5-2-8-1.5v14c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-14c-3-.5-6 0-8 1.5zM12 6v14"/>',
  theorie: '<path d="M20 12a8 8 0 0 1-11.6 7.1L4 20l1-4.2A8 8 0 1 1 20 12z"/><path d="M9.8 9.5a2.3 2.3 0 0 1 4.4.8c0 1.5-2.2 2-2.2 3.2M12 16h.01"/>',
  suche: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
  probetest: '<circle cx="12" cy="9" r="5.5"/><path d="m8.5 13.5-1.5 7 5-2.5 5 2.5-1.5-7"/>',
  zahnrad: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'
};

function symbol(name) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${SYMBOL[name]}</svg>`;
}

const TABS = [
  { name: "start", titel: "Start", zeichnen: () => startZeichnen() },
  { name: "lernen", titel: "Lernen", zeichnen: () => lernenZeichnen() },
  { name: "befehle", titel: "Befehle", zeichnen: () => uebenZeichnen("befehle") },
  { name: "theorie", titel: "Theorie", zeichnen: () => uebenZeichnen("theorie") },
  { name: "probetest", titel: "Probetest", zeichnen: () => probetestZeichnen() }
];

let aktuellerTab = "start";

function tabLeisteZeichnen() {
  tabLeiste.innerHTML = TABS.map((t) =>
    `<button data-tab="${t.name}" class="${t.name === aktuellerTab ? "on" : ""}" aria-label="${t.titel}">${symbol(t.name)}${t.titel}</button>`
  ).join("");
  tabLeiste.querySelectorAll("button").forEach((knopf) =>
    knopf.addEventListener("click", () => tabOeffnen(knopf.dataset.tab)));
}

function tabOeffnen(name) {
  aktuellerTab = name;
  tabLeisteZeichnen();
  tabLeiste.classList.remove("hidden");
  fuss.classList.add("hidden");
  TABS.find((t) => t.name === name).zeichnen();
  window.scrollTo(0, 0);
}

// Unterseite öffnen: Tab-Leiste ausblenden und Verlaufseintrag anlegen
function unterseiteOeffnen() {
  tabLeiste.classList.add("hidden");
  history.pushState({ unterseite: true }, "");
  window.scrollTo(0, 0);
}

// Zurück (Knopf in der App) – macht dasselbe wie die Zurück-Taste
function zurueck() {
  history.back();
}

window.addEventListener("popstate", () => {
  runde = null;          // eine laufende Übungsrunde beenden (bisherige Antworten sind gespeichert)
  tabOeffnen(aktuellerTab);
});

// Android-App: Zurück-Taste des Handys (Capacitor-Plugin @capacitor/app)
if (window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App) {
  window.Capacitor.Plugins.App.addListener("backButton", () => {
    if (history.state && history.state.unterseite) history.back();
    else if (aktuellerTab !== "start") tabOeffnen("start");
    else window.Capacitor.Plugins.App.exitApp();
  });
}

// Kopfzeile mit großem Titel und optional Zahnrad
function kopfZeile(titel, untertitel, mitZahnrad = false) {
  return `<div class="kopf"><div><h1>${titel}</h1><p class="sub">${untertitel}</p></div>
    ${mitZahnrad ? `<button class="zahnrad" id="zahnrad" aria-label="Einstellungen">${symbol("zahnrad")}</button>` : ""}</div>`;
}

function zurueckKnopf(text) {
  return `<button class="zurueck" id="zurueck">‹ ${text}</button>`;
}
