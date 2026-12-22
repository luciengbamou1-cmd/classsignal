# Verification Tests Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a dependency-free Node test suite that locks down ClassSignal’s date resolution, event verification, correction handling, and source preservation.

**Architecture:** Keep the existing static application structure. Add a minimal npm test entry point and a focused `node:test` suite that imports the CommonJS exports from `app.js`; expose only the date resolver needed for direct deterministic assertions.

**Tech Stack:** JavaScript, Node.js built-in `node:test`, `node:assert/strict`, npm.

**Spec:** `docs/superpowers/specs/2026-12-22-verification-tests-design.md`

## Global Constraints

- Use `node:test` and `node:assert/strict`; add no external test framework.
- Use fixed reference dates in tests; do not rely on the current clock.
- Preserve the existing event schema and static-browser behavior.
- Every candidate and exported event must retain its WhatsApp source sentence.
- Run tests through `npm test`.

## Review Focus

- Invalid or missing time: `extractEvents()` must produce `time: null`, and `verifyEvent()` must emit the `allday` flag.
- Same-date events with different times: they must not be reported as conflicts; same date and time with different titles must be.
- Relative weekday at the message boundary: a Friday message saying “vendredi” must resolve to the following Friday, not the same day.
- Correction targeting: “lundi 21, pas lundi 28” must update the previously extracted algebra event and preserve correction source metadata.
- Source integrity: extraction and ICS export must include the exact source sentence.

---

### Task 1: Add the native test harness

**Files:**
- Create: `package.json`
- Create: `test/app.test.js`
- Modify: `app.js`

**Interfaces:**
- Consumes: existing `parseMessages`, `extractEvents`, `verifyEvent`, `buildICS`; date resolver made available from `app.js`.
- Produces: `npm test` command and deterministic test coverage for all issue #2 behaviors.

- [ ] **Step 1: Add the minimal npm script**

Create `package.json` with a private package and the exact script:

```json
{"private":true,"scripts":{"test":"node --test test/app.test.js"}}
```

- [ ] **Step 2: Export the date resolver**

Add `resolveDate` to the existing `module.exports` object in `app.js`; do not change its current behavior in this step.

- [ ] **Step 3: Write date-resolution tests first**

In `test/app.test.js`, import `node:test`, `node:assert/strict`, and the exported functions. Add tests asserting:

- `resolveDate("contrôle lundi prochain", new Date(2026, 11, 18))` returns `date: "2026-12-28"` and `ambiguous: true`.
- A message dated Friday 2026-12-18 containing `vendredi 23h59` resolves to `2026-12-25` and extracts `23:59`.
- A message dated 2026-12-18 containing `demain` resolves to `2026-12-19`.
- `extractEvents()` recognizes `jeudi 7 janvier` as `2027-01-07` when the message is in December 2026.

- [ ] **Step 4: Run the initial tests**

Run: `npm test`

Expected: the harness executes; any failures identify behavior that must be corrected rather than hidden by weakening assertions.

- [ ] **Step 5: Add verification tests**

Add fixed-date tests for `verifyEvent()` asserting one flag each for:

- an event date before `2026-12-22` → `kind: "past"`;
- an event without a time → `kind: "allday"`;
- a confirmed event with the same title and date → `kind: "duplicate"`;
- a pending/confirmed event with a different title, same date and same time → `kind: "conflict"`;
- an event with `confidence: "medium"` → `kind: "ambiguous"`.

Also assert that same-date events with different times do not produce `conflict`, and that the event itself is excluded when checking pending events.

- [ ] **Step 6: Run verification tests**

Run: `npm test`

Expected: all verification assertions pass, or the output identifies a concrete implementation defect.

- [ ] **Step 7: Add correction and source-integrity tests**

Add tests asserting:

- `extractEvents()` applied to a fixed WhatsApp block containing the original “lundi prochain” announcement and `Correction : le contrôle d'algèbre c'est lundi 21, pas lundi 28` returns one corrected algebra event dated `2026-12-21`, with `confidence: "high"`, `correction.oldDate: "2026-12-28"`, `correction.newDate: "2026-12-21"`, and the correction’s exact `source_sentence`.
- Each extracted event has a non-empty `source_sentence` equal to the original message text.
- `buildICS()` includes the exact source sentence in `DESCRIPTION`.

- [ ] **Step 8: Run the complete suite and inspect output**

Run: `npm test`

Expected: Node reports all tests passing with zero failures.

- [ ] **Step 9: Commit the harness and tests**

```bash
git add package.json test/app.test.js app.js
git commit -m "test reliable event verification"
```

The design document remains a separate existing change and must not be included in this commit unless explicitly requested.
