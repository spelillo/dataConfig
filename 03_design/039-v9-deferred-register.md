# V9 Deferred Register — Consolidated (Sessions 035–039)

**PROJECT:** dataConfig  
**STAGE:** 03 — Design / Prototypes  
**SESSION:** 039 · Part 4 — A.5 Cross-Prototype Reconciliation closeout  
**PROTOTYPE VERSION:** V8 (P-I.8 and P-O.8)  
**REGISTER STATUS:** Open — all items deferred to V9; none implemented or verified in this session.  
**REPOSITORY:** https://github.com/spelillo/dataConfig  
**BRANCH:** main  
**V8 BASELINE COMMIT:** 259335d59fe8c3ae372401cc02ecba034bb240b4 (Session 039 Part 4)

## Purpose

This register consolidates every item explicitly deferred to V9 from Sessions 035, 036, 037, 038 and 039, including both prototypes (P-I and P-O series) and all five design skills (A.1 Hillclimb, A.2 UX Heuristics, A.3 Design of Everyday Things, A.4 Steve Jobs Design Review, A.5 Refactoring UI). Items are source-verified only unless marked otherwise; none carry a browser/rendered verdict. V9 (Session 040) independently assesses, tests, reconciles and improves the cumulative implementation of all five design skills across both prototypes.

## Source baseline

- **P-I.8:** 94 registered state examples, 9 groups, 41 routes (individual account prototype)
- **P-O.8:** 148 registered state examples, 11 groups, 64 routes (organization Sites/Workbench prototype)
- **Combined:** 242 registered state examples across both prototypes
- Source-level A.5 implementation complete (Session 039 Parts 1–4): 29/29 (P-I.8) + 25/25 (P-O.8) validator checks passed
- Historical assets unchanged vs pinned baseline commit 287951c

## Deferred items

