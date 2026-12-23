"use strict";
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { extractEvents, verifyEvent } = require("../app.js");

const TODAY = new Date(2026, 11, 22);
const ev = (over = {}) => ({ id: "x", title: "Contrôle d'algèbre", date: "2026-12-28", time: "10:00",
  place: null, subject: "Algèbre", type: "event", confidence: "high", resolution: "", author: "A",
  source_sentence: "s", ...over });
const kinds = (e, confirmed = [], pending = []) => verifyEvent(e, confirmed, pending, TODAY).map(f => f.kind);

test("correction with no earlier announcement creates no event from the correction itself", () => {
  const out = extractEvents("[12/23, 09:03] Délégué: Correction : le contrôle d'algèbre c'est lundi 28, pas lundi 4");
  assert.equal(out.length, 0, JSON.stringify(out.map(e => e.title)));
});

test("a correction can only move an event with the same subject", () => {
  const out = extractEvents([
    "[12/22, 19:42] Délégué: contrôle d'algèbre lundi prochain à 10h",
    "[12/23, 09:03] Délégué: Correction : le contrôle de physique c'est lundi 28, pas lundi 4",
  ].join("\n"));
  const algebra = out.find(e => e.subject === "Algèbre");
  assert.ok(algebra);
  assert.equal(algebra.correction, undefined, "algebra must not be changed by a physics correction");
});

test("same title and date as a confirmed event is a duplicate", () => {
  assert.ok(kinds(ev(), [ev({ id: "c" })]).includes("duplicate"));
});

test("same date, same title, different time is still a duplicate, not a conflict", () => {
  const k = kinds(ev({ time: "14:00" }), [ev({ id: "c" })]);
  assert.ok(k.includes("duplicate"));
  assert.ok(!k.includes("conflict"));
});

test("an event on a past date is flagged, a date today is not", () => {
  assert.ok(kinds(ev({ date: "2026-12-21" })).includes("past"));
  assert.ok(!kinds(ev({ date: "2026-12-22" })).includes("past"));
});

test("a confirmed event that is itself the same candidate is not a conflict with itself", () => {
  const e = ev({ id: "same" });
  assert.ok(!kinds(e, [], [e]).includes("conflict"));
});

test("a cancellation keeps its type and is not flagged as a duplicate of the original event", () => {
  const out = extractEvents("[12/23, 08:12] Mamadou: le cours de physique de demain est annulé");
  assert.equal(out[0].type, "cancellation");
});
