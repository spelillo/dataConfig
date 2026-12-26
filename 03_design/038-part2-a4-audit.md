# Session 038 Part 2 — A.4 Steve Jobs design review and implementation

**PROJECT:** dataConfig
**STAGE:** 03 — Design / Prototypes
**SESSION:** 038 · Part 2 — Task A.4 (organization/Sites/Workbench prototype)
**BASELINE:** P-O.6 plus version-specific `P-O.6-workbench.js` (Session 037, source-complete)
**DELIVERABLE:** P-O.7 plus version-specific `P-O.7-workbench.js` (V7 candidate source baseline)
**DATE:** 2026-12-25
**STATUS:** Corrective pass and independent source retest complete. Session 038 open. Part 3 not started.
**REPOSITORY:** https://github.com/spelillo/dataConfig · **BRANCH:** main

## Executive summary

This session part ran the A.4 Steve Jobs design review over the organization/Sites/Workbench prototype and implemented justified in-scope corrections directly in `03_design/prototypes/P-O.7.html` and the version-specific `03_design/prototypes/P-O.7-workbench.js`. The working baseline was `P-O.6.html` plus its Workbench module. P-O.7 retains **148 registered state examples across 11 groups and 64 routes** (107 examples / 41 routes inline; 41 examples / 23 routes in the module; 143 explicit entries + 5 mapped `editor-1..5` entries; 97 unique fixture tokens).

All 148 examples were reviewed. The initial seven findings affected 72 states. The [independent review](038-part2-independent-review.md) identified three additional defects across six original audit rows. Retesting extended R1 to the copy picker and destination. The cumulative ledger has **10 unique findings, 84 occurrences and 77 distinct corrected states**. The other 71 examples had no recorded source correction.

### Corrective pass · Session 038 Part 2

The [independent retest](038-part2-retest.md) and [validation results](validation/038-part2-results.md) cover the following corrections. These R identifiers belong to the Part 2 review and are separate from the Part 1 lessons. Original F-series source line references refer to commit `a53460f`.

| ID | Severity | Rows | Corrective evidence |
|---|---:|---|---|
| R1 | 3 | 48, 55, 60, 78, 81 | Compare Ready v1 before and after draft edits. Run v1 alongside the draft and again after approving v2. Check both completion paths, approval reset and the copied name. |
| R2 | 3 | 74, 78 | Leave and revisit Every order. Check negative and blank values, inactive minimum, then switch to a $137 minimum and verify preview and review. |
| R3 | 2 | 67, 69 | Follow schema-only recovery from a named import and a failed privacy gate through editable Step 1. |

The reviewer withdrew diagnostic row 6 on the original build (2/7, at most 3/10). The corrected source assessment credits row 6 again based on the recovery checks. This restores 3/7 at source level only. No rendered or device acceptance is implied.

The A.4 verdict is **NOT DONE (4/10), provisional source-level**: this part did not run a real browser, rendered visual review, accessibility-tree check, target-device cold walkthrough, formal usability evaluation or final independent QA. Those remain in the V9 deferred register and are prerequisites for acceptance. The CEO/decider owns the final verdict. Working dispositions U1–U5 are recorded below; no consequential product-flow change was made.

The interrupted CoS pass produced F1–F6. Resumption included CTO and focused independent QA checks. See the session audit for scope. The commissioned review and corrective retest are linked above.

## Scope and boundaries

- **In scope:** audit every P-O.6 registered state and shell surface against A.4 of `03_design/wireframes/wireframeReview.md` and `SKILLS/steve-jobs-design-review/SKILL.md`; implement justified in-scope corrections directly in P-O.7 and its version-specific Workbench module; document and source-validate.
- **Out of scope / not performed:** Part 3, P-I.7 edits, cross-prototype reconciliation, notification placement decision (U3 reserved for Part 3), Command Center record updates, Session 038 closeout, V9 rendered/browser testing, shared asset changes, deployment, and any consequential product-flow or permission change without CEO authorization.
- **Preserved read-only:** `P-O.6.html`, `P-O.6.md`, `P-O.6-workbench.js`, `P-I.6.html`, `P-I.6.md`, `P-I.7.html`, `P-I.7.md`, `WF-037-account.js`, `WF-037-help.js`, `P-I.2.css`, `P-O.2.css`, `P-O.1-workbench.css`, `P-O.1-account.css`, `WF-035.css`, `WF-038.css`, `WF-035.html`, `WF-038.html`, `WF-039.html`, `WF-034.html`. Integrity is checked against **fixed expected SHA-256 hashes** in `validate-038-part2.js`, not merely a HEAD diff (R1).
- **Version-specific module:** `P-O.7-workbench.js` is a copy of the V6 Workbench module for P-O.7 so direct fixes are possible without modifying the shared P-O.6 baseline. The HTML loads only `P-O.7-workbench.js`.

## Method and limitations

- Static source inspection of every inline and module render branch and shared shell/review logic, plus individual A.4 assessment of all 148 registered examples.
- Supplementary headless jsdom 29.1.1 surrogate walkthrough of all 148 registered states with the retained DOM harness; dialog `showModal`/`close` polyfilled; no npm dependency in the portable harness.
- **Part 1 lessons applied:** R1 fixed expected hashes for protected baselines; R2 direct version-specific source edits (no post-processing/MutationObserver correction layer); R3 no required amount or shortfall inferred from percentages; R4 unique findings separated from occurrences with consistent group/severity totals; R5 portable validator, commands, Node version, captured output and dependency notes retained in the repository.
- **Not valid as acceptance evidence:** no real browser rendering, screenshots, computed layout, contrast/typography checks, real keyboard traversal, accessibility tree, target-device cold walkthrough, backend/auth/email behavior or formal usability scoring. jsdom lacks native dialog behavior; polyfill checks content/classes only. Judgments are source-level and provisional.

## Reconciled inventory

| Source | Groups | Examples | Routes | Notes |
|---|---:|---:|---:|---|
| Inline `P-O.7.html` | 9 | 107 | 41 | Includes organization, Sites, collaboration, invitation, settings/deletion, copy/replicate, account, usage/billing/closure, Help and support |
| `P-O.7-workbench.js` | 2 | 41 | 23 | Configurations/authoring (22 incl. 5 mapped editor steps) and generation/retained data (19) |
| **Total** | **11** | **148** | **64** | 143 explicit + 5 mapped; 97 unique fixture tokens; 0 duplicate page/scenario keys |

Group reconciliation: Organization navigation and access 5; Find and create organization Sites 11; Site overview and collaboration 13; Recipient Site invitation 11; Site settings and deletion 7; Copy and replicate shared resources 11; Configurations and authoring 22; Generation and retained data 19; Account and session 8; Usage, billing and closure 12; Help and support 29. Total 148. `validate-038-part2.js` derives these counts from source with a portable parser and asserts the exact split, routes and tokens.

## State-by-state audit (148 examples)

Every registered example was assessed individually. Full A.4 evidence and dispositions are in `03_design/prototypes/P-O.7.md` under "Individual screen and state assessments"; the same table is reproduced here for the session record.

Each row is an A.4 assessment of the named registered state. `0 — pass` means no in-scope A.4 source defect was found. Referenced `F1–F7` and Part 2 `R1–R3` findings are implemented directly in P-O.7 source unless marked open under U1–U5. Informational/equal-choice states are not forced to display a primary action.

### Organization navigation and access (5)

| # | State (route / scenario) | A.4 assessment | Finding / status |
|---:|---|---|---|
| 1 | Organization home (`#home`) | Organization name, ID, role and Site count state the context clearly; Sites and membership are the two destinations of this informational hub, so no forced primary is appropriate. | 0 — pass |
| 2 | My organizations (`#organizations`) | Membership list names the active organization and each Switch action maps to its organization; switching with an active run routes to the explicit guard instead of dropping work. | 0 — pass |
| 3 | Active run switch guard (`#switch-run` / `active-run`) | Blocker names the running Site and the finish/cancel requirement; Return to run is promoted primary, Cancel generation stays danger, and the completion fixture is collapsed under “Prototype-only simulation” so it does not compete with customer actions. | 2 — corrected: F2 + F4 |
| 4 | Lost Site access (`#access-lost` / `lost`) | Access-change heading explains why access is gone and points to Sites; protected previews/downloads are cleared; one primary Return to Sites. | 0 — pass |
| 5 | Restricted workspace access (no active organization) (`#sites` / `restricted`) | No active organization is stated plainly; one primary Find or create organization; no stale Sites table or protected content is shown. | 0 — pass |

