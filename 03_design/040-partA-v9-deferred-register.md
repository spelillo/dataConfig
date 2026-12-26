# Session 040 Part A — Updated V9 Deferred Register

**PROJECT:** dataConfig  
**STAGE:** 03 — Design / Prototypes  
**SESSION:** 040 · Part A — V9 Independent Holistic Design Assessment  
**DATE:** 2026-12-26  
**REPOSITORY:** https://github.com/spelillo/dataConfig  
**BRANCH:** main  
**V8 BASELINE COMMIT:** 259335d59fe8c3ae372401cc02ecba034bb240b4  
**DELIVERABLE:** 7 of 10 — Updated V9 deferred register

---

## Current Part A result

**Assessment complete. Acceptance withheld.** The [rendered A.1–A.5 report](040-partA-rendered-report.md) supersedes the earlier source-only conclusions below. All [94 individual](040-partA-I.md) and [148 organization](040-partA-O.md) entries received visual review. See [browser validation](040-partA-validation.md), [entry evidence](evidence/040-validation/README.md) and [independent QA](040-partA-independent-QA.md).

| Register items | Current disposition |
|---|---|
| V9-01, 03, 19, 20 | Rendered, captured and measured. AV1 naming flags require follow-up. |
| V9-02, 16, 18, 28–31 | Rendered judgments and historical reconciliation recorded. A.1 remains capped. Historical missing evidence cannot be recreated as past results. |
| V9-05, 13, 15, 26 | Traversal and independent reviews executed. QA-01 blocks recovery acceptance. QA-02 contradicts the expected sign-in boundary. |
| V9-04, 06–10, 12, 17, 21–25 | Carry QA probes and width evidence into Part B and later device and scale checks. No blanket workflow pass. |
| V9-11, 14, 27 and U1–U3 | Decisions remain with the CEO. |
| V9-32, 33 | Closed as availability blockers. Browser and independent reviewer were available. |

## Earlier targeted review

[Purposeful depth findings and acceptance tests](040-partA-depth.md) · [Screenshot index](evidence/040-depth/README.md)

Track the linked D-series as Part C proposals separately from V9-01–33. V9-32 tooling is available locally. U1–U3 remain open.


---

## Original assessment record


## 1. Purpose

Consolidated register of all V9 deferred findings (V9-01 through V9-31) plus open CEO decisions (U1, U2, U3/P-277). Part A assessed each finding against available evidence. No finding was silently resolved. New findings use unique IDs without replacing existing findings.

---

## 2. Register status summary

| Category | Count | Resolved in Part A | Remaining open |
|---|---|---|---|
| V9 deferred findings (V9-01 through V9-31) | 31 | 0 | 31 |
| Open CEO decisions (U1, U2, U3/P-277) | 3 | 0 | 3 |
| **Total** | **34** | **0** | **34** |

**Severity breakdown (all remaining):**
- Severity 3: 2 (V9-14, V9-27 — CEO acceptance)
- Severity 2: 26 (V9-01, 02, 04, 05, 06, 07, 13, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 28, 30)
- Severity 1: 6 (V9-03, 08, 09, 10, 11, 12, 29, 31)

**Skill breakdown (remaining):**
- A.1: V9-28, V9-29 (2)
- A.2: V9-30, V9-31 (2)
- A.3: V9-01 through V9-15 (15)
- A.4: V9-16, V9-17 (2)
- A.5: V9-18 through V9-26 (9)
- Cross-cutting/CEO: U1, U2, U3/P-277 (3)

---

## 3. Deferred findings detail

