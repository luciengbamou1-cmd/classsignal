"use strict";
/* ClassSignal — MVP ForgeHacks
   L'IA propose, le code vérifie, l'étudiant confirme.
   extractEvents() est isolée : ce soir parseur local déterministe,
   demain remplaçable par un appel IA rendant le même schéma JSON. */

const DEMO_MESSAGES = `[12/18, 19:42] Délégué: Bonsoir à tous, contrôle d'algèbre lundi prochain pendant le cours, révisez les chapitres 2 et 3
[12/18, 19:45] Sara: on rend le TP d'algo vendredi 23h59 sur la plateforme, pas d'excuses cette fois
[12/19, 08:10] Délégué: Évaluation d'anglais le jeudi 7 janvier, 40 minutes, tout ce qu'on a vu depuis le début
[12/19, 08:12] Mamadou: le cours de physique de demain est annulé, le prof est en déplacement
[12/19, 09:03] Délégué: Correction : le contrôle d'algèbre c'est lundi 21, pas lundi 28. Désolé pour la confusion
[12/19, 21:30] Sara: réunion du club robotique samedi 10h dans la salle B12, apportez vos cartes étudiantes`;

const WEEKDAYS = { dimanche:0, lundi:1, mardi:2, mercredi:3, jeudi:4, vendredi:5, samedi:6 };
const MONTHS = { janvier:0, février:1, fevrier:1, mars:2, avril:3, mai:4, juin:5,
  juillet:6, août:7, aout:7, septembre:8, octobre:9, novembre:10, décembre:11, decembre:11 };
const MONTH_NAMES = ["janvier","février","mars","avril","mai","juin","juillet",
  "août","septembre","octobre","novembre","décembre"];
const DAY_NAMES = ["dimanche","lundi","mardi","mercredi","jeudi","vendredi","samedi"];

const pad = n => String(n).padStart(2, "0");
const iso = d => `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate()+n); return x; };
function fmtDate(isoDate) {
  const d = new Date(isoDate + "T12:00:00");
  return `${DAY_NAMES[d.getDay()]} ${d.getDate()} ${MONTH_NAMES[d.getMonth()]} ${d.getFullYear()}`;
}

/* ---------- Parsing des messages WhatsApp ---------- */
function parseMessages(text, referenceYear = 2026) {
  const messages = [];
  for (const line of text.split(/\r?\n/)) {
    const m = line.match(/^\[(\d{1,2})\/(\d{1,2}),\s*(\d{1,2}):(\d{2})\]\s*([^:]+):\s*(.*)$/);
    if (m) {
      messages.push({
        date: new Date(referenceYear, +m[1]-1, +m[2], +m[3], +m[4]),
        author: m[5].trim(), text: m[6].trim()
      });
    } else if (line.trim() && messages.length) {
      messages[messages.length-1].text += " " + line.trim(); // message multiligne
    } else if (line.trim()) {
      messages.push({ date: new Date(), author: "Inconnu", text: line.trim() });
    }
  }
  return messages;
}

/* ---------- Résolution de dates (déterministe, affichée à l'étudiant) ---------- */
// Prochaine occurrence du jour de semaine, strictement après la date du message.
function nextWeekday(from, weekday) {
  let delta = (weekday - from.getDay() + 7) % 7;
  if (delta === 0) delta = 7;
  return addDays(from, delta);
}

function resolveDate(text, msgDate) {
  const t = " " + text.toLowerCase() + " ";
  // Date explicite : « jeudi 7 janvier » ou « 7 janvier »
  let m = t.match(/(?:(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)\s+)?(\d{1,2})\s+(janvier|février|fevrier|mars|avril|mai|juin|juillet|août|aout|septembre|octobre|novembre|décembre|decembre)/);
  if (m) {
    let year = msgDate.getFullYear();
    let d = new Date(year, MONTHS[m[3]], +m[2]);
    if (d < addDays(msgDate, -30)) d = new Date(year+1, MONTHS[m[3]], +m[2]); // janvier annoncé en décembre
    return { date: iso(d), resolution: `${m[0].trim()} → ${fmtDate(iso(d))}` };
  }
  // « lundi 21 » : jour du mois, mois du message (ou suivant si déjà passé)
  m = t.match(/(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)\s+(\d{1,2})(?!\d|h)/);
  if (m) {
    let d = new Date(msgDate.getFullYear(), msgDate.getMonth(), +m[2]);
    if (d < addDays(msgDate, -7)) d = new Date(msgDate.getFullYear(), msgDate.getMonth()+1, +m[2]);
    return { date: iso(d), resolution: `${m[0].trim()} → ${fmtDate(iso(d))}` };
  }
  // « lundi prochain » : ambigu en français — on prend le lundi de la semaine
  // suivante et on le signale (confiance moyenne). C'est exactement le cas
  // que la correction « lundi 21, pas lundi 28 » vient ensuite réparer.
  m = t.match(/(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)\s+prochain/);
  if (m) {
    const d = addDays(nextWeekday(msgDate, WEEKDAYS[m[1]]), 7);
    return { date: iso(d), resolution: `${m[1]} prochain → ${fmtDate(iso(d))} (à confirmer)`, ambiguous: true };
  }
  if (/\bdemain\b/.test(t)) {
    const d = addDays(msgDate, 1);
    return { date: iso(d), resolution: `demain → ${fmtDate(iso(d))}` };
  }
  if (/\baujourd'hui\b/.test(t)) {
    return { date: iso(msgDate), resolution: `aujourd'hui → ${fmtDate(iso(msgDate))}` };
  }
  // Jour de semaine seul : « vendredi 23h59 », « samedi 10h »
  m = t.match(/\b(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)\b/);
  if (m) {
    const d = nextWeekday(msgDate, WEEKDAYS[m[1]]);
    return { date: iso(d), resolution: `${m[1]} → ${fmtDate(iso(d))}` };
  }
  return null;
}

