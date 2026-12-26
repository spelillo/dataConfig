# P-O.7 — A.4 Steve Jobs design review and implementation

**Session 038 · Part 2 of 3 · Stage 03 — Design / Prototypes · Task A.4**
**Organization Sites and account — corrected P-O.7 source baseline**

## Summary

Task A.4 applies the Steve Jobs design review (`SKILLS/steve-jobs-design-review/SKILL.md` and Task A.4 of `03_design/wireframes/wireframeReview.md`) to every organization, Sites, Workbench, generation, retained-data, account, billing, closure and help state in `P-O.6.html` and its Workbench module. The review covers One Thing, Steps to Value, Cold Experience, Working Demonstration, Subtraction, Back of the Fence and Conquered Simplicity, together with the A.4 Quick Diagnostic.

The working baseline was `03_design/prototypes/P-O.6.html` (Session 037). `P-O.7.html` was created from P-O.6, and the version-specific module `P-O.7-workbench.js` was created from `P-O.6-workbench.js` so Workbench corrections could be made directly in source. All corrections are direct source edits in these two files. **No shared stylesheet, shared wireframe module, historical prototype or P-O.6 artifact was modified**; P-O.6 remains intact. Approved five-step Workbench architecture, Steps 4–5 sample previews, dave's responsibilities, Review & Generate, progress/recovery, validation/acceptance safeguards, configuration/dataset lifecycle, permissions, privacy/security controls and existing A.1–A.3 improvements are preserved. No subagent, executive, worker or independent review was used.

`P-O.7.html` exposes **148 registered state examples** across **11 registration groups** and **64 routes**, with **97 unique fixture tokens**. The split is **107 examples / 41 routes inline** in `P-O.7.html` and **41 examples / 23 routes** in `P-O.7-workbench.js` (**143 explicitly listed entries + 5 mapped `editor-1..5` step entries**). Every registered example was assessed individually below.

All 148 examples were reviewed. The initial seven findings affected 72 states. The [independent review](../038-part2-independent-review.md) identified three additional defects across six original audit rows. Retesting extended R1 to the copy picker and destination. The cumulative ledger has **10 unique findings, 84 occurrences and 77 distinct corrected states**. The other 71 examples had no recorded source correction.

### Corrective pass · Session 038 Part 2

The [independent retest](../038-part2-retest.md) and [validation results](../validation/038-part2-results.md) cover the following corrections. These R identifiers belong to the Part 2 review and are separate from the Part 1 lessons. Original F-series source line references refer to commit `a53460f`.

| ID | Severity | Rows | Corrective evidence |
|---|---:|---|---|
| R1 | 3 | 48, 55, 60, 78, 81 | Compare Ready v1 before and after draft edits. Run v1 alongside the draft and again after approving v2. Check both completion paths, approval reset and the copied name. |
| R2 | 3 | 74, 78 | Leave and revisit Every order. Check negative and blank values, inactive minimum, then switch to a $137 minimum and verify preview and review. |
| R3 | 2 | 67, 69 | Follow schema-only recovery from a named import and a failed privacy gate through editable Step 1. |

The reviewer withdrew diagnostic row 6 on the original build (2/7, at most 3/10). The corrected source assessment credits row 6 again based on the recovery checks. This restores 3/7 at source level only. No rendered or device acceptance is implied.

**Provisional source-level A.4 verdict: NOT DONE (4/10).** This task did not run a real browser, rendered visual review, accessibility-tree check, target-device cold walkthrough, formal usability evaluation or final independent QA. Those remain in the V9 deferred register and are required before acceptance. The CEO/decider owns the final verdict.

## Method and severity scale

