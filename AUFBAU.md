# Aufbau des Projekts – auf einen Blick

Diese Datei erklärt, **wo** alles liegt, **wie** die App aufs Handy kommt und **wie** der Code aufgebaut ist.
Claude hält sie bei jeder größeren Änderung aktuell.

---

## 1. Ein Code – drei Wege zum Nutzer

```
                    www/  (HTML, CSS, JavaScript, Lerninhalte)
                     │
        ┌────────────┼─────────────────────┐
        ▼            ▼                     ▼
   Android-App    Browser             iPhone
   (APK-Datei)    (Web-Adresse)       (Web-Adresse → „Zum Home-Bildschirm“)
   Capacitor      Netlify             Netlify, später evtl. Xcode-App
```

| Weg | Wie kommt die App dorthin? |
|---|---|
| **Browser** | Netlify veröffentlicht den Ordner `www/` bei jedem Push |
| **iPhone** | Web-Adresse in Safari öffnen → Teilen → „Zum Home-Bildschirm“. Läuft dann wie eine App, auch offline |
| **Android** | APK-Datei, wird von GitHub Actions gebaut (Ordner `android/`, Workflow `android-apk.yml`) |

Alle drei Wege benutzen **denselben Code** aus `www/`.

---

## 2. Ablauf einer Änderung

```
1. Ändern        Dateien in www/ bearbeiten
2. Version       www/js/version.js und CACHE in www/sw.js um 1 erhöhen
3. Testen        npx serve www  → im Browser ansehen
4. Speichern     git commit
5. Hochladen     git push → Netlify aktualisiert die Web-App (ca. 1 Minute)
                 GitHub Actions baut eine neue APK (Actions → Artifacts)
```

Für Android/iPhone-Projekte nach Änderungen: `npx cap sync`.

---

## 3. Aufbau des Codes

```
www/index.html            Grundgerüst: Inhaltsbereich, Tab-Leiste, Knopfleiste unten, Skripte
www/css/style.css         Das ganze Aussehen (Farben hell/dunkel, Karten, Tabs, Quiz)
www/sw.js                 Service Worker: speichert die App für offline
www/manifest.webmanifest  Name und Symbol für „Zum Home-Bildschirm“

www/daten/                Die Lerninhalte (nur Daten, keine Logik)
  themen.js               Die 9 Themen mit Merksätzen
  kapitel.js              Lesetexte zu jedem Thema (Tab „Lernen“)
  befehle.js              Befehls-Aufgaben: Frage → Befehl (für den Befehlstest)
  theorie.js              Offene Theoriefragen mit Musterantwort
  auswahl.js              Multiple-Choice-Fragen (erste Antwort = richtig)

www/js/                   Die Logik – eine Aufgabe pro Datei
  version.js              Versionsnummer (steht in den Einstellungen)
  hilfen.js               Kleine Helfer: Text sicher machen, mischen, Datum
  speicher.js             Lernfortschritt und Einstellungen im Gerät speichern
  karten.js               Macht aus den Daten eine Liste von Lernkarten
  wiederholung.js         Wann kommt eine Karte wieder dran? (Wiederholung mit wachsendem Abstand)
  pruefen.js              Prüft getippte Befehle (richtig / fast / falsch)
  navigation.js           Tabs, Unterseiten, Zurück-Taste, Symbole
  start.js                Startseite (prüfungsreif in %, Termine, Woche, Weiterlernen, Weiterlesen)
  ueben.js                Tabs „Befehle“ und „Theorie“ (Modus wählen, Thema wählen)
  quiz.js                 Eine Lernrunde: Eintippen, Karteikarte, offene Frage, Multiple Choice, Auswertung
  lernen.js               Tab „Lernen“: Lesetext pro Thema, Merksätze, alle Befehle, Suche
  liste.js                Befehle als Liste zum Abdecken: Aufgabe | Befehl, immer 20, antippen zum Aufdecken
  probetest.js            Probetest wie im echten Test
  einstellungen.js        Testtermine, Tagesziel, Fortschritt löschen
  app.js                  Startet die App
```

**Reihenfolge der Skripte** in `index.html`: zuerst die Daten, dann die Helfer, dann die Seiten, zuletzt `app.js`.
Jede Datei darf nur Dinge benutzen, die vorher geladen wurden (oder erst beim Klicken gebraucht werden).

### Wie das Lernen funktioniert

- Jede Karte merkt sich `r` = wie oft hintereinander richtig.
- Ab 2× richtig gilt sie als **sicher**. Fällig wieder nach 2^(r-1) Tagen.
- Reihenfolge beim Lernen: falsch → fällig → einmal richtig → neu.
- **Befehle prüfen:** Leerzeichen, `sudo`, Anführungszeichen und die Reihenfolge der Optionen
  (`-la` = `-al`) sind egal. Stimmt der Befehl, aber z. B. der Dateiname nicht, heißt es „Fast“.
- ★ = Thema aus der OneNote, das der Lehrer betont hat. Kommt im Probetest doppelt so oft.

### Speicher (nur auf dem Gerät)

`localStorage`-Schlüssel `linux-lernen-v1` (Fortschritt), `-tage` (Lerntage), `-einst` (Einstellungen, auch `listeZu` und `listeTausch` der Liste), `-gelesen` (gelesene Themen).
Diese Namen nicht ändern, sonst ist der Fortschritt weg.

---

## 4. Wörterbuch

| Wort | Bedeutung |
|---|---|
| **Repository** | Projektordner auf GitHub mit allen Versionen |
| **Commit / Push** | Änderung speichern / zu GitHub hochladen |
| **Netlify** | Dienst, der `www/` als Website veröffentlicht |
| **PWA** | Website, die man wie eine App installieren kann |
| **Service Worker** | Skript, das die App offline verfügbar macht |
| **Capacitor** | Packt die Web-App in eine Android- bzw. iPhone-App |
| **localStorage** | Kleiner Speicher im Browser, nur auf diesem Gerät |
