# Session 040 / V9 Handoff — A.1–A.5 Holistic Testing and Acceptance

**PROJECT:** dataConfig  
**STAGE:** 03 — Design / Prototypes  
**SESSION:** 040 (planned) — V9 Holistic Testing, Remediation and Acceptance  
**HANDOFF FROM:** Session 039 (A.5 Refactoring UI, Parts 1–4 complete at source level)  
**DATE:** 2026-12-26  
**REPOSITORY:** https://github.com/spelillo/dataConfig  
**BRANCH:** main  
**V8 BASELINE COMMIT:** 259335d59fe8c3ae372401cc02ecba034bb240b4  

## 1. Objective

The objective of V9 (Session 040) is to independently assess, test, reconcile and improve the cumulative implementation of all five design skills (A.1 Hillclimb, A.2 UX Heuristics, A.3 Design of Everyday Things, A.4 Steve Jobs Design Review, A.5 Refactoring UI) across both prototypes (P-I.8 individual, P-O.8 organization). Session 040 obtains browser/rendered evidence and independent QA review before CEO acceptance. Session 040 does NOT begin executing remediation — it establishes the execution plan and performs independent assessment first.

**Do not begin executing Session 040. Do not create P-I.9 or P-O.9. Do not begin Stage 04. Do not claim final design acceptance.**

## 2. Authoritative references

| Reference | Path | Purpose |
|---|---|---|
| Session 039 checkpoint | `03_design/039-session-checkpoint.md` | Session 039 execution state |
| A.5 audit (individual) | `03_design/039-part1-a5-audit.md` | P-I.8 A.5 findings and traceability |
| A.5 audit (organization) | `03_design/039-part2-a5-audit.md` | P-O.8 A.5 findings and traceability |
| Cross-prototype reconciliation | `03_design/039-part3-reconciliation.md` | V8 visual baseline + claim boundaries |
| V9 deferred register | `03_design/039-v9-deferred-register.md` | Consolidated V9-01 through V9-31 |
| Implementation reports | `03_design/039-part{1,2,3}-implementation-report.md` | Execution history per part |
| Validation results | `03_design/validation/039-part{1,2,3}-results.md` | Observed validator output |
| Validators | `03_design/validation/validate-039.js`, `validate-039-part2.js` | Portable source validators |
| Product requirements | `01_product/requirements.md` | Product-level requirements |
| Decision log | `_shared/decision-log.md` | P-277 notification placement, etc. |
| WF-037 individual desktop | `03_design/wireframes/WF-037.md` | Individual wireframe direction |
| WF-040 final desktop | `03_design/wireframes/WF-040.md` | Final desktop wireframe |

## 3. Complete prototype inventory (V8 baseline)

| Prototype | Version | States | Groups | Routes | Source files |
|---|---|---|---|---|---|
| P-I.8 | V8 | 94 | 9 | 41 | `P-I.8.html`, `P-I.8-account.js`, `P-I.8-help.js` |
| P-O.8 | V8 | 148 | 11 | 64 | `P-O.8.html`, `P-O.8-workbench.js` |
| **Combined** | | **242** | **20** | **105** | |

## 4. Consolidated V9 deferred register

All items from `03_design/039-v9-deferred-register.md` (V9-01 through V9-31) plus open CEO decisions U1, U2, U3/P-277. V9-01 through V9-15 originate from Session 037 (A.3); V9-16 through V9-27 originate from Sessions 038–039 (A.4/A.5).

## 5. Recommended V9 testing sequence

**Phase 1 — Independent assessment (no remediation):**
1. V9-01: Browser rendering + accessibility-tree verification for all 242 states
2. V9-19: Computed contrast and typography verification
3. V9-20: Accessibility-tree inspection
4. V9-05: Keyboard-only traversal verification
5. V9-21: Responsive and target-device testing
6. V9-22: Realistic-scale data and content testing
7. V9-23: Exceptional states and recovery paths
8. V9-24: Organization and Site permissions

**Phase 2 — Regression and workflow testing:**
9. V9-04: Comprehensive regression testing across shared modules
10. V9-06: Clipboard behavior
11. V9-07: Cross-prototype external workflow navigation
12. V9-08: `preflight-blocked` outcome confirmation
13. V9-09: `preview-eight` outcome confirmation
14. V9-10: `history.replaceState` redirect fixtures
15. V9-11: `closure-review` base route decision
16. V9-12: Workbench route-shadowing regression
17. V9-13: Profile discard/dirty lifecycle

**Phase 3 — Usability and acceptance:**
18. V9-02: Formal usability scoring (heuristic scorecard)
19. V9-03: Screenshot evidence
20. V9-15: Independent QA review of Engineering work
21. V9-26: Independent QA review of A.5 source corrections
22. V9-14: CEO acceptance of V6 prototypes
23. V9-27: CEO acceptance of V8 prototypes

**Phase 4 — Open CEO decisions:**
24. V9-17: Notification visibility / placement (U3 / P-277)
25. U1: Steps-to-value (product decision)
26. U2: Production copy (production pass)

## 6. Required browser and functional testing

- Real browser rendering of all 242 registered states
- Accessibility-tree inspection for all interactive states
- Computed contrast measurement (WCAG AA: 4.5:1 body / 3:1 large)
- Typography scale verification against source values
- Keyboard-only traversal of all interactive controls
- Responsive breakpoint testing
- Target-device walkthroughs
- Realistic-scale data and content volumes
- Exceptional state verification (loading, empty, disabled, error, success, recovery)
- Organization/Site permission boundary enforcement
- Notification access-sensitive behavior (P-I.8 notifications-revoked, P-O.8 scopedHidden)
- Clipboard success/rejection/unavailable behavior
- Cross-prototype workflow navigation