- **Sources:** `03_design/prototypes/P-O.6.html` and `P-O.6-workbench.js` (preserved baselines); `03_design/prototypes/P-O.7.html` and `P-O.7-workbench.js` (deliverables); shared read-only assets `P-O.2.css`, `P-O.1-workbench.css`, `P-O.1-account.css`, `../wireframes/WF-035.css`, `../wireframes/WF-038.css`, `WF-038.html` and `WF-039.html`; untouched historical prototypes P-I.6/P-I.7/P-O.6.
- **Criteria:** A.4 of `03_design/wireframes/wireframeReview.md` and `SKILLS/steve-jobs-design-review/SKILL.md`; the established 0–4 severity scale; Part 1 record `03_design/038-part1-a4-audit.md` for format and cross-check consistency.
- **Method:** source inspection of every registered route, scenario branch and shell surface, followed by individual A.4 assessment; a headless jsdom 29.1.1 surrogate walkthrough was used as supplementary evidence only. Findings are consolidated in F1–F7 under "Findings and implemented corrections".
- **Part 1 lessons applied:** fixed expected SHA-256 hashes for protected baselines rather than HEAD-only diff (R1); direct, version-specific source edits with no post-processing or MutationObserver layer for these corrections (R2); no invented amounts for blocked requests (R3); unique findings separated from affected occurrences with consistent state counts (R4); portable Node-built-ins validator and exact commands retained (R5).
- **Severity scale:** 1 = minor friction; 2 = material hierarchy/trust/focus friction; 3 = major task friction or misleading state; 4 = catastrophic/blocking. Only in-scope source defects are scored; product-flow and rendered/device gaps are recorded separately as U1–U5 or V9 deferrals.
- **Acceptance applied:** implement justified in-scope corrections directly in source; preserve A.1–A.3 improvements, approvals, permissions and workflows. Do not impose a primary action on equal-choice or informational states. No consequential product-flow change was made without CEO authorization.
- **Honesty boundary:** validation is source-level only (HTML/JavaScript parsing, static registration/asset/dependency checks, fixed baseline hashes). No browser rendering, screenshot, contrast/typography measurement, real keyboard traversal, accessibility tree, device walkthrough or rendered acceptance was performed.

### A.4 Quick Diagnostic summary (prototype-level)

| Diagnostic row | Result | Evidence |
|---|---|---|
| 1. One Thing stateable in one sentence? | Pass | Stated below and applied to all 148 registered examples. |
| 2. New user reaches core value in ≤3 steps? | Fail | Organization/value path still runs from organization access through Sites, configuration start, five authoring steps, calibration/sample gate, review/approval, run review, generation and accepted-result verification; external workflow dependencies remain (U1). |
| 3. Reviewer experienced the product cold as a customer? | Fail | Source audit plus headless surrogate only; no real browser/device cold pass (V9). |
| 4. Working demo on a real device? | Fail | No device demo or derby; jsdom is a surrogate with dialog methods polyfilled (V9). |
| 5. Anything removed this cycle? | Pass | Competing primaries, duplicate Create Site, internal "in fixture" jargon and customer-facing simulation panels were removed from the customer flow; no registered state, route or capability was removed. |
| 6. Error, empty and edge states match hero quality? | Pass (source-level) | All 148 assessed; 77 corrected, 71 pass at source; surrogate renders 148/148 with one `<h1>` each and zero script errors. Rendered comparison remains V9. |
| 7. Team would proudly use daily and sign? | Fail | No rendered design seen or signed; prototype-only simulation disclosures (U2) and open product policies (U3–U5) remain; U1 flow length is not addressed here. |

**Score mapping:** 3/7 rows pass → **4/10** → `≤4 = NOT DONE (back to demos)`. Provisional source-level verdict only; final acceptance requires rendered, device and independent review evidence.

## Scope and inventory reconciliation

### Inventory totals

| Source | Registration groups | Selectable examples | Distinct route keys |
|---|---:|---:|---:|
| Inline `P-O.7.html` | 9 | 107 | 41 |
| `P-O.7-workbench.js` (version-specific V7 module) | 2 | 41 | 23 |
| **Total** | **11** | **148** | **64** |

