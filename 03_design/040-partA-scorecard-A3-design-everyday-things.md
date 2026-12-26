# Session 040 Part A — Design Skill Scorecard A.3: Design of Everyday Things

**PROJECT:** dataConfig  
**STAGE:** 03 — Design / Prototypes  
**SESSION:** 040 · Part A — V9 Independent Holistic Design Assessment  
**DATE:** 2026-12-26  
**REPOSITORY:** https://github.com/spelillo/dataConfig  
**BRANCH:** main  
**SKILL:** A.3 — Design of Everyday Things (`SKILLS/design-everyday-things/SKILL.md`)  
**TARGET:** P-I.8 (V8, 94 states / 9 groups / 41 routes) and P-O.8 (V8, 148 states / 11 groups / 64 routes)  
**DELIVERABLE:** 4 of 10 — Scorecard A.3

---

## Current Part A result

**Assessment complete. Acceptance withheld.** The [rendered A.1–A.5 report](040-partA-rendered-report.md) supersedes the earlier source-only conclusions below. All [94 individual](040-partA-I.md) and [148 organization](040-partA-O.md) entries received visual review. See [browser validation](040-partA-validation.md), [entry evidence](evidence/040-validation/README.md) and [independent QA](040-partA-independent-QA.md).

## Earlier source assessment

## 1. Original skill requirement

The Design of Everyday Things skill focuses on discoverability and intuitiveness — bridging the Gulf of Execution ("How do I do what I want?") and the Gulf of Evaluation ("What happened? Did it work?").

**Scoring:** Score 2 points per satisfied row of the Quick Diagnostic (5 rows = 10 max). Bands: **9-10** = users act without instructions, understand every outcome, recover from any error; **5-6** = one gulf or error path is broken; **≤3** = users must consult a manual or routinely blame themselves.

**Seven principles:** Discoverability, Affordances, Signifiers, Mappings, Constraints, Feedback, Conceptual Models.

**Quick Diagnostic (5 rows):**
1. Can users figure out what to do?
2. Do users understand what happened?
3. Can users recover from errors?
4. Does the control layout match the output?
5. Are impossible/irrelevant options hidden?

**Error message checklist:** (1) Says what went wrong, (2) Says how to fix it, (3) Doesn't blame the user, (4) Preserves user's work, (5) Provides alternative path.

---

## 2. Scorecard (source-level only — no rendered evidence)

| # | Quick Diagnostic question | Verdict | Evidence (source-level) | Confidence |
|---|---|---|---|---|
| 1 | Can users figure out what to do? | Not verified | Affordances (styled buttons, bordered inputs), signifiers (labels, icons), navigation present in source; not rendered | Low |
| 2 | Do users understand what happened? | Not verified | toast(), .notice, .loading-state, .error-state, aria-live feedback present; not rendered | Low |
| 3 | Can users recover from errors? | Not verified | Error association/clearing, retry buttons, discard/keep modals present; not rendered | Low |
| 4 | Does the control layout match the output? | Not verified | Controls near content (edit buttons next to items), shell navigation consistent; not rendered | Low |
| 5 | Are impossible/irrelevant options hidden? | Not verified | `:disabled` states, `aria-invalid`, conditional rendering present; not rendered | Low |

---

## 3. Two Gulfs assessment (source-level observation)

| Gulf | Source-level observation | Can verify? | Status |
|---|---|---|---|
| Gulf of Execution ("How do I do what I want?") | Signifiers, affordances, constraints, mappings present in source | No | Source OK, rendered unverified |
| Gulf of Evaluation ("What happened?") | Feedback, visible state, error messages, progress indicators present in source | No | Source OK, rendered unverified |

---

## 4. Error message checklist (source-level observation)

| Checklist item | Source-level observation | Can verify? | Status |
|---|---|---|---|
| Says what went wrong (human language) | Error messages present in source | No | Source OK, rendered unverified |
| Says how to fix it | Fix direction present in some messages | No | Source OK, rendered unverified |
| Doesn't blame the user | No blaming language evident in source | No | Source OK, rendered unverified |
| Preserves user's work | Draft preservation logic present | No | Source OK, rendered unverified |
| Provides alternative path | Retry/back/cancel options present | No | Source OK, rendered unverified |

---

## 5. Affected prototype and state

| Prototype | Version | States | Groups | Routes | Scoreable? |
|---|---|---|---|---|---|
| P-I.8 | V8 | 94 | 9 | 41 | No (no rendered evidence) |
| P-O.8 | V8 | 148 | 11 | 64 | No (no rendered evidence) |

