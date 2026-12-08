# Projekt: Linux-Lern-App

Diese Datei liest Claude Code automatisch. Aufbau wie das Projekt „south-tyrol-fishing“.

## Worum es geht

Lern-App für zwei Linux-Tests in der Schule:
- **Befehlstest** am 10.12.2026: Aufgabe steht da („Wie erstelle ich ein Verzeichnis?“), man schreibt den Befehl (`mkdir`).
- **Theorietest** am 17.12.2026: normale Fragen („Wie ist der Linux-Kernel aufgebaut?“).

Inhalte stammen aus den Kursunterlagen (8 Themen mit Präsentation und Handout) und der OneNote des Lehrers
(★ = vom Lehrer betont, „kommt sicher“). Was fehlte, wurde ergänzt.

## Regeln

- **AUFBAU.md aktuell halten.**
- **Bei jeder Änderung an `www/`: Version erhöhen** – `APP_VERSION` und `APP_STAND` in `www/js/version.js`
  und dieselbe Nummer bei `CACHE` in `www/sw.js` (lx-v…).
- Leicht lesbarer Code: deutsche Namen, kurze deutsche Kommentare, kleine Funktionen, eine Aufgabe pro Datei.
- Kein Framework, kein Build-Schritt: reines HTML, CSS und JavaScript.
- Antworten auf Deutsch, kurz und verständlich.
- Lernfortschritt bleibt nur auf dem Gerät. localStorage-Schlüssel `linux-lernen-v1` (+ `-tage`, `-einst`, `-gelesen`) beibehalten.
- Am Ende jeder Sitzung committen und pushen.

## Ordner

```
www/              Die App (Netlify veröffentlicht diesen Ordner)
www/daten/        Lerninhalte: themen, kapitel (Lesetexte), befehle, theorie, auswahl
www/js/           Logik, eine Datei pro Aufgabe (siehe AUFBAU.md)
www/css/style.css Aussehen
android/, ios/    Capacitor 7 – nach Änderungen in www/: npx cap sync
.github/workflows/android-apk.yml  baut die APK
```

## Tabs

Start · **Lernen** (Lesetexte pro Thema, dann Merksätze, Befehle, Musterantworten; Suche) · Befehle (Quiz + **Liste zum Abdecken**, `js/liste.js`) · Theorie (Quiz) · Probetest. Einstellungen über das Zahnrad.

## Design

Wie die Fischer-App: Schwarz, Weiß, Grau (Vorbild Apple). Hell Standard, dunkel über `prefers-color-scheme`.
Tokens `--bg #f5f5f5/#000`, `--card #fff/#171717`, `--acc #171717/#fafafa`, `--ok #1f9d49/#30d158`, `--bad #e0392f/#ff5b52`.
Schwebende Tab-Leiste, aktiver Tab als schwarze Pille, Karten 24 px rund. Farbe nur für richtig/falsch.
