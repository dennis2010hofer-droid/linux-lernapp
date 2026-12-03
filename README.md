# Linux Lernen

Lern-App für den Linux-Test – gebaut aus den Unterlagen der Vorträge 1–8 und der OneNote (Lehrer-Fokus ★).

## Inhalt
- **398 Befehlsaufgaben** („Wie erstelle ich ein Verzeichnis?“ → `mkdir`) für den Befehlstest – zum Eintippen, als Karteikarte oder umgekehrt
- **148 Theoriefragen** mit Musterantworten + **63 Multiple-Choice-Fragen** für den Theorietest
- **Probetest** (25 Aufgaben), **Lehrer-Fokus** (was laut OneNote sicher kommt), **Fehler wiederholen**
- **Nachschlagen**: Merksätze, alle Befehle und Musterantworten pro Thema, mit Suche
- Lernfortschritt (Leitner-System) wird lokal im Browser gespeichert
- Ergänzt, weil in den Unterlagen gefehlt: Aufbau des Linux-Kernels, Verzeichnisstruktur (FHS), SUSE/zypper, Links (`ln`), Grundbefehle

Themen: 0 Grundlagen & Kernel · 1 Distributionen/Pakete/Editoren · 2 Dateisysteme/Boot/Prozesse · 3 Dateien & Rechte · 4 Benutzer & Gruppen · 5 Suchen & Text · 6 LVM & Cron · 7 Hardware & Datenströme · 8 Shell & Bash

## Technik
Reines HTML/CSS/JavaScript ohne Build-Schritt. Inhalte stehen in `data.js`.
PWA (Manifest + Service Worker) → offline nutzbar und auf dem iPhone installierbar.

## Auf Netlify veröffentlichen
1. Auf [app.netlify.com](https://app.netlify.com) → **Add new site → Import an existing project** → GitHub → dieses Repo wählen.
2. Build command leer lassen, Publish directory `.` (steht schon in `netlify.toml`) → **Deploy**.

## Als App aufs iPhone
1. Die Netlify-Adresse in **Safari** öffnen.
2. **Teilen**-Symbol → **Zum Home-Bildschirm**.
3. Die App startet dann im Vollbild wie eine normale App und funktioniert auch offline.

## Lokal starten
```bash
python3 -m http.server 8000
```
Dann http://localhost:8000 öffnen.
