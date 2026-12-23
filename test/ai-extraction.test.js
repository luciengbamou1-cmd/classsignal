"use strict";
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { extractEventsAI, validateAiEvent, extractEvents } = require("../app.js");

const TEXT = `[12/18, 19:42] Délégué: Bonsoir à tous, contrôle d'algèbre lundi prochain pendant le cours
[12/19, 08:12] Mamadou: le cours de physique de demain est annulé, le prof est en déplacement`;

const AI_EVENT = {
  title: "Contrôle d'algèbre", date: "2026-12-28", time: null, place: null,
  subject: "Algèbre", source_sentence: "contrôle d'algèbre lundi prochain pendant le cours",
  confidence: "medium",
};

// Faux fetch : répond selon le scénario, sans réseau.
const okFetch = body => async () => ({ ok: true, status: 200, json: async () => body });
const failFetch = async () => { throw new Error("network down"); };
const statusFetch = status => async () => ({ ok: false, status, json: async () => ({}) });
const hangingFetch = (url, { signal } = {}) => new Promise((_, rej) =>
  signal && signal.addEventListener("abort", () => rej(new Error("aborted"))));

/* ---------- Validation du schéma IA ---------- */

test("a well-formed AI event is accepted", () => {
  assert.ok(validateAiEvent(AI_EVENT, TEXT));
});

test("a paraphrased source sentence is rejected (must be copied word for word)", () => {
  assert.equal(validateAiEvent({ ...AI_EVENT, source_sentence: "il y a un contrôle d'algèbre lundi" }, TEXT), null);
});

test("an impossible date is rejected", () => {
  assert.equal(validateAiEvent({ ...AI_EVENT, date: "2026-02-30" }, TEXT), null);
  assert.equal(validateAiEvent({ ...AI_EVENT, date: "28/12/2026" }, TEXT), null);
});

test("an invalid time is rejected, a null time is accepted", () => {
  assert.equal(validateAiEvent({ ...AI_EVENT, time: "25:00" }, TEXT), null);
  assert.equal(validateAiEvent({ ...AI_EVENT, time: "9h" }, TEXT), null);
  assert.ok(validateAiEvent({ ...AI_EVENT, time: null }, TEXT));
});

test("an unknown confidence level or empty title is rejected", () => {
  assert.equal(validateAiEvent({ ...AI_EVENT, confidence: "sure" }, TEXT), null);
  assert.equal(validateAiEvent({ ...AI_EVENT, title: "  " }, TEXT), null);
});

/* ---------- Chemin IA nominal ---------- */

test("valid AI events are used and keep the source sentence and the author of the message", async () => {
  const res = await extractEventsAI(TEXT, { endpoint: "https://proxy.test/x", fetchImpl: okFetch({ events: [AI_EVENT] }) });
  assert.equal(res.source, "ai");
  assert.equal(res.events.length, 1);
  const [ev] = res.events;
  assert.equal(ev.date, "2026-12-28");
  assert.equal(ev.source_sentence, AI_EVENT.source_sentence);
  assert.equal(ev.author, "Délégué");
  assert.equal(ev.confidence, "medium");
});

test("invalid events are dropped, valid ones kept", async () => {
  const bad = { ...AI_EVENT, source_sentence: "reformulé par l'IA" };
  const res = await extractEventsAI(TEXT, { endpoint: "https://proxy.test/x", fetchImpl: okFetch({ events: [bad, AI_EVENT] }) });
  assert.equal(res.source, "ai");
  assert.equal(res.events.length, 1);
  assert.equal(res.dropped, 1);
});

/* ---------- Repli automatique sur le parseur local ---------- */

const localCount = extractEvents(TEXT).length;

test("no endpoint configured: local parser is used and fetch is never called", async () => {
  let called = false;
  const res = await extractEventsAI(TEXT, { endpoint: null, fetchImpl: async () => { called = true; } });
  assert.equal(res.source, "local");
  assert.equal(res.events.length, localCount);
  assert.equal(called, false);
});

test("network failure falls back to local, with the error reported", async () => {
  const res = await extractEventsAI(TEXT, { endpoint: "https://proxy.test/x", fetchImpl: failFetch });
  assert.equal(res.source, "local");
  assert.equal(res.events.length, localCount);
  assert.match(res.error, /network down/);
});

test("HTTP error falls back to local", async () => {
  const res = await extractEventsAI(TEXT, { endpoint: "https://proxy.test/x", fetchImpl: statusFetch(503) });
  assert.equal(res.source, "local");
  assert.equal(res.events.length, localCount);
});

test("malformed response (no events array) falls back to local", async () => {
  const res = await extractEventsAI(TEXT, { endpoint: "https://proxy.test/x", fetchImpl: okFetch({ foo: 1 }) });
  assert.equal(res.source, "local");
});

test("AI returning only invalid events falls back to local", async () => {
  const res = await extractEventsAI(TEXT, { endpoint: "https://proxy.test/x",
    fetchImpl: okFetch({ events: [{ title: "x" }] }) });
  assert.equal(res.source, "local");
  assert.equal(res.events.length, localCount);
});

test("a hanging AI call times out and falls back to local", async () => {
  const started = Date.now();
  const res = await extractEventsAI(TEXT, { endpoint: "https://proxy.test/x", fetchImpl: hangingFetch, timeoutMs: 50 });
  assert.equal(res.source, "local");
  assert.equal(res.events.length, localCount);
  assert.ok(Date.now() - started < 2000);
});

/* ---------- Pas de clé dans le client ---------- */

test("no API key or provider credential appears in the client code", () => {
  const fs = require("node:fs");
  const path = require("node:path");
  const root = path.join(__dirname, "..");
  for (const f of ["app.js", "index.html"]) {
    const src = fs.readFileSync(path.join(root, f), "utf8");
    assert.doesNotMatch(src, /sk-[A-Za-z0-9_-]{8,}|x-api-key|anthropic-version|Bearer\s/i, f);
  }
});
