/* Linux Lernen – App-Logik (Vanilla JS, keine Abhängigkeiten) */
(() => {
  "use strict";

  /* ---------- Helpers ---------- */
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const hash = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const topicById = Object.fromEntries(TOPICS.map((t) => [t.id, t]));

  // Inline-Format: `code`, **fett**, ```block```, Zeilenumbrüche
  function fmt(s) {
    const parts = String(s).split("```");
    return parts.map((p, i) => {
      if (i % 2 === 1) return "<pre><code>" + esc(p.replace(/^\n/, "").replace(/\n$/, "")) + "</code></pre>";
      return esc(p)
        .replace(/`([^`]+)`/g, "<code>$1</code>")
        .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
        .replace(/\n/g, "<br>");
    }).join("");
  }

  /* ---------- Storage ---------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* privat / voll */ } }
  };
  let progress = store.get("lx.progress", {});
  const settings = Object.assign({ cmdDate: "2026-12-10", theoryDate: "2026-12-17",
    cmd: { mode: "type", topics: [], hot: false, n: 20 },
    theory: { mode: "flash", topics: [], hot: false, n: 20 } }, store.get("lx.settings", {}));
  const saveProgress = () => store.set("lx.progress", progress);
  const saveSettings = () => store.set("lx.settings", settings);

  /* ---------- Items ---------- */
  const ITEMS = [];
  for (const t of TOPICS) {
    (CMD[t.id] || []).forEach((r) => ITEMS.push({ id: "c" + hash(r[0]), kind: "cmd", t: t.id, q: r[0], a: [].concat(r[1]), x: r[2] || "", hot: !!r[3] }));
    (THEORY[t.id] || []).forEach((r) => ITEMS.push({ id: "t" + hash(r[0]), kind: "theory", t: t.id, q: r[0], ans: r[1], hot: !!r[2] }));
    (MC[t.id] || []).forEach((r) => ITEMS.push({ id: "m" + hash(r[0]), kind: "mc", t: t.id, q: r[0], opts: r[1], hot: !!r[2] }));
  }
  const byKind = (k) => ITEMS.filter((i) => i.kind === k);
  const P = (id) => progress[id] || { b: 0, ok: 0, bad: 0 };
  const mastered = (it) => P(it.id).b >= 2;

  function grade(it, result) {
    const p = Object.assign({ b: 0, ok: 0, bad: 0 }, progress[it.id]);
    if (result === "ok") { p.b = Math.min(p.b + 1, 5); p.ok++; }
    else if (result === "bad") { p.b = 0; p.bad++; }
    else if (result === "near") { p.b = Math.max(p.b, 1); }
    p.seen = Date.now();
    progress[it.id] = p;
    saveProgress();
  }

  /* ---------- Antwort-Prüfung ---------- */
  const OPS = new Set(["|", "||", "&&", ";"]);
  function prep(s) {
    return String(s).trim()
      .replace(/[“”„]/g, '"').replace(/[‘’´`]/g, "'")
      .replace(/["']/g, "")
      .replace(/\s*(\|\||&&|\|)\s*/g, " $1 ")
      .replace(/\s*;\s*/g, " ; ")
      .replace(/\s*(2>&1|&>>|&>|2>>|2>|>>|>|<)\s*/g, " $1 ")
      .replace(/\s+/g, " ").trim();
  }
  function analyse(s) {
    const toks = prep(s).split(" ").filter(Boolean);
    const segs = []; let cur = [];
    for (const t of toks) { if (OPS.has(t)) { segs.push(cur); segs.push([t]); cur = []; } else cur.push(t); }
    segs.push(cur);
    const full = [], key = [];
    for (const seg of segs) {
      if (seg.length === 1 && OPS.has(seg[0])) { full.push(seg[0]); key.push(seg[0]); continue; }
      let s2 = seg.slice();
      if (s2[0] === "sudo") s2 = s2.slice(1);
      if (!s2.length) continue;
      const cmd = s2[0], flags = new Set(), args = [];
      for (const t of s2.slice(1)) {
        if (cmd !== "find" && /^-[A-Za-z]+$/.test(t)) [...t.slice(1)].forEach((c) => flags.add(c));
        else if (/^--[\w-]+$/.test(t)) flags.add(t);
        else args.push(t.length > 1 ? t.replace(/\/$/, "") : t);
      }
      const f = [...flags].sort().join(",");
      full.push([cmd, f, ...args].join(" "));
      key.push(cmd + " " + f);
    }
    return { full: full.join(" ¦ "), key: key.join(" ¦ ") };
  }
  const loose = (s) => String(s).toLowerCase().replace(/ctrl/g, "strg").replace(/[\s"']/g, "");
  function check(input, answers) {
    if (!input.trim()) return "bad";
    const a = analyse(input);
    for (const ans of answers) if (analyse(ans).full === a.full) return "ok";
    // Tastenkürzel (Strg + O, ESC …) ohne Rücksicht auf Groß/klein und Leerzeichen
    for (const ans of answers) if (/strg|esc/i.test(ans) && loose(ans) === loose(input)) return "ok";
    // "Fast": gleicher Befehl + gleiche Optionen, aber andere Argumente (nur bei echten Befehlsnamen)
    for (const ans of answers) { const k = analyse(ans).key; if (k === a.key && /^[a-z]/i.test(k)) return "near"; }
    return "bad";
  }

  /* ---------- Auswahl ---------- */
  function pick(pool, n) {
    const scored = pool.map((it) => { const p = P(it.id); return { it, s: p.b + (p.seen ? 0 : -0.5) + Math.random() * 1.6 - (it.hot ? 0.3 : 0) }; });
    scored.sort((x, y) => x.s - y.s);
    return shuffle(scored.slice(0, n === "all" ? scored.length : n).map((x) => x.it));
  }
  function weightedPick(pool, n) {
    const bag = pool.map((it) => ({ it, w: (it.hot ? 2 : 1) * (P(it.id).b >= 3 ? 0.6 : 1) }));
    const out = [];
    while (out.length < n && bag.length) {
      const total = bag.reduce((s, x) => s + x.w, 0); let r = Math.random() * total, i = 0;
      while (r > bag[i].w) { r -= bag[i].w; i++; }
      out.push(bag.splice(i, 1)[0].it);
    }
    return out;
  }
  const filterPool = (kinds, cfg) => ITEMS.filter((it) => kinds.includes(it.kind) && (!cfg.topics.length || cfg.topics.includes(it.t)) && (!cfg.hot || it.hot));
  const mistakes = () => ITEMS.filter((it) => { const p = P(it.id); return p.bad > 0 && p.b < 2; });

  /* ---------- Datum ---------- */
  const fmtDate = (iso) => new Date(iso + "T12:00:00").toLocaleDateString("de-DE", { weekday: "long", day: "numeric", month: "long" });
  const daysUntil = (iso) => { const t = new Date(); t.setHours(0, 0, 0, 0); return Math.round((new Date(iso + "T00:00:00") - t) / 86400000); };
  function countdownHTML(iso) {
    const d = daysUntil(iso);
    if (d > 1) return `${d} <small>Tage</small>`;
    if (d === 1) return `Morgen`;
    if (d === 0) return `Heute`;
    return `<small>vorbei</small>`;
  }

  /* ---------- UI-Bausteine ---------- */
  const chev = `<svg class="chev" width="8" height="14" viewBox="0 0 8 14" aria-hidden="true"><path d="M1 1l6 6-6 6" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  function ring(pct, cls = "") {
    const r = 27, c = 2 * Math.PI * r;
    return `<svg class="ring ${cls}" viewBox="0 0 64 64" role="img" aria-label="${pct} Prozent"><circle class="track" cx="32" cy="32" r="${r}"/><circle class="val" cx="32" cy="32" r="${r}" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - pct / 100)}"/><text x="32" y="33">${pct}%</text></svg>`;
  }
  const pct = (arr) => arr.length ? Math.round((arr.filter(mastered).length / arr.length) * 100) : 0;
  const topicPill = (it) => `<span>${esc(topicById[it.t].icon)} ${esc(topicById[it.t].short)}</span>${it.hot ? `<span class="hot-tag">★ Lehrer-Fokus</span>` : ""}`;

  /* ---------- Routing ---------- */
  let tab = "home", refTopic = null, refQuery = "";
  const view = $("#view");
  function go(t, opts = {}) {
    tab = t;
    if (t !== "ref") refTopic = null;
    if (opts.topic) refTopic = opts.topic;
    $$(".tab").forEach((b) => b.classList.toggle("active", b.dataset.tab === t));
    render();
    window.scrollTo(0, 0);
  }
  $$(".tab").forEach((b) => b.addEventListener("click", () => go(b.dataset.tab)));

  function render() {
    if (tab === "home") renderHome();
    else if (tab === "cmd") renderPractice("cmd");
    else if (tab === "theory") renderPractice("theory");
    else renderRef();
  }

  /* ---------- Start ---------- */
  function renderHome() {
    const cmds = byKind("cmd"), th = ITEMS.filter((i) => i.kind !== "cmd"), mis = mistakes();
    const hour = new Date().getHours();
    const hi = hour < 11 ? "Guten Morgen" : hour < 18 ? "Hallo" : "Guten Abend";
    view.innerHTML = `
      <h1 class="large-title">${hi} 👋</h1>
      <p class="subtitle">Deine Linux-Prüfungsvorbereitung – aus deinen Unterlagen.</p>

      <div class="grid grid-2">
        <div class="card countdown blue">
          <span class="kicker">Befehlstest</span>
          <span class="big">${countdownHTML(settings.cmdDate)}</span>
          <span class="when">${esc(fmtDate(settings.cmdDate))}</span>
        </div>
        <div class="card countdown purple">
          <span class="kicker">Theorietest</span>
          <span class="big">${countdownHTML(settings.theoryDate)}</span>
          <span class="when">${esc(fmtDate(settings.theoryDate))}</span>
        </div>
      </div>

      <div class="grid grid-2 stack-sm" style="margin-top:12px">
        <div class="card progress-row">${ring(pct(cmds))}<div><h3>Befehle</h3><p>${cmds.filter(mastered).length} von ${cmds.length} sitzen</p></div></div>
        <div class="card progress-row">${ring(pct(th), "green")}<div><h3>Theorie</h3><p>${th.filter(mastered).length} von ${th.length} sitzen</p></div></div>
      </div>

      <h2 class="section-title">Schnellstart</h2>
      <div class="list">
        <button class="row" data-act="exam"><span class="ico blue">⌘</span><span class="txt"><b>Probetest Befehle</b><span>25 Aufgaben wie im Test – Befehl eintippen</span></span>${chev}</button>
        <button class="row" data-act="hot"><span class="ico orange">★</span><span class="txt"><b>Lehrer-Fokus</b><span>Was laut OneNote sicher kommt</span></span><span class="badge">${ITEMS.filter((i) => i.hot && i.kind === "cmd").length}</span>${chev}</button>
        <button class="row" data-act="mistakes" ${mis.length ? "" : "disabled"}><span class="ico red">↺</span><span class="txt"><b>Fehler wiederholen</b><span>${mis.length ? "Karten, die noch nicht sitzen" : "Noch keine Fehler – super!"}</span></span><span class="badge">${mis.length || ""}</span>${chev}</button>
        <button class="row" data-act="theory"><span class="ico purple">✎</span><span class="txt"><b>Theorie-Karteikarten</b><span>Offene Fragen wie „Wie ist der Kernel aufgebaut?“</span></span>${chev}</button>
        <button class="row" data-act="mc"><span class="ico teal">✓</span><span class="txt"><b>Multiple Choice</b><span>Schnelles Wissens-Quiz</span></span>${chev}</button>
      </div>

      <h2 class="section-title">Themen</h2>
      <div class="list">
        ${TOPICS.map((t) => {
          const its = ITEMS.filter((i) => i.t === t.id);
          return `<button class="row" data-topic="${t.id}"><span class="ico gray" style="background:var(--fill);font-size:20px">${t.icon}</span><span class="txt"><b>${esc(t.title)}</b><span>${its.filter(mastered).length}/${its.length} sitzen · ${its.filter((i) => i.hot).length} ★</span></span>${chev}</button>`;
        }).join("")}
      </div>

      <p class="caption">Einstellungen</p>
      <div class="list">
        <label class="toggle"><span>Datum Befehlstest</span><input type="date" id="d1" value="${settings.cmdDate}"></label>
        <label class="toggle" style="border-top:1px solid var(--sep)"><span>Datum Theorietest</span><input type="date" id="d2" value="${settings.theoryDate}"></label>
        <button class="row no-icon" id="reset" style="color:var(--red);border-top:1px solid var(--sep)">Lernfortschritt zurücksetzen</button>
      </div>
      <p class="footer-note">★ = laut OneNote/Lehrer sicher oder sehr wahrscheinlich im Test.<br>Fortschritt wird nur auf diesem Gerät gespeichert.</p>
    `;
    $$("[data-act]", view).forEach((b) => b.addEventListener("click", () => {
      const a = b.dataset.act;
      if (a === "exam") startSession(weightedPick(byKind("cmd"), 25), { mode: "type", title: "Probetest", exam: true });
      if (a === "hot") startSession(pick(ITEMS.filter((i) => i.hot && i.kind === "cmd"), 20), { mode: "type", title: "Lehrer-Fokus" });
      if (a === "mistakes") startSession(shuffle(mistakes()).slice(0, 30), { mode: "type", title: "Fehler wiederholen" });
      if (a === "theory") startSession(pick(byKind("theory"), 15), { mode: "flash", title: "Theorie" });
      if (a === "mc") startSession(pick(byKind("mc"), 15), { mode: "mc", title: "Multiple Choice" });
    }));
    $$("[data-topic]", view).forEach((b) => b.addEventListener("click", () => go("ref", { topic: b.dataset.topic })));
    $("#d1").addEventListener("change", (e) => { if (e.target.value) { settings.cmdDate = e.target.value; saveSettings(); renderHome(); } });
    $("#d2").addEventListener("change", (e) => { if (e.target.value) { settings.theoryDate = e.target.value; saveSettings(); renderHome(); } });
    $("#reset").addEventListener("click", () => { if (confirm("Gesamten Lernfortschritt wirklich löschen?")) { progress = {}; saveProgress(); renderHome(); } });
  }

  /* ---------- Üben (Befehle / Theorie) ---------- */
  function renderPractice(which) {
    const cfg = settings[which];
    const isCmd = which === "cmd";
    const modes = isCmd
      ? [["type", "Eintippen"], ["flash", "Karteikarte"], ["reverse", "Umgekehrt"]]
      : [["flash", "Karteikarte"], ["mc", "Multiple Choice"], ["mix", "Gemischt"]];
    const kinds = isCmd ? ["cmd"] : cfg.mode === "flash" ? ["theory"] : cfg.mode === "mc" ? ["mc"] : ["theory", "mc"];
    const pool = filterPool(kinds, cfg);
    const desc = {
      type: "Du liest die Aufgabe und tippst den Befehl – genau wie im Test.",
      flash: isCmd ? "Aufgabe lesen, Befehl im Kopf sagen, umdrehen, ehrlich bewerten." : "Frage lesen, Antwort formulieren (gern aufschreiben), dann vergleichen.",
      reverse: "Du siehst den Befehl und erklärst, was er macht.",
      mc: "Vier Antworten, eine stimmt.",
      mix: "Karteikarten und Multiple Choice gemischt."
    }[cfg.mode];
    const date = isCmd ? settings.cmdDate : settings.theoryDate;

    view.innerHTML = `
      <h1 class="large-title">${isCmd ? "Befehle" : "Theorie"}</h1>
      <p class="subtitle">${isCmd ? "Befehlstest" : "Theorietest"} · ${esc(fmtDate(date))}</p>

      <div class="segmented" role="tablist">${modes.map(([k, l]) => `<button role="tab" data-mode="${k}" class="${cfg.mode === k ? "on" : ""}" aria-selected="${cfg.mode === k}">${l}</button>`).join("")}</div>
      <p class="muted small" style="margin:10px 4px 0">${desc}</p>

      <p class="caption">Themen</p>
      <div class="chips">
        <button class="chip ${cfg.topics.length ? "" : "on"}" data-t="all">Alle</button>
        ${TOPICS.map((t) => {
          const n = ITEMS.filter((i) => kinds.includes(i.kind) && i.t === t.id && (!cfg.hot || i.hot)).length;
          return n ? `<button class="chip ${cfg.topics.includes(t.id) ? "on" : ""}" data-t="${t.id}">${t.icon} ${esc(t.short)} <span class="n">${n}</span></button>` : "";
        }).join("")}
      </div>

      <p class="caption">Optionen</p>
      <div class="list">
        <label class="toggle"><span><span class="star">★</span> Nur Lehrer-Fokus</span><span class="switch"><input type="checkbox" id="hot" ${cfg.hot ? "checked" : ""}><span class="sl"></span></span></label>
        <div class="toggle" style="border-top:1px solid var(--sep)"><span>Anzahl</span>
          <div class="segmented" style="width:210px">${[10, 20, 40, "all"].map((n) => `<button data-n="${n}" class="${String(cfg.n) === String(n) ? "on" : ""}">${n === "all" ? "Alle" : n}</button>`).join("")}</div>
        </div>
      </div>

      <div style="margin-top:22px">
        <button class="btn btn-primary btn-block" id="start" ${pool.length ? "" : "disabled"}>Los geht's · ${cfg.n === "all" ? pool.length : Math.min(cfg.n, pool.length)} Karten</button>
        <p class="muted small" style="text-align:center;margin-top:10px">${pool.filter(mastered).length} von ${pool.length} Karten in dieser Auswahl sitzen schon.</p>
      </div>

      <h2 class="section-title">Fortschritt pro Thema</h2>
      <div class="list">
        ${TOPICS.map((t) => {
          const its = ITEMS.filter((i) => kinds.includes(i.kind) && i.t === t.id);
          if (!its.length) return "";
          const p = pct(its);
          return `<div class="row no-icon"><span class="txt"><b>${t.icon} ${esc(t.short)}</b><span class="bar" style="display:block;margin-top:6px;height:5px"><i style="width:${p}%"></i></span></span><span class="badge">${p}%</span></div>`;
        }).join("")}
      </div>
    `;
    $$("[data-mode]", view).forEach((b) => b.addEventListener("click", () => { cfg.mode = b.dataset.mode; saveSettings(); renderPractice(which); }));
    $$("[data-t]", view).forEach((b) => b.addEventListener("click", () => {
      const t = b.dataset.t;
      if (t === "all") cfg.topics = [];
      else cfg.topics = cfg.topics.includes(t) ? cfg.topics.filter((x) => x !== t) : [...cfg.topics, t];
      saveSettings(); renderPractice(which);
    }));
    $("#hot").addEventListener("change", (e) => { cfg.hot = e.target.checked; saveSettings(); renderPractice(which); });
    $$("[data-n]", view).forEach((b) => b.addEventListener("click", () => { cfg.n = b.dataset.n === "all" ? "all" : +b.dataset.n; saveSettings(); renderPractice(which); }));
    $("#start").addEventListener("click", () => startSession(pick(pool, cfg.n), { mode: cfg.mode, title: isCmd ? "Befehle" : "Theorie" }));
  }

  /* ---------- Nachschlagen ---------- */
  function renderRef() {
    const searchBar = `<div class="search"><label class="search-field"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 3a7 7 0 0 1 5.6 11.2l5.1 5.1-1.4 1.4-5.1-5.1A7 7 0 1 1 10 3zm0 2a5 5 0 1 0 0 10 5 5 0 0 0 0-10z"/></svg><input id="q" type="search" placeholder="Befehl oder Begriff suchen" value="${esc(refQuery)}" autocomplete="off" autocapitalize="off" spellcheck="false"></label></div>`;

    if (refTopic) {
      const t = topicById[refTopic];
      const cmds = ITEMS.filter((i) => i.t === t.id && i.kind === "cmd");
      const th = ITEMS.filter((i) => i.t === t.id && i.kind === "theory");
      view.innerHTML = `
        <button class="back-btn" id="back"><svg viewBox="0 0 24 24"><path d="M15.4 4.6 8 12l7.4 7.4-1.4 1.4L5.2 12 14 3.2z"/></svg>Nachschlagen</button>
        <h1 class="large-title">${t.icon} ${esc(t.title)}</h1>
        <div class="grid grid-2" style="margin:16px 0 0">
          <button class="btn btn-primary" id="tcmd">Befehle üben</button>
          <button class="btn btn-secondary" id="tth">Theorie üben</button>
        </div>
        <p class="caption">Merksätze</p>
        <div class="list"><ul class="notes-list">${t.notes.map((n) => `<li>${fmt(n)}</li>`).join("")}</ul></div>
        <p class="caption">Befehle (${cmds.length})</p>
        <div class="list">${cmds.map(refCmd).join("")}</div>
        <p class="caption">Theoriefragen (${th.length})</p>
        <div class="list">${th.map(refQA).join("")}</div>
      `;
      $("#back").addEventListener("click", () => { refTopic = null; renderRef(); window.scrollTo(0, 0); });
      $("#tcmd").addEventListener("click", () => startSession(pick(cmds, 20), { mode: "type", title: t.short }));
      $("#tth").addEventListener("click", () => startSession(pick(th, 15), { mode: "flash", title: t.short }));
      return;
    }

    view.innerHTML = `${searchBar}<div id="refbody"></div>`;
    const body = $("#refbody");
    const draw = () => {
      const q = refQuery.trim().toLowerCase();
      if (!q) {
        body.innerHTML = `
          <h1 class="large-title" style="margin-top:6px">Nachschlagen</h1>
          <p class="subtitle">Lernzettel, alle Befehle und Musterantworten pro Thema.</p>
          <div class="list">${TOPICS.map((t) => `<button class="row" data-topic="${t.id}"><span class="ico" style="background:var(--fill);font-size:20px">${t.icon}</span><span class="txt"><b>${esc(t.title)}</b><span>${ITEMS.filter((i) => i.t === t.id && i.kind === "cmd").length} Befehle · ${ITEMS.filter((i) => i.t === t.id && i.kind === "theory").length} Fragen</span></span>${chev}</button>`).join("")}</div>`;
        $$("[data-topic]", body).forEach((b) => b.addEventListener("click", () => { refTopic = b.dataset.topic; renderRef(); window.scrollTo(0, 0); }));
        return;
      }
      const hit = (s) => String(s).toLowerCase().includes(q);
      const cm = ITEMS.filter((i) => i.kind === "cmd" && (hit(i.q) || i.a.some(hit) || hit(i.x)));
      const th = ITEMS.filter((i) => i.kind === "theory" && (hit(i.q) || hit(i.ans)));
      body.innerHTML = (cm.length || th.length) ? `
        ${cm.length ? `<p class="caption">Befehle (${cm.length})</p><div class="list">${cm.slice(0, 80).map(refCmd).join("")}</div>` : ""}
        ${th.length ? `<p class="caption">Theorie (${th.length})</p><div class="list">${th.slice(0, 40).map(refQA).join("")}</div>` : ""}`
        : `<div class="empty">Nichts gefunden für „${esc(refQuery)}“.</div>`;
    };
    draw();
    $("#q").addEventListener("input", (e) => { refQuery = e.target.value; draw(); });
  }
  const refCmd = (i) => `<div class="ref-item"><div class="q">${i.hot ? '<span class="star">★</span> ' : ""}${esc(i.q)}</div><div class="a">${esc(i.a[0])}${i.a.length > 1 ? ` <span class="alt">· ${i.a.slice(1).map(esc).join(" · ")}</span>` : ""}</div>${i.x ? `<div class="x">${esc(i.x)}</div>` : ""}</div>`;
  const refQA = (i) => `<details class="qa"><summary>${i.hot ? '<span class="star">★</span>' : ""}<span>${esc(i.q)}</span></summary><div class="body">${fmt(i.ans)}</div></details>`;

  /* ---------- Session ---------- */
  const sessionEl = $("#session");
  let S = null;

  function startSession(items, opts) {
    if (!items.length) return;
    S = { items, i: 0, res: [], opts, state: "ask" };
    sessionEl.hidden = false;
    document.body.style.overflow = "hidden";
    drawCard();
  }
  function endSession() {
    S = null;
    sessionEl.hidden = true;
    sessionEl.innerHTML = "";
    document.body.style.overflow = "";
    render();
  }
  function head() {
    const n = S.items.length, done = S.i;
    return `<div class="s-head"><button class="close" id="close" aria-label="Beenden"><svg viewBox="0 0 14 14"><path d="M2 2l10 10M12 2 2 12"/></svg></button><div class="bar"><i style="width:${(done / n) * 100}%"></i></div><span class="s-count">${Math.min(done + 1, n)}/${n}</span></div>`;
  }
  function modeFor(it) {
    const m = S.opts.mode;
    if (it.kind === "mc") return "mc";
    if (it.kind === "theory") return "theory";
    if (m === "flash" || m === "reverse") return m;
    return "type";
  }

  function drawCard() {
    if (S.i >= S.items.length) return drawResult();
    const it = S.items[S.i];
    const m = modeFor(it);
    S.state = "ask";
    let html = `<div class="session-inner">${head()}`;
    const meta = `<div class="qmeta">${topicPill(it)}</div>`;

    if (m === "type") {
      html += `<div class="qcard">${meta}<p class="qtext">${fmt(it.q)}</p></div>
        <form id="f" autocomplete="off"><label class="term" id="term"><span class="ps">$</span><input id="in" type="text" placeholder="Befehl eingeben" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="go" aria-label="Deine Antwort"></label></form>
        <div id="fb"></div>
        <div class="s-actions two" id="acts"><button class="btn btn-secondary" id="skip">Weiß nicht</button><button class="btn btn-primary" id="chk">Prüfen</button></div>`;
    } else if (m === "flash" || m === "reverse") {
      const front = m === "flash"
        ? `${meta}<p class="qtext">${fmt(it.q)}</p><p class="hint">Tippen zum Umdrehen</p>`
        : `${meta}<p class="muted small" style="margin:0 0 8px">Was macht dieser Befehl?</p><div class="bigcmd">${esc(it.a[0])}</div><p class="hint">Tippen zum Umdrehen</p>`;
      const back = m === "flash"
        ? `<div class="bigcmd">${esc(it.a[0])}</div>${it.a.length > 1 ? `<p class="muted small mono" style="margin:8px 0 0">auch: ${it.a.slice(1).map(esc).join(" · ")}</p>` : ""}${it.x ? `<p class="muted" style="margin:14px 0 0;font-size:15px">${esc(it.x)}</p>` : ""}`
        : `<p class="qtext" style="font-size:20px">${fmt(it.q)}</p>${it.x ? `<p class="muted" style="margin:14px 0 0;font-size:15px">${esc(it.x)}</p>` : ""}`;
      html += `<div class="flip" id="flip" role="button" tabindex="0" aria-label="Karte umdrehen"><div class="flip-in"><div class="face">${front}</div><div class="face back">${back}</div></div></div>
        <div class="s-actions" id="acts"><button class="btn btn-primary" id="turn">Umdrehen</button></div>`;
    } else if (m === "theory") {
      html += `<div class="qcard">${meta}<p class="qtext">${fmt(it.q)}</p></div>
        <textarea class="notes" id="notes" placeholder="Deine Antwort (optional) – hilft beim Merken"></textarea>
        <div id="ans"></div>
        <div class="s-actions" id="acts"><button class="btn btn-primary" id="show">Antwort zeigen</button></div>`;
    } else if (m === "mc") {
      const opts = shuffle(it.opts.map((o, k) => ({ o, right: k === 0 })));
      S.mcOpts = opts;
      html += `<div class="qcard">${meta}<p class="qtext">${fmt(it.q)}</p></div>
        <div class="options">${opts.map((o, k) => `<button class="opt" data-k="${k}"><span class="k">${"ABCD"[k]}</span><span>${fmt(o.o)}</span></button>`).join("")}</div>
        <div id="fb"></div>
        <div class="s-actions" id="acts"></div>`;
    }
    html += `</div>`;
    sessionEl.innerHTML = html;
    sessionEl.scrollTop = 0;
    $("#close").addEventListener("click", () => { if (S.i === 0 || confirm("Übung beenden? Bisherige Antworten bleiben gespeichert.")) endSession(); });

    if (m === "type") {
      const inp = $("#in");
      setTimeout(() => inp.focus(), 60);
      $("#f").addEventListener("submit", (e) => { e.preventDefault(); if (S.state === "ask") doCheck(it, inp.value); else next(); });
      $("#chk").addEventListener("click", () => doCheck(it, inp.value));
      $("#skip").addEventListener("click", () => doCheck(it, ""));
    } else if (m === "flash" || m === "reverse") {
      const flip = $("#flip");
      const turn = () => {
        if (flip.classList.contains("on")) return;
        flip.classList.add("on");
        $("#acts").className = "s-actions two";
        $("#acts").innerHTML = `<button class="btn btn-red" id="r-bad">Nochmal</button><button class="btn btn-green" id="r-ok">Gewusst</button>`;
        $("#r-bad").addEventListener("click", () => record(it, "bad"));
        $("#r-ok").addEventListener("click", () => record(it, "ok"));
      };
      flip.addEventListener("click", turn);
      flip.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); turn(); } });
      $("#turn").addEventListener("click", turn);
    } else if (m === "theory") {
      $("#show").addEventListener("click", () => {
        $("#ans").innerHTML = `<div class="feedback neutral"><div class="answer-box" style="margin:0"><div class="label">Musterantwort</div>${fmt(it.ans)}</div></div>`;
        $("#acts").className = "s-actions three";
        $("#acts").innerHTML = `<button class="btn btn-red col" id="r-bad">Nochmal<small>kaum gewusst</small></button><button class="btn btn-orange col" id="r-near">Teilweise<small>Lücken</small></button><button class="btn btn-green col" id="r-ok">Gewusst<small>sitzt</small></button>`;
        $("#r-bad").addEventListener("click", () => record(it, "bad"));
        $("#r-near").addEventListener("click", () => record(it, "near"));
        $("#r-ok").addEventListener("click", () => record(it, "ok"));
        $("#ans").scrollIntoView({ behavior: "smooth", block: "start" });
      });
    } else if (m === "mc") {
      $$(".opt").forEach((b) => b.addEventListener("click", () => {
        if (S.state !== "ask") return;
        S.state = "done";
        const k = +b.dataset.k, ok = S.mcOpts[k].right;
        $$(".opt").forEach((x, j) => { x.disabled = true; if (S.mcOpts[j].right) x.classList.add("right"); });
        if (!ok) b.classList.add("wrong");
        grade(it, ok ? "ok" : "bad");
        S.res.push({ it, r: ok ? "ok" : "bad" });
        $("#fb").innerHTML = `<div class="feedback ${ok ? "ok" : "bad"}"><div class="fh">${ok ? "✓ Richtig" : "✗ Leider falsch"}</div></div>`;
        $("#acts").innerHTML = `<button class="btn btn-primary btn-block" id="nx">Weiter</button>`;
        $("#nx").addEventListener("click", next);
        $("#nx").focus();
      }));
    }
  }

  function doCheck(it, val) {
    if (S.state !== "ask") return;
    S.state = "checked";
    const r = check(val, it.a);
    const term = $("#term"), inp = $("#in");
    inp.readOnly = true;
    term.classList.add(r === "ok" ? "ok" : r === "near" ? "near" : "bad");
    const sol = `<div class="sol"><div>${esc(it.a[0])}</div>${it.a.length > 1 ? `<div>auch richtig: ${it.a.slice(1).map(esc).join(" · ")}</div>` : ""}</div>`;
    const ex = it.x ? `<div class="ex">${esc(it.x)}</div>` : "";
    const fb = $("#fb"), acts = $("#acts");
    if (r === "ok") {
      fb.innerHTML = `<div class="feedback ok"><div class="fh">✓ Richtig</div>${it.a[0] !== val.trim() ? sol : ""}${ex}</div>`;
      acts.className = "s-actions"; acts.innerHTML = `<button class="btn btn-primary btn-block" id="nx">Weiter</button>`;
      finalize(it, "ok");
    } else if (r === "near") {
      fb.innerHTML = `<div class="feedback near"><div class="fh">≈ Fast – der Befehl stimmt, Details weichen ab</div>${sol}${ex}</div>`;
      acts.className = "s-actions two"; acts.innerHTML = `<button class="btn btn-red" id="as-bad">Zählt als falsch</button><button class="btn btn-green" id="as-ok">Zählt als richtig</button>`;
      $("#as-bad").addEventListener("click", () => { finalize(it, "bad"); next(); });
      $("#as-ok").addEventListener("click", () => { finalize(it, "ok"); next(); });
      S.pending = true;
    } else {
      fb.innerHTML = `<div class="feedback bad"><div class="fh">${val.trim() ? "✗ Nicht ganz" : "Lösung"}</div>${sol}${ex}</div>`;
      acts.className = "s-actions two"; acts.innerHTML = `<button class="btn btn-secondary" id="override" ${val.trim() ? "" : "disabled"}>Ich hatte recht</button><button class="btn btn-primary" id="nx">Weiter</button>`;
      finalize(it, "bad");
      $("#override").addEventListener("click", () => { S.res[S.res.length - 1].r = "ok"; const p = progress[it.id]; p.bad = Math.max(0, p.bad - 1); saveProgress(); grade(it, "ok"); next(); });
    }
    const nx = $("#nx"); if (nx) { nx.addEventListener("click", next); setTimeout(() => nx.focus(), 30); }
  }
  function finalize(it, r) { grade(it, r); S.res.push({ it, r }); S.pending = false; }
  function record(it, r) { grade(it, r); S.res.push({ it, r }); next(); }
  function next() { if (!S || S.pending) return; S.i++; drawCard(); }

  function drawResult() {
    const ok = S.res.filter((x) => x.r === "ok").length;
    const near = S.res.filter((x) => x.r === "near").length;
    const bad = S.res.filter((x) => x.r === "bad");
    const total = S.res.length || 1;
    const p = Math.round(((ok + near * 0.5) / total) * 100);
    const msg = p >= 90 ? ["Hervorragend!", "Das sitzt. Weiter so."] : p >= 70 ? ["Sehr gut!", "Nur noch ein paar Lücken."] : p >= 50 ? ["Gut dabei", "Wiederhole die Fehler gleich noch einmal."] : ["Dranbleiben", "Jede Wiederholung bringt dich weiter."];
    sessionEl.innerHTML = `<div class="session-inner">
      <div class="s-head"><button class="close" id="close" aria-label="Schließen"><svg viewBox="0 0 14 14"><path d="M2 2l10 10M12 2 2 12"/></svg></button><div class="bar"><i style="width:100%"></i></div><span class="s-count">${total}/${total}</span></div>
      <div class="result">
        <div class="score">${p}<small>%</small></div>
        <h2>${msg[0]}</h2><p>${S.opts.exam ? "Probetest · " : ""}${msg[1]}</p>
        <div class="stat-row"><div class="stat"><b style="color:var(--green)">${ok}</b><span>richtig</span></div><div class="stat"><b style="color:var(--orange)">${near}</b><span>teilweise</span></div><div class="stat"><b style="color:var(--red)">${bad.length}</b><span>falsch</span></div></div>
      </div>
      ${bad.length ? `<p class="caption">Das solltest du dir nochmal ansehen</p><div class="list wrong-list">${bad.map(({ it }) => `<div class="item"><p>${fmt(it.q)}</p>${it.kind === "cmd" ? `<code>${esc(it.a[0])}</code>` : it.kind === "mc" ? `<span class="muted small">${fmt(it.opts[0])}</span>` : `<span class="muted small">siehe Musterantwort</span>`}</div>`).join("")}</div>` : ""}
      <div class="s-actions ${bad.length ? "two" : ""}">
        ${bad.length ? `<button class="btn btn-secondary" id="again">Fehler üben</button>` : ""}
        <button class="btn btn-primary" id="done">Fertig</button>
      </div>
    </div>`;
    $("#close").addEventListener("click", endSession);
    $("#done").addEventListener("click", endSession);
    const ag = $("#again");
    if (ag) ag.addEventListener("click", () => startSession(shuffle(bad.map((x) => x.it)), Object.assign({}, S.opts, { exam: false })));
  }

  document.addEventListener("keydown", (e) => {
    if (!S) return;
    if (e.key === "Escape") { $("#close") && $("#close").click(); }
  });

  /* ---------- Start ---------- */
  render();

  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  }

  // Für Tests im Browser
  window.__lx = { check, analyse };
})();
