/* auswahl.js – Multiple Choice  [Frage, [richtig, falsch, falsch, falsch], hot]
   Quellen: Handouts & Präsentationen Vortrag 1–8 + OneNote (Lehrer-Fokus)
   hot = 1  →  laut OneNote / Lehrer sicher oder sehr wahrscheinlich im Test
   "Ergänzt" im Text = stand nicht in den Unterlagen, wurde hinzugefügt */

const AUSWAHL = {
  t0: [
    ["Welche Art von Kernel ist Linux?", ["Monolithisch mit ladbaren Modulen", "Reiner Mikrokernel", "Exokernel", "Hybridkernel wie Windows NT ohne Module"], 1],
    ["Wo laufen normale Programme?", ["Im User-Space", "Im Kernel-Space", "Im BIOS", "In /proc"], 1],
    ["Wie spricht ein Programm den Kernel an?", ["Über Systemaufrufe (System Calls)", "Direkt über die Hardware", "Über /etc/fstab", "Über GRUB"], 1],
    ["Was liegt in /var?", ["Variable Daten wie Logdateien", "Konfigurationsdateien", "Der Kernel", "Benutzer-Homes"], 1],
    ["Was liegt in /etc?", ["Konfigurationsdateien", "Temporäre Dateien", "Gerätedateien", "Programme für Benutzer"], 1],
    ["Wer hat den Linux-Kernel 1991 entwickelt?", ["Linus Torvalds", "Richard Stallman", "Ken Thompson", "Bill Gates"], 0]
  ],
  t1: [
    ["Welches Paketformat und welchen Paketmanager nutzt Debian/Ubuntu?", [".deb und apt", ".rpm und dnf", ".rpm und zypper", ".pkg und pacman"], 1],
    ["Welchen Paketmanager nutzt openSUSE?", ["zypper", "apt", "dnf", "pacman"], 1],
    ["Welche Distribution ist auf Penetration Testing spezialisiert?", ["Kali Linux", "Fedora", "RHEL", "Ubuntu"], 1],
    ["Was macht `sudo apt update`?", ["Lädt die Paketlisten neu", "Installiert alle Updates", "Löscht alte Pakete", "Aktualisiert den Kernel"], 1],
    ["Welche Distribution ist kommerziell mit bis zu 10 Jahren Support?", ["Red Hat Enterprise Linux", "Fedora", "Kali Linux", "Debian"], 0],
    ["Welcher Editor arbeitet mit Modi und ist auf fast jedem Server installiert?", ["vim", "nano", "gedit", "VS Code"], 1],
    ["Wie beendest du vim ohne zu speichern?", [":q!", ":wq", "Strg + X", "ESC ESC"], 1],
    ["Welche Fedora-Entsprechung hat `apt install`?", ["dnf install", "zypper in", "rpm -update", "yum-get install"], 0]
  ],
  t2: [
    ["Was ist der erste Prozess, den der Kernel startet?", ["systemd (PID 1)", "GRUB", "init.d (PID 0)", "bash"], 1],
    ["Was macht `systemctl enable cron`?", ["Aktiviert den Autostart beim Booten", "Startet cron sofort", "Stoppt cron", "Zeigt den Status"], 1],
    ["Wie viele primäre Partitionen erlaubt MBR maximal?", ["4", "128", "2", "16"], 1],
    ["Welches Signal sendet `kill` standardmäßig?", ["SIGTERM (15)", "SIGKILL (9)", "SIGINT (2)", "SIGHUP (1)"], 1],
    ["Welches Dateisystem bietet Snapshots und Copy-on-Write?", ["Btrfs", "ext4", "FAT32", "Swap"], 0],
    ["Was zeigt `df -h`?", ["Belegung der Dateisysteme", "Größe eines Ordners", "Laufende Prozesse", "Offene Ports"], 1],
    ["Wie viele Felder hat eine Zeile in /etc/fstab?", ["6", "5", "4", "7"], 1],
    ["Welcher Prozesszustand bedeutet Zombie?", ["Z", "S", "D", "T"], 0],
    ["Welches Target entspricht dem grafischen Modus?", ["graphical.target", "multi-user.target", "rescue.target", "emergency.target"], 1]
  ],
  t3: [
    ["Was bedeutet chmod 754?", ["rwxr-xr--", "rwxr-xr-x", "rw-r--r--", "rwxrw-r--"], 1],
    ["Welche Rechte hat eine neue Datei bei umask 022?", ["644 (rw-r--r--)", "755 (rwxr-xr-x)", "666 (rw-rw-rw-)", "600 (rw-------)"], 1],
    ["Welches Sonderrecht sorgt dafür, dass nur der Ersteller in /tmp löschen darf?", ["Sticky Bit", "SUID", "SGID", "umask"], 1],
    ["Was zeigt `ls -a` zusätzlich an?", ["Versteckte Dateien (mit Punkt)", "Dateigrößen", "Inode-Nummern", "Rechte"], 1],
    ["Was passiert bei `gzip datei.txt`?", ["datei.txt.gz entsteht, Original wird gelöscht", "Original bleibt erhalten", "Ein tar-Archiv entsteht", "Die Datei wird entpackt"], 1],
    ["Welcher Pfad ist absolut?", ["/home/schueler/test.txt", "../test.txt", "./test.txt", "Dokumente/test.txt"], 1],
    ["Was zeigt das s in -rwsr-xr-x?", ["SUID ist gesetzt", "SGID ist gesetzt", "Sticky Bit ist gesetzt", "Die Datei ist ein Socket"], 0]
  ],
  t4: [
    ["Welche UID hat root?", ["0", "1", "1000", "999"], 1],
    ["In welcher Datei stehen die Passwort-Hashes?", ["/etc/shadow", "/etc/passwd", "/etc/group", "/etc/sudoers"], 1],
    ["Was passiert bei `usermod -G gruppe user` ohne -a?", ["Alle Zusatzgruppen werden ersetzt", "Die Gruppe wird angehängt", "Der Benutzer wird gelöscht", "Die primäre Gruppe ändert sich"], 1],
    ["Was macht `userdel -r testuser1`?", ["Löscht Benutzer samt Home", "Löscht nur das Home", "Sperrt den Benutzer", "Entfernt ihn aus allen Gruppen"], 1],
    ["Ab welcher UID beginnen normale Benutzerkonten (Ubuntu)?", ["1000", "500", "100", "0"], 1],
    ["Womit bearbeitet man /etc/sudoers sicher?", ["visudo", "nano /etc/sudoers", "sudoedit -r", "vim -s"], 0]
  ],
  t5: [
    ["Warum findet locate eine neue Datei nicht?", ["Die Datenbank ist nicht aktualisiert", "locate sucht nur in /home", "Die Datei ist versteckt", "locate braucht sudo"], 1],
    ["Was findet `grep \"^Linux\" datei`?", ["Zeilen, die mit Linux beginnen", "Zeilen, die mit Linux enden", "Zeilen ohne Linux", "Nur das Wort Linux"], 1],
    ["Welche grep-Option zeigt Zeilen OHNE das Muster?", ["-v", "-i", "-c", "-w"], 1],
    ["Was geht NICHT durch eine Pipe?", ["stderr (Kanal 2)", "stdout (Kanal 1)", "Text", "Zahlen"], 1],
    ["Welcher Befehl ersetzt Text im Datenstrom?", ["sed", "grep", "cut", "wc"], 1],
    ["Was zeigt `head -n 3 datei`?", ["Die ersten 3 Zeilen", "Die letzten 3 Zeilen", "3 zufällige Zeilen", "Die 3. Zeile"], 1]
  ],
  t6: [
    ["In welcher Reihenfolge baut man LVM auf?", ["PV → VG → LV", "LV → VG → PV", "VG → PV → LV", "PV → LV → VG"], 1],
    ["Was bedeutet der Cron-Eintrag `0 9 * * 1-5`?", ["Mo–Fr um 9:00 Uhr", "Jeden Tag um 9:00", "Am 1.–5. jedes Monats", "Alle 9 Minuten"], 1],
    ["Was bedeutet `*/15 * * * *`?", ["Alle 15 Minuten", "Um 15 Uhr", "Am 15. jedes Monats", "15 Mal pro Minute"], 1],
    ["Welches Tool holt verpasste Jobs nach einem Ausfall nach?", ["anacron", "cron", "at", "systemctl"], 1],
    ["Welches Tool führt einen Befehl einmalig aus?", ["at", "cron", "anacron", "crontab -e"], 1],
    ["Was muss nach `lvextend` bei ext4 noch passieren?", ["resize2fs", "xfs_growfs", "mkfs.ext4", "nichts"], 1],
    ["Welches Feld ist das dritte in einem Cron-Eintrag?", ["Tag im Monat", "Stunde", "Monat", "Wochentag"], 1]
  ],
  t7: [
    ["Welches Verzeichnis dient zum Steuern von Hardware?", ["/sys", "/proc", "/dev", "/etc"], 1],
    ["Was macht `befehl > log 2>&1`?", ["Ausgabe und Fehler in log", "Nur Fehler in log", "Nur Ausgabe in log, Fehler am Bildschirm", "Fehler werden verworfen"], 1],
    ["Was bedeutet Exit-Code 0?", ["Erfolg", "Fehler", "Befehl nicht gefunden", "Abbruch mit Strg+C"], 1],
    ["Was zeigt lspci?", ["Interne Geräte am PCI-Bus", "USB-Geräte", "Partitionen", "Kernelmodule"], 1],
    ["Welcher Befehl lädt ein Kernelmodul inkl. Abhängigkeiten?", ["modprobe", "insmod", "lsmod", "udevadm"], 1],
    ["Welcher Kanal ist stderr?", ["2", "0", "1", "3"], 1]
  ],
  t8: [
    ["Welche Datei liest ein neues Terminalfenster (interaktive Non-Login-Shell)?", ["~/.bashrc", "/etc/profile", "~/.bash_logout", "~/.inputrc"], 1],
    ["Was bedeutet Exit-Status 127?", ["Befehl nicht gefunden", "Nicht ausführbar", "Erfolg", "Abbruch durch Strg+C"], 1],
    ["Was bedeutet Exit-Status 126?", ["Befehl gefunden, aber nicht ausführbar", "Befehl nicht gefunden", "Falsche Syntax", "Erfolg"], 1],
    ["Womit wird ein case-Block abgeschlossen?", ["esac", "fi", "done", "end"], 1],
    ["Welche Schleife läuft, bis die Bedingung wahr wird?", ["until", "while", "for", "select"], 1],
    ["Was enthält $#?", ["Anzahl der Argumente", "Erstes Argument", "Exit-Status", "Skriptname"], 1],
    ["Was kann ein Alias NICHT?", ["Argumente verarbeiten", "Einen Befehl abkürzen", "In ~/.bashrc stehen", "Mit unalias gelöscht werden"], 1],
    ["Was macht `export VAR`?", ["Macht VAR für Kindprozesse sichtbar", "Löscht VAR", "Speichert VAR in einer Datei", "Gibt VAR aus"], 1]
  ]
};