| ID | Origin | Skill | Prototype/route | Description | Severity | Status | Part A evidence | Remaining verification | Recommended part | Dependencies | Responsible |
|---|---|---|---|---|---|---|---|---|---|---|---|
| V9-01 | 037 | A.3 | All 242 states | Browser rendering + accessibility-tree verification | 2 | Open | Source only; no browser | Render all states; inspect a11y tree; screenshots | Part B | V9-01 | Independent QA |
| V9-02 | 037 | A.3 | All 242 states | Formal usability scoring | 2 | Open | Source only | Scorecard on rendered states | Part B/C | V9-01 | Independent QA |
| V9-03 | 037 | A.3 | All 242 states | Screenshot evidence | 1 | Open | Source only | Capture screenshots per state | Part B | V9-01 | Independent QA |
| V9-04 | 037 | A.3 | Shared modules + all states | Regression testing | 2 | Open | Source only | Run regression suite in browser | Part B | V9-01 | Independent QA |
| V9-05 | 037 | A.3 | All interactive states | Keyboard-only traversal | 2 | Open | Source only | Tab/walkthrough all interactive | Part B | V9-01 | Independent QA |
| V9-06 | 037 | A.3 | Clipboard behavior | Clipboard success/rejection/unavailable | 2 | Open | Source only | Trigger copy in browser | Part B | V9-01 | Independent QA |
| V9-07 | 037 | A.3 | Cross-prototype | External workflow navigation | 2 | Open | Source only | Browser nav through flows | Part B | V9-01 | Independent QA |
| V9-08 | 037 | A.3 | `#run-review?scenario=preflight-blocked` | preflight-blocked outcome | 1 | Open | Source only | Render preflight-blocked state | Part B | V9-01 | Independent QA |
| V9-09 | 037 | A.3 | `#dataset-details?scenario=preview-eight` | preview-eight outcome | 1 | Open | Source only | Render eight-row preview | Part B | V9-01 | Independent QA |
| V9-10 | 037 | A.3 | `#states?scenario=read&role=admin`, `#site-settings` | history.replaceState redirects | 1 | Open | Source only | Verify redirect without errors | Part B | V9-01 | Independent QA |
| V9-11 | 037 | A.3 | `closure-review` | closure-review base route decision | 1 | Open | Source only | Product decision on base route | Part B | CEO decision | Product |
| V9-12 | 037 | A.3 | `#sites`, `#help-detail` | Workbench route-shadowing regression | 1 | Open | Source only | Verify `#sites` renders "Sites" | Part B | V9-01 | Independent QA |
| V9-13 | 037 | A.3 | Profile discard/dirty lifecycle | 16 behaviors across nav/hash restoration | 2 | Open | Source only | Browser walkthrough | Part B | V9-01 | Independent QA |
| V9-14 | 037 | A.3 | V6 prototypes | CEO acceptance of V6 | 3 | Open | Source only | CEO review | Part D | V9-01–V9-13 | CEO |
| V9-15 | 037 | A.3 | P-I.6/P-O.6 source corrections | Independent QA review (A.3/A.4) | 2 | Open | No independent reviewer | QA inspects source corrections | Part C | V9-01–V9-13 | Independent QA |
| V9-16 | 038 | A.4 | P-I.7/P-O.7 | A.4 rendered acceptance | 2 | Open | Source only | Verify A.4 corrections rendered | Part B | V9-01 | Independent QA |
| V9-17 | 038 | A.4 | P-I.7/P-O.7 | Notification placement (U3/P-277) | 2 | Open | Source only; internal note removed | Verify placement matches P-277 decision | Part D | CEO decision (P-277) | Product |
| V9-18 | 039 | A.5 | P-I.8/P-O.8 | A.5 rendered acceptance | 2 | Open | 8/8 rows corrected (source) | Verify A.5 foundation rendered | Part B | V9-01 | Independent QA |
| V9-19 | 039 | A.5 | P-I.8/P-O.8 | Computed contrast + typography | 2 | Open | Source values only | Measure computed contrast/typography | Part B | V9-01 | Independent QA |
| V9-20 | 039 | A.5 | P-I.8/P-O.8 | Accessibility-tree inspection | 2 | Open | Source only | Inspect a11y tree; ARIA resolution | Part B | V9-01 | Independent QA |
| V9-21 | 039 | A.5 | P-I.8/P-O.8 | Responsive + target-device | 2 | Open | Source only | Breakpoint + device testing | Part C | V9-01 | Independent QA |
| V9-22 | 039 | A.5 | P-I.8/P-O.8 | Realistic-scale data | 2 | Open | Source only | Test with realistic volumes | Part C | V9-01 | Independent QA |
| V9-23 | 039 | A.5 | P-I.8/P-O.8 | Exceptional states + recovery | 2 | Open | Source only | Verify loading/empty/disabled/error/success/recovery | Part C | V9-01 | Independent QA |
| V9-24 | 039 | A.5 | P-I.8/P-O.8 | Organization/Site permissions | 2 | Open | Source only | Verify permission boundaries | Part C | V9-01 | Independent QA |
| V9-25 | 039 | A.5 | P-I.8 notifications-revoked | Notification access-sensitive behavior (R7) | 2 | Open | Source only; P-277 open | Verify notifications-revoked + scopedHidden | Part C | CEO decision (P-277) | Product |
| V9-26 | 039 | A.5 | P-I.8/P-O.8 | Independent QA review (A.5) | 2 | Open | No independent reviewer | QA inspects A.5 corrections | Part C | V9-01–V9-25 | Independent QA |
| V9-27 | 039 | A.5 | Consolidated V8 | CEO acceptance of V8 | 3 | Open | Source only | CEO review | Part D | V9-01–V9-26 | CEO |
| V9-28 | 035 | A.1 | P-I.4/P-O.4 | Hillclimb scoring — score every frozen row | 2 | Open | No scorecard; no evidence | Score every row; capture snapshots | Part B | V9-01 | Independent QA |
| V9-29 | 035 | A.1 | P-I.4/P-O.4 | Reconcile historical scores (8.9 vs 9.0; 8.7 vs 8.9) | 1 | Open | No historical arithmetic | Reconcile; document discrepancies | Part B | V9-28 | Independent QA |
| V9-30 | 036 | A.2 | P-I.5/P-O.5 | Incomplete heuristic documentation | 2 | Open | No rendered documentation | Complete documentation; reconcile | Part B | V9-01 | Independent QA |
| V9-31 | 036 | A.2 | P-I.5/P-O.5 | Historical audit reconciliation | 1 | Open | No historical statements | Reconcile with final corrections | Part B | V9-30 | Independent QA |