function extractTime(text) {
  const m = text.match(/\b(\d{1,2})h(\d{2})?\b/);
  if (!m) return null;
  return `${pad(+m[1])}:${m[2] || "00"}`;
}

function guessTitleAndSubject(text) {
  const rules = [
    [/contrôle d['’]([a-zà-ÿ]+)/i,      s => [`Contrôle d'${s}`, cap(s)]],
    [/contrôle de ([a-zà-ÿ]+)/i,        s => [`Contrôle de ${s}`, cap(s)]],
    [/évaluation d['’]([a-zà-ÿ]+)/i,   s => [`Évaluation d'${s}`, cap(s)]],
    [/évaluation de ([a-zà-ÿ]+)/i,      s => [`Évaluation de ${s}`, cap(s)]],
    [/TP d['’]([a-zà-ÿ]+)/i,           s => [`Rendre le TP d'${s}`, cap(s)]],
    [/cours de ([a-zà-ÿ]+)/i,          s => [`Cours de ${s}`, cap(s)]],
    [/réunion du ([a-zà-ÿ ]+?)(?:\s+(?:lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche|demain)\b|,|$)/i,
                                  s => [`Réunion du ${s.trim()}`, null]],
    [/réunion de ([a-zà-ÿ ]+?)(?:\s+(?:lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche|demain)\b|,|$)/i,
                                  s => [`Réunion de ${s.trim()}`, null]],
  ];
  for (const [re, build] of rules) {
    const m = text.match(re);
    if (m) { const [title, subject] = build(m[1].toLowerCase()); return { title, subject }; }
  }
  return { title: text.slice(0, 60), subject: null };
}
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

/* ---------- Extraction (schéma du doc) ----------
   Rend des candidats :
   { title, date, time, place, subject, source_sentence, confidence,
     type: "event"|"cancellation", resolution, correction?, author } */
function extractEvents(text) {
  const candidates = [];
  for (const msg of parseMessages(text)) {
    const t = msg.text;

    // Correction d'une annonce précédente : remplace la date du candidat visé.
    if (/correction/i.test(t)) {
      const m = t.match(/(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)\s+(\d{1,2})[^\d]+pas\s+(?:lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)\s+(\d{1,2})/i);
      const { subject } = guessTitleAndSubject(t);
      const target = candidates.find(c =>
        (subject && c.subject && c.subject.toLowerCase() === subject.toLowerCase()) ||
        /contrôle/i.test(c.title) && /contrôle/i.test(t));
      if (m && target) {
        const oldDate = target.date;
        const resolved = resolveDate(`${m[1]} ${m[2]}`, msg.date);
        target.date = resolved.date;
        target.correction = {
          oldDate, newDate: resolved.date,
          oldLabel: `${m[1]} ${m[3]}`, newLabel: `${m[1]} ${m[2]}`,
          source_sentence: t, author: msg.author
        };
        target.resolution = `correction : ${m[1]} ${m[3]} → ${m[1]} ${m[2]} (${fmtDate(resolved.date)})`;
        target.confidence = "high";
        continue;
      }
    }

    const resolved = resolveDate(t, msg.date);
    if (!resolved) continue; // pas de date = pas d'événement candidat
    const { title, subject } = guessTitleAndSubject(t);
    const place = (t.match(/salle\s+([A-Za-z]\d+|\w+)/i) || [])[1];
    candidates.push({
      id: "c" + candidates.length + "-" + Date.now().toString(36),
      title,
      date: resolved.date,
      time: extractTime(t),
      place: place ? "Salle " + place.toUpperCase() : null,
      subject,
      source_sentence: t,               // copiée mot pour mot du message
      confidence: resolved.ambiguous ? "medium" : "high",
      type: /annul/i.test(t) ? "cancellation" : "event",
      resolution: resolved.resolution,
      author: msg.author
    });
  }
  return candidates;
}

/* ---------- Vérifications par le code (pas par l'IA) ---------- */
function verifyEvent(ev, confirmed, pending, today = new Date()) {
  const flags = [];
  const todayIso = iso(today);
  if (ev.date < todayIso) flags.push({ kind: "past", label: "Date passée — à vérifier" });
  if (!ev.time) flags.push({ kind: "allday", label: "Heure manquante — journée entière" });
  const dup = confirmed.some(c => c.title.toLowerCase() === ev.title.toLowerCase() && c.date === ev.date);
  if (dup) flags.push({ kind: "duplicate", label: "Doublon probable — déjà confirmé" });
  const conflict = ev.time && confirmed.concat(pending.filter(p => p.id !== ev.id))
    .some(c => c.date === ev.date && c.time === ev.time && c.title.toLowerCase() !== ev.title.toLowerCase());
  if (conflict) flags.push({ kind: "conflict", label: "Conflit — même créneau qu'un autre événement" });
  if (ev.confidence === "medium") flags.push({ kind: "ambiguous", label: "Date relative ambiguë — vérifie le calcul" });
  return flags;
}

/* ---------- Export .ics ---------- */
function buildICS(events) {
  const esc = s => String(s || "").replace(/\\/g, "\\\\").replace(/;/g, "\\;")
    .replace(/,/g, "\\,").replace(/\n/g, "\\n");
  const stamp = new Date().toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//ClassSignal//ForgeHacks//FR"];
  events.forEach((ev, i) => {
    lines.push("BEGIN:VEVENT", `UID:classsignal-${i}-${ev.date}@classsignal`, `DTSTAMP:${stamp}`);
    if (ev.time) {
      const start = ev.date.replace(/-/g, "") + "T" + ev.time.replace(":", "") + "00";
      const endD = new Date(ev.date + "T" + ev.time + ":00"); endD.setHours(endD.getHours() + 1);
      const end = iso(endD).replace(/-/g, "") + "T" + pad(endD.getHours()) + pad(endD.getMinutes()) + "00";
      lines.push(`DTSTART:${start}`, `DTEND:${end}`);
    } else {
      lines.push(`DTSTART;VALUE=DATE:${ev.date.replace(/-/g, "")}`);
    }
    lines.push(`SUMMARY:${esc(ev.type === "cancellation" ? "Annulé : " + ev.title : ev.title)}`);
    if (ev.place) lines.push(`LOCATION:${esc(ev.place)}`);
    lines.push(`DESCRIPTION:${esc("Source WhatsApp (" + ev.author + ") : « " + ev.source_sentence + " »")}`);
    lines.push("END:VEVENT");
  });
  lines.push("END:VCALENDAR");
  return lines.join("\r\n") + "\r\n";
}

/* ---------- UI ---------- */
if (typeof document !== "undefined") {
  const $ = s => document.querySelector(s);
  let pending = [], confirmed = [];

  const escHtml = s => String(s ?? "").replace(/[&<>"']/g,
    c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));

  function render() {
    $("#pending-section").hidden = pending.length === 0;
    $("#pending-count").textContent = pending.length;
    $("#cards").innerHTML = pending.map(ev => {
      const flags = verifyEvent(ev, confirmed, pending);
      return `<article class="card" data-id="${ev.id}">
        <div class="card-top">
          <h3>${escHtml(ev.title)}</h3>
          ${ev.type === "cancellation" ? '<span class="badge badge-cancel">Annulation</span>' : ""}
          ${ev.correction ? '<span class="badge badge-correction">Correction détectée</span>' : ""}
        </div>
        <p class="when">${ev.correction
            ? `<s>${escHtml(fmtDate(ev.correction.oldDate))}</s> → <strong>${escHtml(fmtDate(ev.date))}</strong>`
            : `<strong>${escHtml(fmtDate(ev.date))}</strong>`}
          ${ev.time ? " · " + escHtml(ev.time.replace(":", "h")) : " · journée entière"}
          ${ev.place ? " · " + escHtml(ev.place) : ""}
          ${ev.subject ? " · " + escHtml(ev.subject) : ""}</p>
        <p class="resolution">${escHtml(ev.resolution)}</p>
        ${flags.map(f => `<p class="flag flag-${f.kind}">⚠ ${escHtml(f.label)}</p>`).join("")}
        <blockquote>« ${escHtml(ev.source_sentence)} »<cite>— ${escHtml(ev.author)}</cite></blockquote>
        ${ev.correction ? `<blockquote class="correction-src">« ${escHtml(ev.correction.source_sentence)} »<cite>— ${escHtml(ev.correction.author)}</cite></blockquote>` : ""}
        <div class="edit" hidden>
          <label>Titre <input name="title" value="${escHtml(ev.title)}"></label>
          <label>Date <input name="date" type="date" value="${ev.date}"></label>
          <label>Heure <input name="time" type="time" value="${ev.time || ""}"></label>
          <button class="btn btn-ghost" data-action="save">Enregistrer</button>
        </div>
        <div class="actions">
          <button class="btn btn-primary" data-action="confirm">Confirmer</button>
          <button class="btn btn-ghost" data-action="edit">Corriger</button>
          <button class="btn btn-ghost btn-danger" data-action="reject">Rejeter</button>
        </div>
      </article>`;
    }).join("");

    const byDay = {};
    [...confirmed].sort((a,b) => (a.date + (a.time||"")).localeCompare(b.date + (b.time||"")))
      .forEach(ev => (byDay[ev.date] ||= []).push(ev));
    $("#calendar").innerHTML = Object.keys(byDay).length
      ? Object.entries(byDay).map(([day, evs]) => `
          <div class="day"><h4>${escHtml(fmtDate(day))}</h4>
          ${evs.map(ev => `<p class="cal-ev">${ev.time ? escHtml(ev.time.replace(":", "h")) : "Journée entière"} — ${ev.type === "cancellation" ? "Annulé : " : ""}${escHtml(ev.title)}${ev.place ? " · " + escHtml(ev.place) : ""}</p>`).join("")}
          </div>`).join("")
      : '<p class="empty">Aucun événement confirmé pour le moment.</p>';
    $("#ics-btn").disabled = confirmed.length === 0;
  }

  function analyze() {
    pending = extractEvents($("#input").value);
    $("#result-msg").textContent = pending.length
      ? `${pending.length} événement(s) candidat(s) — vérifie chaque source, puis confirme en un tap.`
      : "Aucun événement détecté. Colle des messages avec des dates (ex. « contrôle lundi 21 »).";
    render();
  }

  document.addEventListener("DOMContentLoaded", () => {
    $("#demo-btn").addEventListener("click", () => { $("#input").value = DEMO_MESSAGES; analyze(); });
    $("#analyze-btn").addEventListener("click", analyze);
    $("#cards").addEventListener("click", e => {
      const btn = e.target.closest("button[data-action]"); if (!btn) return;
      const card = btn.closest(".card");
      const ev = pending.find(p => p.id === card.dataset.id); if (!ev) return;
      if (btn.dataset.action === "confirm") { confirmed.push(ev); pending = pending.filter(p => p !== ev); }
      if (btn.dataset.action === "reject") pending = pending.filter(p => p !== ev);
      if (btn.dataset.action === "edit") card.querySelector(".edit").hidden = false;
      if (btn.dataset.action === "save") {
        ev.title = card.querySelector("[name=title]").value.trim() || ev.title;
        ev.date = card.querySelector("[name=date]").value || ev.date;
        ev.time = card.querySelector("[name=time]").value || null;
        ev.resolution = "corrigé manuellement par l'étudiant";
      }
      render();
    });
    $("#ics-btn").addEventListener("click", () => {
      const blob = new Blob([buildICS(confirmed)], { type: "text/calendar" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob); a.download = "classsignal.ics"; a.click();
      URL.revokeObjectURL(a.href);
    });
    render();
    if (new URLSearchParams(location.search).has("demo")) {
      $("#input").value = DEMO_MESSAGES; analyze();
    }
  });
}

if (typeof module !== "undefined") {
  module.exports = { DEMO_MESSAGES, parseMessages, extractEvents, verifyEvent, buildICS, fmtDate, resolveDate };
}
