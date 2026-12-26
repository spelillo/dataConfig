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

**Part B testing complete. Design acceptance withheld.** Both registries match the frozen Part A URLs and headings, including all 94 individual and 148 organization entries. The [Part C handoff](040-partC-handoff.md) consolidates design and workflow risks. The CEO retained safe denial with an explicit Return for V9-10 and mandatory identity verification for V9-11. [P-289 and P-290](../_shared/decision-log.md#session-040--part-b-decisions) supersede the earlier redirect expectation and open fixture question. U1–U3 remain open.

See the [independent access and notification checks](040-partB-access.md), [generation and recovery traces](evidence/040-partB/recovery.json) and [reconciled register](040-partB-v9-deferred-register.md). The original run at `50f53cb` remains available in history. This continuation adds repeatable checks for inventory loss, destination headings, Back on button flows and individual passive dismissal. The Site settings screenshot is now captured before Return.

## Environment and reproduction

| Item | Value |
|---|---|
| Date | 2026-12-26 |
| Browser | Local installed Chrome 159.0.8154.113 (channel `chrome`) |
| Automation | Playwright 1.62.1 from the local runtime via `NODE_PATH` |
| Transport | Local file URLs for access checks. Ephemeral loopback HTTP for regression, workflows and recovery. |
| Viewport | 1440 × 900 desktop; this is not a device or narrow-width test |
| Source baseline | `259335d`: SHA-256 matched for P-I.8.html, P-I.8-account.js, P-I.8-help.js, P-O.8.html, P-O.8-workbench.js |
| Evidence | [regression.json](evidence/040-partB/regression.json) · [workflows.json](evidence/040-partB/workflows.json) |

[Reproduction instructions and evidence](evidence/040-partB/README.md) include the test exit behavior. The tests write only evidence. No product changes were authorized.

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

The regression script now compares the full ordered URLs and headings against the archived Part A registries, independently of the current state list. Both inventories matched. Both source validators ran fresh: `validate-039.js` 29 passed / 0 failed; `validate-039-part2.js` 25 passed / 0 failed. The complete per-state rows, headings, control counts and errors (empty) are in [regression.json](evidence/040-partB/regression.json). This supersedes source-only regression claims, but it is not independent QA and does not cover live services or production data.

## V9-06 · Clipboard behavior

Controlled clipboard modes were installed inside each test page: pending (unresolved promise), immediate resolve, reject and unavailable (no `clipboard` API). Each suite tested I76 (`P-I.8.html?scenario=received#help-receipt`), O130 (`P-O.8.html?scenario=received#help-receipt`) and O26 (`P-O.8.html?scenario=base#invite`, after creating a valid invitation link).

| Fixture | Pending | Immediate resolve | Reject | Unavailable |
|---|---|---|---|---|
| I76 `#help-receipt` | **Fail**: manual fallback appears before resolution; after resolve it changes to success | **Fail**: final message is the manual fallback, overwriting success | Pass: manual recovery | Pass: manual recovery |
| O130 `#help-receipt` | Pass | Pass | Pass | Pass |
| O26 `#invite` invitation link | Pass | Pass | Pass: selects the invitation field | Pass: selects the invitation field |

I76 evidence: pending and immediate-resolve calls both wrote `SR-K7M4Q` once. Pending snapshot was `"Select the reference to copy it manually."` then later `"Reference copied"`. Immediate-resolve snapshot ended at `"Select the reference to copy it manually."`. O130 and O26 produced one consistent result per attempt. This confirms QA-03 on the unchanged V8 baseline. See [findings](040-partB-findings.md#qa-03) and [workflows.json](evidence/040-partB/workflows.json).

## V9-07 · Cross-prototype navigation

The tests scanned every registered entry for visible wireframe links and traversed one instance per unique destination per prototype in a fresh page. Every destination loaded, reached the expected path/search/hash and heading, and browser Back restored the originating prototype URL/search/hash/heading.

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

<a id="v9-10"></a>

## V9-10 · `history.replaceState` redirect fixtures

| Fixture | Browser observation | Console/page errors |
|---|---|---:|
| `P-O.8.html?scenario=read&role=admin#states` | Renders `#states` registry index, heading `Organization Sites and account`; remains on `#states` | 0 |
| `P-O.8.html?scenario=read&role=admin#site-settings` | Renders `Site settings` safe-denial panel explaining Automatic administrative Read cannot change settings; explicit Return to overview reaches `#site/ST-004821/overview` | 0 |
| `P-O.8.html?scenario=guest#home` | Redirects/canonicalizes to `#signed-out`, heading `Signed out` | 0 |
| `P-O.8.html?scenario=guest#sites` | `#signed-out`, heading `Signed out` | 0 |
| `P-O.8.html?scenario=restricted#home` | Redirects where the restriction requires Sites; final `#sites`, heading `Find or create an organization` | 0 |
| `P-I.8.html?scenario=base#logout` then `#home` after sign-out | Sign out reaches `#login`; direct `#home` then renders visitor welcome with clean URL state and no exception | 0 |

No `SecurityError` occurred. The historical expectation that `read/admin #states` and `#site-settings` automatically redirect to overview is **not** what V8 implements: `#states` is the intentionally accessible registry index, and `#site-settings` presents a safe denial with an explicit Return action. The replaceState fixtures that do redirect (`guest` → signed-out, restricted → Sites, profile hash restoration) work without errors. Capture: [O46-admin-settings-denied.png](evidence/040-partB/O46-admin-settings-denied.png). **P-289 approved.** Preserve the denial and the same-Site Return action.

<a id="v9-11"></a>

## V9-11 · `closure-review` base route

P-290 preserves the following behavior in both prototypes.

- `P-I.8.html#closure-review` without a scenario lands on `#closure`, heading **Close account** (identity verification), not the review view.
- `P-I.8.html?scenario=closure-review#closure-review` renders `#closure-review`, heading **Review account closure**.
- `P-O.8.html#closure-review` without a scenario retains `#closure-review` in the address bar and shows **Close account** with identity verification only. The original report incorrectly described a hash change. The check now inspects the visible gate and absence of destructive confirmation on both prototypes.
- `P-O.8.html?scenario=closure-ready&role=member#closure-review` renders `#closure-review`, heading **Review account closure**.

The scenario links model a previously verified fixture. Their presence provides no evidence of production identity enforcement.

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

Supplemental individual parity (`P-I.8.html?scenario=base#profile`) showed the individual profile prompt opening, Keep preserving draft/dirty, and Discard reaching `#account`; both Escape and × retained Changed, closed the prompt and allowed Cancel to reopen it.

## QA-02 recheck

`P-O.8.html?scenario=invite-signin#site-invite` still renders the sign-in prompt `"Sign in with your matching verified organization account."` while the organization shell retains **Northstar Outfitters ORG-N5M8 · Owner**, `Organization home`, and an `Organization` link to `../wireframes/WF-039.html?role=owner#members`. The link loaded the organization Members destination. This confirms QA-02 in the unchanged V8 baseline. Capture: [O31-invite-signin.png](evidence/040-partB/O31-invite-signin.png); values in [workflows.json](evidence/040-partB/workflows.json) under `qa02`.

## Supplemental tests and reconciliation

| Test | Result | Remaining concern |
|---|---|---|
| [Access and notifications](040-partB-access.md) | 128 of 129 checks passed across role, scope, notification and identity conditions. | QA-02 still exposes Owner navigation on the invitation sign-in fixture. This is a prototype inconsistency. |
| [Active runs and exceptional recovery](evidence/040-partB/recovery.json) | 21 of 21 transition checks passed. O105 verifies the settled Signed out heading and disappearance of the run warning after the route changes. | A successful transition can still show misleading labels. Preserve IA4 and O-G for correction. |
| [Part A reconciliation](040-partB-v9-deferred-register.md) | All 33 register items reviewed. P-289 and P-290 settle V9-10 and V9-11. | U1–U3 and final acceptance remain with the CEO. |

## Limits and acceptance

The desktop evidence covers local prototype behavior. It cannot establish production permissions, service behavior or usability on physical devices. The [Part A validation](040-partA-validation.md) and [independent review](040-partA-independent-QA.md) remain in force. Independent retesting follows authorized V9 corrections. No V8 source changes, V9 implementation, sign-off or Stage 04 transition.

**Execution record.** The original agent recorded its environment at `50f53cb`. For this continuation the CTO led reconciliation and reviewed one worker’s generation and recovery tests. The CISO independently tested access and notifications. A usage limit interrupted the first review. The CTO and CISO resumed after reset. CoS corrected the V9-11 checks to test the visible identity gate, tightened O105 and reran the supplemental suites. CoS extended the existing regression and workflow checks and verified the reports, decisions and baseline. OpenAI agents used inherited settings. Exact variants, tiers, effort and usage were unavailable. No new paid capacity.
