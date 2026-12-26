# Session 040 Part B — Browser Regression and Workflow Validation

**PROJECT:** dataConfig  
**STAGE:** 03 — Design / Prototypes  
**SESSION:** 040 · Part B — V9 Regression, Workflow and Usability Testing  
**DATE:** 2026-12-26  
**REPOSITORY:** https://github.com/spelillo/dataConfig  
**BRANCH:** main  
**V8 BASELINE COMMIT:** 259335d59fe8c3ae372401cc02ecba034bb240b4

---

## Result

**Browser regression and targeted workflow execution complete. Acceptance withheld.** All 242 registered V8 states rendered with a heading, an active main region or dialog, exact requested/final URL, zero page exceptions, zero console errors and zero duplicate IDs. Source validators remained 29/29 (individual) and 25/25 (organization). V9-04, V9-07, V9-08, V9-09 and V9-12 have direct browser results for Part C review. V9-06 and V9-13 pass their normal paths but remain qualified by QA-03 and QA-01. V9-10 has a safe-guard observation rather than the historical automatic redirect. V9-11 remains a CEO decision. No prototype file changed.

## Environment and reproduction

| Item | Value |
|---|---|
| Date | 2026-12-26 |
| Browser | Local installed Chrome 159.0.8154.113 (channel `chrome`) |
| Automation | Playwright 1.62.1 from local installed skill dependencies via `NODE_PATH` |
| Transport | Local HTTP server on ephemeral loopback port, serving only repository files under `03_design/` |
| Viewport | 1440 × 900 desktop; this is not a device or narrow-width test |
| Source baseline | `259335d`: SHA-256 matched for P-I.8.html, P-I.8-account.js, P-I.8-help.js, P-O.8.html, P-O.8-workbench.js |
| Evidence | [regression.json](evidence/040-partB/regression.json) · [workflows.json](evidence/040-partB/workflows.json) |

Run from the repository root:

```sh
NODE_PATH=/Users/seanpelillo/.claude/skills/gstack/node_modules \
  node 03_design/validation/040-partB-regression.cjs

NODE_PATH=/Users/seanpelillo/.claude/skills/gstack/node_modules \
  node 03_design/validation/040-partB-workflows.cjs
```

The scripts are read-only against prototypes. They write evidence only under `03_design/evidence/040-partB/`; Part A evidence was not overwritten. The Playwright/axe installation is local tooling, not a repository dependency.

## V9-04 · Full-state regression

| Measure | P-I.8 | P-O.8 |
|---|---:|---:|
| Registry links enumerated from live `#states` | 94 | 148 |
| State groups | 9 | 11 |
| States rendered with `h1` heading | 94 | 148 |
| Active main-region or dialog states | 91 main / 3 dialog | 140 main / 8 dialog |
| Empty region or missing heading | 0 | 0 |
| Requested vs final URL/hash mismatches | 0 | 0 |
| Page exceptions or console errors | 0 | 0 |
| States with duplicate IDs | 0 | 0 |
| States with skip link, rail navigation, profile trigger, sheet, feedback container | 94 | 148 |
| `html[lang="en"]` | 94 | 148 |

Both source validators ran fresh: `validate-039.js` 29 passed / 0 failed; `validate-039-part2.js` 25 passed / 0 failed. The complete per-state rows, headings, control counts and errors (empty) are in [regression.json](evidence/040-partB/regression.json). This supersedes source-only regression claims, but it is not independent QA and does not cover live services or production data.

## V9-06 · Clipboard behavior

Controlled clipboard modes were installed inside each test page: pending (unresolved promise), immediate resolve, reject and unavailable (no `clipboard` API). Each suite tested I76 (`P-I.8.html?scenario=received#help-receipt`), O130 (`P-O.8.html?scenario=received#help-receipt`) and O26 (`P-O.8.html?scenario=base#invite`, after creating a valid invitation link).

