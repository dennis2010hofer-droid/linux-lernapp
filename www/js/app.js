// app.js – startet die App (wird als letzte Datei geladen)

tabOeffnen("start");

// Offline-Speicher anmelden (nicht beim direkten Öffnen der Datei)
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}
