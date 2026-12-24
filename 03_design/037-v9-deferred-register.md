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

## Deferred items

| ID | Item | Source | Reason for deferral |
|---|---|---|---|
| V9-01 | Browser rendering and rendered accessibility-tree verification for all 148 P-O.6 and 94 P-I.6 state examples | P-O.6.md:12; P-I.6.md:12 | No chromium/playwright/puppeteer available in this environment; jsdom-only testing performed. |
| V9-02 | Formal usability scoring (heuristic scorecard) | P-O.6.md:12; P-I.6.md:12 | Design-everyday-things source audit only; no usability scoring performed. |
| V9-03 | Screenshot evidence of rendered states | P-O.6.md:12; P-I.6.md:12 | No browser available. |
| V9-04 | Comprehensive regression testing across shared modules and all state examples | P-O.6.md:12; P-I.6.md:12 | Source-level checks and focused jsdom validation only. |
| V9-05 | Keyboard-only traversal verification | P-O.6.md:370; P-I.6.md | Source inspection only; not rendered. |
| V9-06 | Clipboard success / rejection / unavailable behavior in a browser | P-O.6.md:370 | Verified via jsdom mock of `navigator.clipboard.writeText`; browser behavior not confirmed. |
| V9-07 | Cross-prototype external workflow navigation (P-O.6 ↔ WF-038 / WF-039 return links and scenario parameters) | P-I.6.md IR-O06; P-O.6.md | Source-inspected for consistency; no historical assets modified; runtime verification required. |
| V9-08 | `preflight-blocked` (`#run-review`, scenario `preflight-blocked`) outcome confirmation | P-I.6.md IR-O05; P-O.6.md:56 | Registered as Review States link; `preflight-blocked` has no separate P-O.6 runtime implementation confirmed; V9 runtime confirmation required. |
| V9-09 | `preview-eight` (`#dataset-details`, scenario `preview-eight`) outcome confirmation | P-I.6.md IR-O05; P-O.6.md:56 | Registered as Review States link; eight-row preview branch exists in `P-O.6-workbench.js`; V9 runtime confirmation required. |
| V9-10 | Two `history.replaceState` SecurityError redirect fixtures (`#site/ST-004821/overview` via `#states?scenario=read&role=admin` and `#site-settings`) | P-O.6.md:370 | jsdom raises native SecurityError; expected redirect-to-overview behavior deferred to browser verification. |
| V9-11 | `closure-review` has no base route among fixtures (all four entries are fixtures: `closure-run`, `closure-owner`, `closure-ready`, `closure-unknown`) | Route-shadowing audit, Session 037 Part 3D | Intentional vs. accidental not decided; requires explicit product decision before any silent fix. |
| V9-12 | Workbench `register()` route-shadowing fix regression (shadowed bases `help-detail` and `sites`) | P-O.6.html `register()` fix | Source fix applied and verified via jsdom; browser-level regression of route rendering deferred. |
| V9-13 | Profile discard/dirty lifecycle across repeated navigation and hash restoration | `P-O.6-workbench.js` profile handlers | Verified 16/16 via jsdom; browser-level confirmation deferred. |
| V9-14 | CEO acceptance of V6 prototypes | P-O.6.md:12; P-I.6.md:12 | Not a design-stage deliverable; reserved for CEO. |
| V9-15 | Final independent QA review of Engineering work (P-I.6/P-O.6 source corrections) | AGENTS.md §2 (Engineering and Data & Generation work requires independent QA) | Independent QA reviewer not available in this session; gap reported, acceptance paused pending review. |

## Status conventions

- **Open:** not addressed in this session; candidate for V9.
- **Deferred to V9:** explicitly carried forward; not represented as complete.
- **No browser verdict:** jsdom-only evidence; not a substitute for rendered testing.

## Next action (V9)

Work through V9-01 through V9-15 in order, obtaining browser/rendered evidence and independent QA review before CEO acceptance. Do not treat source-level passes as acceptance.
