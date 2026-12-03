// pruefen.js – prüft einen eingetippten Befehl
//
// Ergebnis:
//   "richtig"  – stimmt (auch mit anderer Reihenfolge der Optionen, mit/ohne sudo, mit/ohne "")
//   "fast"     – Befehl und Optionen stimmen, nur die Namen/Werte weichen ab (z. B. anderer Dateiname)
//   "falsch"   – passt nicht
//
// Beispiele:  "ls -al" = "ls -la"   ·   "tar -zcvf a.tar.gz x" = "tar -czvf a.tar.gz x/"
//             "mkdir test" bei Lösung "mkdir projekte" → "fast"

const VERBINDER = ["|", "||", "&&", ";"];

// Schreibweise vereinheitlichen: Anführungszeichen weg, Leerzeichen um | > < usw.
function vereinheitlichen(text) {
  return String(text).trim()
    .replace(/["'“”„‘’´`]/g, "")
    .replace(/\s*(\|\||&&|\|)\s*/g, " $1 ")
    .replace(/\s*;\s*/g, " ; ")
    .replace(/\s*(2>&1|&>>|&>|2>>|2>|>>|>|<)\s*/g, " $1 ")
    .replace(/\s+/g, " ")
    .trim();
}

// Einen Befehl in Teile zerlegen: Befehlsname, Optionen (sortiert), Argumente
function zerlegen(text) {
  const woerter = vereinheitlichen(text).split(" ").filter(Boolean);
  const ganz = [];   // alles zusammen (für "richtig")
  const kern = [];   // nur Befehl + Optionen (für "fast")
  let teil = [];

  const teilFertig = () => {
    if (teil[0] === "sudo") teil = teil.slice(1);
    if (!teil.length) return;
    const befehl = teil[0];
    const optionen = new Set();
    const argumente = [];
    for (const wort of teil.slice(1)) {
      if (befehl !== "find" && /^-[A-Za-z]+$/.test(wort)) {
        for (const buchstabe of wort.slice(1)) optionen.add(buchstabe); // -la → l, a
      } else if (/^--[\w-]+$/.test(wort)) {
        optionen.add(wort);
      } else {
        argumente.push(wort.length > 1 ? wort.replace(/\/$/, "") : wort); // ordner/ = ordner
      }
    }
    const opt = [...optionen].sort().join(",");
    ganz.push([befehl, opt, ...argumente].join(" "));
    kern.push(befehl + " " + opt);
    teil = [];
  };

  for (const wort of woerter) {
    if (VERBINDER.includes(wort)) { teilFertig(); ganz.push(wort); kern.push(wort); }
    else teil.push(wort);
  }
  teilFertig();
  return { ganz: ganz.join(" ¦ "), kern: kern.join(" ¦ ") };
}

// Tastenkürzel wie "Strg + O" ohne Rücksicht auf Leerzeichen und Groß/klein vergleichen
function gleichesKuerzel(a, b) {
  const einfach = (s) => s.toLowerCase().replace(/ctrl/g, "strg").replace(/\s/g, "");
  return /strg|esc/i.test(a) && einfach(a) === einfach(b);
}

function antwortPruefen(eingabe, loesungen) {
  if (!eingabe.trim()) return "falsch";
  const e = zerlegen(eingabe);
  for (const l of loesungen) {
    if (zerlegen(l).ganz === e.ganz || gleichesKuerzel(l, eingabe)) return "richtig";
  }
  for (const l of loesungen) {
    const kern = zerlegen(l).kern;
    if (kern === e.kern && /^[a-z]/i.test(kern)) return "fast";
  }
  return "falsch";
}
