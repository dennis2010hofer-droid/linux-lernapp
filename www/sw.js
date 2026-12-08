// sw.js – Service Worker: speichert die App, damit sie auch offline läuft
//
// Bei jeder Änderung an der App die Nummer bei CACHE erhöhen
// (gleiche Nummer wie APP_VERSION in js/version.js).

const CACHE = "lx-v5";

const DATEIEN = [
  "./", "index.html", "css/style.css", "manifest.webmanifest",
  "daten/themen.js", "daten/kapitel.js", "daten/befehle.js", "daten/theorie.js", "daten/auswahl.js",
  "js/version.js", "js/hilfen.js", "js/speicher.js", "js/karten.js", "js/wiederholung.js",
  "js/pruefen.js", "js/navigation.js", "js/start.js", "js/ueben.js", "js/quiz.js",
  "js/lernen.js", "js/liste.js", "js/probetest.js", "js/einstellungen.js", "js/app.js",
  "icon-192.png", "icon-512.png", "apple-touch-icon.png"
];

// Beim Installieren alle Dateien speichern
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(DATEIEN)).then(() => self.skipWaiting()));
});

// Alte Speicher (frühere Versionen) löschen
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys()
    .then((namen) => Promise.all(namen.filter((n) => n !== CACHE).map((n) => caches.delete(n))))
    .then(() => self.clients.claim()));
});

// Zuerst aus dem Internet laden (immer aktuell), ohne Internet aus dem Speicher
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request)
      .then((antwort) => {
        const kopie = antwort.clone();
        caches.open(CACHE).then((c) => c.put(e.request, kopie));
        return antwort;
      })
      .catch(() => caches.match(e.request).then((r) => r || caches.match("index.html")))
  );
});