- **148 examples** = 143 explicitly listed `register()` items + 5 mapped `editor-1..5` step entries from `steps.map(...)`.
- **97 unique fixture tokens** across the 148 examples; role variants (`admin`, `member`, `owner`) remain scenario/role modifiers rather than additional fixture tokens.
- **No duplicate page/scenario registration keys** (148 unique registered keys).
- `renderStates040()` and the `#states` review index report the live count from the merged inline and module registrations, so the 148-example subtitle remains accurate.
- The registration inventory is unchanged from P-O.6: no fixture, route, state or scenario was added or removed in Part 2. The correction is presentation, hierarchy, access-state honesty and copy inside existing registered examples.

### Registered groups and route/scenario coverage

| Group | Source | Examples | Routes / scenarios represented |
|---|---|---:|---|
| Organization navigation and access | inline | 5 | `#home`; `#organizations`; `#switch-run` (`active-run`); `#access-lost` (`lost`); `#sites` (`restricted`) |
| Find and create organization Sites | inline | 11 | `#sites` (base, `read`/admin, `member-empty`/member, `same-name`, `sites-loading`, `sites-error`, `download-denied`); `#site-create` (base, `site-create-error`, `site-create-unknown`, `site-create-access`) |
| Site overview and collaboration | inline | 13 | `#overview` (base, `edit`/member, `read`/admin, `automatic-read`/owner, `site-empty`, `overview-loading`, `overview-error`); `#site-members` (`site-pending`, `edit`/member, `read`/admin); `#invite` (base, `edit`/member, `invite-copy-failed`) |
| Recipient Site invitation | inline | 11 | `#site-invite` (`invite-valid`/member, `invite-existing`, `invite-signin`, `invite-wrong`, `invite-not-member`, `invite-expired`, `invite-revoked`, `invite-used`, `invite-inviter-revoked`, `invite-changed`, `invite-deleted`) |
| Site settings and deletion | inline | 7 | `#site-settings` (base, `site-settings-error`, `read`/admin); `#site-delete` (`site-delete`, `site-delete-active`, `site-delete-error`, `site-delete-unknown`) |
| Copy and replicate shared resources | inline | 11 | `#copy` (base, `no-destination`, `copy-capacity`, `copy-missing`, `copy-changed`, `copy-unknown`, `copy-denied`); `#snapshot` (`snapshot-direct`); `#replicate` (`replicate-direct`, `replicate-failed`, `replicate-denied`) |
| Configurations and authoring | module | 22 | `#configs`; `#versions`; `#configuration` (base, `automatic-read`); `#create-config`; `#template`; `#schema-import`; `#scratch`; `#calibration`; `#sample-review` (base, `gate-fail`, `gate-flag`); `#profile`; `#editor-1..5` (`draft-editor`); `#editor-3` (`stale-save`); `#review` (`draft-review`, `stale-approval`); `#replica-draft` |
| Generation and retained data | module | 19 | `#run-review` (base, `preflight-blocked`, `no-entitlement`, `storage-blocked`, `credits-blocked`); `#run-progress` (base, `run-clarify`, `run-unknown`, `run-check-failed`, `run-packaging-failed`, `run-cancelled`); `#results` (`accepted-result`); `#datasets`; `#dataset-details` (base, `preview-empty`, `preview-eight`, `preview-unsupported`, `integrity-failed`); `#history` |
| Account and session | inline | 8 | `#account`; `#account-profile`; `#notifications-preferences`; `#notifications` (base, `notifications-revoked`); `#account-logout` (base, `logout-active`); `#signed-out` (`guest`) |
| Usage, billing and closure | inline | 12 | `#usage` (base, `storage-80`, `storage-90`, `storage-100`); `#billing` (base, `revoked-billing`); `#closure`; `#closure-review` (`closure-run`/member, `closure-owner`, `closure-ready`/member, `closure-unknown`/member); `#account-retention` |
| Help and support | inline | 29 | `#help` (base, `guest-help`); `#help-search` (base, `search-empty`, `search-error`); `#help-topic`; `#help-recovery` (`guest-recovery`); `#help-recovery-verify` (`guest-verify`, `guest-verify-expired`); `#help-support`; `#help-review` (`review-example`, `send-failed`, `reference-revoked`); `#help-receipt` (`received`, `send-unknown`); `#help-detail` (base, `thread-denied`, `resolved`, `closed`); `#help-requests`; `#help-find` (`guest-find`); `#help-reply`; `#help-reply-review` (`reply-example`, `reply-failed`, `reply-update`, `reply-unknown`); `#help-feedback`; `#help-report` (base, `guest-report`) |

