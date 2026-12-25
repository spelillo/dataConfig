# V9 Deferred Register — Session 037 (Part 3D)

**PROJECT:** dataConfig  
**STAGE:** 03 — Design / Prototypes  
**SESSION:** 037 · Part 3D — Design / Prototypes closeout  
**PROTOTYPE VERSION:** V6 (P-I.6 and P-O.6)  
**REGISTER STATUS:** Open — all items deferred to V9; none implemented or verified in this session.  
**REPOSITORY:** https://github.com/spelillo/dataConfig  
**BRANCH:** main

## Purpose

This register consolidates every item explicitly deferred to V9 from Session 037 (Parts 3A–3D), including both prototypes, so V9 can pick up without re-deriving rationale. Items are source-verified only unless marked otherwise; none carry a browser/rendered verdict.

## Deferred items (V9-01 through V9-15)

| ID | Item | Verification method | Acceptance condition |
|---|---|---|---|
| V9-01 | Browser rendering and rendered accessibility-tree verification for all 148 P-O.6 and 94 P-I.6 state examples | Render each registered state in a real browser; inspect accessibility tree; capture screenshots. | All 242 states render without console errors; accessibility tree matches source intent; screenshots archived. |
| V9-02 | Formal usability scoring (heuristic scorecard) | Apply `design-everyday-things` quick diagnostic (discoverability, evaluation, error recovery, mapping, constraints) to rendered states; score 0–4. | Scorecard completed for all 242 states; no severity-3 or severity-4 finding remains open without sign-off. |
| V9-03 | Screenshot evidence of rendered states | Capture full-page and component screenshots for each state. | Screenshot archive complete and linked to state IDs. |
| V9-04 | Comprehensive regression testing across shared modules and all state examples | Run full regression suite in browser; verify shared modules (`WF-037-account.js`, `WF-037-help.js`) and inline modules. | All regression tests pass; no regressions introduced. |
| V9-05 | Keyboard-only traversal verification | Tab/keyboard-only walkthrough of all interactive states. | All interactive controls reachable and operable via keyboard; focus management verified. |
| V9-06 | Clipboard success / rejection / unavailable behavior in a browser | Trigger copy action in browser with clipboard permitted, denied, and unavailable. | Success toast only on resolve; fallback notice and manual-copy guidance on rejection/unavailable; no false success claim. |
| V9-07 | Cross-prototype external workflow navigation (P-O.6 ↔ WF-038 / WF-039) | Browser navigation through registration, login, restricted access, membership, ownership transfer, return paths. | All return links and scenario parameters resolve correctly; authorization/ownership/access rules preserved. |
| V9-08 | `preflight-blocked` (`#run-review`, scenario `preflight-blocked`) outcome confirmation | Browser render of `#run-review?scenario=preflight-blocked`; verify blocked preflight UI. | Blocked preflight UI renders with correct notice and disabled controls; no crash. |
| V9-09 | `preview-eight` (`#dataset-details`, scenario `preview-eight`) outcome confirmation | Browser render of `#dataset-details?scenario=preview-eight`; verify eight-row preview. | Eight-row preview renders correctly; no crash. |
| V9-10 | Two `history.replaceState` SecurityError redirect fixtures | Browser render of `#states?scenario=read&role=admin` and `#site-settings`; verify redirect to overview. | Redirect to overview occurs without console errors; no stale content shown. |
| V9-11 | `closure-review` has no base route among fixtures | Product decision on whether `closure-review` should have a base route; implement if decided. | Decision recorded; if base route added, it renders; if intentional, documented as fixture-only. |
| V9-12 | Workbench `register()` route-shadowing fix regression | Browser render of `#sites` and `#help-detail` default; verify no regression. | `#sites` renders "Sites"; `#help-detail` default renders "Support request SR-K7M4Q"; no console errors. |
| V9-13 | Profile discard/dirty lifecycle across repeated navigation and hash restoration | Browser walkthrough of profile edit, dirty state, discard modal, Keep/Discard, hash restoration. | 16/16 jsdom-verified behaviors confirmed in browser; no duplicate modal; draft preserved/cleared correctly. |
| V9-14 | CEO acceptance of V6 prototypes | Present V6 source implementation and V9 evidence to CEO. | CEO accepts or returns with findings; acceptance recorded. |
| V9-15 | Final independent QA review of Engineering work (P-I.6/P-O.6 source corrections) | Independent QA reviewer inspects source corrections against audit findings. | QA review completed; all severity-3+ findings resolved or deferred with sign-off. |

## Acceptance scope

Final acceptance applies to the consolidated V9 prototypes incorporating all five design skills (A.1–A.5: Hillclimb, UX Heuristics, Design of Everyday Things, Steve Jobs Design Review, Refactoring UI), not V6 alone. V6 (A.3) is one stage in the sequence; A.4 (V7, Session 038) and A.5 (V8, Session 039) must complete before V9 holistic testing, remediation and acceptance (Session 040). No V9 item may be marked complete before A.4 and A.5 are complete.

- **Open:** not addressed in this session; candidate for V9.
- **Deferred to V9:** explicitly carried forward; not represented as complete.
- **No browser verdict:** jsdom-only evidence; not a substitute for rendered testing.

## Next action (V9)

Work through V9-01 through V9-15 only after A.4 (V7, Session 038) and A.5 (V8, Session 039) are complete, obtaining browser/rendered evidence and independent QA review before CEO acceptance. Final acceptance applies to the consolidated V9 prototypes incorporating all five design skills (A.1–A.5), not V6 alone. Do not treat source-level passes as acceptance.