| ID | Originating session | Skill | Affected prototype / route / component | Description | Severity | Status | Reason for deferral | Required V9 testing or remediation | Acceptance criteria | Dependencies | Responsible role |
|---|---|---|---|---|---|---|---|---|---|---|---|
| V9-01 | 037 | A.3 | All 148 P-O.6 + 94 P-I.6 states | Browser rendering and rendered accessibility-tree verification for all state examples | 2 | Deferred | Requires real browser; not available in source-only session | Render each registered state in real browser; inspect accessibility tree; capture screenshots | All 242 states render without console errors; accessibility tree matches source intent; screenshots archived | A.4 + A.5 complete | Independent QA |
| V9-02 | 037 | A.3 | All 242 states | Formal usability scoring (heuristic scorecard) | 2 | Deferred | Requires rendered states | Apply design-everyday-things quick diagnostic to rendered states; score 0–4 | Scorecard complete; no severity-3/4 finding open without sign-off | V9-01 | Independent QA |
| V9-03 | 037 | A.3 | All 242 states | Screenshot evidence of rendered states | 1 | Deferred | Requires real browser | Capture full-page and component screenshots for each state | Screenshot archive complete and linked to state IDs | V9-01 | Independent QA |
| V9-04 | 037 | A.3 | Shared modules + all state examples | Comprehensive regression testing across shared modules and all state examples | 2 | Deferred | Requires real browser | Run full regression suite; verify shared modules (WF-037-account.js, WF-037-help.js) and inline modules | All regression tests pass; no regressions introduced | V9-01 | Independent QA |
| V9-05 | 037 | A.3 | All interactive states | Keyboard-only traversal verification | 2 | Deferred | Requires real browser | Tab/keyboard-only walkthrough of all interactive states | All interactive controls reachable and operable via keyboard; focus management verified | V9-01 | Independent QA |
| V9-06 | 037 | A.3 | Clipboard behavior | Clipboard success/rejection/unavailable behavior in browser | 2 | Deferred | Requires real browser | Trigger copy action with clipboard permitted/denied/unavailable | Success toast only on resolve; fallback notice on rejection/unavailable; no false success claim | V9-01 | Independent QA |
| V9-07 | 037 | A.3 | Cross-prototype (P-O ↔ WF-038/039) | Cross-prototype external workflow navigation | 2 | Deferred | Requires real browser | Browser navigation through registration, login, restricted access, membership, ownership transfer, return paths | All return links and scenario parameters resolve correctly; authorization/ownership/access rules preserved | V9-01 | Independent QA |
| V9-08 | 037 | A.3 | `#run-review?scenario=preflight-blocked` | `preflight-blocked` outcome confirmation | 1 | Deferred | Requires real browser | Browser render of preflight-blocked state; verify blocked preflight UI | Blocked preflight UI renders with correct notice and disabled controls; no crash | V9-01 | Independent QA |
| V9-09 | 037 | A.3 | `#dataset-details?scenario=preview-eight` | `preview-eight` outcome confirmation | 1 | Deferred | Requires real browser | Browser render of eight-row preview; verify rendering | Eight-row preview renders correctly; no crash | V9-01 | Independent QA |
| V9-10 | 037 | A.3 | `#states?scenario=read&role=admin`, `#site-settings` | Two `history.replaceState` SecurityError redirect fixtures | 1 | Deferred | Requires real browser | Verify redirect to overview without console errors | Redirect occurs without errors; no stale content shown | V9-01 | Independent QA |
| V9-11 | 037 | A.3 | `closure-review` | `closure-review` has no base route among fixtures | 1 | Deferred | Product decision needed | Product decision on whether closure-review should have a base route | Decision recorded; if base route added, it renders; if intentional, documented as fixture-only | CEO decision | Product |
| V9-12 | 037 | A.3 | `#sites`, `#help-detail` | Workbench `register()` route-shadowing fix regression | 1 | Deferred | Requires real browser | Verify `#sites` renders "Sites"; `#help-detail` default renders "Support request SR-K7M4Q" | No console errors; correct default renders | V9-01 | Independent QA |
| V9-13 | 037 | A.3 | Profile discard/dirty lifecycle | Profile discard/dirty lifecycle across repeated navigation and hash restoration | 2 | Deferred | Requires real browser | Browser walkthrough of profile edit, dirty state, discard modal, Keep/Discard, hash restoration | 16/16 behaviors confirmed in browser; no duplicate modal; draft preserved/cleared correctly | V9-01 | Independent QA |
| V9-14 | 037 | A.3 | V6 prototypes | CEO acceptance of V6 prototypes | 3 | Deferred | Requires CEO review | Present V6 source implementation and V9 evidence to CEO | CEO accepts or returns with findings; acceptance recorded | V9-01 through V9-13 | CEO |
| V9-15 | 037 | A.3 | P-I.6/P-O.6 source corrections | Final independent QA review of Engineering work | 2 | Deferred | Requires independent reviewer | Independent QA reviewer inspects source corrections against audit findings | QA review completed; all severity-3+ findings resolved or deferred with sign-off | V9-01 through V9-13 | Independent QA |
| V9-16 | 038 | A.4 | P-I.7 / P-O.7 | A.4 Steve Jobs Design Review source corrections — rendered acceptance | 2 | Deferred | Requires real browser | Verify A.4 corrections in rendered state | Rendered acceptance of A.4 corrections | V9-01 | Independent QA |
| V9-17 | 038 | A.4 | P-I.7 / P-O.7 | Notification visibility / placement (U3 / P-277) — rendered verification | 2 | Deferred | Decision remains with Product | Verify notification placement behavior in rendered P-I.8/P-O.8 | Notification placement matches Product decision under P-277 | CEO decision (P-277) | Product |
| V9-18 | 039 | A.5 | P-I.8 / P-O.8 | A.5 Refactoring UI source implementation — rendered acceptance | 2 | Deferred | Requires real browser | Verify A.5 visual foundation in rendered states | Rendered acceptance of A.5 foundation (spacing, type, color, depth, components) | V9-01 | Independent QA |
| V9-19 | 039 | A.5 | P-I.8 / P-O.8 | Computed contrast and typography verification | 2 | Deferred | Requires real browser | Measure computed contrast (WCAG AA 4.5:1 body / 3:1 large) and typography scale | All text meets WCAG AA contrast; typography matches source scale | V9-01 | Independent QA |
| V9-20 | 039 | A.5 | P-I.8 / P-O.8 | Accessibility-tree inspection | 2 | Deferred | Requires real browser | Inspect accessibility tree for all interactive states | Accessibility tree matches source intent; ARIA attributes resolve correctly | V9-01 | Independent QA |
| V9-21 | 039 | A.5 | P-I.8 / P-O.8 | Responsive and target-device testing | 2 | Deferred | Requires real device/browser | Test responsive breakpoints and target-device walkthroughs | Layouts adapt correctly at all breakpoints; target-device behavior verified | V9-01 | Independent QA |
| V9-22 | 039 | A.5 | P-I.8 / P-O.8 | Realistic-scale data and content | 2 | Deferred | Requires realistic data | Test with realistic-scale data and content volumes | UI handles realistic data without overflow/truncation | V9-01 | Independent QA |
| V9-23 | 039 | A.5 | P-I.8 / P-O.8 | Exceptional states and recovery paths | 2 | Deferred | Requires real browser | Verify loading, empty, disabled, error, success, recovery states render correctly | All exceptional states render with appropriate treatment; recovery paths functional | V9-01 | Independent QA |
| V9-24 | 039 | A.5 | P-I.8 / P-O.8 | Organization and Site permissions | 2 | Deferred | Requires real browser | Verify permission boundaries and access-sensitive behavior | Organization/Site permission boundaries enforced; access-sensitive behavior correct | V9-01 | Independent QA |
| V9-25 | 039 | A.5 | P-I.8 notifications-revoked | Notification access-sensitive behavior (R7) | 2 | Deferred | P-I.8 notifications are account-level (no siteId); P-O.8 has scopedHidden for Site-scoped notifications; P-277 placement open | Verify P-I.8 notifications-revoked removal behavior; verify P-O.8 scopedHidden notice; confirm P-277 placement decision | Notification access-sensitive behavior verified; P-277 decision recorded | CEO decision (P-277) | Product |
| V9-26 | 039 | A.5 | P-I.8 / P-O.8 | Independent QA review of A.5 source corrections | 2 | Deferred | Requires independent reviewer | Independent QA reviewer inspects A.5 source corrections against audit findings | QA review completed; all severity-3+ findings resolved or deferred with sign-off | V9-01 through V9-25 | Independent QA |
| V9-27 | 039 | A.5 | Consolidated V8 prototypes | CEO acceptance of V8 prototypes | 3 | Deferred | Requires CEO review | Present V8 source implementation and V9 evidence to CEO | CEO accepts or returns with findings; acceptance recorded | V9-01 through V9-26 | CEO |
| V9-28 | 035 | A.1 | P-I.4 / P-O.4 | Hillclimb scoring — score every frozen row with evidence, capture baseline and kept-round snapshots, rank failures and apply one root-cause move per round if needed | 2 | Deferred | Requires browser rendering and scored rounds; not performed in Session 035 | Score every frozen row per Session 035 validation debt checklist; record score, stop reason, open rows and actual CEO judgment | All rows scored with evidence; baseline and kept-round snapshots captured; CEO judgment recorded | V9-01 | Independent QA |
| V9-29 | 035 | A.1 | P-I.4 / P-O.4 | Reconcile historical scores — individual stated 8.9 vs gains 9.0; organization 8.7 vs gains 8.9 | 1 | Deferred | Requires source review of historical score arithmetic | Reconcile historical scores; preserve history; do not treat arithmetic as independent rating | Historical scores reconciled; discrepancies documented; no retroactive invention of evidence | V9-28 | Independent QA |
| V9-30 | 036 | A.2 | P-I.5 / P-O.5 | Incomplete individual heuristic documentation for certain screens, Workbench steps and edge states | 2 | Deferred | Requires source review of heuristic documentation against Session 036 closeout exceptions | Complete heuristic documentation for remaining screens, Workbench steps and edge states; reconcile with final corrections | All heuristic documentation complete; no incomplete screen or edge state documentation | V9-01 | Independent QA |
| V9-31 | 036 | A.2 | P-I.5 / P-O.5 | Historical audit statements requiring reconciliation with final corrections | 1 | Deferred | Requires source review of historical audit statements | Reconcile historical audit statements with final A.2 corrections | Historical audit statements reconciled; discrepancies documented | V9-30 | Independent QA |