### Shell and review surfaces

- Persistent shell retained: skip link, rail navigation, organization/workspace switcher, topbar breadcrumb, account popover, Help entry, toast feedback, native `<dialog>` modal sheet and sidebar collapse.
- `#states` review page retained with searchable grouped index and 148 live links pointing to `P-O.7.html`; no stale P-O.6 links remain.
- **A.1/A.2 preserved markers:** skip link `href="#app"` with `event.preventDefault()` focus routing; `<dialog id="sheet" aria-labelledby="sheet-title">` with `showModal()` and `#sheet-close` focus; breadcrumb `Home`; `aria-current="page"` updates; `:focus-visible`; `#ux-state-search` review search.
- **A.3 preserved markers:** shared form-error recovery, `Keep editing`/`Discard changes` navigation guards, Workbench `wb-*` field validation/error association and modal recovery, `wb040Store`/`wb040Copy`/`wb040Replicate`/`wb040Terminate` integration, and focus restoration hooks remain in source. They were not replaced by a post-processing layer.
- External destinations retained without edit: `WF-038.html` (organization access/login/restricted workspace) and `WF-039.html` (organization members/ownership transfer). Cross-prototype reconciliation belongs to Part 3 and was not performed here.

## Individual screen and state assessments

Every registered example is listed individually. `0 — pass` means no in-scope A.4 source defect was found. Corrected rows cite R1–R3 above or F1–F7 under "Findings and implemented corrections". Informational hubs, deliberate equal-choice states and checkbox/confirmation gates are recorded as source passes when no forced primary is appropriate.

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

## Findings and implemented corrections

