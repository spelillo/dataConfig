# Session 040 Part A — Prioritized Remediation Recommendations

**PROJECT:** dataConfig  
**STAGE:** 03 — Design / Prototypes  
**SESSION:** 040 · Part A — V9 Independent Holistic Design Assessment  
**DATE:** 2026-12-26  
**REPOSITORY:** https://github.com/spelillo/dataConfig  
**BRANCH:** main  
**V8 BASELINE COMMIT:** 259335d59fe8c3ae372401cc02ecba034bb240b4  
**DELIVERABLE:** 8 of 10 — Prioritized remediation recommendations

---

## Current Part A result

**Assessment complete. Acceptance withheld.** The [rendered A.1–A.5 report](040-partA-rendered-report.md) supersedes the earlier source-only conclusions below. All [94 individual](040-partA-I.md) and [148 organization](040-partA-O.md) entries received visual review. See [browser validation](040-partA-validation.md), [entry evidence](evidence/040-validation/README.md) and [independent QA](040-partA-independent-QA.md).

**Part C order.** First reconcile false support outcomes (IA4, O-G), restore profile navigation after dismissing discard (QA-01), and separate sign-in invitations from Owner navigation (QA-02). Next review labels (AV1/IA5), pending copy feedback (QA-03), the viewport constraint (AV2) and the state-specific IA and O candidates. Use D01–D07 for the visual pass. Repeat each linked acceptance test at its original scope and role. These are proposals only.

## Earlier targeted review

[Purposeful depth findings and acceptance tests](040-partA-depth.md) · [Screenshot index](evidence/040-depth/README.md)

**Part C candidates only.** Carry severity 2 findings as P2 and severity 1 refinements as P3. Review the task and expected attention order in Part B before selecting changes. Start with draft recovery and preview interpretation. Compare matched views at the same permissions and viewport against the linked tests. Preserve navy #162456, focus indicators and explicit status text. Reject decorative elevation or removal of useful feedback. Independent QA remains required before acceptance.


---

## Original assessment record


## 1. Purpose

Distinguish essential corrections from optional visual refinements. Prioritize actual customer experience improvements over superficial styling changes. Part A is an assessment only — no remediation is implemented here.

---

## 2. Priority framework

| Priority | Definition | Action timing |
|---|---|---|
| **P0 — Blocker** | Prevents any rendered acceptance; must be resolved before Part B can produce valid evidence | Before Part B |
| **P1 — Essential** | Material customer experience or accessibility issue; must be resolved before design acceptance | Part B |
| **P2 — Important** | Usability/friction issue; resolve or defer with sign-off | Part B/C |
| **P3 — Optional** | Cosmetic/visual refinement; deferrable | Part B/C or later |

---

## 3. P0 — Blockers (must be resolved before Part B can proceed)

| ID | Issue | Why it blocks | Recommended resolution | Owner |
|---|---|---|---|---|
| V9-32 | No browser tooling available — zero of 242 states rendered | All browser-dependent V9 items (V9-01 through V9-26) cannot be executed | Procure/install browser (Chromium/Chrome/Firefox) + Playwright or equivalent; or approve alternative rendering path | CoS / Infrastructure |
| V9-33 | No independent QA reviewer available — V9-15 and V9-26 cannot be performed | Independent QA is required before CEO acceptance; self-review does not count | Assign independent QA reviewer (not the session executor); or escalate to CEO for reviewer appointment | CoS / CISO QA |

---

## 4. P1 — Essential corrections (must be resolved before design acceptance)

These are actual customer experience improvements, not superficial styling.

| ID | Issue | Prototype(s) | Severity | Recommended remediation | Acceptance criteria |
|---|---|---|---|---|---|
| V9-01 | Browser rendering + accessibility-tree verification for all 242 states | Both | 2 | Render each state in real browser; inspect a11y tree; capture screenshots | All 242 states render without console errors; a11y tree matches source intent; screenshots archived |
| V9-05 | Keyboard-only traversal of all interactive controls | Both | 2 | Tab/keyboard walkthrough of all interactive states | All controls reachable and operable via keyboard; focus management verified |
| V9-19 | Computed contrast and typography verification | Both | 2 | Measure computed contrast (WCAG AA 4.5:1 body / 3:1 large); verify typography scale | All text meets WCAG AA; typography matches source scale |
| V9-20 | Accessibility-tree inspection | Both | 2 | Inspect a11y tree for all interactive states; verify ARIA resolution | A11y tree matches source intent; ARIA attributes resolve correctly |
| V9-23 | Exceptional states and recovery paths | Both | 2 | Verify loading, empty, disabled, error, success, recovery states render correctly | All exceptional states render with appropriate treatment; recovery paths functional |
| V9-24 | Organization/Site permissions | Both | 2 | Verify permission boundaries and access-sensitive behavior | Permission boundaries enforced; access-sensitive behavior correct |
| V9-25 | Notification access-sensitive behavior | P-I.8 + P-O.8 | 2 | Verify notifications-revoked (P-I.8) and scopedHidden (P-O.8) | Notification access-sensitive behavior verified; P-277 decision recorded |
| U3 / P-277 | Notification placement decision | Both | 2 | CEO decision on notification entry placement | Placement decision recorded; implemented consistently |
| V9-28 | Hillclimb scoring — score every frozen row with evidence | Both | 2 | Freeze scorecard; render states; score every row; capture snapshots | All rows scored with evidence; baseline and kept-round snapshots captured |

