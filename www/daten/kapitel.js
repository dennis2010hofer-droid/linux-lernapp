/* kapitel.js – Lesetexte zu den 9 Themen (Tab „Lernen“)
   Quellen: Handouts und Präsentationen der Vorträge 1–8, OneNote des Lehrers.
   Thema 0 (Grundlagen) war kein eigener Vortrag und wurde ergänzt.

   Aufbau:  KAPITEL[themaId] = Liste von Abschnitten { titel, text }
   text ist eine Liste von Zeilen. Formatierung wie überall in der App:
   `code`   **fett**   ``` Codeblock ```   • am Zeilenanfang = Aufzählung */

const KAPITEL = {
  t0: [
    { titel: "Was ist Linux?", text: [
      "Streng genommen ist **Linux nur der Kernel** – das Herzstück des Betriebssystems. Linus Torvalds hat ihn 1991 geschrieben, er steht unter der freien Lizenz **GPLv2**.",
      "Die meisten Grundwerkzeuge (Shell `bash`, `ls`, `cp`, der Compiler gcc, die C-Bibliothek glibc) stammen aus dem **GNU-Projekt** von Richard Stallman. Kernel + GNU-Werkzeuge ergeben zusammen das Betriebssystem – deshalb sagt man auch **GNU/Linux**.",
      "Eine **Distribution** (Debian, Ubuntu, Fedora …) packt Kernel, GNU-Werkzeuge, Oberfläche und Paketmanager zu einem fertigen System zusammen."
    ] },
    { titel: "Das Schichtmodell", text: [
      "Man kann sich Linux wie Schichten übereinander vorstellen – jede Schicht benutzt nur die darunter:",
      "• **Hardware** – CPU, RAM, Festplatte, Netzwerkkarte",
      "• **Kernel** – verwaltet die Hardware",
      "• **Systembibliotheken** (glibc) und **GNU-Werkzeuge**",
      "• **Shell** – nimmt deine Befehle entgegen (z. B. bash)",
      "• **Anwendungen** – Browser, Editor, Server-Dienste"
    ] },
    { titel: "Wie ist der Kernel aufgebaut?", text: [
      "Linux ist ein **monolithischer Kernel mit ladbaren Modulen**. Monolithisch heißt: Alle Kernfunktionen (Treiber, Dateisysteme, Netzwerk) laufen zusammen in einem Speicherbereich mit vollen Rechten. Das ist schnell, aber ein fehlerhafter Treiber kann das ganze System abstürzen lassen.",
      "Damit der Kernel trotzdem schlank bleibt, werden Treiber als **Kernelmodule** erst bei Bedarf nachgeladen: `modprobe modul` lädt, `modprobe -r modul` entfernt, `lsmod` zeigt alle geladenen Module.",
      "Das Gegenstück ist der **Mikrokernel** (z. B. Minix, QNX): Dort steckt nur das Nötigste im Kernel, Treiber laufen als eigene Programme. Stabiler, aber langsamer.",
      "**Aufgaben des Kernels:**",
      "• Prozessverwaltung und Scheduler – verteilt die CPU-Zeit",
      "• Speicherverwaltung – RAM und virtueller Speicher",
      "• Gerätetreiber – spricht die Hardware an",
      "• Dateisysteme – ext4, XFS, Btrfs …",
      "• Netzwerk – TCP/IP",
      "• Sicherheit – Rechte und Benutzer prüfen"
    ] },
    { titel: "Kernel-Space und User-Space", text: [
      "Der **Kernel-Space** ist der Bereich, in dem der Kernel mit vollen Rechten direkt auf Hardware und den ganzen Speicher zugreift.",
      "Im **User-Space** laufen alle normalen Programme mit eingeschränkten Rechten. Sie dürfen nicht direkt an die Hardware, sondern müssen den Kernel über einen **Systemaufruf (System Call)** darum bitten – z. B. `open`, `read`, `write`, `fork`.",
      "**Vorteil:** Stürzt ein Programm ab, reißt es nicht das ganze System mit."
    ] },
    { titel: "Kernel-Version", text: [
      "`uname -r` zeigt die Version, z. B. `6.1.0-26-amd64`:",
      "• **6** = Hauptversion, **1** = Patchlevel, **0** = Sublevel (Fehlerkorrekturen)",
      "• **26** = Build der Distribution, **amd64** = 64-Bit-Architektur",
      "Der Kernel liegt in `/boot` (`vmlinuz-…`), die Module unter `/lib/modules/<version>/`."
    ] },
    { titel: "Der Verzeichnisbaum (FHS)", text: [
      "Linux hat **einen einzigen Verzeichnisbaum** mit der Wurzel `/`. Es gibt keine Laufwerksbuchstaben wie C: oder D: – Festplatten und USB-Sticks werden irgendwo im Baum eingehängt.",
      "Der **Filesystem Hierarchy Standard (FHS)** legt fest, wofür welcher Ordner da ist:",
      "• `/bin`, `/sbin` – Befehle bzw. Systembefehle",
      "• `/boot` – Kernel und Bootloader",
      "• `/dev` – Gerätedateien (Festplatten, USB …)",
      "• `/etc` – **Konfigurationsdateien**",
      "• `/home` – die Ordner der Benutzer · `/root` – Home von root",
      "• `/lib` – Bibliotheken und Kernelmodule",
      "• `/media` – automatisch eingehängte Wechseldatenträger · `/mnt` – manuell eingehängte",
      "• `/opt` – Zusatzsoftware · `/srv` – Daten von Diensten",
      "• `/proc`, `/sys` – virtuelle Infos über Prozesse und Hardware",
      "• `/tmp` – temporäre Dateien, wird oft beim Neustart geleert",
      "• `/usr` – installierte Programme · `/var` – variable Daten, z. B. Logs in `/var/log`"
    ] },
    { titel: "Hilfe im Terminal", text: [
      "• `man befehl` – ausführliche Anleitung (mit `q` beenden, mit `/wort` suchen)",
      "• `befehl --help` – kurze Hilfe",
      "• `whatis befehl` – eine Zeile Beschreibung · `apropos wort` – Befehle zu einem Thema finden",
      "• `which befehl` – wo liegt das Programm? · `type befehl` – Alias, eingebaut oder Datei?"
    ] }
  ],

  t1: [
    { titel: "Was ist eine Distribution?", text: [
      "Eine **Distribution** kombiniert den Linux-Kernel mit GNU-Werkzeugen, Konfiguration, einer Oberfläche und einem **Paketmanager** zu einem vollständigen Betriebssystem.",
      "Die Distributionen unterscheiden sich vor allem in Zielgruppe, Paketformat und wie lange es Updates gibt."
    ] },
    { titel: "Die wichtigsten Distributionen", text: [
      "• **Debian** – sehr stabil, von der Community, Basis für viele andere. Paketformat `.deb`, Paketmanager `apt`. Neue Version ca. alle 2 Jahre.",
      "• **Ubuntu** – basiert auf Debian, einsteigerfreundlich, Desktop und Cloud. `.deb` und Snap. Alle 6 Monate eine Version, alle 2 Jahre eine **LTS** mit 5 Jahren Support.",
      "• **Fedora** – sehr aktuelle Software, für Entwickler, Testfeld für RHEL. `.rpm` mit `dnf`.",
      "• **Kali Linux** – für IT-Sicherheit und Penetrationstests, über 600 Sicherheitswerkzeuge, basiert auf Debian, **Rolling Release** (laufend aktualisiert).",
      "• **Red Hat Enterprise Linux (RHEL)** – für Firmen, kostenpflichtiger Support bis zu 10 Jahre. `.rpm` mit `dnf`.",
      "**Familien merken:** Debian-Familie → `.deb` + `apt` · Red-Hat-Familie → `.rpm` + `dnf` · SUSE → `.rpm` + `zypper`."
    ] },
    { titel: "Fachbegriffe", text: [
      "• **Repository (Paketquelle):** Server der Distribution mit geprüften Paketen und Sicherheitsupdates.",
      "• **Paket:** komprimiertes Archiv mit Programmdateien, Konfiguration und der Info, welche andere Software gebraucht wird.",
      "• **Abhängigkeit:** Ein Programm braucht eine Bibliothek (z. B. `tree` braucht `libc6`). Der Paketmanager installiert sie automatisch mit.",
      "• **Freie Software** (z. B. GPL): Quellcode offen, darf genutzt, verändert und weitergegeben werden. **Kommerzieller Support** (z. B. Red Hat): Firmen zahlen für 24/7-Hilfe und Garantien.",
      "• **Fremde Paketquellen** werden nicht von der Distribution geprüft → Risiko für Schadsoftware und kaputte Updates."
    ] },
    { titel: "Warum sudo?", text: [
      "Im Alltag arbeitet man aus Sicherheitsgründen **nicht als root**. Mit `sudo` vor einem Befehl leiht man sich nach Eingabe des eigenen Passworts Administratorrechte für **genau diesen einen Befehl**.",
      "Ohne sudo bricht `apt install tree` mit „Keine Berechtigung“ ab – erst `sudo apt install tree` klappt."
    ] },
    { titel: "Pakete verwalten: apt und dnf", text: [
      "```",
      "Aufgabe                  Debian/Ubuntu            Fedora/RHEL",
      "Paketlisten neu laden    sudo apt update          sudo dnf check-update",
      "Alles aktualisieren      sudo apt upgrade         sudo dnf upgrade",
      "Paket suchen             apt search name          dnf search name",
      "Infos zum Paket          apt show name            dnf info name",
      "Installieren             sudo apt install name    sudo dnf install name",
      "Entfernen                sudo apt remove name     sudo dnf remove name",
      "Unnötiges aufräumen      sudo apt autoremove      sudo dnf autoremove",
      "```",
      "**Wichtig:** `apt update` lädt nur die **Liste** der verfügbaren Pakete neu. Erst `apt upgrade` installiert die neuen Versionen wirklich.",
      "**System prüfen:** `cat /etc/os-release` zeigt die Distribution, `uname -r` die Kernel-Version, `cat /etc/apt/sources.list` die Paketquellen (Debian), `dnf repolist` die Quellen (Fedora)."
    ] },
    { titel: "Editoren im Terminal", text: [
      "Auf Servern gibt es meist keine grafische Oberfläche – Konfigurationsdateien bearbeitet man im Terminal.",
      "**nano** – einfach, man kann sofort tippen, die Befehle stehen unten:",
      "• `Strg + O` speichern · `Strg + X` beenden · `Strg + W` suchen",
      "**vim** – der Standard auf fast jedem Server, arbeitet mit **drei Modi**:",
      "• **Normal-Modus** (Start): navigieren, löschen",
      "• **Einfüge-Modus**: mit `i` hinein, dann Text schreiben, mit `ESC` zurück",
      "• **Befehls-Modus**: mit `:` – `:wq` speichern und beenden, `:q!` beenden ohne Speichern",
      "**Emacs** – stark erweiterbar, für Entwickler: `Strg + X` dann `Strg + S` speichern, `Strg + X` dann `Strg + C` beenden.",
      "**Grafisch:** gedit, Kate, VS Code – mit Maus und `Strg + S`.",
      "**Merke:** Auf einem Server ist **vim** Standard, weil er überall installiert ist. Für schnelle, einfache Änderungen ist **nano** am leichtesten."
    ] }
  ],

  t2: [
    { titel: "Der Systemstart in 5 Schritten", text: [
      "**Firmware (BIOS/UEFI) → Bootloader (GRUB2) → Kernel + initramfs → systemd (PID 1) → Target & Login**",
      "• **1. Firmware:** macht den **POST** (Power On Self Test), prüft RAM und Grafikkarte und sucht ein Bootmedium.",
      "• **2. GRUB2:** zeigt das Bootmenü, liest `/boot/grub/grub.cfg` und lädt Kernel und initramfs in den RAM.",
      "• **3. Kernel + initramfs:** Das initramfs ist ein kleines Start-Dateisystem im RAM mit den Treibern, die nötig sind, um die Festplatte zu lesen. Dann hängt der Kernel das echte Root-Dateisystem `/` ein.",
      "• **4. systemd:** der **erste Prozess (PID 1)**. Startet parallel alle Dienste (Netzwerk, Audio …).",
      "• **5. Target:** Zielzustand – `graphical.target` (mit Desktop) oder `multi-user.target` (nur Text, typisch für Server)."
    ] },
    { titel: "BIOS + MBR oder UEFI + GPT", text: [
      "• **MBR:** max. 4 primäre Partitionen, Platten bis **2 TB**, Bootcode im ersten Sektor, kein Secure Boot.",
      "• **GPT:** bis 128 Partitionen, Platten **über 2 TB**, startet über eine EFI-Systempartition (FAT32), **Secure Boot** möglich.",
      "Prüfen: `[ -d /sys/firmware/efi ] && echo UEFI || echo BIOS`"
    ] },
    { titel: "SysVinit und systemd", text: [
      "• **SysVinit** (alt): startet Dienste **nacheinander** über Shell-Skripte in `/etc/init.d`, Zustände heißen **Runlevel 0–6** (0 = aus, 1 = Rettung, 3 = Mehrbenutzer, 5 = grafisch, 6 = Neustart). Logs über syslog.",
      "• **systemd** (neu): startet Dienste **parallel** über **Units** mit Abhängigkeiten, Zustände heißen **Targets**, Steuerung mit `systemctl`, Logs mit `journalctl`."
    ] },
    { titel: "systemctl – sehr wichtig!", text: [
      "• `systemctl status cron` – Zustand, PID und letzte Logzeilen",
      "• `sudo systemctl start | stop | restart cron` – sofort starten, stoppen, neu starten",
      "• `sudo systemctl reload cron` – Konfiguration neu laden, ohne zu stoppen",
      "• `sudo systemctl enable cron` – **beim Booten automatisch starten** · `disable` – nicht mehr",
      "• `sudo systemctl enable --now cron` – Autostart einschalten **und** sofort starten",
      "• `sudo systemctl daemon-reload` – geänderte Unit-Dateien neu einlesen",
      "• `journalctl -u cron -b` – Logs des Dienstes seit dem Start",
      "**Merke:** `start` = jetzt starten. `enable` = beim nächsten Booten automatisch starten.",
      "**Unit-Typen:** `.service` (Dienst), `.target` (Gruppe von Units), `.timer` (zeitgesteuert), `.socket`, `.mount`, `.device`."
    ] },
    { titel: "Partitionen und Dateisysteme", text: [
      "Festplatten heißen `/dev/sda`, `/dev/sdb` (SATA/USB) oder `/dev/nvme0n1` (NVMe). Ablauf: **partitionieren** (`fdisk`) → **Dateisystem anlegen** (`mkfs.ext4`) → **einhängen** (`mount`).",
      "• **ext4** – Standard, mit Journaling, kann wachsen und (offline) schrumpfen",
      "• **XFS** – sehr schnell bei großen Dateien, kann **nur wachsen**",
      "• **Btrfs** – Copy-on-Write, **Snapshots**, Prüfsummen, Kompression",
      "• **Swap** – Auslagerung, wenn der RAM voll ist (kein normales Dateisystem)",
      "`fsck` prüft ein Dateisystem – **nie im eingehängten Zustand!** Vorher `umount`, sonst gehen Daten kaputt."
    ] },
    { titel: "Mounten und /etc/fstab", text: [
      "Datenträger werden an einem **Mountpoint** (Ordner) in den Baum gehängt, z. B. `/mnt/usb`. Aushängen mit `umount` geht nur, wenn kein Programm mehr darauf zugreift.",
      "In `/etc/fstab` steht, was beim Start automatisch eingehängt wird. Statt `/dev/sdb1` nimmt man die **UUID**, weil sich Gerätenamen ändern können (`lsblk -f` oder `blkid` zeigt sie).",
      "**Die 6 Felder:**",
      "```",
      "UUID=3f9c…   /home   ext4   defaults   0   2",
      "Gerät        Ort     Typ    Optionen   dump pass",
      "```",
      "• **dump** = Backup (0 = aus) · **pass** = fsck-Reihenfolge (1 = `/`, 2 = Rest, 0 = nie)",
      "Ein Fehler in der fstab führt beim Booten in den Notfallmodus. Deshalb vorher mit `sudo mount -a` testen und externe Platten mit `nofail` eintragen."
    ] },
    { titel: "Speicherplatz", text: [
      "• `df -h` – freier Platz **pro Dateisystem** · `df -i` – freie Inodes",
      "• `du -sh ordner` – wie groß ist **ein Ordner**?",
      "• `lsblk -f` – alle Platten mit Typ, UUID und Mountpoint · `findmnt` – Mounts als Baum"
    ] },
    { titel: "Prozesse", text: [
      "Jeder laufende Prozess hat eine **PID** und einen Elternprozess (**PPID**). PID 1 ist systemd.",
      "• `ps aux` – alle Prozesse · `pstree` – als Baum · `pgrep name` – PID suchen",
      "• `top` / `htop` – live ansehen (in top: P = nach CPU, M = nach RAM, k = beenden, q = verlassen)",
      "**Zustände:** R läuft · S schläft · D wartet auf Ein-/Ausgabe · T gestoppt · Z Zombie",
      "**Signale:**",
      "• `kill PID` – schickt **SIGTERM (15)**: bittet um sauberes Beenden",
      "• `kill -9 PID` – **SIGKILL (9)**: sofort beenden, kann nicht abgefangen werden",
      "• **SIGINT (2)** = `Strg + C` · **SIGHUP (1)** = Terminal zu, viele Dienste laden dann neu",
      "**Jobs:** `befehl &` startet im Hintergrund · `Strg + Z` hält an · `bg` weiter im Hintergrund · `fg` zurück in den Vordergrund · `jobs` zeigt alle · `nohup` überlebt das Schließen des Terminals.",
      "**Priorität:** Nice-Wert von **-20** (höchste, nur root) bis **19** (niedrigste). `nice -n 10 befehl` startet, `renice -n 5 -p PID` ändert."
    ] }
  ],

  t3: [
    { titel: "Absolute und relative Pfade", text: [
      "• **Absoluter Pfad** – beginnt **immer mit `/`** und führt von überall zum selben Ziel. Wie eine vollständige Postadresse: `/home/schueler/Dokumente/test.txt`",
      "• **Relativer Pfad** – beginnt dort, wo du gerade stehst. `.` = aktueller Ordner, `..` = eine Ebene höher. Wie „zwei Türen nach rechts“: `../Bilder/foto.jpg`"
    ] },
    { titel: "Navigieren", text: [
      "• `pwd` – wo stehe ich gerade?",
      "• `cd Ordner` – in einen Ordner wechseln",
      "• `cd ..` – eine Ebene nach oben",
      "• `cd` oder `cd ~` – zurück ins eigene Home",
      "• `cd -` – zurück in den vorherigen Ordner"
    ] },
    { titel: "Dateien anzeigen mit ls", text: [
      "• `ls` – sichtbare Dateien",
      "• `ls -a` – auch **versteckte** Dateien (beginnen mit Punkt, z. B. `.bashrc`)",
      "• `ls -l` – lange Liste mit Rechten, Besitzer, Größe, Datum",
      "• `ls -h` – Größen lesbar (KB, MB) · `ls -la` – alles im Detail · `ls -li` – mit Inode-Nummer",
      "• `ls -R` – auch alle Unterordner (rekursiv)"
    ] },
    { titel: "Erstellen, kopieren, verschieben, löschen", text: [
      "• `touch datei.txt` – leere Datei anlegen",
      "• `mkdir ordner` – Ordner anlegen · `mkdir -p a/b/c` – mit allen Zwischenordnern",
      "• `rmdir ordner` – **leeren** Ordner löschen",
      "• `cp alt.txt neu.txt` – kopieren · `cp -r ordner1 ordner2` – Ordner mit Inhalt",
      "• `mv alt.txt neu.txt` – **umbenennen** · `mv datei.txt /pfad/` – verschieben",
      "• `rm datei.txt` – löschen · `rm -r ordner` – Ordner mit Inhalt · `rm -i` – fragt nach",
      "**Achtung:** Im Terminal gibt es **keinen Papierkorb**. Was mit `rm` gelöscht ist, ist weg."
    ] },
    { titel: "Links", text: [
      "• **Symbolischer Link** `ln -s ziel link` – eine Verknüpfung, die auf den Pfad zeigt. Wird das Ziel gelöscht, ist der Link kaputt. Geht auch für Ordner und über Partitionen.",
      "• **Hardlink** `ln ziel link` – ein zweiter Name für **dieselbe Datei** (gleiche Inode). Die Daten bleiben, solange noch ein Name existiert. Nur auf derselben Partition, nicht für Ordner."
    ] },
    { titel: "Packen und komprimieren: tar und gzip", text: [
      "Das sind **zwei getrennte Schritte**:",
      "• **tar** packt viele Dateien in **eine** Archivdatei – wie eine Umzugskiste. Die Daten werden dadurch **nicht kleiner**.",
      "• **gzip** komprimiert eine Datei – wie eine Vakuumtüte. Löscht das Original (außer mit `-k`).",
      "```",
      "tar -cvf archiv.tar ordner/       packen",
      "tar -czvf archiv.tar.gz ordner/   packen und komprimieren",
      "tar -xzvf archiv.tar.gz           entpacken",
      "tar -tvf archiv.tar               Inhalt anzeigen",
      "```",
      "• `-c` create · `-x` extract · `-t` Inhalt · `-v` verbose (zeigt Dateien) · `-z` gzip · `-f` Dateiname (**muss direkt vor dem Namen stehen**)",
      "• `gzip -d datei.gz` oder `gunzip` – entpacken · `gzip -k` – Original behalten · `gzip -9` – maximal klein"
    ] },
    { titel: "Zugriffsrechte lesen", text: [
      "`ls -l` zeigt z. B. `-rwxr-xr--`:",
      "• 1. Zeichen: **Typ** – `-` Datei, `d` Ordner, `l` Link",
      "• Zeichen 2–4: **u** (User = Besitzer) → `rwx`",
      "• Zeichen 5–7: **g** (Group = Gruppe) → `r-x`",
      "• Zeichen 8–10: **o** (Others = alle anderen) → `r--`",
      "**r** = lesen · **w** = schreiben · **x** = ausführen (bei Ordnern: hineinwechseln)"
    ] },
    { titel: "Rechte ändern mit chmod", text: [
      "**Symbolisch:** wer (u, g, o, a) + Operator (+ dazu, - weg, = genau) + Recht",
      "• `chmod u+x skript.sh` – Besitzer darf ausführen",
      "• `chmod g-w datei.txt` – Gruppe darf nicht mehr schreiben",
      "• `chmod o=r datei.txt` – andere dürfen nur lesen",
      "**Mit Zahlen (oktal):** r = 4, w = 2, x = 1 – pro Gruppe zusammenzählen:",
      "```",
      "7 = rwx   6 = rw-   5 = r-x   4 = r--",
      "3 = -wx   2 = -w-   1 = --x   0 = ---",
      "```",
      "• `chmod 755 skript.sh` → `rwxr-xr-x`",
      "• `chmod 644 datei.txt` → `rw-r--r--`",
      "• `chmod 700 privat/` → `rwx------` (nur Besitzer)"
    ] },
    { titel: "Besitzer und Standardrechte", text: [
      "• `sudo chown maria datei.txt` – Besitzer ändern · `chown maria:lehrer datei.txt` – Besitzer und Gruppe",
      "• `sudo chgrp lehrer datei.txt` – nur die Gruppe ändern",
      "• `umask 022` – zieht bei **neuen** Dateien Rechte ab. Dateien starten bei 666, Ordner bei 777:",
      "  666 − 022 = **644** (Datei) · 777 − 022 = **755** (Ordner)"
    ] },
    { titel: "Sonderrechte", text: [
      "• **SUID (4000)** – „immer als Chef ausführen“: Das Programm läuft mit den Rechten seines Besitzers (meist root). Beispiel: `passwd` darf so in `/etc/shadow` schreiben. `chmod u+s datei` → `-rwsr-xr-x`",
      "• **SGID (2000)** – „Gruppen-Erbe“: Neue Dateien in einem Ordner bekommen die Gruppe des Ordners. Ideal für Team-Ordner. `chmod g+s ordner` → `drwxr-sr-x`",
      "• **Sticky Bit (1000)** – „nur Deins löschen“: In einem gemeinsamen Ordner darf jeder nur seine eigenen Dateien löschen. Standard bei `/tmp`. `chmod +t ordner` → `drwxrwxrwt`"
    ] }
  ],

  t4: [
    { titel: "Benutzer und Gruppen", text: [
      "Linux ist ein **Mehrbenutzersystem**. Jeder Benutzer hat eine **UID** (User ID), jede Gruppe eine **GID** (Group ID). Linux prüft Rechte über diese Nummern, nicht über die Namen.",
      "**Drei Arten von Konten:**",
      "• **root** (UID 0) – darf alles. Unter Ubuntu ist der Login gesperrt, man benutzt `sudo`.",
      "• **Systemkonten** (UID 1–999) – für Dienste wie `www-data` oder `sshd`, ohne Passwort, Shell `/usr/sbin/nologin`.",
      "• **Normale Benutzer** (ab UID 1000) – für Menschen, Home unter `/home`, Shell `/bin/bash`.",
      "Jeder Benutzer hat eine **primäre Gruppe** (neue Dateien bekommen diese Gruppe) und beliebig viele **zusätzliche Gruppen**, die weitere Rechte geben (z. B. `sudo`)."
    ] },
    { titel: "Die drei wichtigen Dateien", text: [
      "**/etc/passwd** – alle Konten, lesbar für alle (644):",
      "```",
      "testuser1:x:1001:1001:Test User:/home/testuser1:/bin/bash",
      "Name     :x:UID :GID :Kommentar:Home           :Shell",
      "```",
      "Das `x` bedeutet: Der Passwort-Hash steht in /etc/shadow.",
      "**/etc/shadow** – Passwort-Hashes, nur für root lesbar (640): Name, Hash, letzte Änderung, Mindest- und Höchstalter, Warntage … Ein `!` vor dem Hash heißt: gesperrt.",
      "**Warum getrennt?** /etc/passwd muss jeder lesen können. Einen Hash kann man nicht zurückrechnen, aber offline durchprobieren. Deshalb liegt er in der geschützten /etc/shadow.",
      "**/etc/group** – alle Gruppen (644):",
      "```",
      "projektgruppe:x:1003:testuser1,testuser2",
      "Name         :x:GID :Mitglieder",
      "```"
    ] },
    { titel: "Benutzer verwalten", text: [
      "• `sudo useradd -m -s /bin/bash anna` – Benutzer anlegen, `-m` = mit Home, `-s` = Shell",
      "• `sudo adduser anna` – bequemer (Debian/Ubuntu): fragt alles ab und legt Home und Gruppe an",
      "• `sudo passwd anna` – Passwort setzen · `passwd` – eigenes Passwort ändern",
      "• `sudo usermod -aG sudo anna` – Gruppe **anhängen**",
      "• `sudo userdel anna` – Konto löschen, **Home bleibt** · `sudo userdel -r anna` – mit Home",
      "• `id anna` – UID, GID und Gruppen anzeigen · `groups anna` – nur Gruppen · `whoami` – wer bin ich?",
      "**Achtung:** `usermod -G gruppe anna` **ohne -a ersetzt alle** Zusatzgruppen – Anna verliert z. B. sudo!"
    ] },
    { titel: "Gruppen verwalten", text: [
      "• `sudo groupadd projekt` – Gruppe anlegen · `sudo groupdel projekt` – löschen",
      "• `sudo gpasswd -a anna projekt` – Anna hinzufügen · `gpasswd -d` – entfernen",
      "**Neue Gruppen gelten erst nach einer neuen Anmeldung.**"
    ] },
    { titel: "su und sudo", text: [
      "• `su - ben` – wechselt komplett zum Benutzer ben. Braucht **sein** Passwort. Das `-` startet eine Login-Shell mit seinem Home.",
      "• `sudo befehl` – führt **einen Befehl** als root aus. Braucht das **eigene** Passwort, nur für Mitglieder der Gruppe sudo, wird protokolliert. Einstellungen in `/etc/sudoers` (nur mit `visudo` bearbeiten)."
    ] },
    { titel: "Beispiel: gemeinsamer Projektordner", text: [
      "```",
      "sudo groupadd projektgruppe",
      "sudo useradd -m -s /bin/bash testuser1",
      "sudo usermod -aG projektgruppe testuser1",
      "sudo mkdir /srv/projekt",
      "sudo chown testuser1:projektgruppe /srv/projekt",
      "sudo chmod 2770 /srv/projekt",
      "```",
      "`2770` = **SGID** (neue Dateien bekommen die Gruppe) + Besitzer rwx + Gruppe rwx + andere nichts.",
      "**Prinzip der minimalen Rechte:** nur so viele Rechte wie nötig, Rechte über Gruppen vergeben, 770 statt 777, alte Konten löschen."
    ] },
    { titel: "Passwort-Ablauf", text: [
      "• `chage -l anna` – zeigt alle Ablaufdaten",
      "• `chage -M 90 anna` – Passwort muss nach 90 Tagen geändert werden",
      "• `passwd -l anna` – Passwort sperren · `passwd -u anna` – entsperren"
    ] }
  ],

  t5: [
    { titel: "Dateien finden: locate und find", text: [
      "Beide suchen **Dateien** (nicht deren Inhalt):",
      "• **locate** fragt eine **Datenbank** ab – sehr schnell, aber neue Dateien fehlen, bis die Datenbank mit `sudo updatedb` aktualisiert wird.",
      "• **find** durchsucht das Dateisystem **live** – langsamer, aber immer aktuell, und kann nach Name, Typ, Größe, Alter und Rechten filtern.",
      "**Aufbau von find:** `find [Wo] [Filter] [Aktion]`",
      "• `find ~ -name '*.pdf'` – alle PDFs im Home",
      "• `-type f` nur Dateien · `-type d` nur Ordner",
      "• `-size +50M` größer als 50 MB · `-mtime +30` älter als 30 Tage · `-perm 640` genau diese Rechte",
      "• `-delete` löschen · `-exec gzip {} +` mit jedem Treffer einen Befehl ausführen"
    ] },
    { titel: "grep: Text in Dateien suchen", text: [
      "`grep` durchsucht den **Inhalt** und zeigt jede Zeile, in der das Muster vorkommt: `grep 'Fehler' log.txt`",
      "• `-i` Groß-/Kleinschreibung egal · `-r` ganze Ordner · `-n` Zeilennummern",
      "• `-v` Zeilen **ohne** das Muster · `-c` Treffer zählen · `-E` erweiterte Muster",
      "**Reguläre Ausdrücke:**",
      "• `^Linux` – Zeile **beginnt** mit Linux · `Linux$` – Zeile **endet** mit Linux",
      "• `.` – genau ein beliebiges Zeichen · `*` – Zeichen davor 0-mal oder öfter",
      "• `[Mm]eier` – Meier oder meier · `[^0-9]` – keine Ziffer",
      "• mit `-E`: `+` mindestens einmal · `?` optional · `Katze|Hund` – eins von beiden"
    ] },
    { titel: "sed: Text verändern", text: [
      "`grep` kann Text nur **finden**. `sed` (Stream Editor) kann ihn zusätzlich **ersetzen, löschen oder einfügen** – ohne die Datei im Editor zu öffnen. Es liest Zeile für Zeile und braucht daher kaum Speicher.",
      "• `sed 's/alt/neu/' datei` – erstes Vorkommen pro Zeile ersetzen",
      "• `sed 's/alt/neu/g' datei` – **alle** Vorkommen ersetzen",
      "• `sed -i 's/alt/neu/g' datei` – direkt in der Datei ändern",
      "• `sed '3d' datei` – Zeile 3 löschen",
      "**ed** ist der Urahn: der erste Unix-Editor (1969), der Name grep kommt von seinem Befehl `g/re/p`."
    ] },
    { titel: "Ordnung schaffen: sort, uniq, cut", text: [
      "• `sort datei` – Zeilen alphabetisch sortieren · `-n` nach Zahlen · `-r` umgekehrt",
      "• `uniq` – entfernt doppelte Zeilen, aber **nur wenn sie direkt untereinander stehen**. Deshalb fast immer zuerst `sort`: `sort namen.txt | uniq`",
      "• `uniq -c` – zählt, wie oft jede Zeile vorkommt",
      "• `cut -d, -f1 klasse.csv` – Spalte 1 ausschneiden, Trennzeichen Komma"
    ] },
    { titel: "Zählen und umbauen", text: [
      "• `wc datei` – Zeilen, Wörter, Zeichen · `wc -l` nur Zeilen",
      "• `nl datei` – Zeilen nummerieren",
      "• `tr a-z A-Z < datei` – Zeichen tauschen (klein → groß). `tr` liest nur aus Pipe oder `<`.",
      "• `paste a.txt b.txt` – zwei Dateien nebeneinander (Gegenstück zu cut)",
      "• `head -n 5` – erste 5 Zeilen · `tail -n 5` – letzte 5 · `tail -f` – live mitlesen"
    ] },
    { titel: "Kanäle und Pipes", text: [
      "Jedes Programm hat drei Kanäle:",
      "• **0 = stdin** – Eingabe (Tastatur)",
      "• **1 = stdout** – normale Ausgabe (Bildschirm)",
      "• **2 = stderr** – Fehlermeldungen (auch Bildschirm)",
      "Die **Pipe** `|` leitet Kanal 1 eines Befehls direkt in Kanal 0 des nächsten. **Fehlermeldungen (Kanal 2) gehen nicht durch die Pipe.**",
      "Beispiel: `ls /gibtsnicht | wc -l` zählt **0** Zeilen – die Fehlermeldung landet direkt auf dem Bildschirm."
    ] },
    { titel: "Alles zusammen", text: [
      "Die 3 häufigsten IP-Adressen in einem Webserver-Log:",
      "```",
      "cat access.log | cut -d ' ' -f 1 | sort | uniq -c | sort -nr | head -n 3",
      "```",
      "• `cut` holt die erste Spalte (IP) · `sort` legt gleiche nebeneinander · `uniq -c` zählt · `sort -nr` größte zuerst · `head -n 3` die ersten drei"
    ] }
  ],

  t6: [
    { titel: "Was ist LVM?", text: [
      "**LVM (Logical Volume Manager)** schiebt zwischen Festplatte und Dateisystem eine flexible Schicht. Das Dateisystem liegt dann nicht mehr auf einer festen Partition, sondern auf einem Volume, dessen Größe man **im Betrieb ändern** kann.",
      "**Die drei Schichten:**",
      "• **PV (Physical Volume)** – eine Platte oder Partition, geteilt in kleine Stücke (Extents, 4 MiB) · `pvcreate`",
      "• **VG (Volume Group)** – ein **Speicherpool** aus einem oder mehreren PVs · `vgcreate`",
      "• **LV (Logical Volume)** – eine virtuelle Partition aus dem Pool, darauf liegt das Dateisystem · `lvcreate`",
      "**Merke:** Platten werden zu PVs, PVs bilden den Pool (VG), aus dem Pool entstehen LVs, darauf liegt das Dateisystem.",
      "**LVM ist weder RAID noch Backup** – ein normales LV hat keine Kopie der Daten."
    ] },
    { titel: "LVM einrichten", text: [
      "```",
      "sudo pvcreate /dev/sdb",
      "sudo vgcreate vg_data /dev/sdb",
      "sudo lvcreate -L 1G -n lv_web vg_data",
      "sudo mkfs.ext4 /dev/vg_data/lv_web",
      "sudo mount /dev/vg_data/lv_web /srv/web",
      "```",
      "Anzeigen: `pvs`, `vgs`, `lvs` (kurz) bzw. `pvdisplay`, `vgdisplay`, `lvdisplay` (ausführlich).",
      "`-L` = Größe (z. B. 1G) · `-l 100%FREE` = den ganzen freien Platz"
    ] },
    { titel: "Vergrößern im laufenden Betrieb", text: [
      "```",
      "sudo pvcreate /dev/sdc",
      "sudo vgextend vg_data /dev/sdc",
      "sudo lvextend -L +1G /dev/vg_data/lv_web",
      "sudo resize2fs /dev/vg_data/lv_web      (ext4)",
      "sudo xfs_growfs /srv/archiv             (XFS)",
      "```",
      "Ohne den letzten Schritt bleibt das **Dateisystem** klein – `lsblk` zeigt die neue Größe, `df` noch nicht. Abkürzung: `lvextend -r` passt das Dateisystem gleich mit an.",
      "**Merke:** Beim **Wachsen** erst LV, dann Dateisystem. Beim **Schrumpfen** erst Dateisystem, dann LV. (XFS kann gar nicht schrumpfen.)"
    ] },
    { titel: "Snapshots", text: [
      "Ein **Snapshot** friert den Stand eines LV ein. Er arbeitet mit **Copy-on-Write**: Erst wenn sich ein Block im Original ändert, wird der alte Inhalt in den Snapshot kopiert. Er braucht also nur Platz für die Änderungen.",
      "`sudo lvcreate -s -n snap_web -L 500M /dev/vg_data/lv_web`",
      "Läuft der Snapshot voll, wird er ungültig (das Original bleibt heil).",
      "**Merke:** Ein Snapshot schützt vor **Fehlern im Betrieb**, ein Backup vor dem **Verlust der Platte**. Snapshot liegt auf denselben Platten – stirbt die Platte, ist beides weg."
    ] },
    { titel: "Abbauen", text: [
      "Aufgebaut wird von unten nach oben, **abgebaut von oben nach unten**:",
      "`umount` → `lvremove` → `vgremove` → `pvremove`"
    ] },
    { titel: "Cronjobs", text: [
      "**cron** führt Befehle zu festen Zeiten automatisch aus. Jeder Benutzer hat eine eigene Crontab:",
      "• `crontab -e` – bearbeiten · `crontab -l` – anzeigen · `crontab -r` – löschen (**ohne Rückfrage!**)",
      "**Die 5 Zeitfelder – genau können!**",
      "```",
      "30   2    *    *    1    /usr/local/bin/backup.sh",
      "Min  Std  Tag  Mon  Wochentag   Befehl",
      "0-59 0-23 1-31 1-12 0-7 (0 und 7 = Sonntag)",
      "```",
      "• `*` jeder Wert · `,` Liste (`8,12,18`) · `-` Bereich (`1-5` = Mo–Fr) · `/` Schritt (`*/15` = alle 15 Minuten)",
      "• `@reboot` – nach jedem Systemstart",
      "**Beispiele:**",
      "• `0 9 * * 1-5` – Montag bis Freitag um 9:00",
      "• `*/15 * * * *` – alle 15 Minuten",
      "• `0 0 1 * *` – am 1. jedes Monats um Mitternacht",
      "Tipps: absolute Pfade benutzen und die Ausgabe umleiten: `>> /var/log/backup.log 2>&1`. In `/etc/crontab` steht vor dem Befehl noch der **Benutzername**."
    ] },
    { titel: "cron, at und anacron", text: [
      "• **cron** – wiederkehrend, feste Zeit. War der Rechner aus, fällt der Lauf aus. Für Server.",
      "• **at** – **einmalig**: `echo 'befehl' | at now + 2 hours` · `atq` zeigt, `atrm 7` löscht.",
      "• **anacron** – wiederkehrend in **Tagen**, holt Verpasstes nach dem Start nach. Für Laptops. Konfiguration in `/etc/anacrontab`.",
      "**Merke:** cron für feste Termine, at für Einmaliges, anacron für Aufgaben, die nach einer Ausfallzeit nachgeholt werden."
    ] }
  ],

  t7: [
    { titel: "Alles ist eine Datei", text: [
      "Unter Linux wird fast alles wie eine Datei behandelt – Textdokumente, Festplatten, Maus, Prozesse. Programme brauchen deshalb keine Sonderbefehle für jedes Gerät, sondern benutzen immer dasselbe: öffnen, lesen, schreiben, schließen."
    ] },
    { titel: "/proc, /sys und /dev", text: [
      "• **/proc** – **lesen**: Infos über Prozesse, CPU und RAM, z. B. `/proc/cpuinfo`, `/proc/meminfo`, `/proc/[PID]/`",
      "• **/sys** – **steuern**: Schnittstelle zu Treibern, z. B. Helligkeit, Lüfter, LEDs",
      "• **/dev** – **Gerätedateien**: `/dev/sda` (Festplatte), `/dev/null` (das „schwarze Loch“)",
      "/proc und /sys sind **virtuell** – sie belegen keinen Platz auf der Platte, der Kernel erzeugt sie im RAM.",
      "**Merke:** Über /proc schaut man ins System hinein, über /sys greift man ein, über /dev spricht man mit den Geräten.",
      "**Blockgeräte** (SSD, USB-Stick) übertragen Daten in Blöcken. **Zeichengeräte** (Tastatur, Maus) Zeichen für Zeichen."
    ] },
    { titel: "Hardware anzeigen", text: [
      "• `lsblk` – alle Speichermedien mit Partitionen als Baum",
      "• `lsusb` – USB-Geräte mit Hersteller- und Produkt-ID",
      "• `lspci` – interne Geräte am PCI-Bus (Grafikkarte, Netzwerkkarte)",
      "• `lscpu` – Prozessor · `free -h` – Arbeitsspeicher · `dmesg` – Meldungen des Kernels"
    ] },
    { titel: "Einhängen: mount und umount", text: [
      "Linux hat keine Laufwerksbuchstaben. Ein neuer Datenträger bekommt eine Gerätedatei (z. B. `/dev/sdb1`) und wird mit einem leeren Ordner verbunden:",
      "• `sudo mount /dev/sdb1 /mnt/usb` – einhängen",
      "• `sudo umount /mnt/usb` – aushängen",
      "Linux schreibt Änderungen zuerst in einen Zwischenspeicher im RAM. `umount` schreibt alles auf den Stick – **einfach abziehen kann Daten zerstören**."
    ] },
    { titel: "Kernelmodule, udev und D-Bus", text: [
      "• **Kernelmodule** sind Treiber, die bei Bedarf geladen werden: `modprobe modul` lädt (mit Abhängigkeiten), `modprobe -r modul` entfernt, `lsmod` zeigt alle.",
      "• **udev** reagiert, wenn Hardware eingesteckt wird, legt die Gerätedatei in /dev an und kann Aktionen starten. Eigene Regeln in `/etc/udev/rules.d/`. `udevadm monitor` zeigt Ereignisse live, `udevadm info` zeigt Details.",
      "• **D-Bus** vermittelt Nachrichten zwischen Programmen. **System Bus** für das ganze System (z. B. „Akku fast leer“), **Session Bus** nur innerhalb einer Benutzersitzung (z. B. Medientaste an den Musikplayer)."
    ] },
    { titel: "Ein- und Ausgabe umleiten", text: [
      "Jedes Programm hat drei Kanäle: **0 = stdin** (Eingabe), **1 = stdout** (Ausgabe), **2 = stderr** (Fehler).",
      "• `ls > liste.txt` – Ausgabe in Datei, **überschreibt**",
      "• `ls >> liste.txt` – Ausgabe **anhängen**",
      "• `sort < daten.txt` – Eingabe aus einer Datei",
      "• `befehl 2> fehler.log` – nur Fehler in eine Datei",
      "• `befehl > alles.log 2>&1` – **Ausgabe und Fehler in dieselbe Datei**",
      "• `befehl 2> /dev/null` – Fehlermeldungen wegwerfen",
      "• `ls | grep txt` – Pipe: Ausgabe als Eingabe für den nächsten Befehl",
      "• `ls -l | tee out.txt` – auf dem Bildschirm zeigen **und** speichern",
      "**Sehr wichtig:** Bei `> datei 2>&1` heißt `2>&1`: Schicke Kanal 2 dorthin, wo Kanal 1 gerade hinzeigt. Die Reihenfolge zählt – erst `> datei`, dann `2>&1`."
    ] },
    { titel: "Exit-Code", text: [
      "Jedes Programm meldet beim Beenden einen Status. `echo $?` zeigt den Status des letzten Befehls:",
      "• **0** = alles gut",
      "• **1–255** = Fehler (z. B. 1 allgemein, 2 falsche Verwendung, 127 Befehl nicht gefunden)"
    ] }
  ],

  t8: [
    { titel: "Welche Datei liest die Bash wann?", text: [
      "• **Login-Shell** (Anmeldung, SSH, `su -`): liest `/etc/profile`, dann die **erste vorhandene** von `~/.bash_profile`, `~/.bash_login`, `~/.profile`. Beim Abmelden `~/.bash_logout`.",
      "• **Interaktive Non-Login-Shell** (neues Terminalfenster): liest `~/.bashrc`.",
      "• **Skript** (nicht interaktiv): liest nur `$BASH_ENV`, falls gesetzt.",
      "Eine Login-Shell liest `~/.bashrc` nicht von selbst. Deshalb steht in `~/.bash_profile` meistens:",
      "```",
      "if [ -f ~/.bashrc ]; then . ~/.bashrc; fi",
      "```",
      "**Merke:** Eine Login-Shell ist immer interaktiv, aber eine interaktive Shell muss keine Login-Shell sein."
    ] },
    { titel: "Variablen und PATH", text: [
      "• `VAR=\"hallo\"` – Shell-Variable (**ohne Leerzeichen** um das `=`)",
      "• `export VAR` – wird zur **Umgebungsvariable** und an Kindprozesse (z. B. Skripte) weitergegeben",
      "• `echo \"$VAR\"` – ausgeben · `printenv VAR` – aus der Umgebung lesen · `unset VAR` – löschen",
      "**PATH** ist eine Liste von Ordnern, getrennt mit `:`. Die Shell sucht Befehle dort **von links nach rechts**, der erste Treffer gewinnt. `which befehl` zeigt, welcher gefunden wird.",
      "`export PATH=\"$PATH:/neuer/ordner\"` – Ordner anhängen"
    ] },
    { titel: "Prompt und Aliase", text: [
      "**PS1** ist der Prompt vor jedem Befehl, z. B. `PS1=\"\\u@\\h:\\w\\$ \"`:",
      "• `\\u` Benutzer · `\\h` Rechnername · `\\w` ganzer Pfad · `\\W` nur Ordnername · `\\t` Uhrzeit",
      "• PS2 = Fortsetzung bei mehrzeiligen Befehlen · PS3 = Menü bei `select` · PS4 = beim Debuggen mit `bash -x`",
      "**Aliase** sind Abkürzungen:",
      "• `alias ll='ls -l'` – anlegen · `unalias ll` – entfernen · `alias` – alle zeigen",
      "• Gehören in `~/.bashrc`, damit sie dauerhaft gelten.",
      "• **Aliase können keine Argumente verarbeiten** – dafür nimmt man Funktionen."
    ] },
    { titel: "Aufbau eines Skripts", text: [
      "Ein Bash-Skript ist eine Textdatei mit Befehlen, die nacheinander ausgeführt werden (wie eine `.bat` unter Windows).",
      "```",
      "#!/bin/bash",
      "# Zeigt, wie viele Dateien in einem Ordner liegen",
      "ORDNER=\"$1\"",
      "if [ ! -d \"$ORDNER\" ]; then",
      "  echo \"Fehler: $ORDNER ist kein Ordner\"",
      "  exit 2",
      "fi",
      "ANZAHL=$(find \"$ORDNER\" -type f | wc -l)",
      "echo \"Dateien: $ANZAHL\"",
      "exit 0",
      "```",
      "• **Shebang** `#!/bin/bash` – welches Programm das Skript ausführt",
      "• **Kommentare** mit `#`",
      "• **Ausführbar machen:** `chmod +x skript.sh`, starten mit `./skript.sh`",
      "• **Argumente:** `$0` Skriptname · `$1`, `$2` … · `$#` Anzahl · `$@` alle · `$?` Status des letzten Befehls"
    ] },
    { titel: "Exit-Status", text: [
      "• **0** Erfolg · **1** allgemeiner Fehler · **2** falsche Verwendung",
      "• **126** gefunden, aber nicht ausführbar (fehlendes `chmod +x`)",
      "• **127** Befehl nicht gefunden · **130** mit `Strg + C` abgebrochen",
      "Ein Skript gibt mit `exit N` einen Status zurück."
    ] },
    { titel: "Bedingungen", text: [
      "• Dateien: `[ -f datei ]` Datei da · `[ -d ordner ]` Ordner da · `[ -e pfad ]` existiert",
      "• Text: `[ -z \"$A\" ]` leer · `[ \"$A\" = \"$B\" ]` gleich · `!=` ungleich",
      "• Zahlen: `-eq` gleich · `-ne` ungleich · `-lt` kleiner · `-le` kleiner gleich · `-gt` größer · `-ge` größer gleich",
      "• Rechnen: `X=$((A + B))`",
      "• Verknüpfen: `!` nicht · `&&` und · `||` oder",
      "**Wichtig:** In `[ … ]` immer Leerzeichen nach `[` und vor `]`."
    ] },
    { titel: "Verzweigungen und Schleifen", text: [
      "```",
      "if [ \"$N\" -ge 90 ]; then",
      "  echo \"Sehr gut\"",
      "elif [ \"$N\" -ge 50 ]; then",
      "  echo \"Bestanden\"",
      "else",
      "  echo \"Nicht bestanden\"",
      "fi",
      "",
      "for F in *.txt; do echo \"$F\"; done",
      "",
      "I=3",
      "while [ \"$I\" -gt 0 ]; do",
      "  echo \"$I\"",
      "  I=$((I - 1))",
      "done",
      "",
      "case \"$1\" in",
      "  start) echo \"starten\" ;;",
      "  stop)  echo \"stoppen\" ;;",
      "  *)     echo \"Aufruf: $0 start|stop\" ;;",
      "esac",
      "```",
      "• **for** – einmal pro Element · **while** – solange die Bedingung wahr ist · **until** – bis sie wahr wird",
      "• `break` beendet die Schleife · `continue` springt zum nächsten Durchlauf",
      "• **Abschlusswörter:** `if` → `fi` · `do` → `done` · `case` → `esac`",
      "**Ein Schleifen-Beispiel auswendig können!** (Lehrer)"
    ] },
    { titel: "Funktionen", text: [
      "```",
      "gruss() {",
      "  local NAME=\"$1\"",
      "  echo \"Hallo, $NAME!\"",
      "}",
      "gruss Tux",
      "```",
      "• Erst definieren, dann aufrufen – nur mit dem Namen, ohne Klammern",
      "• `$1`, `$@` sind die Argumente der Funktion · `local` = Variable gilt nur in der Funktion",
      "**Alias vs. Funktion vs. Skript:** Alias = starre Abkürzung · Funktion = kann Argumente verarbeiten · Skript = eigene Datei, läuft in einem eigenen Prozess."
    ] },
    { titel: "&& und ||", text: [
      "• `A && B` – B läuft nur, wenn A **geklappt** hat",
      "• `A || B` – B läuft nur, wenn A **fehlgeschlagen** ist",
      "• `A ; B` – B läuft immer",
      "Beispiele: `mkdir -p backup && echo 'Ordner bereit'` · `cd /pfad || exit 1`"
    ] }
  ]
};