### Find and create organization Sites (11)

| # | State (route / scenario) | A.4 assessment | Finding / status |
|---:|---|---|---|
| 6 | Sites · Owner (`#sites`) | Search, access filter, result count and labelled Site rows support the list task; one primary Create Site; empty state distinguishes no matches from no Sites. | 0 — pass |
| 7 | Administrator automatic Read (`#sites` / `read` / admin) | Read badge and automatic-access note explain why editing is limited; Sites remain viewable and the creation path remains available to permitted administrators. | 0 — pass |
| 8 | Member · no Sites (`#sites` / `member-empty` / member) | The baseline rendered Create Site twice as primary (header and empty state). The header action is now suppressed when no eligible Sites exist, leaving one primary Create Site in the empty-state explanation. | 2 — corrected: F2 |
| 9 | Duplicate names (`#sites` / `same-name`) | Same-name Sites remain distinguishable by Site ID in visible copy and link aria-labels, avoiding wrong-Site selection. | 0 — pass |
| 10 | Loading Sites (`#sites` / `sites-loading`) | Status panel and labelled progress announce loading and resolve automatically while preserving heading and filter context; no premature actions. | 0 — pass |
| 11 | List error and retry (`#sites` / `sites-error`) | Alert states the list could not load; Retry is promoted primary, Create Site is demoted while loading failed and restored after Retry, and focus moves to search. | 2 — corrected: F2 |
| 12 | Create a Site (`#site-create`) | Create Site modal labels the required name and optional description; Create Site is the one modal primary and name receives focus; Cancel is secondary. | 0 — pass |
| 13 | Site creation error (`#site-create` / `site-create-error`) | Failure notice says creation failed and details are retained; linked error association and focus-return behavior remain clear for retry. | 0 — pass |
| 14 | Uncertain creation (`#site-create` / `site-create-unknown`) | On submit, uncertain creation disables retry and read-only fields, adds a primary Check status recovery, and demotes Create Site until status is confirmed; confirming restores the primary and explains the original request did not create a Site. | 2 — corrected: F3 (submit-time) |
| 15 | Membership changed before submission (`#site-create` / `site-create-access`) | Access-change handling closes the modal, clears organization state and reports that access is gone; no false creation claim. | 0 — pass |
| 16 | Download denied (Read-only entitlement) (`#sites` / `download-denied`) | Read-only entitlement is explained through Read badges and automatic-access notes; the list stays usable and exposes no download action or false success. | 0 — pass |

### Site overview and collaboration (13)

| # | State (route / scenario) | A.4 assessment | Finding / status |
|---:|---|---|---|
| 17 | Retail QA · Owner (`#overview`) | Site name, owning organization, role, counts and actions map directly to the Site; Create configuration is primary; the access simulation is now collapsed under “Prototype-only simulation” rather than presented as a customer panel. | 2 — corrected: F4 |
| 18 | Explicit Editor · Retail QA (`#overview` / `edit` / member) | Explicit Editor access exposes permitted create/invite actions without Owner-only controls; the simulation panel is separated from the customer workflow. | 2 — corrected: F4 |
| 19 | Administrator automatic Read (`#overview` / `read` / admin) | Automatic Read notice explains Site-only scope and origin; edit actions are absent and the page is appropriately informational; the simulation panel is collapsed. | 2 — corrected: F4 |
| 20 | Owner automatic Read (`#overview` / `automatic-read` / owner) | Effective Read access and its automatic origin are explicit; Owner controls are not exposed; the simulation panel is collapsed. | 2 — corrected: F4 |
| 21 | Empty Site (`#overview` / `site-empty`) | Zero counts and fallback description are honest; permitted create/invite paths remain visible; the simulation panel is collapsed. | 2 — corrected: F4 |
| 22 | Loading overview (`#overview` / `overview-loading`) | Status panel and labelled progress announce loading and resolve with Site context retained; no premature actions. | 0 — pass |
| 23 | Overview error and retry (`#overview` / `overview-error`) | Alert says the overview could not load; Retry is now the single primary recovery, Create configuration is demoted while failed, and focus returns to the restored heading. | 2 — corrected: F2 |
| 24 | Site member directory and management (`#site-members` / `site-pending`) | Roles and pending invitations are visible with Owner-only management controls; Invite members is the primary task action and focus is restored after re-render. | 0 — pass |
| 25 | Editor directory (`#site-members` / `edit` / member) | Editor directory withholds Owner-only management columns while retaining the permitted Invite members primary. | 0 — pass |
| 26 | Automatic Read directory restricted (`#site-members` / `read` / admin) | Baseline silently redirected automatic Read users to overview. The route now renders an explicit “Site members” denial state explaining that automatic Read excludes the directory, with one primary Return to overview. | 2 — corrected: F1 |
| 27 | Invite members · Owner (`#invite`) | Email and role fields are labelled; invitation errors explain cause and next step, attach to the email field and move focus; Create link is primary. | 0 — pass |
| 28 | Invite members · Editor (`#invite` / `edit` / member) | Editor can create recipient-specific links; pending-invite conflict tells the Editor to ask the Site Owner; Create link remains primary. | 0 — pass |
| 29 | Copy link fallback (`#invite` / `invite-copy-failed`) | Failed clipboard action selects the read-only link and explains manual copy; no false success claim; Create link remains the form primary. | 0 — pass |

### Recipient Site invitation (11)

| # | State (route / scenario) | A.4 assessment | Finding / status |
|---:|---|---|---|
| 30 | Review & join as current organization member (`#site-invite` / `invite-valid` / member) | Join summary names Site, owning organization, inviter and offered access; Join Site is the single primary and Cancel is secondary. | 0 — pass |
| 31 | Existing Site member (`#site-invite` / `invite-existing`) | Already-have-access state names current access and offers Open Site as the primary next step; no redundant join action. | 0 — pass |
| 32 | Sign in / verification required (`#site-invite` / `invite-signin`) | Explains the matching verified-account requirement, keeps link context and offers Sign in or register as the primary exit. | 0 — pass |
| 33 | Wrong account (`#site-invite` / `invite-wrong`) | Wrong-account alert names the mismatch and promotes Switch account to primary while Return to Sites stays secondary; recovery hierarchy is unambiguous. | 2 — corrected: F2 |
| 34 | Missing organization membership (`#site-invite` / `invite-not-member`) | Unavailable notice avoids disclosing link details; Return to Sites is promoted to the single primary recovery. | 2 — corrected: F2 |
| 35 | Expired link (`#site-invite` / `invite-expired`) | Expired link blocks join with consistent unavailable copy and primary Return to Sites; no misleading expiry-specific join path. | 2 — corrected: F2 |
| 36 | Revoked link (`#site-invite` / `invite-revoked`) | Revoked link blocks join, explains asking for a new link, and promotes Return to Sites primary. | 2 — corrected: F2 |
| 37 | Used link (`#site-invite` / `invite-used`) | Used link explains single-use reuse is blocked and promotes Return to Sites primary. | 2 — corrected: F2 |
| 38 | Inviter no longer authorized (`#site-invite` / `invite-inviter-revoked`) | Inviter no longer authorized blocks join, preserves owner-recovery instruction, and promotes Return to Sites primary. | 2 — corrected: F2 |
| 39 | Changed access (`#site-invite` / `invite-changed`) | Changed access is not silently accepted; unavailable copy points to a new link and Return to Sites is primary. | 2 — corrected: F2 |
| 40 | Deleted Site (`#site-invite` / `invite-deleted`) | Deleted Site blocks join without stale Site details and promotes Return to Sites primary. | 2 — corrected: F2 |

### Site settings and deletion (7)