---

## 5. P2 — Important (resolve or defer with sign-off)

| ID | Issue | Prototype(s) | Severity | Recommended remediation | Acceptance criteria |
|---|---|---|---|---|---|
| V9-02 | Formal usability scoring (heuristic scorecard) | Both | 2 | Apply heuristic diagnostic to rendered states; score 0–4 per row | Scorecard complete; no severity-3/4 open without sign-off |
| V9-03 | Screenshot evidence of rendered states | Both | 1 | Capture full-page and component screenshots per state | Screenshot archive complete and linked to state IDs |
| V9-04 | Comprehensive regression testing | Both | 2 | Run full regression suite; verify shared modules | All regression tests pass; no regressions introduced |
| V9-06 | Clipboard behavior | Both | 2 | Trigger copy with permitted/denied/unavailable | Success toast only on resolve; fallback on rejection/unavailable |
| V9-07 | Cross-prototype external workflow navigation | Both | 2 | Browser nav through registration/login/restricted/membership | Return links and scenario parameters resolve correctly |
| V9-08 | preflight-blocked outcome | P-O.8 | 1 | Render preflight-blocked state | Blocked preflight UI renders with correct notice and disabled controls |
| V9-09 | preview-eight outcome | P-O.8 | 1 | Render eight-row preview | Eight-row preview renders correctly |
| V9-10 | history.replaceState redirect fixtures | Both | 1 | Verify redirect to overview without errors | Redirect occurs without errors; no stale content |
| V9-11 | closure-review base route decision | Both | 1 | Product decision on base route | Decision recorded; if added, renders; if intentional, documented |
| V9-12 | Workbench route-shadowing regression | P-O.8 | 1 | Verify `#sites` renders "Sites"; `#help-detail` default | No console errors; correct default renders |
| V9-13 | Profile discard/dirty lifecycle | P-I.8 | 2 | Browser walkthrough of profile edit, dirty state, discard modal | 16/16 behaviors confirmed; no duplicate modal |
| V9-16 | A.4 rendered acceptance | Both | 2 | Verify A.4 corrections in rendered state | Rendered acceptance of A.4 corrections |
| V9-18 | A.5 rendered acceptance | Both | 2 | Verify A.5 visual foundation rendered | Rendered acceptance of A.5 foundation |
| V9-21 | Responsive and target-device testing | Both | 2 | Test breakpoints and target-device walkthroughs | Layouts adapt correctly; target-device behavior verified |
| V9-22 | Realistic-scale data and content | Both | 2 | Test with realistic data volumes | UI handles realistic data without overflow/truncation |
| V9-26 | Independent QA review of A.5 source corrections | Both | 2 | Independent QA reviewer inspects A.5 corrections | QA review completed; all severity-3+ resolved or deferred with sign-off |
| V9-30 | Incomplete heuristic documentation | Both | 2 | Complete heuristic documentation for remaining screens | All heuristic documentation complete |
| U1 | Steps-to-value | Both | — | CEO decision on steps-to-value | CEO decision recorded |
| U2 | Production copy | Both | — | Production copy pass (replace prototype disclaimers) | Factual, human copy; no prototype-only disclaimers |

---

## 6. P3 — Optional visual refinements (deferrable)

| ID | Issue | Prototype(s) | Severity | Recommended remediation |
|---|---|---|---|---|
| V9-29 | Reconcile historical scores (8.9 vs 9.0; 8.7 vs 8.9) | Both | 1 | Document discrepancies; preserve history; no retroactive invention |
| V9-31 | Historical audit statements reconciliation | Both | 1 | Reconcile historical audit statements with final corrections |
| — | Justified exceptions (component-internal padding not on scale) | Both | — | Documented in reconciliation doc; no change needed unless rendered evidence shows issues |
| — | Prototype-only disclaimers (if not covered by U2) | Both | 1 | Replace with production copy if U2 is approved |

---

## 7. Prioritization rationale

**Customer experience over superficial styling:** The P1 list focuses on items that directly affect customer usability and accessibility (keyboard navigation, contrast, error states, permissions, notification behavior) rather than purely visual refinements.

**Dependencies:** V9-01 (browser rendering) is the gating dependency for nearly all P1 and P2 items. Without browser tooling, no rendered evidence can be produced, and no definitive design acceptance is possible.

**Independent QA:** V9-15 and V9-26 require an independent reviewer who is not the session executor. This is an organizational blocker (V9-33) that must be resolved before Part C.

---

## 8. Remediation boundaries (Part A only)

- No P-I.8 or P-O.8 source files are modified in Part A.
- No P-I.9 or P-O.9 is created.
- No historical prototype versions are modified.
- No recommended corrections are implemented in Part A.
- Part B does not begin until P0 blockers are resolved.

---

## 9. Attribution

Direct CoS execution; no subagents, no executive/worker assignments, no independent review, no model switches, no fabricated approvals. Self-authored; requires independent review and CEO acceptance before acceptance.