## Open CEO decisions (preserved, not resolved)

| ID | Decision | Description | Responsible role |
|---|---|---|---|
| U1 | Steps-to-value | Open product decision; CEO authorization needed for any flow change | CEO |
| U2 | Production copy | Prototype-only disclaimers retained; production copy pass deferred | CEO / Product |
| U3 / P-277 | Notification placement | Notification entry placement remains open; rendered internal note removed from UI (A.4 J7 preserved); no notification navigation invented | CEO / Product |

## Acceptance scope

Final acceptance applies to the consolidated V9 prototypes incorporating all five design skills (A.1–A.5: Hillclimb, UX Heuristics, Design of Everyday Things, Steve Jobs Design Review, Refactoring UI), not V8 alone. V8 (A.5, Session 039) is the current stage in the sequence; V9 holistic testing, remediation and acceptance (Session 040) must complete before final acceptance. No V9 item may be marked complete before A.4 and A.5 are complete.

- **Open:** not addressed in this session; candidate for V9.
- **Deferred to V9:** explicitly carried forward; not represented as complete.
- **No browser verdict:** source-level/jsdom-only evidence; not a substitute for rendered testing.
- **Source-level pass is not acceptance:** validator checks (29/29 P-I.8, 25/25 P-O.8) verify source structure only, not rendered quality.

## Next action (V9 / Session 040)

Work through V9-01 through V9-31 only after A.4 (V7, Session 038) and A.5 (V8, Session 039) are complete, obtaining browser/rendered evidence and independent QA review before CEO acceptance. Final acceptance applies to the consolidated V9 prototypes incorporating all five design skills (A.1–A.5). Do not treat source-level passes as acceptance. Session 039 closed under 03-R2 on December 25, 2026; final design acceptance remains pending.

**Closure update:** CEO closed Session 039 at source level on December 25, 2026. Session 040 is authorized for planning handoff only and has not started; begin execution only on a separate CEO directive. All 31 findings and three open CEO decisions remain outstanding.