| # | State (route / scenario) | A.4 assessment | Finding / status |
|---:|---|---|---|
| 41 | Site settings (`#site-settings`) | Site details form separates Save changes (primary) from Cancel; dirty Cancel opens Keep editing/Discard with Keep editing focused; save restoration is clear. | 0 — pass |
| 42 | Settings error (`#site-settings` / `site-settings-error`) | Settings save failure names what failed, retains edits, links and focuses the error, and clears on edit. | 0 — pass |
| 43 | Review Site deletion (`#site-delete` / `site-delete`) | Danger modal repeats scope, permanence and 30-day purge, requires DELETE, defaults focus to Cancel and keeps the disabled delete confirmation non-primary. | 0 — pass |
| 44 | Active generation blocks deletion (`#site-delete` / `site-delete-active`) | Active-generation blocker names the run, explains finish/cancel first and offers Cancel plus primary Return to run in the modal; no partial deletion. | 0 — pass |
| 45 | Deletion failed (`#site-delete` / `site-delete-error`) | Deletion failure preserves the typed confirmation, links and focuses the error and allows a deliberate retry. | 0 — pass |
| 46 | Uncertain deletion (`#site-delete` / `site-delete-unknown`) | On submit, uncertain deletion disables retry, adds a primary Check status, and demotes the danger confirmation until status confirms the Site remains; re-checking restores danger styling only for deliberate retry. | 2 — corrected: F3 (submit-time) |
| 47 | Administrator settings denied (`#site-settings` / `read` / admin) | Baseline silently redirected non-Owner settings access to overview. The route now renders an explicit “Site settings” denial state explaining the Owner/automatic-Read limit, with one primary Return to overview. | 2 — corrected: F1 |

### Copy and replicate shared resources (11)

| # | State (route / scenario) | A.4 assessment | Finding / status |
|---:|---|---|---|
| 48 | Choose saved version and eligible destination (`#copy`) | The picker and confirmation identify the saved version by its own name even after starting a differently named import. Destination eligibility and review are preserved. | 3 — corrected: R1 |
| 49 | No eligible destination (`#copy` / `no-destination`) | Baseline left disabled Review copy styled primary beside Back. Back is now primary, the unavailable Review copy is demoted and disabled, and the no-eligible-destination constraint is stated. | 2 — corrected: F3 |
| 50 | Capacity exceeded (`#copy` / `copy-capacity`) | After Review copy, capacity failure appears inline in the modal with primary Return to review, the disabled confirm demoted, and a persistent notice plus destination focus on return. | 2 — corrected: F3 (submit-time) |
| 51 | Included file missing (`#copy` / `copy-missing`) | After Review copy, missing included file produces inline error with primary Return to review, demoted disabled confirm, and persistent source-review guidance with version focus on return. | 2 — corrected: F3 (submit-time) |
| 52 | Changed selection (`#copy` / `copy-changed`) | After Review copy, changed source produces inline error and primary Return to review; the refreshed form shows a persistent notice and focuses the version selection. | 2 — corrected: F3 (submit-time) |
| 53 | Uncertain copy (`#copy` / `copy-unknown`) | After Review copy, uncertain copy disables confirm and promotes Check status primary; checking confirms no snapshot was created, then shows a persistent notice and focuses version. | 2 — corrected: F3 (submit-time) |
| 54 | Permission changed (`#copy` / `copy-denied`) | After Review copy, changed authorization is reported in the modal with primary Return to review and demoted confirm; returning shows a persistent notice and focuses destination instead of closing silently. | 2 — corrected: F3 (submit-time) |
| 55 | Independent imported snapshot (`#snapshot` / `snapshot-direct`) | The destination snapshot retains the selected saved name, version and source. Replication stays separate from approval and generation. | 3 — corrected: R1 |
| 56 | Replicate Draft (`#replicate` / `replicate-direct`) | Replicate Draft explains the new independent Draft inherits no approvals or data; Create Draft is primary; empty name error is linked and focused. | 0 — pass |
| 57 | Replication failed (`#replicate` / `replicate-failed`) | Replication failure states the Draft was not created and retains the typed name for a careful retry. | 0 — pass |
| 58 | Replication access changed (`#replicate` / `replicate-denied`) | Replication authorization change aborts through lost-access handling rather than producing a misleading Draft; next step is explicit. | 0 — pass |

### Configurations and authoring (22)

| # | State (route / scenario) | A.4 assessment | Finding / status |
|---:|---|---|---|
| 59 | Configurations (`#configs`) | Configuration inventory table, Find configuration and recent generation links support the list; New configuration is primary and Read restrictions disable editing with explanation. | 0 — pass |
| 60 | Versions and lineage (`#versions`) | Saved review and run settings use the selected Ready version. A separate Draft remains available and does not change the saved values. | 3 — corrected: R1 |
| 61 | Configuration details (`#configuration`) | Version history, saved results and configuration actions are grouped clearly; Edit as new Draft is the primary action in the base state. | 0 — pass |
| 62 | Read-only configuration (`#configuration` / `automatic-read`) | Baseline left disabled Edit as new Draft styled primary on Read access. View saved version is now primary and the disabled edit action is demoted, matching the permission model. | 2 — corrected: F3 |
| 63 | Choose configuration start (`#create-config`) | Three equal starting methods (Template, Import schema, Start from scratch) each carry primary emphasis deliberately; Continue and the equal choice are not forced into a single arbitrary primary (documented equal-choice exemption). | 0 — pass (equal-choice exemption) |
| 64 | Start from template (`#template`) | Industry and template selects explain the starting point; Create Draft is primary and required name errors are linked and focused. | 0 — pass |
| 65 | Import schema (`#schema-import`) | File/local schema mapping explanation and detected fields are clear; Create Draft is the single primary and validation is linked. | 0 — pass |
| 66 | Start from scratch (`#scratch`) | Method select, optional use-case text and name field explain manual/dave paths; Create Draft is primary and name errors are linked and focused. | 0 — pass |
| 67 | Synthetic Replacement (`#calibration`) | Schema-only is primary by default. Continuing from import retains the configuration name and opens editable Structure without requiring sample approval. | 2 — corrected: F3 + R3 |
| 68 | Transformed sample approval (`#sample-review`) | Transformed sample table and explicit approval checkbox gate the disabled Check approved sample; the gated disabled primary is an intentional checkbox constraint and Use schema only is a clear secondary exit. | 0 — pass (checkbox gate) |
| 69 | Privacy gate failed (`#sample-review` / `gate-fail`) | Failed approval stays disabled. Use schema only opens an editable draft without carrying sample approval or an accepted calibration profile. | 2 — corrected: F3 + R3 |
| 70 | Flagged privacy pass (`#sample-review` / `gate-flag`) | Flagged-pass copy asks for deliberate review before proceeding; explicit approval checkbox gates the disabled Check approved sample (acceptable checkbox gate). | 0 — pass (checkbox gate) |
| 71 | Calibration profile (`#profile`) | Profile evidence table maps to the configuration; Accept profile is primary; Recalibrate/Keep prior are secondary and business-rule precedence is stated. | 0 — pass |
| 72 | Structure (`#editor-1` / `draft-editor`) | Step tabs, field table and Add field support structure editing; Continue is primary; empty/duplicate field errors are inline, linked, focused and clear on edit. | 0 — pass |
| 73 | Relationships (`#editor-2` / `draft-editor`) | Parent/child/cardinality table and dependency notice mirror the model; Continue is primary. | 0 — pass |
| 74 | Data Rules (`#editor-3` / `draft-editor`) | Every order keeps the minimum field inactive after navigation. Switching back to Minimum subtotal updates the boundary and the rule sent to review. | 3 — corrected: R2 |
| 75 | Distributions & Behavior (`#editor-4` / `draft-editor`) | Distribution/scenario selects and illustrative preview are clearly separated from run/history data; Continue is primary. Opt in here. Committed distribution and scenario changes refresh the displayed sample context. | 2 — corrected: F7 |
| 76 | Generation Preferences (`#editor-5` / `draft-editor`) | Count, format and seed controls are labelled with constraints; Review configuration is primary and invalid count/seed blocks save with linked focus. An enabled discount illustration now follows the draft with current count, format and seed. | 2 — corrected: F7 |
| 77 | Stale save (`#editor-3` / `stale-save`) | Stale-save notice reports a newer revision exists without claiming success; Continue remains primary and the review/reload path is clear. | 0 — pass |
| 78 | Review configuration (`#review` / `draft-review`) | Review separates saved and draft settings. The active discount rule agrees with the opted-in illustration. Draft approval remains explicit and reopening the draft clears the saved selection. | 3 — corrected: F7 + R1 + R2 |
| 79 | Stale approval (`#review` / `stale-approval`) | Stale-approval notice states the saved revision changed and requires review in the editor; the disabled approval action is an intentional approval gate and no Ready version is created silently. | 0 — pass (approval gate) |
| 80 | Independent replica Draft (`#replica-draft`) | Replica name/threshold form explains independence from the source; Save Draft is primary and empty name/threshold errors are inline, linked and focused. | 0 — pass |

