"use strict";
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { DEMO_MESSAGES, extractEvents, verifyEvent, buildICS, resolveDate } = require("../app.js");

// Dates de référence fixes : vendredi 18 décembre 2026 (message), lundi 22 décembre 2026 (aujourd'hui).
const FRIDAY_MSG = new Date(2026, 11, 18, 19, 42);
const TODAY = new Date(2026, 11, 22);

const ALGEBRA_BLOCK = `[12/18, 19:42] Délégué: Bonsoir à tous, contrôle d'algèbre lundi prochain pendant le cours, révisez les chapitres 2 et 3
[12/19, 09:03] Délégué: Correction : le contrôle d'algèbre c'est lundi 21, pas lundi 28. Désolé pour la confusion`;

const base = { id: "a", title: "Contrôle d'algèbre", date: "2026-12-28", time: "10:00", confidence: "high" };
const kinds = (ev, confirmed = [], pending = []) => verifyEvent(ev, confirmed, pending, TODAY).map(f => f.kind);

/* ---------- Résolution de dates ---------- */

test("« lundi prochain » posted on Friday 18 Dec resolves to 28 Dec and is marked ambiguous", () => {
  const r = resolveDate("contrôle lundi prochain", FRIDAY_MSG);
  assert.equal(r.date, "2026-12-28");
  assert.equal(r.ambiguous, true);
});

test("« vendredi 23h59 » posted on Friday 18 Dec resolves to the following Friday 25 Dec at 23:59", () => {
  const [ev] = extractEvents("[12/18, 19:45] Sara: on rend le TP d'algo vendredi 23h59 sur la plateforme");
  assert.equal(ev.date, "2026-12-25");
  assert.equal(ev.time, "23:59");
});

test("« demain » posted on 18 Dec resolves to 19 Dec", () => {
  const r = resolveDate("on se voit demain", FRIDAY_MSG);
  assert.equal(r.date, "2026-12-19");
});

test("« jeudi 7 janvier » announced in December resolves to 7 Jan 2027", () => {
  const [ev] = extractEvents("[12/19, 08:10] Délégué: Évaluation d'anglais le jeudi 7 janvier, 40 minutes, tout ce qu'on a vu depuis le début");
  assert.equal(ev.date, "2027-01-07");
});

test("a message without an hour produces time null", () => {
  const [ev] = extractEvents("[12/19, 08:10] Délégué: Évaluation d'anglais le jeudi 7 janvier");
  assert.equal(ev.time, null);
});

/* ---------- Vérifications par le code ---------- */

test("a clean future event raises no flag", () => {
  assert.deepEqual(kinds(base), []);
});

test("an event dated before today raises « past »", () => {
  assert.deepEqual(kinds({ ...base, date: "2026-12-10" }), ["past"]);
});

test("an event without time raises « allday »", () => {
  assert.deepEqual(kinds({ ...base, time: null }), ["allday"]);
});

test("same title and date as a confirmed event raises « duplicate »", () => {
  assert.deepEqual(kinds(base, [{ ...base, id: "b" }]), ["duplicate"]);
});

test("different title at the same date and time raises « conflict »", () => {
  assert.deepEqual(kinds(base, [{ ...base, id: "b", title: "Cours de physique" }]), ["conflict"]);
});

test("same date with a different time raises no conflict", () => {
  assert.deepEqual(kinds(base, [{ ...base, id: "b", title: "Cours de physique", time: "14:00" }]), []);
});

test("a pending candidate is not compared with itself", () => {
  assert.deepEqual(kinds(base, [], [base]), []);
});

test("a different pending candidate at the same slot raises « conflict »", () => {
  assert.deepEqual(kinds(base, [], [{ ...base, id: "b", title: "Cours de physique" }]), ["conflict"]);
});

test("a medium-confidence date raises « ambiguous »", () => {
  assert.deepEqual(kinds({ ...base, confidence: "medium" }), ["ambiguous"]);
});

/* ---------- Corrections et source ---------- */

test("correction « lundi 21, pas lundi 28 » moves the algebra event to 21 Dec and keeps both sources", () => {
  const events = extractEvents(ALGEBRA_BLOCK);
  assert.equal(events.length, 1);
  const [ev] = events;
  assert.equal(ev.title, "Contrôle d'algèbre");
  assert.equal(ev.date, "2026-12-21");
  assert.equal(ev.confidence, "high");
  assert.equal(ev.correction.oldDate, "2026-12-28");
  assert.equal(ev.correction.newDate, "2026-12-21");
  assert.equal(ev.correction.source_sentence,
    "Correction : le contrôle d'algèbre c'est lundi 21, pas lundi 28. Désolé pour la confusion");
  assert.equal(ev.source_sentence,
    "Bonsoir à tous, contrôle d'algèbre lundi prochain pendant le cours, révisez les chapitres 2 et 3");
});

test("every extracted event keeps a non-empty source sentence copied from the input", () => {
  const events = extractEvents(DEMO_MESSAGES);
  assert.ok(events.length > 0);
  for (const ev of events) {
    assert.ok(ev.source_sentence.length > 0);
    assert.ok(DEMO_MESSAGES.includes(ev.source_sentence), ev.source_sentence);
  }
});

test("buildICS keeps the exact source sentence in the event description", () => {
  const [ev] = extractEvents("[12/18, 19:45] Sara: on rend le TP d'algo vendredi 23h59 sur la plateforme");
  const ics = buildICS([ev]);
  assert.ok(
    ics.includes("DESCRIPTION:Source WhatsApp (Sara) : « on rend le TP d'algo vendredi 23h59 sur la plateforme »"),
    ics
  );
});