## 7. Independent QA responsibilities

- Independent QA reviewer (not the session executor) inspects source corrections against audit findings
- V9-15: Final independent QA review of Engineering work (A.3/A.4 source corrections)
- V9-26: Independent QA review of A.5 source corrections
- QA review completed; all severity-3+ findings resolved or deferred with sign-off
- No subagent or self-review counts as independent QA

## 8. Design skill assessment methodology

Each of the five design skills (A.1–A.5) is assessed independently against its skill document:

| Skill | Session | Version | Source status | Rendered status |
|---|---|---|---|---|
| A.1 Hillclimb | 035 | V4 | Provisional source remediation | Deferred to V9 |
| A.2 UX Heuristics | 036 | V5 | Source corrections | Deferred to V9 |
| A.3 Design of Everyday Things | 037 | V6 | Source complete | Deferred to V9 |
| A.4 Steve Jobs Design Review | 038 | V7 | Source corrections | Deferred to V9 |
| A.5 Refactoring UI | 039 | V8 | Source complete (29/29 + 25/25) | Deferred to V9 |

Final acceptance applies to the consolidated V9 prototypes incorporating all five skills, not V8 alone.

## 9. Regression testing expectations

- All regression tests pass in browser
- No regressions introduced across shared modules (WF-037-account.js, WF-037-help.js) and inline modules
- Registration group counts, route uniqueness, and wiring preserved
- A.1–A.4 source corrections preserved (no regression)
- Historical assets unchanged vs pinned baseline 287951c

## 10. Defect severity and remediation procedures

| Severity | Definition | V9 action |
|---|---|---|
| 4 | Catastrophic/blocking | Must be resolved before acceptance |
| 3 | Major task friction or misleading state | Must be resolved before acceptance |
| 2 | Material usability/focus/accessibility friction | Resolve or defer with sign-off |
| 1 | Cosmetic/minor | Resolve or defer with sign-off |
| 0 | Not a problem | No action |

No V9 item may be marked complete without evidence. No item may be silently marked resolved.

## 11. Final acceptance criteria

- All 242 states render without console errors in real browser
- Accessibility tree matches source intent
- Computed contrast meets WCAG AA (4.5:1 body / 3:1 large)
- Typography matches source scale
- All interactive controls reachable and operable via keyboard
- No severity-3 or severity-4 finding remains open without sign-off
- Independent QA review completed (V9-15, V9-26)
- CEO acceptance granted (V9-14, V9-27)
- Open CEO decisions (U1, U2, U3/P-277) recorded with disposition

## 12. CEO approval gates

- V9-14: CEO acceptance of V6 prototypes
- V9-27: CEO acceptance of V8 prototypes
- U1/U2/U3: CEO/Product decisions on open product questions

Final CEO acceptance is NOT pre-granted. Session 040 does not establish final design acceptance.

## 13. Sessioned execution plan (~70,000 tokens per part within Session 040)

**Session 040 Part A (V9 Phase 1 — Independent assessment):**
- Browser rendering + accessibility-tree verification for all 242 states (V9-01)
- Computed contrast and typography verification (V9-19)
- Accessibility-tree inspection (V9-20)
- Keyboard-only traversal (V9-05)
- Screenshot evidence (V9-03)

**Session 040 Part B (V9 Phase 2 — Regression and workflow):**
- Comprehensive regression testing (V9-04)
- Clipboard behavior (V9-06)
- Cross-prototype workflow navigation (V9-07)
- Outcome confirmations (V9-08, V9-09, V9-10, V9-11, V9-12)
- Profile discard/dirty lifecycle (V9-13)

**Session 040 Part C (V9 Phase 3 — Usability and acceptance):**
- Formal usability scoring (V9-02)
- Independent QA reviews (V9-15, V9-26)
- Responsive/target-device testing (V9-21)
- Realistic-scale data (V9-22)
- Exceptional states (V9-23)
- Organization/Site permissions (V9-24)

**Session 040 Part D (V9 Phase 4 — CEO acceptance):**
- Notification placement decision (V9-17, U3/P-277)
- Steps-to-value decision (U1)
- Production copy decision (U2)
- CEO acceptance of V6 and V8 (V9-14, V9-27)
- Session 040/V9 closeout

Prioritize independent assessment before remediation. Do not begin executing Session 040 from this handoff.

## 14. Attribution

Direct CoS execution; no subagents, no executive/worker assignments, no independent review, no model switches, no fabricated approvals. Self-authored; requires independent review and CEO acceptance before acceptance.

**Closure update:** CEO closed Session 039 at source level on December 25, 2026. Session 040 is authorized for planning handoff only and has not started; begin execution only on a separate CEO directive. All 31 findings and three open CEO decisions remain outstanding.

## Session 040 pre-session integration

Read [040-pre-doc.md](040-pre-doc.md) before 03-R1. It integrates the CEO-requested Okular-inspired Functional Simplicity lens into Parts A–D, explicitly adds V9-28–31 assessment and V9-25 testing, and places remediation after independent assessment and authorized scope. Preserve the detailed testing inventory above. This is planning only; Session 040 remains not started.