### Generation and retained data (19)

| # | State (route / scenario) | A.4 assessment | Finding / status |
|---:|---|---|---|
| 81 | Resolved run preflight (`#run-review`) | Run review keeps the selected Ready version and its defaults even alongside a draft. Changing the request resets approval. Both completion paths retain the approved version and count. | 3 — corrected: R1 |
| 82 | Preflight blocked (`#run-review` / `preflight-blocked`) | Preflight failure copy now says to return to versions and review the request; the disabled Generate Data is demoted and Return to versions is promoted primary. | 2 — corrected: F3 |
| 83 | Generation entitlement blocked (`#run-review` / `no-entitlement`) | Entitlement notice explains generation entitlement is unavailable; disabled Generate Data is demoted and Return to versions is primary. | 2 — corrected: F3 |
| 84 | Storage blocked (`#run-review` / `storage-blocked`) | Storage-blocked notice names capacity reached; disabled Generate Data is demoted and Return to versions is primary. | 2 — corrected: F3 |
| 85 | Credits blocked (`#run-review` / `credits-blocked`) | Credits-blocked notice names insufficient eligible credits; disabled Generate Data is demoted and Return to versions is primary. | 2 — corrected: F3 |
| 86 | Progress (`#run-progress`) | Status, phase progress, table and cancel/next actions map to the run state; Complete Check-All is primary; the service-outcome simulator is collapsed under “Prototype-only simulation” rather than mixed with run controls. | 2 — corrected: F4 |
| 87 | Clarification (`#run-progress` / `run-clarify`) | Notice names the ambiguous condition and asks for a revised request; Review revised request is the single primary; simulation controls are collapsed. | 2 — corrected: F4 |
| 88 | Unknown status (`#run-progress` / `run-unknown`) | Notice says to check current status before another request; Check status is primary and the simulator is collapsed. | 2 — corrected: F4 |
| 89 | Check-All failed (`#run-progress` / `run-check-failed`) | Notice states validation failed and no package is available; Repair and recheck is primary; simulation controls are collapsed. | 2 — corrected: F4 |
| 90 | Package failure (`#run-progress` / `run-packaging-failed`) | Notice now says accepted rows are retained locally and to retry package verification (the internal “in fixture” wording was removed); Retry packaging is primary and simulation controls are collapsed. | 2 — corrected: F4 + F5 |
| 91 | Cancelled run (`#run-progress` / `run-cancelled`) | Cancellation is confirmed with no partial delivery; Return to run settings is primary and simulation controls are collapsed. | 2 — corrected: F4 |
| 92 | Accepted results (`#results` / `accepted-result`) | Accepted complete ZIP, record properties, rule and lineage are shown; Download ZIP is primary; entitlement/integrity gates and failure notices remain honest; the access-loss simulator is now collapsed under “Prototype-only simulation” instead of sitting in the customer action row. | 2 — corrected: F4 |
| 93 | Datasets (`#datasets`) | Retained dataset table has search, sort, open row and permission-gated history delete; empty state is explicit; this inventory hub appropriately has no forced primary. | 0 — pass |
| 94 | Dataset details (`#dataset-details`) | Record properties, verification notice, Download ZIP primary, Preview rows, delete and lineage are clear; the access-loss simulator is collapsed under “Prototype-only simulation”. | 2 — corrected: F4 |
| 95 | Preview empty (`#dataset-details` / `preview-empty`) | Empty preview honestly says no rows are available with a Close preview exit; simulation controls are collapsed. | 2 — corrected: F4 |
| 96 | Preview eight rows (`#dataset-details` / `preview-eight`) | Preview shows the expected eight rows for the registered fixture; the preview is honestly labelled; simulation controls are collapsed. | 2 — corrected: F4 |
| 97 | Unsupported preview (`#dataset-details` / `preview-unsupported`) | Unsupported preview states preview is unavailable for the retained format and offers Close preview; simulation controls are collapsed. | 2 — corrected: F4 |
| 98 | Integrity failure (`#dataset-details` / `integrity-failed`) | Integrity failure now adds “Review the source configuration or remove this dataset”; the disabled Download ZIP is demoted, View configuration is primary, and the access-loss simulator is collapsed. | 2 — corrected: F3 + F4 |
| 99 | History (`#history`) | History distinguishes generation events and dataset-deleted markers and states independence from retained datasets; no false reconstruction is promised and no forced primary. | 0 — pass |

### Account and session (8)

| # | State (route / scenario) | A.4 assessment | Finding / status |
|---:|---|---|---|
| 100 | Account (`#account`) | Grouped profile, security, memberships, usage/billing and close-account panels form a clear hub; no single task is forced and destructive closure is visually separated. | 0 — pass |
| 101 | Edit profile (`#account-profile`) | Save changes is primary, Cancel/Clear are secondary, and private-context consequences are explicit; dirty navigation protection remains. | 0 — pass |
| 102 | Notification preferences (`#notifications-preferences`) | Optional categories are labelled checkboxes with limitation notice; Save preferences is primary and Cancel exits without ambiguity. | 0 — pass |
| 103 | Notifications (`#notifications`) | Filter, unread count and per-item actions are labelled; Mark all read disables at zero unread and focus is restored after re-render; inbox hub needs no forced primary. | 0 — pass |
| 104 | Access loss on notification (`#notifications` / `notifications-revoked`) | Access loss removes the scoped Site update and displays a persistent explanation; focus returns to the filter when an item disappears. | 0 — pass |
| 105 | Sign out (`#account-logout`) | Sign out confirmation explains saved/authorized work remains; Sign out is primary, Cancel is secondary and defaults safely. | 0 — pass |
| 106 | Active run sign-out (`#account-logout` / `logout-active`) | Active-run sign-out warns that generation continues and names both exits; Return to run is now primary while Stop run and sign out is demoted to danger, matching the safe path. | 2 — corrected: F2 |
| 107 | Signed out (`#signed-out` / `guest`) | Session-ended heading is clear and Sign in is promoted primary; Help and report exits remain secondary; protected preview state is cleared. | 2 — corrected: F2 |

### Usage, billing and closure (12)