| ID | Severity | Area | Finding | Implemented correction and rationale |
|---|---:|---|---|---|
| F1 | 2 | Restricted Site routes | Direct access to Site member directory for automatic Read, and to Site settings/deletion for non-Owner access, silently redirected to Site overview. Users lost the route context and received no explanation of the permission boundary. | Added `restrictedSiteAccess()` in `P-O.7.html` (L510–532, invoked at L561 before the normal route render) and rendered explicit "Site members" / "Site settings" / "Delete Site" denial states with one primary Return to overview. Rows 26, 47. |
| F2 | 2 | Primary hierarchy and recovery | Multiple organization screens lacked a clear primary or promoted the wrong action: Sites empty state duplicated Create Site as primary; list/overview errors did not promote Retry; active-run guard, invite failure/wrong-account states, active-run sign-out, signed-out, storage ≥90%, revoked billing, active-run closure and ownership transfer left recovery or safe exit secondary/ambiguous. | Direct inline promotions/demotions in `P-O.7.html` (L813–846, 960–975, 1008–1013, 1336–1343, 2168–2190, 2244–2248, 2295–2310, 2390–2393): single primary context action, `Retry` primary, direct switch/sign-in/recovery actions primary where they are the only safe next step. Rows 3, 8, 11, 23, 33–40, 106, 107, 110, 111, 113, 115, 116. |
| F3 | 2 | Disabled / blocked / uncertain submit hierarchy | Disabled or blocked normal submit actions kept `.primary` emphasis while recovery/exit actions were secondary. Uncertain create/delete/copy outcomes left retry controls dominant, and the `gate-fail` / schema-only choice did not clearly move emphasis to the valid path. | Promoted Check status/Return to review and demoted disabled confirms in override branches (`P-O.7.html` L960–975, 1477–1490, 1515–1553, 1639–1645; `P-O.7-workbench.js` L345–383, 640–644, 662–666, 954–961). Read-only config, no-destination copy, copy outcome states, preflight/entitlement/storage/credits blocks, schema-only toggle, privacy fail and integrity failure now surface the actionable recovery as primary. Rows 14, 46, 49–54, 62, 67, 69, 82–85, 98. Rows 50–54 are registered submit-time copy outcome examples; the equivalent modal state change is triggered after Review copy for those scenarios. |
| F4 | 2 | Prototype-only simulation presentation | Simulation controls were styled as customer-facing panels or action-row buttons ("Review fixture", "Access review", "Run review examples", inline "Simulate access loss"), competing with real customer actions and implying they were part of the workflow. | Wrapped each existing simulation control in a labelled native `<details class="panel review-controls"><summary>Prototype-only simulation</summary>…` block with "Not part of the customer workflow." (`P-O.7.html` L667, 1074–1076; `P-O.7-workbench.js` L758, 961). Simulation behavior and honest disclosure remain (U2); none is presented as a normal customer action. Rows 3, 17–21, 86–92, 94–98. |
| F5 | 1 | Packaging-failure copy | Run packaging-failure copy said accepted rows were retained "locally in fixture", exposing internal prototype jargon to the customer. | Reworded to "Accepted rows are retained locally. Retry package verification." (`P-O.7-workbench.js` L756). Row 90. |
| F6 | 2 | Help hierarchy | Shared `Get support` was always rendered primary, competing with Search, Retry, contextual return, receipt, form submit and other page tasks; several recovery/closed states had no contextual primary. | Changed shared `contacts(supportPrimary = false)` and call sites to default Get support to secondary; promoted Search/Retry/Return to task/Resend/Start a new request/form submits contextually, with `contacts(true)` only for the dead-end unavailable-request recovery (`P-O.7.html` L2533–2540, 2652–2655, 2694–2712, 2757–2760, 2802–2805, 2956–2959, 3013–3016). Rows 120–129, 131, 140, 143, 146–148. |
| F7 | 2 | Draft preview continuity | P-O.6 dropped the enabled Step 4 preview on navigation. | Keep the opt-in illustration through Step 5 and current draft review. Reset saved-version selection on editable entry. Rows 75, 76, 78. |

F1–F7 contributed 75 occurrences across 72 states. R1–R3 add nine occurrences across eight states, three already counted (67, 69, 78). Rows 48, 55, 60, 74 and 81 expand the total to 77 distinct corrected states. Each row carries its highest severity.

### Severity breakdown

| Severity | Unique findings | Finding occurrences | Open after source implementation |
|---:|---:|---:|---:|
| 4 — catastrophic | 0 | 0 | 0 |
| 3 — major | 2 (R1, R2) | 7 | 0 |
| 2 — material | 7 (F1, F2, F3, F4, F6, F7, R3) | 76 | 0 in-scope source defects (U1 open product/flow decision) |
| 1 — minor | 1 (F5) | 1 | 0 in-scope source defects (U2–U5 open/deferred) |
| **Total** | **10** | **84 across 77 states** | **0 in-scope source findings** |

### Assessment summary by group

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

## Provisional verdict, rationale, One Thing and promise

- **Verdict:** **NOT DONE (4/10)** — provisional source-level A.4 result; rendered, cold-device and final QA acceptance remains open.
- **The One Thing:** Help collaborators resume work in the right Site and produce a verified dataset within their permissions.
- **Keeps its promise?** No (provisional). The in-scope source problems that undermined hierarchy, recovery clarity, access-state honesty and trust are corrected, and all 148 registered examples render in the retained headless surrogate with one `<h1>` each and no script errors. But no real browser/device cold pass or rendered accessibility/visual sign-off occurred, Steps to Value still exceeds three transitions and depends on external workflow surfaces (U1), and prototype-only disclosure/production decisions remain open (U2–U5). A rendered promise cannot be claimed from source inspection alone.
- **Steps to value:** More than three transitions remain: organization access (external `WF-038.html` where applicable) → organization home/my organizations → Sites and permitted Site → Create configuration → choose Template/Import schema/Start from scratch → author five Workbench steps → calibration / Synthetic Replacement and approved-sample privacy gate → Review configuration and approval → run review → Generate Data → Generate/progress/accept result → verify packaging and Download ZIP. Dataset retention, copy/replicate and account/closure add further destinations. Shortening this flow is U1; no flow change was made here.
- **Rationale:** All in-scope findings F1–F7 and R1–R3 are implemented directly in the two P-O.7 source files without removing registered states, permissions, approval gates or existing A.1–A.3 improvements. Remaining Quick Diagnostic failures concern product-flow length (U1), absent rendered/device evidence (V9), honest prototype-only disclosure (U2) and open production policies (U3–U4), not unresolved in-scope source defects. The verdict cannot move to done until V9 evidence and independent/CEO acceptance exist.