---

## 4. Open CEO decisions (preserved, not resolved)

| ID | Decision | Description | Status | Responsible |
|---|---|---|---|---|
| U1 | Steps-to-value | Open product decision; CEO authorization needed for any flow change | Open | CEO |
| U2 | Production copy | Prototype-only disclaimers retained; production copy pass deferred | Open | CEO / Product |
| U3 / P-277 | Notification placement | Notification entry placement remains open; rendered internal note removed (A.4 J7 preserved) | Open | CEO / Product |

---

## 5. Preserved items (confirmed in Part A)

| Item | Confirmation |
|---|---|
| U1 — Steps-to-value | Confirmed open; no flow change made |
| U2 — Production copy | Confirmed retained; prototype disclaimers present in source |
| U3/P-277 — Notification placement | Confirmed open; rendered internal note removed; no notification navigation invented |
| V9-25 — Notification access-sensitive behavior | Confirmed open; P-I.8 notifications-revoked + P-O.8 scopedHidden documented |

---

## 6. Newly discovered findings (Part A)

| ID | Origin | Skill | Description | Severity | Status | Recommended part | Responsible |
|---|---|---|---|---|---|---|---|
| V9-32 | 040 Part A | Cross-cutting | No browser tooling available — all 242 states unrendered; zero browser coverage | 4 (blocking) | Open | Part B (blocked until browser available) | CoS / Infrastructure |
| V9-33 | 040 Part A | Cross-cutting | No independent QA reviewer available — V9-15 and V9-26 cannot be performed | 3 (blocking) | Open | Part C (blocked until reviewer available) | CoS / CISO QA |
| V9-34 | 040 Part A | A.5 | Contrast values set in source (#4b5563 body ≈ 7:1; #6b7280 labels ≈ 4.65:1) but not verified under loaded browser fonts | 2 | Open | Part B | Independent QA |

---

## 7. Severity definitions (from handoff)

| Severity | Definition | V9 action |
|---|---|---|
| 4 | Catastrophic/blocking | Must be resolved before acceptance |
| 3 | Major task friction or misleading state | Must be resolved before acceptance |
| 2 | Material usability/focus/accessibility friction | Resolve or defer with sign-off |
| 1 | Cosmetic/minor | Resolve or defer with sign-off |
| 0 | Not a problem | No action |

---

## 8. Acceptance scope

Final acceptance applies to the consolidated V9 prototypes incorporating all five design skills (A.1–A.5), not V8 alone. No V9 item may be marked complete without evidence. No item may be silently marked resolved.

---

## 9. Attribution

Direct CoS execution; no subagents, no executive/worker assignments, no independent review, no model switches, no fabricated approvals. Self-authored; requires independent review and CEO acceptance before acceptance.