| # | State (route / scenario) | A.4 assessment | Finding / status |
|---:|---|---|---|
| 108 | Usage (`#usage`) | Informational usage overview keeps Credits and Storage peers; secondary exits (Back, Manage Datasets, View billing) are appropriate and no false primary is imposed. | 0 — pass |
| 109 | Storage at 80% (`#usage` / `storage-80`) | Approaching-limit copy and available storage agree at 80%; Manage Datasets is secondary while usage remains informational. | 0 — pass |
| 110 | Storage at 90% (`#usage` / `storage-90`) | Nearly-full copy is explicit at 90%; Manage Datasets is now promoted primary to make recovery the obvious next action. | 2 — corrected: F2 |
| 111 | Full storage (`#usage` / `storage-100`) | Full-storage state explains blocked new storage work while existing data stays accessible; Manage Datasets is promoted primary recovery. | 2 — corrected: F2 |
| 112 | Organization billing (`#billing`) | Owner-only billing destination names eligibility and pending commercial definition; Usage and Account exits are clear and no price is invented; informational hub needs no primary. | 0 — pass |
| 113 | Revoked billing link (`#billing` / `revoked-billing`) | Revoked-billing state explains Owner/current-access requirement and promotes Return to account primary without leaking billing details. | 2 — corrected: F2 |
| 114 | Verify identity (`#closure`) | Verify identity states purpose and consequence; Verify identity is primary, Cancel exits, and field errors are linked, focused and clear on edit. | 0 — pass |
| 115 | Active generation before closure (`#closure-review` / `closure-run` / member) | Active-generation blocker explains finish/cancel first; Return to run is promoted primary and Stop run remains danger; closure cannot proceed while the run is active. | 2 — corrected: F2 |
| 116 | Transfer prerequisite (`#closure-review` / `closure-owner`) | Ownership-transfer prerequisite names the responsibility; Review ownership transfer is promoted primary with Cancel/Back secondary; external WF-039 dependency is documented. | 2 — corrected: F2 |
| 117 | Closure review (`#closure-review` / `closure-ready` / member) | Closure review lists deleted/retained data, permanence and 30-day timing; DELETE is required and the disabled danger confirmation stays non-primary until valid (destructive gate). | 0 — pass |
| 118 | Uncertain closure (`#closure-review` / `closure-unknown` / member) | Uncertain closure does not claim success or failure; on submit it disables the word/confirm, adds a primary Check status recovery, and returns to the word after confirming closure was not accepted; base destructive gate keeps no primary. | 0 — pass |
| 119 | Retention eligibility (`#account-retention`) | Retention eligibility explains the day 60/83/90 schedule and organization exception; Back returns to account; informational page needs no primary. | 0 — pass |

### Help and support (29)

| # | State (route / scenario) | A.4 assessment | Finding / status |
|---:|---|---|---|
| 120 | Help (`#help`) | Search is now the sole primary page task; the shared Get support button is demoted so it no longer competes; Browse topics and Contact us stay discoverable. | 2 — corrected: F6 |
| 121 | Search results (`#help-search`) | Query remains visible with a match count and topic actions; Search stays the sole primary while Get support is secondary. | 2 — corrected: F6 |
| 122 | No results (`#help-search` / `search-empty`) | No-results notice suggests shorter search or browsing; Search remains primary and Get support is secondary. | 2 — corrected: F6 |
| 123 | Search unavailable (`#help-search` / `search-error`) | Unavailable search state is honest; Retry is promoted primary, Search is demoted during failure while the form stays present, and Get support is secondary. | 2 — corrected: F6 |
| 124 | Help topic (`#help-topic`) | Topic guidance is actionable; contextual Return to task is promoted primary and Back to Help is secondary, with Get support demoted. | 2 — corrected: F6 |
| 125 | Signed-out Help (`#help` / `guest-help`) | Guest context is explicit; Search is primary and Get support is secondary; support/feedback routes respect sign-in and the return path is preserved. | 2 — corrected: F6 |
| 126 | Account access (`#help-recovery` / `guest-recovery`) | Verified reply-address requirement is explained; Send verification link is primary and Get support is demoted; validation links and focuses the field. | 2 — corrected: F6 |
| 127 | Verify reply address (`#help-recovery-verify` / `guest-verify`) | Preview verified link is primary; Change address and Resend are secondary and Get support is demoted; heading focus holds. | 2 — corrected: F6 |
| 128 | Expired verification (`#help-recovery-verify` / `guest-verify-expired`) | Expired verification withholds Preview until Resend restores verification; Resend is promoted primary and Get support is demoted. | 2 — corrected: F6 |
| 129 | Describe issue (`#help-support`) | 1 of 2 step labels required category/subject/description; Review request is primary and Get support is demoted to secondary. | 2 — corrected: F6 |
| 130 | Review request (`#help-review` / `review-example`) | 2 of 2 step recaps recipient, category and content for confirmation; Send request is primary; Edit/Cancel are secondary and review prevents slips. | 0 — pass |
| 131 | Request received (`#help-receipt` / `received`) | Success heading names recipient, reference, timestamp and next actions; Return to task is promoted primary while Copy reference/View request/Back stay secondary. | 2 — corrected: F6 |
| 132 | Unknown submission status (`#help-receipt` / `send-unknown`) | Uncertain receipt does not claim success; Check status is the primary recovery and Back to Help is secondary. | 0 — pass |
| 133 | Request rejected (`#help-review` / `send-failed`) | Request-not-sent notice retains draft/review for retry; Send request remains primary and no false success is shown. | 0 — pass |
| 134 | Related item removed (`#help-review` / `reference-revoked`) | Access-changed notice removes the related item and requires re-review with reference None; entered text is preserved and Send request remains primary. | 0 — pass |
| 135 | Request unavailable (`#help-detail` / `thread-denied`) | Unavailable request copy avoids leaking data; Get support is the contextual primary on this dead-end recovery surface via contacts(true), with other contact exits secondary. | 0 — pass |
| 136 | Reply failed (`#help-reply-review` / `reply-failed`) | Reply-not-sent notice retains saved text for retry; Send reply remains primary and no false confirmation is shown. | 0 — pass |
| 137 | Update during review (`#help-reply-review` / `reply-update`) | New-reply notice asks for deliberate re-review and preserves the reply; Send reply remains primary. | 0 — pass |
| 138 | Check reply status (`#help-reply-review` / `reply-unknown`) | Uncertain delivery is stated honestly; the send action becomes Check status with no false success and the reply text is preserved. | 0 — pass |
| 139 | My support requests (`#help-requests`) | Status filter is visible, View request is primary and Get support is secondary; filter focus is restored after re-render. | 0 — pass |
| 140 | Find your request (`#help-find` / `guest-find`) | Reference and reply email are required; Send verification link is primary and Get support is demoted; guest scope and validation are explicit. | 2 — corrected: F6 |
| 141 | Request details (`#help-detail`) | Request status, last update and threaded context are clear; Reply is the single primary, with Confirm resolution (when resolved) and Back secondary. | 0 — pass |
| 142 | Resolved request (`#help-detail` / `resolved`) | Resolved explanation offers Still need help as primary and Confirm resolution/Back as secondary; closure is not automatic. | 0 — pass |
| 143 | Closed request (`#help-detail` / `closed`) | Closed status is explicit; Start a new request is promoted primary and Back is secondary, preventing accidental reply to a closed request. | 2 — corrected: F6 |
| 144 | Reply (`#help-reply`) | Required reply field and privacy warning are clear; Review reply is the single primary and Cancel/discard behavior is explicit. | 0 — pass |
| 145 | Review reply (`#help-reply-review` / `reply-example`) | Reply text is recapped for review; Send reply is primary, with Edit/Cancel secondary. | 0 — pass |
| 146 | Feedback (`#help-feedback`) | Category, optional subject, required message and labelled consent support feedback; Review feedback is primary and Get support is demoted secondary. | 2 — corrected: F6 |
| 147 | Security or privacy report (`#help-report`) | Restricted security-report intake warns against sensitive content; Review report is primary and Get support is demoted secondary. | 2 — corrected: F6 |
| 148 | Signed-out security report (`#help-report` / `guest-report`) | Guest can file a report without signing in; optional reply email and session-only receipt expectations are explicit; Review report is primary and Get support is demoted. | 2 — corrected: F6 |

## Assessment summary by group

| Group | Examples | Pass at source | Corrected | Findings represented |
|---|---:|---:|---:|---|
| Organization navigation and access | 5 | 4 | 1 | F2 + F4 (row 3) |
| Find and create organization Sites | 11 | 8 | 3 | F2 (8, 11), F3 (14) |
| Site overview and collaboration | 13 | 6 | 7 | F4 (17–21), F2 (23), F1 (26) |
| Recipient Site invitation | 11 | 3 | 8 | F2 (33–40) |
| Site settings and deletion | 7 | 5 | 2 | F3 (46), F1 (47) |
| Copy and replicate shared resources | 11 | 3 | 8 | F3 (49–54), R1 (48, 55) |
| Configurations and authoring | 22 | 14 | 8 | F3 (62, 67, 69), F7 (75, 76, 78), R1 (60, 78), R2 (74, 78), R3 (67, 69) |
| Generation and retained data | 19 | 2 | 17 | R1 (81), F3 (82–85, 98), F4 (86–92, 94–98), F5 (90) |
| Account and session | 8 | 6 | 2 | F2 (106, 107) |
| Usage, billing and closure | 12 | 7 | 5 | F2 (110, 111, 113, 115, 116) |
| Help and support | 29 | 13 | 16 | F6 (120–129, 131, 140, 143, 146–148) |
| **Total** | **148** | **71** | **77** | **84 finding occurrences** |