## Cut list (implemented)

1. Silent redirects for restricted Site member/settings/delete routes replaced by explicit denial states (no redirect-only dead end).
2. Duplicate Create Site emphasis in the Sites empty state and competing primaries across error, guard, invite, account, usage, closure and transfer states removed.
3. Disabled/blocked submit emphasis competing with recovery removed; unavailable controls are demoted and recovery/exit is primary where appropriate.
4. Customer-facing simulation panels and inline action-row simulator buttons removed from the customer hierarchy and collapsed under labelled "Prototype-only simulation" disclosures.
5. Internal "retained locally in fixture" packaging-failure jargon removed.
6. Always-primary shared `Get support` demoted so Help page tasks can own the primary; contextual recovery and closed/receipt actions promoted.
7. No registered example, route, scenario, permission rule, approval gate, dave responsibility, Step 4–5 preview or approved Workbench capability was removed.

## Fix list (ranked)

The corrective pass closed R1 and R2 first in severity, then R3. The initial F-series ranking follows.

1. **F1 (severity 2) — implemented:** explicit denial state for restricted Site member directory and settings/deletion, with one primary Return to overview (`P-O.7.html` L510–532, 561; rows 26, 47).
2. **F2 (severity 2) — implemented:** contextual primary/recovery hierarchy across organization, Sites, invitation, account/session, usage/billing and closure states (`P-O.7.html` across cited lines; 19 states).
3. **F3 (severity 2) — implemented:** uncertain/blocked/read-only states demote unavailable submit actions and promote Check status, Return to review, View saved version, schema-only path, Return to versions or View configuration as appropriate (`P-O.7.html` and `P-O.7-workbench.js`; 16 states).
4. **F7 (severity 2) — implemented:** preserve enabled preview through Step 5 and draft review, including after inspecting a saved version.
5. **F4 (severity 2) — implemented:** prototype-only simulation controls collapsed into labelled native disclosures separated from customer actions (`P-O.7.html` L667, 1074–1076; `P-O.7-workbench.js` L758, 961; 18 states).
6. **F6 (severity 2) — implemented:** Help shared support action demoted by default; Search, Retry, Return to task, Resend, Start a new request and form submits promoted contextually, keeping `contacts(true)` only for dead-end unavailable-request recovery (`P-O.7.html`; 16 states).
7. **F5 (severity 1) — implemented:** packaging-failure copy rewritten without internal fixture jargon (`P-O.7-workbench.js` L756; row 90).
8. **U1 (open, severity 2 product/flow decision):** preserve workflows and record simplification opportunities; no shorter flow or consequential product change without CEO authorization.
9. **U2 (open, production copy):** retain honest prototype-only simulation disclosures; production wording/removal requires Product and CISO/CTO pass.
10. **U3–U4 (open/deferred):** notification placement reserved for Part 3; unknown-route policy deferred to production.
10. **U5 / V9 (deferred):** closure-review base-route product question and all rendered/browser/device/accessibility/regression/independent-review/final acceptance work remain deferred.

## Back-of-the-fence findings

