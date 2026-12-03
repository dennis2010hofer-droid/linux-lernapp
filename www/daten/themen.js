/* themen.js – die 9 Themen mit Merksätzen
   Quellen: Handouts & Präsentationen Vortrag 1–8 + OneNote (Lehrer-Fokus)
   hot = 1  →  laut OneNote / Lehrer sicher oder sehr wahrscheinlich im Test
   "Ergänzt" im Text = stand nicht in den Unterlagen, wurde hinzugefügt */

const THEMEN = [
  { id: "t0", nr: "0", title: "Grundlagen & Kernel", short: "Grundlagen", icon: "🐧",
    notes: [
      "Ergänzt: Diese Grundlagen standen nicht als eigener Vortrag in den Unterlagen, kommen aber oft im Test (Kernel-Aufbau, Verzeichnisstruktur, Hilfe-Befehle).",
      "Wurzelverzeichnis `/` ist die Spitze des einen Verzeichnisbaums – es gibt keine Laufwerksbuchstaben wie C: oder D:.",
      "FHS (Filesystem Hierarchy Standard) legt fest, wofür welcher Ordner unter `/` da ist.",
      "Schichtmodell: Hardware → Kernel → Systembibliotheken (glibc) & GNU-Werkzeuge → Shell → Anwendungen.",
      "Der Kernel läuft im Kernel-Space (volle Rechte), Programme im User-Space. Programme sprechen den Kernel nur über Systemaufrufe (System Calls) an."
    ] },
  { id: "t1", nr: "1", title: "Distributionen, Paketverwaltung & Editoren", short: "Distros & Pakete", icon: "📦",
    notes: [
      "Distribution = Linux-Kernel + GNU-Werkzeuge + Konfiguration + Oberfläche + Paketmanager.",
      "Familien: Debian-Familie (Debian, Ubuntu, Kali, Mint) → `.deb` + `apt` · Red-Hat-Familie (RHEL, Fedora, CentOS/Rocky) → `.rpm` + `dnf` · SUSE-Familie (SUSE Linux Enterprise, openSUSE) → `.rpm` + `zypper`.",
      "`sudo apt update` = Paketlisten neu laden · `sudo apt upgrade` = installierte Pakete wirklich aktualisieren.",
      "`uname -r` = Kernel-Version · `cat /etc/os-release` = Distribution anzeigen.",
      "Editoren: nano (einfach, Befehle unten), vim (Modi: Normal / Einfügen / Befehl, auf jedem Server), Emacs (stark erweiterbar), grafisch: gedit, Kate, VS Code."
    ] },
  { id: "t2", nr: "2", title: "Dateisysteme, Systemstart & Prozesse", short: "Boot & Prozesse", icon: "⚙️",
    notes: [
      "Bootablauf: Firmware (BIOS/UEFI, POST) → Bootloader GRUB2 → Kernel + initramfs → systemd (PID 1) → Target & Login.",
      "`systemctl` ist SEHR WICHTIG: start · stop · restart · reload · status · enable · disable · enable --now.",
      "Prozesse: `ps aux`, `top`, `htop`, `kill PID` (SIGTERM 15), `kill -9 PID` (SIGKILL).",
      "Dateisysteme: ext4 (Standard, Journaling), XFS (groß, nur vergrößerbar), Btrfs (Snapshots, Copy-on-Write), Swap (Auslagerung).",
      "/etc/fstab hat 6 Felder: Gerät · Mountpoint · Typ · Optionen · dump · pass."
    ] },
  { id: "t3", nr: "3", title: "Dateien, Verzeichnisse & Rechte", short: "Dateien & Rechte", icon: "📁",
    notes: [
      "Absoluter Pfad beginnt immer mit `/` · relativer Pfad beginnt beim aktuellen Ordner (`.` = hier, `..` = eins hoch).",
      "Versteckte Dateien beginnen mit einem Punkt (z. B. `.bashrc`) → sichtbar mit `ls -a`.",
      "Rechte: r = 4, w = 2, x = 1 → 1 = --x · 2 = -w- · 3 = -wx · 4 = r-- · 5 = r-x · 6 = rw- · 7 = rwx.",
      "umask zieht Rechte ab: Dateien starten bei 666, Ordner bei 777 → umask 022 ⇒ Datei 644, Ordner 755.",
      "tar packt (wird nicht kleiner), gzip komprimiert (löscht das Original ohne -k)."
    ] },
  { id: "t4", nr: "4", title: "Benutzer- & Gruppenverwaltung", short: "Benutzer", icon: "👥",
    notes: [
      "Drei Dateien: /etc/passwd (Konten, 644) · /etc/shadow (Passwort-Hashes, 640) · /etc/group (Gruppen, 644).",
      "UID 0 = root · 1–999 = Systemkonten · ab 1000 = normale Benutzer.",
      "Unterscheiden können: `usermod -aG` hängt eine Gruppe an – `usermod -G` ohne -a ERSETZT alle Zusatzgruppen!",
      "`userdel benutzer` lässt das Home stehen · `userdel -r benutzer` löscht Home + Mail-Spool mit.",
      "Neue Gruppenmitgliedschaften gelten erst nach neuer Anmeldung."
    ] },
  { id: "t5", nr: "5", title: "Suchen, Filtern & Textverarbeitung", short: "Suchen & Text", icon: "🔍",
    notes: [
      "locate = schnell über Datenbank (evtl. veraltet, `sudo updatedb`) · find = live, immer aktuell, viele Filter.",
      "find-Aufbau: find [Start] [Filter] [Aktion].",
      "grep durchsucht den INHALT von Dateien · sed kann Text zusätzlich ersetzen/löschen/einfügen.",
      "Vor `uniq` fast immer `sort`, weil uniq nur direkt untereinanderstehende Duplikate erkennt.",
      "Pipe `|` leitet stdout (Kanal 1) an stdin (Kanal 0) des nächsten Befehls – stderr (2) geht NICHT durch die Pipe."
    ] },
  { id: "t6", nr: "6", title: "LVM & Cronjobs", short: "LVM & Cron", icon: "⏰",
    notes: [
      "LVM: Platten → PV (pvcreate) → VG (vgcreate, Speicherpool) → LV (lvcreate) → Dateisystem.",
      "Wachsen: erst LV (lvextend), dann Dateisystem (resize2fs / xfs_growfs). Schrumpfen: erst Dateisystem, dann LV.",
      "Snapshot schützt vor Fehlern im Betrieb, ein Backup vor dem Verlust der Platte. LVM ist weder RAID noch Backup.",
      "Cron-Felder (genau angeben können!): Minute (0-59) · Stunde (0-23) · Tag im Monat (1-31) · Monat (1-12) · Wochentag (0-7, 0 und 7 = Sonntag).",
      "cron = feste wiederkehrende Termine · at = einmalig · anacron = holt Verpasstes nach (in Tagen)."
    ] },
  { id: "t7", nr: "7", title: "Hardware & Ein-/Ausgabeströme", short: "Hardware & I/O", icon: "🔌",
    notes: [
      "Alles ist eine Datei. /proc = Infos lesen · /sys = Hardware steuern · /dev = Gerätedateien.",
      "Kanäle: 0 = stdin · 1 = stdout · 2 = stderr.",
      "SEHR WICHTIG: `befehl > datei 2>&1` → Ausgabe UND Fehler in dieselbe Datei (2 wird dorthin umgeleitet, wo 1 hinzeigt).",
      "`modprobe modul` lädt ein Kernelmodul inkl. Abhängigkeiten · `modprobe -r modul` entfernt es.",
      "Exit-Code mit `echo $?`: 0 = Erfolg, alles andere (1–255) = Fehler."
    ] },
  { id: "t8", nr: "8", title: "Shell & Bash-Skripting", short: "Shell & Bash", icon: "💻",
    notes: [
      "Login-Shell liest /etc/profile → ~/.bash_profile | ~/.bash_login | ~/.profile · interaktive Non-Login-Shell liest ~/.bashrc.",
      "alias ll='ls -l' · unalias ll · alias (zeigt alle). Aliase können keine Argumente verarbeiten.",
      "Exit-Status: 0 Erfolg · 1 allg. Fehler · 2 falsche Verwendung · 126 nicht ausführbar · 127 nicht gefunden · 130 Strg+C.",
      "Schleifen: while (solange wahr) · until (bis wahr) · for (pro Element) · Abschlüsse: fi · done · esac.",
      "Ein Beispiel für eine Schleife auswendig können (siehe Theorie)!"
    ] }
];