F1–F7 contributed 75 occurrences across 72 states. R1–R3 add nine occurrences across eight states, three already counted (67, 69, 78). Rows 48, 55, 60, 74 and 81 expand the total to 77 distinct corrected states. Each row carries its highest severity.

## Findings classified by severity

| ID | Severity | Finding | Disposition |
|---|---:|---|---|
| F1 | 2 | Restricted Site routes silently redirected to overview: automatic Read for Site member directory and non-Owner Site settings/deletion lost route context and permission explanation | Implemented in P-O.7 (`restrictedSiteAccess` denial states; rows 26, 47) |
| F2 | 2 | Missing/competing primary hierarchy across guard, Sites empty/error, overview error, invitation outcomes/wrong account, active-run sign-out, signed-out, storage ≥90%, revoked billing, active-run closure and ownership transfer | Implemented in P-O.7 (contextual primary/recovery; 19 states) |
| F3 | 2 | Disabled/blocked/uncertain normal submit kept primary emphasis while recovery/exit was secondary; gated re-enable emphasis wrong on read-only config, no-destination copy, copy outcomes, schema-only/privacy-fail, blocked run review, integrity failure | Implemented in P-O.7 and `P-O.7-workbench.js` (16 states) |
| F4 | 2 | Prototype-only simulation controls presented as customer-facing panels or inline action-row buttons ("Review fixture", "Access review", "Run review examples", "Simulate access loss") | Implemented as labelled collapsed `<details>` disclosure with "Not part of the customer workflow." (18 states) |
| F5 | 1 | Packaging-failure copy exposed internal fixture jargon ("Accepted rows retained locally in fixture") | Implemented corrected customer copy (row 90) |
| F6 | 2 | Shared `Get support` always primary competed with Search/Retry/contextual return/receipt/form tasks; several Help states lacked a contextual primary | Implemented shared `contacts(supportPrimary)` and contextual Help primaries (16 states) |
| F7 | 2 | Draft preview continuity | Keep the opt-in illustration through Step 5 and current draft review. Reset saved-version selection on editable entry. Rows 75, 76, 78. |
| U1 | 2 | Steps-to-value exceeds three transitions; workflow simplification opportunity | Open product/flow decision; preserve workflows; requires CEO authorization |
| U2 | 1 | Prototype-only scaffolding/simulation disclosures and illustrative entitlement copy | Accepted honestly in prototype; production copy/security pass deferred |
| U3 | — | Notification entry placement undecided | Reserved for Part 3; no decision made |
| U4 | 1 | Unknown-route/404 policy absent | Deferred production policy; no route invented |
| U5 | — | `closure-review` base-route product question | V9-11 deferral preserved |

**Cumulative severity totals.** Severity 4 has zero findings. Severity 3 has two findings (seven occurrences), severity 2 has seven (76 occurrences) and severity 1 has one (one occurrence). U1–U5 remain separate product dispositions.

## A.4 Quick Diagnostic (7 rows)

| # | Question | Result | Evidence |
|---:|---|---|---|
| 1 | One Thing stateable in one sentence? | Pass | "Help collaborators resume work in the right Site and produce a verified dataset within their permissions." |
| 2 | New user reaches core value in ≤3 steps? | Fail | Organization access → Sites → Create configuration → template/import/scratch → five authoring steps → calibration/privacy gate → review/approval → run review → generation → accepted-result verification. External workflow surfaces remain. U1 open; no flow change authorized. |
| 3 | Reviewer experienced the product cold as a customer? | Fail | Source audit + headless surrogate only; no real browser/device cold pass (V9). |
| 4 | Working demo on a real device? | Fail | jsdom with dialog polyfill is a surrogate; no device demo or derby (V9). |
| 5 | Anything removed this cycle? | Pass | Silent redirect-only failures replaced with explicit explanations; duplicate/competing primaries, duplicate Create Site emphasis, internal fixture jargon and customer-facing simulation presentation removed. No registered state/route/permission/capability removed. |
| 6 | Error/empty/edge states match hero quality? | Pass (source-level) | All 148 assessed; 77 corrected, 71 pass; surrogate renders 148/148 with one `<h1>` each, zero script errors; intentional non-primary/multi-primary cases documented. Rendered comparison remains V9. |
| 7 | Team would proudly use daily and sign? | Fail | No rendered design seen or signed; U1–U5 open/deferred, prototype-only disclosure remains (U2). |

**Score mapping:** 3/7 pass → **4/10** → `≤4 = NOT DONE (back to demos)`. Provisional source-level verdict only; rendered/device/independent evidence required for final acceptance.

## Provisional verdict, rationale, One Thing and promise

- **Verdict:** **NOT DONE (4/10)** — binary provisional; rendered/device acceptance open.
- **The One Thing:** Help collaborators resume work in the right Site and produce a verified dataset within their permissions.
- **Keeps its promise?** No (provisional). In-scope source defects that undermined hierarchy, recovery clarity, access-state honesty and trust are corrected; all 148 states render in the headless surrogate with one `<h1>` each and zero script errors. However no browser/device cold run, rendered accessibility check or visual sign-off occurred, Steps to Value remains >3 transitions (U1), and prototype disclosures/U2–U5 remain open. Source inspection cannot establish a rendered promise.
- **Steps to value:** More than three transitions: external organization access where applicable → organization home/my organizations → Sites → Create configuration → template/import/scratch → author five Workbench steps → calibration/sample privacy gate → review configuration/approval → run review → Generate Data → progress/accept/verify → Download ZIP. Copy/replicate, retention, billing and account closure are additional destinations.
- **Rationale:** In-scope findings F1–F7 and R1–R3 are implemented without changing approved workflows, permissions, shared assets or historical artifacts. Remaining Fail rows reflect product-flow length (U1), missing rendered/device evidence (V9) and honest prototype disclosure/open policy (U2–U5), not unresolved in-scope source defects.

## Cut list (implemented)

1. Silent redirects on restricted Site member directory/settings/delete routes (replaced by explicit denial states with one Return to overview).
2. Duplicate Create Site emphasis and competing primaries across Sites, guard, error, invitation, account/session, usage/billing and closure surfaces.
3. Disabled/blocked submit emphasis competing with recovery; recovery/exit is primary where appropriate.
4. Customer-facing simulation panels and inline action-row simulator buttons (collapsed under labelled "Prototype-only simulation" disclosure; honest simulation remained).
5. Internal "retained locally in fixture" jargon in packaging-failure copy.
6. Always-primary shared `Get support` in Help; contextual page tasks now own the primary.

No registered state, route, scenario, permission rule, approval/privacy gate, dave responsibility, Step 4–5 preview or approved Workbench capability was removed.

## Fix list (ranked)

The corrective pass closed R1 and R2 first in severity, then R3. The initial F-series ranking follows.