- **Honest simulation disclosure (U2):** "Prototype-only simulation", "Not part of the customer workflow", illustrative entitlement and synthetic sample notices are retained but separated from customer actions. They are truthful for a backend-less prototype but must be removed or replaced for production; removal is not authorized here.
- **Deliberate non-primary states:** 16 registered states appropriately have no primary action because they are informational hubs, equal-choice surfaces, read-only views or constraint/status pages (rows 1, 2, 19, 20, 22, 93, 99, 100, 103, 104, 108, 109, 112, 117, 118, 119). `#create-config` (row 63) intentionally shows three equal starting methods (Template, Import schema, Start from scratch) rather than inventing a winner. Setting default schema-only emphasis in `#calibration` is conditional, not a forced universal choice.
- **Checkbox/confirmation gates:** five registered examples intentionally expose a disabled primary behind explicit approval/acknowledgement controls (rows 68, 70, 78, 79, 81). These are acceptable gates, not hierarchy defects; enabling them would bypass approval safeguards.
- **Open modal + background page:** some rows (12–15, 44) show the background page primary plus the open sheet's primary. The native `<dialog>` modal makes the background inert; this is not competing hierarchy. The accessibility tree and inert behavior still require real-browser verification (V9).
- **Restricted Site policy:** the explicit denial states enforce the existing permission model (automatic administrative Read excludes member directory/settings; only current Site Owner manages settings/deletion). No permission rule was changed; if policy itself should change, that is a product/security decision outside A.4.
- **Shared-asset boundary:** `P-O.7-workbench.js` is a version-specific copy for direct edits. `P-O.6-workbench.js`, `WF-037-account.js`, `WF-037-help.js`, stylesheets and wireframes are unchanged and hash-verified. External WF-038/WF-039 destinations remain untouched and require Part 3 integration/browser verification.
- **Part 2 layering boundary:** no post-processing CSS/JS or MutationObserver layer was added for Part 2; all fixes are in direct source expressions. Re-run validation if any P-O.7 source changes.
- **Notification placement (U3):** reserved for Part 3; no placement decision is implied.
- **Unknown-route policy (U4):** deferred to production; this audit did not define a 404/unknown-route experience.

## Preserved functionality and scope boundaries

- **Workbench:** all five editing steps, step tabs/breadcrumb mirroring, dave's named responsibility, Review & Generate split, preflight and run-review gates, packaging verification, cancellation and retention/history semantics remain. Steps 4–5 interactive sample previews remain as registered (`profile`, preview outcomes) with corrected encodings.
- **Data and configuration lifecycle:** configuration templates/import/scratch/calibration/profile/review/approval, copy-to-Site, snapshot, replicate Draft, run lifecycle, accepted ZIP, retained datasets, preview variants and history remain; no schema/data/store schema migration occurred.
- **Permissions and safeguards:** automatic Read, Owner-only directories/settings/billing, Editor collaboration, Site invitation outcomes, explicit sample approval, privacy gate, run approval, destructive DELETE confirmation, entitlement/integrity gates and closure/ownership prerequisites remain; restricted surfaces now explain denials instead of silently redirecting.
- **A.1–A.3:** organization/Sites context and navigation, skip link and dialog focus, breadcrumb/`aria-current`/visible focus, review-state search, shared form recovery, profile and settings dirty guards, Workbench validation/error association, modal safe defaults, focus restoration and `wb040*` integration remain as verified by token checks and source comparison.
- **Part 1 boundary:** P-I.6 and P-I.7 artifacts were not modified. Part 2 did not update Command Center records or formally close Session 038.
- **Not performed:** Part 3, cross-prototype reconciliation, P-I.7 edits, rendered/browser/device tests, formal usability scoring, final independent QA or CEO acceptance.

## Technical debt and evidence boundaries

- This local prototype supports one working Draft per Site. If another import encounters an existing Draft, it offers Resume Draft or Review mapping. It preserves existing edits. Local example columns stand in for file parsing. No external file processing, transmission or production run was tested.