| Fixture | Pending | Immediate resolve | Reject | Unavailable |
|---|---|---|---|---|
| I76 `#help-receipt` | **Fail**: manual fallback appears before resolution; after resolve it changes to success | **Fail**: final message is the manual fallback, overwriting success | Pass: manual recovery | Pass: manual recovery |
| O130 `#help-receipt` | Pass | Pass | Pass | Pass |
| O26 `#invite` invitation link | Pass | Pass | Pass: selects the invitation field | Pass: selects the invitation field |

I76 evidence: pending and immediate-resolve calls both wrote `SR-K7M4Q` once. Pending snapshot was `"Select the reference to copy it manually."` then later `"Reference copied"`. Immediate-resolve snapshot ended at `"Select the reference to copy it manually."`. O130 and O26 produced one consistent result per attempt. This confirms QA-03 on the unchanged V8 baseline. See [findings](040-partB-findings.md#qa-03) and [workflows.json](evidence/040-partB/workflows.json).

## V9-07 · Cross-prototype navigation

All visible external workflow links were discovered from every registered state and traversed in a fresh browser page. Every destination loaded, reached the expected path/search/hash and heading, and browser Back restored the originating prototype URL/search/hash/heading.

| Navigation set | Count | Result |
|---|---:|---|
| Individual external unique targets | 20 | 20/20 passed |
| Organization external unique targets | 9 | 9/9 passed |
| Button-driven cross-prototype flows | 3 | 3/3 passed |

The three button flows were: individual account type → organization registration (`WF-038#register`), individual site invitation sign-in → invitation (`WF-036?scenario=invite-valid#invite/demo`), and organization switch → member home (`WF-038?scenario=home-member#home`). The legacy `WF-035.html#original/review` link in individual usage canonicalizes inside WF-035 to `#run/review`; the test records that expected alias while still verifying load and Back restoration. No console errors occurred. This is routing verification, not identity or production authorization certification.

## V9-08 · `preflight-blocked` outcome

`P-O.8.html?scenario=preflight-blocked#run-review` rendered heading **Review generation request** with the notice `"Preflight check failed. Return to versions and review the request."` in Chrome. `#wb-start-run` (Generate Data), `#wb-run-approve`, `#wb-run-format` and `#wb-run-seed` were present and disabled; `#wb-run-approve` was unchecked; **Return to versions** was enabled. No console or page errors occurred. Capture: [O81-preflight-blocked.png](evidence/040-partB/O81-preflight-blocked.png).

## V9-09 · `preview-eight` outcome

`P-O.8.html?scenario=preview-eight#dataset-details` rendered heading **Dataset details**. Choosing Preview rows produced **Showing 8 rows (maximum 25).** and exactly eight body rows with four columns (`ORDER_ID`, `CUSTOMER_ID`, `SUBTOTAL`, `DISCOUNT`). No console or page errors occurred. Capture: [O95-preview-eight.png](evidence/040-partB/O95-preview-eight.png).

## V9-10 · `history.replaceState` redirect fixtures

| Fixture | Browser observation | Console/page errors |
|---|---|---:|
| `P-O.8.html?scenario=read&role=admin#states` | Renders `#states` registry index, heading `Organization Sites and account`; remains on `#states` | 0 |
| `P-O.8.html?scenario=read&role=admin#site-settings` | Renders `Site settings` safe-denial panel explaining Automatic administrative Read cannot change settings; explicit Return to overview reaches `#site/ST-004821/overview` | 0 |
| `P-O.8.html?scenario=guest#home` | Redirects/canonicalizes to `#signed-out`, heading `Signed out` | 0 |
| `P-O.8.html?scenario=guest#sites` | `#signed-out`, heading `Signed out` | 0 |
| `P-O.8.html?scenario=restricted#home` | Redirects where the restriction requires Sites; final `#sites`, heading `Find or create an organization` | 0 |
| `P-I.8.html?scenario=base#logout` then `#home` after sign-out | Sign out reaches `#login`; direct `#home` then renders visitor welcome with clean URL state and no exception | 0 |

No `SecurityError` occurred. The historical expectation that `read/admin #states` and `#site-settings` automatically redirect to overview is **not** what V8 implements: `#states` is the intentionally accessible registry index, and `#site-settings` presents a safe denial with an explicit Return action. The replaceState fixtures that do redirect (`guest` → signed-out, restricted → Sites, profile hash restoration) work without errors. Capture: [O46-admin-settings-denied.png](evidence/040-partB/O46-admin-settings-denied.png). Part C should accept/document the safe-denial guard or specify a redirect; this is not a console-error failure.

## V9-11 · `closure-review` base route

Observed only; no product change:

- `P-I.8.html#closure-review` without a scenario lands on `#closure`, heading **Close account** (identity verification), not the review view.
- `P-I.8.html?scenario=closure-review#closure-review` renders `#closure-review`, heading **Review account closure**.
- `P-O.8.html#closure-review` without a scenario lands on `#closure`, heading **Close account** (verify identity).
- `P-O.8.html?scenario=closure-ready&role=member#closure-review` renders `#closure-review`, heading **Review account closure**.

Both prototypes have a runtime route that guards unverified base access by returning to identity verification; the question of whether a base fixture route should exist remains with the CEO.

## V9-12 · Workbench route-shadowing regression

| URL | Rendered heading | Route confirmed | Errors |
|---|---|---|---:|
| `P-O.8.html#sites` | Sites | `#sites` | 0 |
| `P-O.8.html#help-detail` | Support request SR-K7M4Q | `#help-detail` | 0 |
| `P-I.8.html#sites` | Build realistic synthetic datasets for your work. | visitor welcome (`#sites` is not an individual route) | 0 |

No route shadowing regression was observed.

## V9-13 · Profile discard/dirty lifecycle

`P-O.8.html?scenario=base#account-profile` was walked in real Chrome. The 16 normal-path checks in [workflows.json](evidence/040-partB/workflows.json) passed 16/16: initial form values and clean state; dirty on edit; modal opens with one Keep editing / Discard changes set; attempts during the modal do not duplicate it or change the route/dirty state; Keep closes the modal, preserves the draft and restores the hash; restoring the baseline clears dirty; the second modal opens; Discard clears dirty and navigates to `#account`; navigation to Home works afterwards. `beforeunload` was prevented while dirty.

**QA-01 remains in real Chrome.** After editing the first name and choosing Cancel, pressing Escape or the sheet × closes the dialog but leaves `discardPromptOpen === true` and `profileDirty === true`. Choosing Cancel again does nothing; `location.hash = "home"` is silently reverted to `#account-profile`; the draft remains retained but control is lost. After Keep, focus returned to the `Cancel` trigger (active text `Cancel`, no id), not the editor. Full trace is in [workflows.json](evidence/040-partB/workflows.json) under `profile.escape` and `profile.close`.

Supplemental individual parity (`P-I.8.html?scenario=base#profile`) showed the individual profile prompt opening, Keep preserving draft/dirty, and Discard reaching `#account`; no passive-dismiss parity defect was observed in that targeted check.

## QA-02 recheck

`P-O.8.html?scenario=invite-signin#site-invite` still renders the sign-in prompt `"Sign in with your matching verified organization account."` while the organization shell retains **Northstar Outfitters ORG-N5M8 · Owner**, `Organization home`, and an `Organization` link to `../wireframes/WF-039.html?role=owner#members`. The link loaded the organization Members destination. This confirms QA-02 in the unchanged V8 baseline. Capture: [O31-invite-signin.png](evidence/040-partB/O31-invite-signin.png); values in [workflows.json](evidence/040-partB/workflows.json) under `qa02`.

## Limits and acceptance

This run covers the Part B browser-dependent regression and workflow items listed above on desktop Chrome at 1440 × 900. It does not establish keyboard-only traversal, mobile/narrow layout, accessibility-tree quality, full usability scoring, production permissions, live services, realistic data scale or independent QA. QA-01, QA-02 and QA-03 remain open; V9-11 and the other CEO decisions remain open. No acceptance is granted.

**Execution record:** direct CoS execution using the local macOS shell and installed Chrome through Playwright; runtime presented as DeepSeek V4.1 Flash 1214 Free via provider `opencode`; reasoning effort, quota consumption and token telemetry were not exposed. No subagents, model switches, paid APIs or new spending were used. Evidence is reproducible and no model-specific claim is made beyond the recorded tool versions.