1. **F1 (severity 2) — implemented:** explicit `restrictedSiteAccess()` denial states for restricted Site member/settings/delete routes (`P-O.7.html` L510–532, L561; rows 26, 47).
2. **F2 (severity 2) — implemented:** primary/recovery hierarchy corrections across guard, Sites empty/error, overview error, invitation outcomes, account/active-run sign-out, signed-out, storage ≥90/100, revoked billing, active-run closure and ownership transfer (`P-O.7.html`; 19 states).
3. **F3 (severity 2) — implemented:** blocked/uncertain/read-only states promote recovery/valid action and demote unavailable submit; copy outcome states and Workbench calibration/privacy/preflight/integrity states corrected (`P-O.7.html`, `P-O.7-workbench.js`; 16 states).
4. **F7 (severity 2) — implemented:** preserve enabled preview through Step 5 and draft review, including after inspecting a saved version.
5. **F4 (severity 2) — implemented:** simulator controls collapsed into native `<details>` disclosures labelled "Prototype-only simulation" and "Not part of the customer workflow." (`P-O.7.html` L667, L1074–1076; `P-O.7-workbench.js` L758, L961; 18 states).
6. **F6 (severity 2) — implemented:** shared `contacts(supportPrimary = false)` defaults support secondary; contextual Help primaries restored, with `contacts(true)` only on unavailable-request dead end (`P-O.7.html`; 16 states).
7. **F5 (severity 1) — implemented:** package-failure copy now says accepted rows are retained locally and to retry package verification (`P-O.7-workbench.js` L756; row 90).
8. **U1 (severity 2) — open:** workflow simplification/steps-to-value requires CEO/Product approval; not implemented.
9. **U2/U3/U4 — open/deferred:** production copy/security pass for prototype disclosure, notification placement reserved for Part 3, unknown-route policy deferred.
10. **U5 / V9 — deferred:** closure base-route product decision and all rendered/browser/device/accessibility/regression/independent-review/final acceptance work remain open.

## Back-of-the-fence findings

- **Prototype-only simulation disclosures (U2):** "Prototype-only simulation", "Not part of the customer workflow", illustrative entitlement checks and synthetic sample/approval copy remain truthful for a backend-less prototype. They are separated from customer actions but fail production copy standards; shared/entitlement behavior is not real. Production pass requires Product + CISO/CTO review.
- **Deliberate no-primary states:** 16 registered examples have no primary because they are informational hubs, equal-choice/read-only/status/constraint surfaces: rows 1, 2, 19, 20, 22, 93, 99, 100, 103, 104, 108, 109, 112, 117, 118, 119. No forced primary was imposed.
- **Equal starting methods:** `#create-config` (row 63) intentionally presents Template, Import schema and Start from scratch as three equal primary choices. This documented equal-choice exemption is not a hierarchy defect.
- **Checkbox/confirmation gates:** rows 68, 70, 78, 79, 81 intentionally keep a disabled primary behind explicit approval/acknowledgement controls (sample approval, approval gate, run approval). These are acceptable safeguards; enabling or auto-checking them would bypass approved gates.
- **Open modal plus background page:** rows 12–15 and 44 show the background page's primary plus the open native `<dialog>` sheet's primary. The modal makes the background inert; real-browser inert/focus/accessibility behavior still requires V9 verification.
- **Restricted Site access policy:** explicit denial states enforce the existing permission model (automatic administrative Read does not include the member directory/settings; only current Site Owner changes settings/deletes). No permission rule changed; changing policy itself would require CEO/product/security authorization.
- **Shared seam / version-specific module:** P-O.7-workbench.js is a copy with direct edits; P-O.6-workbench.js is untouched. External WF-038/WF-039 destinations remain untouched and unverified in a browser; Part 3 handles cross-prototype reconciliation.
- **Unknown route and notification placement:** U3 reserved for Part 3; U4 deferred production policy; no placement or 404 decision is implied by this part.
- **Layering:** no post-processing layer or MutationObserver was added for Part 2; corrections are direct source expressions. Any future source change requires re-running `validate-038-part2.js`.

## Implemented changes and source references

| Change | Source location |
|---|---|
| Version/title and review-page links P-O.7 | `P-O.7.html` L6, L380, L388–394, L431, L1873, L3315, L3403–3406; `P-O.7-workbench.js` L1180–1183 |
| F1 restricted Site denial states | `P-O.7.html` L510–532 (`restrictedSiteAccess`), L547–561 (`refresh` restricted branch) |
| F2 Sites single Create Site, Retry primary, conditional bind | `P-O.7.html` L813–846, L908 |
| F2/F3 uncertain Site creation/check recovery | `P-O.7.html` L960–975 |
| F2 overview Retry primary | `P-O.7.html` L1008–1013 |
| F2 invitation wrong-account/unavailable primary | `P-O.7.html` L1336–1343 |
| F3 uncertain deletion recovery emphasis | `P-O.7.html` L1477–1490 |
| F3 copy readiness, disabled submit demotion and copy recovery | `P-O.7.html` L1515–1553, L1639–1645 |
| F4 switch-guard simulation disclosure | `P-O.7.html` L667 |
| F4 overview access-review simulation disclosure | `P-O.7.html` L1074–1076 |
| F2 usage ≥90% Manage Datasets primary | `P-O.7.html` L2168–2171 |
| F2 revoked-billing Return to account primary | `P-O.7.html` L2187–2190 |
| F2 sign-out active-run Return to run primary / Stop run danger | `P-O.7.html` L2244–2248 |
| F2 active-run closure Return to run primary | `P-O.7.html` L2295–2298 |
| F2 ownership-transfer Review transfer primary | `P-O.7.html` L2307–2310 |
| F2 signed-out Sign in primary | `P-O.7.html` L2390–2393 |
| F6 shared contacts default and dead-end contextual support | `P-O.7.html` L2533–2540, L2652–2655 |
| F6 Help Search/Retry/Return to task/Resend/closed primaries | `P-O.7.html` L2694–2712, L2757–2760, L2802–2805, L2956–2959, L3013–3016 |
| F4 run-progress simulation disclosure + F5 package-failure copy | `P-O.7-workbench.js` L756–758 |
| F4 results/dataset access-loss simulation disclosure | `P-O.7-workbench.js` L961–968 |
| F3 Workbench read-only configuration emphasis | `P-O.7-workbench.js` L178, L205, L221–245 |
| F3 Synthetic Replacement/calibration toggle emphasis | `P-O.7-workbench.js` L345–360 |
| F3 sample review privacy-fail/schema-only recovery | `P-O.7-workbench.js` L373–383 |
| F3 preflight-blocked copy and blocked Generate Data/Return to versions emphasis | `P-O.7-workbench.js` L647–651, L669–673, L682–688 |
| F3 integrity failure / Download ZIP / View configuration emphasis | `P-O.7-workbench.js` L961–968 |
| F7 opt-in, current draft and preview | `P-O.7-workbench.js` L429–474, L521–527, L609, L1433–1440 |

### Removed or simplified elements

- Silent redirect treatment for restricted Site member directory and Site settings/deletion (now explicit denial states; route remains readable).
- Duplicate Create Site emphasis in Sites empty state and competing primaries on guard/error/invitation/account/usage/closure states.
- Customer-facing simulation panel headings ("Review fixture", "Access review", "Run review examples") and inline "Simulate access loss" button in the customer action row; replaced by labelled collapsed `<details>` disclosure.
- Internal "retained locally in fixture" copy.
- Always-primary shared `Get support`; contextual Help primaries restored.
- Disabled/blocked normal submit emphasis competing with recovery control.

### Preserved functionality

- All **148 registered examples**, **11 groups**, **64 routes**, **97 fixture tokens** and review links.
- Approved five-step Workbench architecture, step tabs/breadcrumbs, Review & Generate separation, Steps 4–5 interactive sample previews, dave's named responsibility, save/review/approval gates, preflight, run progress/cancel, packaging verification, accepted result/ZIP, dataset retention/preview/delete/deletion history, copy/snapshot/replicate and configuration lifecycle.
- A.1/A.2: organization/Sites scoping and navigation, skip link to `#app` with focus and no hash change, native `<dialog>` `showModal` with title label and `#sheet-close` focus, breadcrumb/`Home`, `aria-current="page"`, visible focus, `#states` search, popovers and feedback.
- A.3: shared form-error association/clearing, profile/settings dirty-discard guards, focused recovery, persistent failure/uncertain notices, Workbench inline validation/save-start blocking/Enter bindings, `wb040Store`/`wb040Copy`/`wb040Replicate`/`wb040Terminate`, modal safe-default focus and restoration hooks.
- Permissions/privacy/security: automatic Read, Owner-only management/billing, Editor collaboration, recipient invitation outcomes, explicit approval checkboxes, privacy gate, destructive DELETE confirmation, entitlement/integrity gates, closure/ownership prerequisites.
- No P-I.6/P-I.7/P-O.6 source/CSS/wireframe was modified; no Command Center record updated; no Part 3 action taken.

## Technical debt and evidence boundaries