- F7 implements the [approved preview flow](../user-flows/030-workbench.md) in `P-O.7-workbench.js` at editor entry, field change, review and `draftPreview`. The local illustration recalculates discount boundaries and displays current settings. It does not model generated distributions or call a backend. Stale responses, failure and retry need a service simulation or integration. Verify these and current-revision behavior in V9.
- R2 retains inherited A.3 decoration (`MutationObserver(decorateWb)`). No A.4 observer was added. P-I.7 wrapper and selector fragility remain for Part 3 and dynamic V9 checks.
- R3 rows 84–85 have blocking flags but no paired request and remaining amounts. Usage percentages alone cannot establish a shortfall. Show required, available and difference when compatible units and actual request data exist.
- F7 ranks alongside F3 for protecting review accuracy. The original six corrections covered 69 states. Three more brought the initial count to 72 before the corrective pass.

**U1 opportunity for V9.** Test whether returning customers can identify their last Site and resume a draft from the existing list without revisiting configuration setup. Compare time and wrong turns before proposing shortcuts. Preserve approval and eligibility checks.

## Unresolved decisions

- **U1 — steps-to-value / workflow simplification:** preserve current approved workflows; record simplification opportunities for CEO/Product decision. Do not change flows in response to A.4 without authorization.
- **U2 — prototype-only copy:** keep honest simulation disclosure for now; production copy/security pass required before release.
- **U3 — notification placement:** reserved for Part 3; no decision made or implied.
- **U4 — unknown-route policy:** deferred to production; no 404 route invented here.
- **U5 — closure-review base-route product decision:** carried with V9-11; unchanged deferral.
- **Verdict ownership:** CEO/decider owns final verdict; independent review and V9 rendered/device evidence required before acceptance.

## Source-level validation and limitations

**Portable harness:** `03_design/validation/validate-038-part2.js` — Node built-ins only, no npm dependencies. Run from anywhere: `node 03_design/validation/validate-038-part2.js`. It verifies existence, static HTML tag balance, inline and external script syntax, local asset references, 11 groups / 148 examples / 64 routes / 97 tokens / 143 explicit + 5 mapped entries, 107+41 split, no duplicate registration keys, P-O.7 version markers and no stale P-O.6 references, preserved A.1–A.3 tokens, F1–F7 correction/absence tokens, protected baseline fixed SHA-256 hashes, and required A.4 headings plus all 148 rows in `P-O.7.md` and the session audit. Captured command, Node version, hashes and output are in `03_design/validation/038-part2-results.md`.

**Supplementary headless jsdom 29.1.1 checks** were repeated with the retained DOM harness (see validation evidence, `showModal`/`close` polyfilled; surrogate only). Observed: 148/148 states render; 0 jsdom script errors; every state has exactly one `<h1>`; review index links resolve; intentional multi-primary rows are explained under Back-of-the-fence. These checks are evidence for source wiring, not rendered or accessibility acceptance.

**Not claimed / deferred to V9:** real browser rendering, screenshots, computed layout/contrast/typography, accessibility-tree inspection, real keyboard/screen-reader operation, target-device cold demo, realistic-scale data, comprehensive regression, independent review and final CEO acceptance. All V9-01..V9-15 remain open.

## Attribution and status

- **Task:** Session 038 Part 2 of 3 — Task A.4 (organization/Sites/Workbench prototype).
- **Deliverables (Part 2):** `03_design/prototypes/P-O.7.html`, `03_design/prototypes/P-O.7-workbench.js`, `03_design/prototypes/P-O.7.md`, `03_design/038-part2-a4-audit.md`, `03_design/validation/validate-038-part2.js`, `03_design/validation/check-038-part2-dom.js`, `03_design/validation/038-part2-results.md`.
- **Baselines preserved:** P-O.6.html/P-O.6.md/P-O.6-workbench.js and all protected historical/shared assets (fixed SHA-256 checks).
- **Execution:** CoS recovery with CTO and independent QA source checks. See the [audit](../038-part2-a4-audit.md) for assignments and limits.
- **Status:** Corrective pass and independent source retest complete. CEO authorization required before Part 3. V9 acceptance remains open.
