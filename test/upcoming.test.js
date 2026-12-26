"use strict";
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { splitConfirmedEvents, removeConfirmedEvent, renderCalendar } = require("../app.js");

const TODAY = new Date(2026, 11, 26);
const ev = (over = {}) => ({
  id: "e1",
  title: "Algebra test",
  date: "2026-12-28",
  time: "10:00",
  place: null,
  type: "event",
  author: "Class rep",
  source_sentence: "algebra test Monday 28 at 10am",
  ...over,
});

test("splitConfirmedEvents sorts upcoming ascending and keeps today as upcoming", () => {
  const { upcoming, past } = splitConfirmedEvents([
    ev({ id: "later", date: "2027-01-07", title: "English exam", time: null }),
    ev({ id: "today", date: "2026-12-26", time: "08:00" }),
    ev({ id: "soon", date: "2026-12-28", time: "10:00" }),
    ev({ id: "yesterday", date: "2026-12-25", time: "23:59" }),
    ev({ id: "older", date: "2026-12-24", time: null, type: "cancellation" }),
  ], TODAY);
  assert.deepEqual(upcoming.map(e => e.id), ["today", "soon", "later"]);
  assert.deepEqual(past.map(e => e.id), ["yesterday", "older"]);
});

test("splitConfirmedEvents does not mutate the input array", () => {
  const events = [ev({ id: "b", date: "2026-12-28" }), ev({ id: "a", date: "2026-12-24" })];
  const before = events.map(e => e.id);
  splitConfirmedEvents(events, TODAY);
  assert.deepEqual(events.map(e => e.id), before);
});

test("removeConfirmedEvent removes only the requested event without mutating", () => {
  const events = [ev({ id: "a" }), ev({ id: "b" })];
  const out = removeConfirmedEvent(events, "a");
  assert.deepEqual(out.map(e => e.id), ["b"]);
  assert.deepEqual(events.map(e => e.id), ["a", "b"], "original array untouched");
  assert.deepEqual(removeConfirmedEvent(events, "missing").map(e => e.id), ["a", "b"]);
});

test("empty calendar shows the honest empty state", () => {
  const html = renderCalendar([], TODAY);
  assert.match(html, /No confirmed events yet\./);
  assert.ok(!html.includes("Upcoming"), html);
});

test("calendar shows upcoming events first and distinguishes past events", () => {
  const html = renderCalendar([
    ev({ id: "past", title: "Physics class", date: "2026-12-24", time: null, type: "cancellation" }),
    ev({ id: "next", title: "Algebra test", date: "2026-12-28", time: "10:00" }),
  ], TODAY);
  const upcomingAt = html.indexOf('data-section="upcoming"');
  const pastAt = html.indexOf('data-section="past"');
  assert.ok(upcomingAt >= 0 && pastAt > upcomingAt, html);
  assert.ok(html.indexOf("Algebra test") < pastAt, "upcoming event is in the upcoming section");
  assert.match(html, /class="cal-section cal-past"/);
  assert.match(html, /Thursday, December 24, 2026 · All day — Cancelled: Physics class/);
  assert.match(html, /Monday, December 28, 2026 · 10:00 — Algebra test/);
});

test("calendar shows an honest empty upcoming state when only past events exist", () => {
  const html = renderCalendar([ev({ id: "old", date: "2026-12-24", time: null })], TODAY);
  assert.match(html, /No upcoming events\./);
  assert.match(html, /data-section="past"/);
  assert.ok(!html.includes("No confirmed events yet."), html);
});

test("each confirmed event exposes its source phrase and a delete button", () => {
  const html = renderCalendar([ev({
    correction: { source_sentence: "Correction: Monday 28, not Monday 4", author: "Class rep", oldDate: "2026-12-04" },
  })], TODAY);
  assert.match(html, /<details class="cal-source">/);
  assert.match(html, /<summary>Source — Class rep<\/summary>/);
  assert.ok(html.includes("“algebra test Monday 28 at 10am”"), html);
  assert.ok(html.includes("“Correction: Monday 28, not Monday 4”"), html);
  assert.match(html, /data-id="e1"/);
  assert.match(html, /data-action="delete"/);
  assert.match(html, /aria-label="Delete Algebra test"/);
});

test("calendar does not render a Past section when every event is upcoming", () => {
  const html = renderCalendar([ev()], TODAY);
  assert.ok(!html.includes('data-section="past"'), html);
  assert.ok(html.includes("Algebra test"), html);
});

test("hostile text in calendar titles, places, sources, authors and ids is escaped", () => {
  const payload = `<img src=x onerror="alert(1)"><script>alert(2)</script>`;
  const html = renderCalendar([ev({
    id: `x" onclick="alert(3)`,
    title: payload,
    place: payload,
    author: payload,
    source_sentence: payload,
    correction: { source_sentence: payload, author: payload },
  })], TODAY);
  assert.ok(!html.includes("<img") && !html.includes("<script"), html);
  assert.ok(!html.includes('" onclick="'), html);
  assert.ok(html.includes("&lt;img src=x"), html);
});