- This local prototype supports one working Draft per Site. If another import encounters an existing Draft, it offers Resume Draft or Review mapping. It preserves existing edits. Local example columns stand in for file parsing. No external file processing, transmission or production run was tested.

- F7 implements the [approved preview flow](user-flows/030-workbench.md) in `P-O.7-workbench.js` at editor entry, field change, review and `draftPreview`. The local illustration recalculates discount boundaries and displays current settings. It does not model generated distributions or call a backend. Stale responses, failure and retry need a service simulation or integration. Verify these and current-revision behavior in V9.
- R2 retains inherited A.3 decoration (`MutationObserver(decorateWb)`). No A.4 observer was added. P-I.7 wrapper and selector fragility remain for Part 3 and dynamic V9 checks.
- R3 rows 84–85 have blocking flags but no paired request and remaining amounts. Usage percentages alone cannot establish a shortfall. Show required, available and difference when compatible units and actual request data exist.
- F7 ranks alongside F3 for protecting review accuracy. The original six corrections covered 69 states. Three more brought the initial count to 72 before the corrective pass.

**U1 opportunity for V9.** Test whether returning customers can identify their last Site and resume a draft from the existing list without revisiting configuration setup. Compare time and wrong turns before proposing shortcuts. Preserve approval and eligibility checks.

## Unresolved decisions

- **U1:** preserve workflows and record simplification opportunities; any steps-to-value reduction requires CEO/Product authorization before implementation.
- **U2:** production copy/security pass for honest prototype-only simulation disclosures; requires Product + CISO/CTO review.
- **U3:** notification entry placement reserved for Part 3; no decision made here.
- **U4:** unknown-route/404 policy deferred to development planning.
- **U5:** `closure-review` base-route product question remains with V9-11.
- **Verdict ownership:** CEO/decider owns final A.4 verdict; independent review and V9 rendered/device evidence required before acceptance.

## Validation results and limitations

[Commands, outputs and limitations](validation/038-part2-results.md) include the Part 1 guard that fails when P-O.7 exists. The unchanged Part 1 harness is scoped to its historical commit. The retained DOM test stubs scrolling and disconnects observers during teardown.

**Portable harness:** `03_design/validation/validate-038-part2.js` (Node built-ins only; no npm dependencies). Run from anywhere: `node 03_design/validation/validate-038-part2.js`. Checks: file existence; static HTML tag balance; inline script syntax via `vm.Script`; external module syntax; all local stylesheet/script asset references; registration reconciliation to 11 groups / 148 examples / 64 routes / 97 tokens / 143 explicit + 5 mapped / 107+41 split; unique page+scenario keys; no stale P-O.6 references and version markers present; preserved A.1–A.3 tokens; F1–F7 correction tokens and removed-defect absence tokens; fixed expected SHA-256 integrity for protected P-O.6/P-I.6/P-I.7/shared assets; required A.4 headings and all 148 table rows in both P-O.7.md and this audit.

**Observed portable result:** `PASS (see captured output)` — captured command, Node version, fixed hashes and full output are in `03_design/validation/038-part2-results.md`.

**Supplementary headless jsdom checks** (jsdom 29.1.1 optional dependency, see validation evidence; dialog methods polyfilled; surrogate only):

- 148 registered states rendered from the final P-O.7 files; 0 jsdom script errors; every state has exactly one `<h1>`.
- Combined app + open-sheet primary scan: 16 intentionally no-primary states; 5 intentionally disabled checkbox/approval-gated primaries; row 63 intentional three equal starting methods; 5 states with background page primary plus open-sheet primary (rows 12–15, 44) due to inert modal context; no unexplained competing primary.
- Review page lists 148 state links; link hashes remain stable and each destination supplies one app heading.

**Limitations:**

- No real browser, rendered screenshot, computed layout/contrast/typography, accessibility-tree, keyboard-only traversal, target-device demo derby or formal usability score. Source validation is **not** rendered or usability acceptance.
- jsdom lacks native dialog behavior; polyfilled checks validate content/classes, not native focus/backdrop/Escape/inert. `/tmp/domtest` is not committed; portable harness has no dependency on it.
- Shared modules/read-only wireframes not edited; F4 disclosure markup and help layout should be rechecked in a real browser (V9).
- External WF-038/WF-039/WF-035 destinations were not edited or browser-tested; cross-prototype reconciliation remains Part 3.
- Session 038 remains open; Part 3 not started; V9-01..V9-15 remain open.

## Deferred testing (V9)

Browser-rendered inspection of all 148 states; desktop/mobile viewport and zoom checks; screenshots and visual hierarchy review (including A.5 Refactoring UI); accessibility-tree, focus order and real keyboard/screen-reader checks; native `<dialog>` behavior; cold target-device demo derby; realistic-scale data/performance; contrast/typography verification; comprehensive regression and state-transition suite; independent QA/review and final CEO acceptance. No V9 item was implemented or verified here.

## Delegation and review disclosure

For the corrective pass, the CTO (OpenAI GPT-6.2 Sol, Advanced, medium) implemented Workbench changes directly. CoS corrected the copy picker, confirmation and destination, expanded tests and reconciled the audit. The separate CTO reviewer who raised R1–R3 (OpenAI GPT-6.2 Sol, Advanced, high) retested the frozen files and recommended lifting the source hold. Neither reviewer nor implementer used additional workers on this pass. Usage telemetry was unavailable.

### Original implementation record

The interrupted CoS pass produced F1–F6. Resumption included CTO and focused independent QA checks. See the session audit for scope. The commissioned review and corrective retest are linked above.

### CTO assurance on resumption

I compared the P-O.7 HTML and Workbench changes with P-O.6 and the Part 2 audit. The CoS corrected one F2 regression I found. After a successful Retry, leaving Sites and returning could remove primary emphasis from Create Site. The header and error panel now check the same recovery state (P-O.7.html, lines 823 and 840–846). I tested the source expression before Retry, on return after Retry and on an ordinary list. All three checks passed. Independent QA also verified the fix in source. All seven inline scripts and the Workbench module passed syntax checks.

One independent QA reviewer checked restricted Site routes, copy readiness, privacy and generation gates, and simulation placement. The reviewed paths preserved the permission and approval checks. This targeted source review leaves the V9 browser, device, accessibility and final acceptance work open.

The CTO used OpenAI GPT-6.2 Sol (Advanced, medium) and assigned one independent OpenAI GPT-6 Luna reviewer (Standard, medium) for focused regression checks. Usage telemetry was unavailable.

**F7 preview scope.** I checked the preview against the approved Workbench flow (§B, line 46). Step 4 enables illustrative discount examples. Steps 4 and 5 refresh the displayed settings when edits are committed. The preview creates no dataset or generation history. The synchronous illustration leaves asynchronous updates, late responses and error recovery for later testing.

I reproduced a stale version selection after viewing v1 and resuming a Draft. The CoS cleared that selection on entry to the editable Draft (P-O.7-workbench.js, line 429). A focused source test now returns the current v3 Draft with preview enabled. Independent QA verified the corrected Resume path, Step 4 control, Step 5 refresh and separation from generation.

### Recovery record

Local and remote main started at 99c9277. Four untracked deliverables contained the implementation and two incomplete documents. Both lacked the assessment table and the audit lacked validation output. Recovered the 148 rows from the interrupted temporary table and checked them against both registries. The validation files had not been created. Resumption added these, corrected F2 and F7, and retained the DOM checks. See [validation evidence](validation/038-part2-results.md). The CoS model effort and usage were not observable.

## Attribution and next step

- **Task:** Stage 03 / Session 038 Part 2 / Task A.4 — organization Sites, Workbench, generation and account prototype.
- **Artifacts:** `03_design/prototypes/P-O.7.html`, `03_design/prototypes/P-O.7-workbench.js`, `03_design/prototypes/P-O.7.md`, `03_design/038-part2-a4-audit.md`, `03_design/validation/validate-038-part2.js`, `03_design/validation/check-038-part2-dom.js`, `03_design/validation/038-part2-results.md`.
- **Status:** Corrective pass and independent source retest complete. CEO authorization required before Part 3. V9 acceptance remains open.