No individual state was rendered. No 10-second discoverability test was performed.

---

## 6. Observed evidence

Source-level evidence only:

- Signifiers: labels with `text-sm`, `font-semibold`, `ink-600`, `uppercase`; icons with labels
- Affordances: buttons styled with borders, radius, hover states; inputs with borders and placeholders
- Constraints: `:disabled{opacity:0.55;cursor:not-allowed}`, `aria-invalid`, input validation
- Feedback: `toast()` function (8000ms auto-dismiss), `.notice`, `.loading-state`, `.error-state`, `role="status"` feedback div
- Mappings: controls near content (edit buttons adjacent to items), consistent shell navigation
- Conceptual models: dashboard → configuration → generation → results flow visible in source
- Error recovery: discard confirmation modal, retry buttons, clear-error-on-input logic

No rendered verification of discoverability (10-second rule), Gulf of Execution/Evaluation, or error recovery in actual use.

---

## 7. Assessment and score

**Score:** Not assigned (insufficient evidence).

Per the Design of Everyday Things skill, scoring requires the Quick Diagnostic (2 points per satisfied row = 10 max). No rendered inspection was performed, so no row can be verified as satisfied. Source shows DET-appropriate structures but rendered discoverability cannot be verified.

**Deficiency:** V9-01 through V9-15 (browser rendering, accessibility-tree, keyboard, contrast, regression, clipboard, cross-prototype, outcomes, permissions) remain unaddressed and block A.3 rendered acceptance.

---

## 8. Identified deficiency

| ID | Deficiency | Severity | Evidence |
|---|---|---|---|
| V9-01 | Browser rendering and accessibility-tree verification for all states | 2 | No browser available; deferred from Session 037 |
| V9-02 | Formal usability scoring (heuristic scorecard) | 2 | No rendered states; deferred from Session 037 |
| V9-03 | Screenshot evidence of rendered states | 1 | No browser available; deferred from Session 037 |
| V9-04 | Comprehensive regression testing | 2 | No browser available; deferred from Session 037 |
| V9-05 | Keyboard-only traversal verification | 2 | No browser available; deferred from Session 037 |
| V9-06 | Clipboard behavior in browser | 2 | No browser available; deferred from Session 037 |
| V9-07 | Cross-prototype external workflow navigation | 2 | No browser available; deferred from Session 037 |
| V9-08 | preflight-blocked outcome confirmation | 1 | No browser available; deferred from Session 037 |
| V9-09 | preview-eight outcome confirmation | 1 | No browser available; deferred from Session 037 |
| V9-10 | history.replaceState redirect fixtures | 1 | No browser available; deferred from Session 037 |
| V9-11 | closure-review base route decision | 1 | No browser + CEO decision; deferred from Session 037 |
| V9-12 | Workbench route-shadowing regression | 1 | No browser available; deferred from Session 037 |
| V9-13 | Profile discard/dirty lifecycle | 2 | No browser available; deferred from Session 037 |

---

## 9. Recommended improvement

Complete V9-01 through V9-13 in Part B:
1. Render all 242 states in a real browser
2. Run the 5-row Quick Diagnostic on representative states across all groups
3. Walk core flows through the Seven Stages of Action
4. Verify error message checklist for every error state
5. Test keyboard-only traversal of all interactive controls
6. Verify profile discard/dirty lifecycle (16 behaviors)

---

## 10. Acceptance criteria

- Quick Diagnostic passed (all 5 rows satisfied)
- Both gulfs narrowed (execution and evaluation)
- Error message checklist complete for every error state
- 16/16 profile discard/dirty behaviors confirmed in browser

---

## 11. Confidence and limitations

**Confidence:** Low. No rendered evidence exists. Source-level structures are present but cannot verify actual discoverability.

**Limitations:**
- No browser available → no rendered views → no DET row can be verified
- No 10-second discoverability test performed
- No independent review of DET source corrections (V9-15)
- No accessibility-tree inspection (V9-20)

---

## 12. Comparison with historical audits

Session 037 (A.3) closed with source corrections complete (V6). Browser rendering, rendered accessibility-tree checks, screenshots, formal usability scoring, comprehensive regression testing, and CEO acceptance were all deferred to V9. No rendered DET assessment exists in the repository.

---

## 13. Attribution

Direct CoS execution; no subagents, no executive/worker assignments, no independent review, no model switches, no fabricated approvals. Self-authored; requires independent review and CEO acceptance before acceptance.
