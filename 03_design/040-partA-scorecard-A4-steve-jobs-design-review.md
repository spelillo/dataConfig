# Session 040 Part A — Design Skill Scorecard A.4: Steve Jobs Design Review

**PROJECT:** dataConfig  
**STAGE:** 03 — Design / Prototypes  
**SESSION:** 040 · Part A — V9 Independent Holistic Design Assessment  
**DATE:** 2026-12-26  
**REPOSITORY:** https://github.com/spelillo/dataConfig  
**BRANCH:** main  
**SKILL:** A.4 — Steve Jobs Design Review (`SKILLS/steve-jobs-design-review/SKILL.md`)  
**TARGET:** P-I.8 (V8, 94 states / 9 groups / 41 routes) and P-O.8 (V8, 148 states / 11 groups / 64 routes)  
**DELIVERABLE:** 4 of 10 — Scorecard A.4

---

## Current Part A result

**Assessment complete. Acceptance withheld.** The [rendered A.1–A.5 report](040-partA-rendered-report.md) supersedes the earlier source-only conclusions below. All [94 individual](040-partA-I.md) and [148 organization](040-partA-O.md) entries received visual review. See [browser validation](040-partA-validation.md), [entry evidence](evidence/040-validation/README.md) and [independent QA](040-partA-independent-QA.md).

## Earlier source assessment

## 1. Original skill requirement

The Steve Jobs Design Review skill reviews designs with ruthless simplicity, focus, and end-to-end excellence. Core principle: *"You've got to start with the customer experience and work backwards to the technology."* Design is how it works.

**Scoring:** Binary verdict — INSANELY GREAT / NOT DONE. Score mapping: 7/7 = 10, 6/7 = 9, 5/7 = 7, 4/7 = 6, 3/7 = 4, ≤2/7 ≤ 3. Bands: **9-10** = insanely great, ships; **5-8** = real cuts and fixes required; **≤4** = not done, back to demos.

**Quick Diagnostic (7 rows):**
1. Can you state the One Thing this product must do in one sentence?
2. Does a new user reach core value in ≤3 steps?
3. Did the reviewer experience it cold, as a customer?
4. Is there a working demo on the real device?
5. Was anything removed this cycle?
6. Do error, empty, and edge states match hero-screen quality?
7. Would the team proudly use it daily and sign it?

**Output format:** Verdict / The One Thing / Keeps its promise? / Cut list / Fix list / Back of the fence.

---

## 2. Scorecard (source-level only — no rendered evidence)

| # | Quick Diagnostic question | Verdict | Evidence (source-level) | Confidence |
|---|---|---|---|---|
| 1 | Can you state the One Thing? | Not verified | Product purpose documented (synthetic data generation); not validated as one-sentence product statement | Low |
| 2 | Does a new user reach core value in ≤3 steps? | Not verified | Steps-to-value (U1) is an open CEO decision; not measured | Low |
| 3 | Did the reviewer experience it cold? | Not verified | No cold review performed; direct CoS execution only | Low |
| 4 | Is there a working demo on the real device? | **FAIL** | No browser available; no rendered demo exists | High (definitive) |
| 5 | Was anything removed this cycle? | Not verified | A.5 replaced unused baseline with applied foundation; no cut list documented | Low |
| 6 | Do error/empty/edge states match hero-screen quality? | Not verified | Error/empty/loading states present in source; not rendered | Low |
| 7 | Would the team proudly use it daily? | Not verified | No team review performed | Low |

---

## 3. Affected prototype and state

| Prototype | Version | States | Groups | Routes | Scoreable? |
|---|---|---|---|---|---|
| P-I.8 | V8 | 94 | 9 | 41 | No (no rendered demo) |
| P-O.8 | V8 | 148 | 11 | 64 | No (no rendered demo) |

No working demo on a real device exists. Row 4 definitively fails.

---

## 4. Observed evidence

Source-level evidence only:

- Single-primary focus preserved (A.4 J5/J8): primary buttons, outline secondary, link tertiary, danger destructive
- Error/empty/loading states present: `.error-state`, `.empty-state`, `.loading-state`, `.notice.error`, `.notice.success`
- Notification placement internal note removed (A.4 J7 preserved): `"Notification entry placement remains a design decision"` removed from rendered UI
- Back-of-fence surfaces exist: closure, retention, error, help, support states
- Demo-only controls retained: demo credentials, example links, simulated download/clipboard
- Prototype-only disclaimers retained (U2): "This is a wireframe outcome. No actual account was closed."

No cold review performed. No demo on real device. Steps-to-value (U1) is an open CEO decision.

---

## 5. Assessment and score

**Verdict: NOT DONE.**

**Score: ≤3** (fails at least 5 of 7 diagnostic rows, including Row 4 — working demo on the real device — which is definitively failed).

Per the Steve Jobs Design Review skill: *"There is no 'pretty good'; state the score, the exact rows that failed, and the specific cuts or fixes required to reach 10/10."*

**Rows that failed:** Row 4 (no working demo on real device). Rows 1, 2, 3, 5, 6, 7 cannot be verified without rendered evidence and a cold review.

**Deficiency:** V9-16 (A.4 rendered acceptance), V9-17 (notification placement U3/P-277), U1 (steps-to-value) remain unaddressed.

---

## 6. Identified deficiency

| ID | Deficiency | Severity | Evidence |
|---|---|---|---|
| V9-16 | A.4 Steve Jobs Design Review source corrections — rendered acceptance | 2 | No browser available; deferred from Session 038 |
| V9-17 | Notification visibility / placement (U3 / P-277) — rendered verification | 2 | No browser + CEO decision; deferred from Session 038 |
| U1 | Steps-to-value — open product decision | — | CEO authorization needed for any flow change |

---

## 7. Recommended improvement

Complete V9-16 and V9-17 in Part B/C:
1. Render all states in a real browser on the target device
2. Perform a cold review as a customer (no walkthrough)
3. Measure steps-to-value (U1 requires CEO decision)
4. Audit error/empty/edge states against hero-screen quality (back of the fence)
5. Issue binary verdict with cut list and fix list
6. Resolve notification placement (U3/P-277) with CEO

---

## 8. Acceptance criteria

- Binary verdict issued (INSANELY GREAT or NOT DONE)
- Cut list and fix list ranked
- Unseen surfaces audited (empty/error/settings/email states to homepage standard)
- CEO/decider owns verdict
- Working demo on real device exists

---

## 9. Confidence and limitations

**Confidence:** Medium on the definitive failure (Row 4 — no demo exists); Low on all other rows (no rendered evidence).

**Limitations:**
- No browser available → no working demo on real device → Row 4 definitively fails
- No cold review performed
- Steps-to-value (U1) is an open CEO decision
- No independent review of A.4 source corrections (V9-15)

---

## 10. Comparison with historical audits

Session 038 (A.4) closed with source corrections complete (V7). Browser rendering, rendered acceptance, and CEO acceptance were deferred to V9. No rendered A.4 review exists in the repository.

---

## 11. Attribution

Direct CoS execution; no subagents, no executive/worker assignments, no independent review, no model switches, no fabricated approvals. Self-authored; requires independent review and CEO acceptance before acceptance.
