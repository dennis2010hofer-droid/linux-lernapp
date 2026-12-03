// hilfen.js – kleine Hilfsfunktionen, die überall gebraucht werden

// Text sicher in HTML einsetzen (verhindert, dass < oder > als HTML gelesen wird)
function esc(text) {
  return String(text)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

// Einfache Formatierung in den Lerntexten:
// `code`  **fett**  ```Codeblock```  und Zeilenumbrüche
function formatieren(text) {
  const teile = String(text).split("```");
  return teile.map((teil, i) => {
    if (i % 2 === 1) {
      return "<pre><code>" + esc(teil.trim()) + "</code></pre>";
    }
    return esc(teil)
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/\n/g, "<br>");
  }).join("");
}

// Liste zufällig mischen (Fisher-Yates)
function mischen(liste) {
  const kopie = liste.slice();
  for (let i = kopie.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [kopie[i], kopie[j]] = [kopie[j], kopie[i]];
  }
  return kopie;
}

// Datum als Text "2026-12-03" (zum Speichern der Lerntage)
function datumSchluessel(datum = new Date()) {
  const m = String(datum.getMonth() + 1).padStart(2, "0");
  const t = String(datum.getDate()).padStart(2, "0");
  return datum.getFullYear() + "-" + m + "-" + t;
}

// "2026-12-10" → "Do., 10.12."
function datumKurz(iso) {
  const d = new Date(iso + "T12:00:00");
  return d.toLocaleDateString("de-DE", { weekday: "short", day: "2-digit", month: "2-digit" });
}

// Wie viele Tage bis zu einem Datum? (0 = heute, negativ = vorbei)
function tageBis(iso) {
  const heute = new Date();
  heute.setHours(0, 0, 0, 0);
  return Math.round((new Date(iso + "T00:00:00") - heute) / 86400000);
}

// Prozent ohne Kommastellen
function prozent(teil, ganz) {
  return ganz ? Math.round((teil / ganz) * 100) : 0;
}
