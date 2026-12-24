# P-O.6 — Design of Everyday Things audit and implementation

**Session 037 · Part 2 of 3 · Stage 03 — Design / Prototypes · Task A.3**
**Design of Everyday Things audit of P-O.5 and corrected P-O.6 prototype**

## Summary

Task A.3 applies `design-everyday-things` to every ongoing-user/organization screen, interaction, shared component and edge state in `P-O.5.html`. The audit covers discoverability, affordances, signifiers, mapping, constraints, feedback, conceptual models, error prevention and recovery, and both gulfs of execution and evaluation.

The working baseline was `03_design/prototypes/P-O.5.html` (Session 036). `P-O.6.html` was copied from V5 and all corrections are inline in `P-O.6.html`. No shared CSS or JavaScript module was modified; `P-O.5.html` was not overwritten. Session 036 A.1/A.2 improvements and the P-I.6 Part 1 audit patterns were preserved where applicable. No subagent or independent review was used for Part 2.

`P-O.6.html` exposes **148 selectable state examples** across **11 registration groups** and **64 route keys** (107 examples / 41 routes in the inline P-O.6 document; 41 examples / 23 routes supplied by the V6 module `P-O.6-workbench.js`), plus the `#states` review page and persistent shell. Every registered example is assessed individually below. Corrections were implemented in source for every identified severity-3 and severity-2 finding; no severity-3 or severity-4 finding remains open. Browser rendering, interaction testing, accessibility-tree verification, screenshots, formal usability scoring, comprehensive regression testing and CEO acceptance remain deferred to V9.

The known cross-surface limitation: `window.wb040Terminate` is defined by the V6 module `P-O.6-workbench.js` (L3 resolved in Part 3A); P-O.6 calls it with optional chaining. Browser/runtime verification and independent review remain outstanding.

## Method and severity scale

- **Source:** `03_design/prototypes/P-O.5.html` (baseline, preserved); `03_design/prototypes/P-O.6.html` (deliverable); V6 Workbench module `03_design/prototypes/P-O.6-workbench.js` (modified in this task); linked styles `../wireframes/WF-035.css`, `../wireframes/WF-038.css`, `P-O.2.css`, `P-O.1-workbench.css`, `P-O.1-account.css`; linked wireframes `../wireframes/WF-038.html`, `../wireframes/WF-039.html`.
- **Criteria:** `.agents/skills/design-everyday-things/SKILL.md` and `03_design/wireframes/wireframeReview.md` Task A.3 (discoverability, affordances, signifiers, mapping, constraints, feedback, conceptual model, errors, both gulfs, error-message checklist). P-I.6.md C1–C14 were used as Part 1 guidance; no separate Part 1 independent-review artifact was found in the repository.
- **Method:** source inspection of every registered route, scenario and render branch; walk through screen goals, controls, state transitions, validation, focus behavior, error clearing and return paths. Each row applies the DOET quick diagnostic (discoverability, evaluation, error recovery, mapping, constraints). Findings are consolidated in O1–O10 below.
- **Severity scale:** 0 = not a problem; 1 = cosmetic/minor friction; 2 = material usability or accessibility friction; 3 = major task friction, data-loss risk or misleading state; 4 = catastrophic/blocking failure.
- **Acceptance applied:** implement severity-3/4 and material severity-2 corrections directly in source; preserve A.1/A.2 corrections, org-specific permissions and existing workflows. No approved functionality was removed.
- **Honesty boundary:** validation is source-level only (HTML parser, JavaScript syntax checking, static registration/dependency inspection). No browser rendering, interaction testing, accessibility-tree inspection, screenshot capture or formal scoring was performed.

### Quick Diagnostic summary (prototype-level)

| Diagnostic row | Result | Evidence and corrections |
|---|---|---|
| Discoverability | Pass (source) | Rail/breadcrumb/account menu and screen headings identify location; Help entry appears in rail and account menu; Workbench step tabs are labelled and mirrored in breadcrumb. Help now focuses its heading and preserves a return route. |
| Evaluation (what happened?) | Pass (source) | Persistent notices/status regions accompany copy, replication, help submission/reply, settings, deletion and closure failures; background toasts remain complemented by persistent status where work could otherwise be lost. |
| Error recovery | Pass (source) | Field errors now link to controls, receive focus when appropriate, clear on edit, preserve input and offer explicit recovery (Retry, Check status, Return to review, Keep editing, Return to run). |
| Mapping | Pass (source) | Actions sit near the objects they change (Site details/Delete Site, row-level members/invitations, dataset Download/Preview/Delete, configuration Save/Delete); modal copy names the affected Site/configuration/dataset. |
| Constraints | Pass (source) | Permission gates stay in place (Read/automatic Read, Owner-only settings/billing, guest help restrictions); destructive actions require confirmation/DELETE; Workbench invalid numeric values block save/start instead of silently reverting or writing bad state. |

### Error-message checklist summary (source-inspected)

- **What went wrong in human language:** field and state messages name the missing/invalid field, failed operation or uncertain outcome (`Enter a subtotal of 0 or more`, `Copy authorization changed`, `Closure outcome could not be confirmed`).
- **How to fix it:** messages include a next step (`Choose another eligible Site`, `Return to review`, `Check status`, `Keep editing`, `Return to run`).
- **Does not blame the user:** wording is neutral and describes the system condition rather than assigning fault.
- **Preserves work:** profile drafts, site/invite/settings/copy/replicate forms, help drafts/replies and workbench drafts remain in place on failure.
- **Provides an alternative path:** Cancel/Keep editing, Return to Sites, Return to task, Return to run, Help and retry destinations are retained.

## Scope and inventory reconciliation

### Inventory totals

| Source | Registration groups | Selectable examples | Distinct route keys |
|---|---:|---:|---:|
| Inline `P-O.6.html` | 9 | 107 | 41 |
| `P-O.6-workbench.js` (V6 module) | 2 | 41 | 23 |
| **Total** | **11** | **148** | **64** |

- **148 examples** = 143 explicitly listed `register()` items + 5 mapped `editor-1..5` step entries supplied by `...steps.map(...)` (baseline 144; `restricted` and `download-denied` added to inline registration, `preflight-blocked` and `preview-eight` added to module registration during Part 3C).
- **97 unique fixture tokens** are registered across the 148 examples (baseline 93 plus `restricted`, `download-denied`, `preflight-blocked` and `preview-eight` added in Part 3C). Some examples share a route and token but differ by role (`admin`, `member`, `owner`) or label.
- `renderStates040()` uses `group.items.length`; because the Workbench module spreads the five step entries into its registered group, the Review States subtitle correctly reports 148 examples.
- **Fixture registry reconciliation:** `delete-unknown` (Workbench deletion) is covered by O1/L1 and registered as `site-delete-unknown`. `download-denied` and `restricted` are exposed as registered Review States links (Sites section and Organization navigation section). `preflight-blocked` (route `run-review`, scenario `preflight-blocked`, implemented in `runReview()`) and `preview-eight` (route `dataset-details`, scenario `preview-eight`, implemented in `details()`) are now registered Review States links. All five previously unregistered tokens are therefore now selectable from `#states`; remaining direct `?scenario=...` role parameters are render/role modifiers rather than separate fixtures.

### Registered groups and route/scenario coverage

| Group | Source | Count | Routes / scenarios represented |
|---|---|---:|---|
| Organization navigation and access | inline | 5 | `#home`; `#organizations`; `#switch-run` (`active-run`); `#access-lost` (`lost`); `#sites` (`restricted`) |
| Find and create organization Sites | inline | 11 | `#sites` (base, `read`/admin, `member-empty`/member, `same-name`, `sites-loading`, `sites-error`, `download-denied`); `#site-create` (base, `site-create-error`, `site-create-unknown`, `site-create-access`) |
| Site overview and collaboration | inline | 13 | `#overview` (base, `edit`/member, `read`/admin, `automatic-read`/owner, `site-empty`, `overview-loading`, `overview-error`); `#site-members` (`site-pending`, `edit`/member, `read`/admin); `#invite` (base, `edit`/member, `invite-copy-failed`) |
| Recipient Site invitation | inline | 11 | `#site-invite`: `invite-valid`/member, `invite-existing`, `invite-signin`, `invite-wrong`, `invite-not-member`, `invite-expired`, `invite-revoked`, `invite-used`, `invite-inviter-revoked`, `invite-changed`, `invite-deleted` |
| Site settings and deletion | inline | 7 | `#site-settings` (base, `site-settings-error`, `read`/admin); `#site-delete` (`site-delete`, `site-delete-active`, `site-delete-error`, `site-delete-unknown`) |
| Copy and replicate shared resources | inline | 11 | `#copy` (base, `no-destination`, `copy-capacity`, `copy-missing`, `copy-changed`, `copy-unknown`, `copy-denied`); `#snapshot` (`snapshot-direct`); `#replicate` (`replicate-direct`, `replicate-failed`, `replicate-denied`) |
| Account and session | inline | 8 | `#account`; `#account-profile`; `#notifications-preferences`; `#notifications` (base, `notifications-revoked`); `#account-logout` (base, `logout-active`); `#signed-out` (`guest`) |
| Usage, billing and closure | inline | 12 | `#usage` (base, `storage-80`, `storage-90`, `storage-100`); `#billing` (base, `revoked-billing`); `#closure`; `#closure-review` (`closure-run`/member, `closure-owner`, `closure-ready`/member, `closure-unknown`/member); `#account-retention` |
| Help and support | inline | 29 | `#help` (base, `guest-help`); `#help-search` (base, `search-empty`, `search-error`); `#help-topic`; `#help-recovery` (`guest-recovery`); `#help-recovery-verify` (`guest-verify`, `guest-verify-expired`); `#help-support`; `#help-review` (`review-example`, `send-failed`, `reference-revoked`); `#help-receipt` (`received`, `send-unknown`); `#help-detail` (base, `thread-denied`, `resolved`, `closed`); `#help-requests`; `#help-find` (`guest-find`); `#help-reply`; `#help-reply-review` (`reply-example`, `reply-failed`, `reply-update`, `reply-unknown`); `#help-feedback`; `#help-report` (base, `guest-report`) |
| Configurations and authoring | external module | 22 | `#configs`; `#versions`; `#configuration` (base, `automatic-read`); `#create-config`; `#template`; `#schema-import`; `#scratch`; `#calibration`; `#sample-review` (base, `gate-fail`, `gate-flag`); `#profile`; `#editor-1..5` (`draft-editor`); `#editor-3` (`stale-save`); `#review` (`draft-review`, `stale-approval`); `#replica-draft` |
| Generation and retained data | V6 module | 19 | `#run-review` (base, `preflight-blocked`, `no-entitlement`, `storage-blocked`, `credits-blocked`); `#run-progress` (base, `run-clarify`, `run-unknown`, `run-check-failed`, `run-packaging-failed`, `run-cancelled`); `#results` (`accepted-result`); `#datasets`; `#dataset-details` (base, `preview-empty`, `preview-eight`, `preview-unsupported`, `integrity-failed`); `#history` |

### Shell and review surfaces

- Persistent shell: skip link, rail navigation, organization/workspace switcher, topbar breadcrumb, account popover, Help entry, toast feedback, native `<dialog>` modal sheet, sidebar collapse.
- Review page: `#states` with A.2 grouped/searchable example index (148 examples); P-O.6 links update from `P-O.5.html` to `P-O.6.html`.
- A.2 preservation markers verified in source: skip link `event.preventDefault()` focus routing to `#app`; `<dialog id="sheet" aria-labelledby="sheet-title">` without `tabindex`; modal focus to `#sheet-close`; breadcrumb `Home`; `aria-current` on nav/breadcrumb/account destinations; `:focus-visible` rule.
- External destinations not part of P-O.6 rendering: `WF-038.html` (workspace/login/restricted organization), `WF-039.html` (organization members/ownership transfer). Their cross-prototype behavior is a dependency for Part 3.

## Individual screen and state assessments

Each registered example is listed individually. Findings marked `0` pass at source inspection; corrected rows reference O1–O10 below. Quick Diagnostic coverage for each row is summarized by the combination of discoverability, evaluation, error recovery, mapping and constraints stated in the assessment.

### Organization navigation and access (5)

| # | State (`route` / scenario) | DOET assessment | Finding / status |
|---:|---|---|---|
| 1 | Organization home (`#home`) | Organization name, role and Site count map to the organization model; Sites/Organization/My organizations destinations are labelled and remain in shell navigation. | 0 — pass (source) |
| 2 | My organizations (`#organizations`) | Membership list names active organization and offers labelled Switch; switching with an active run routes to the explicit `#switch-run` guard rather than silently dropping work. | 0 — pass (source) |
| 3 | Active run switch guard (`#switch-run`, `active-run`) | Notice names the running Site and explains finish/cancel; Return to run and Cancel generation are mapped to the blocker; cancel confirmation defaults focus to Keep running. Cross-module run termination relies on optional `wb040Terminate` (limitation L3). | 0 — pass (source); L3 |
| 4 | Lost Site access (`#access-lost`, `lost`) | Access-change heading explains why access is gone and points to Sites; protected preview/download state is cleared rather than showing stale content. | 0 — pass (source) |
| 5 | Restricted workspace access, no active organization (`#sites`, `restricted`) | Heading identifies that no organization is active and explains the join requirement; the "No active organization" panel offers Find or create organization; no stale Sites table or protected content is shown; the recovery path is explicit. | 0 — pass (source) |

### Find and create organization Sites (11)

| # | State (`route` / scenario) | DOET assessment | Finding / status |
|---:|---|---|---|
| 6 | Sites · Owner (`#sites`) | Search, access filter, result count, Clear filters and Create Site are visible with labelled controls; table row links name Site and ID; empty state distinguishes no matches from no Sites. | 0 — pass (source) |
| 7 | Administrator automatic Read (`#sites`, `read`/admin) | Read badge and automatic-access note communicate why editing is limited; Sites remain viewable with clear navigation. | 0 — pass (source) |
| 8 | Member · no Sites (`#sites`, `member-empty`/member) | No-Sites empty state explains Create Site/invitation path instead of an unexplained blank table. | 0 — pass (source) |
| 9 | Duplicate names (`#sites`, `same-name`) | Same-name Sites remain distinguishable by Site ID in visible copy and link aria-label; mapping avoids wrong-Site selection. | 0 — pass (source) |
| 10 | Loading Sites (`#sites`, `sites-loading`) | Loading panel uses status role and labelled progress; resolves automatically and preserves heading/filter context. | 0 — pass (source) |
| 11 | List error and retry (`#sites`, `sites-error`) | Alert says list could not load; Retry restores rows and moves focus to the search field as the next actionable control. | 2 — corrected: O10 |
| 12 | Create a Site (`#site-create`) | Labelled required name/optional description, modal Cancel and Create Site; name is focused on open; Enter submits through the modal form. | 0 — pass (source) |
| 13 | Site creation error (`#site-create`, `site-create-error`) | Error says creation failed and details are retained; shared error now receives focus and is linked/cleared correctly on retry. | 2 — corrected: O4 |
| 14 | Uncertain creation (`#site-create`, `site-create-unknown`) | Unknown outcome prevents duplicate creation with read-only fields/disabled submit, explains Check status, and confirms the original request before re-enabling. Error association/focus improved. | 2 — corrected: O4 |
| 15 | Membership changed before submission (`#site-create`, `site-create-access`) | Modal closes, organization state clears and Sites explains access is no longer available; no false creation claim. | 0 — pass (source) |
| 16 | Download denied (Read-only entitlement) (`#sites`, `download-denied`) | Read-only entitlement is communicated through Read badges and automatic administrative Read notes; the list remains viewable and exposes no download action; download entitlement is false downstream and denial is not presented as a list error; no false success claim. | 0 — pass (source) |

### Site overview and collaboration (13)

| # | State (`route` / scenario) | DOET assessment | Finding / status |
|---:|---|---|---|
| 17 | Retail QA · Owner (`#overview`) | Access badge, owning org, Site Owner, role, created-by, counts and primary actions map directly to Site context; active run notice appears when relevant. | 0 — pass (source) |
| 18 | Explicit Editor · Retail QA (`#overview`, `edit`/member) | Edit access shows creation/invite actions without Owner-only settings; read restrictions are not over-applied. | 0 — pass (source) |
| 19 | Administrator automatic Read (`#overview`, `read`/admin) | Read notice explains Site-only scope and automatic administrative Read origin; disabled/missing edit actions match the model. | 0 — pass (source) |
| 20 | Owner automatic Read (`#overview`, `automatic-read`/owner) | Read state and automatic origin remain explicit; no hidden Owner controls are shown when effective Site access is Read. | 0 — pass (source) |
| 21 | Empty Site (`#overview`, `site-empty`) | Zero counts and empty description fallback are honest; create/invite path remains visible for permitted users. | 0 — pass (source) |
| 22 | Loading overview (`#overview`, `overview-loading`) | Status panel and labelled progress announce loading and resolve to overview while retaining Site context. | 0 — pass (source) |
| 23 | Overview error and retry (`#overview`, `overview-error`) | Alert says overview could not load and Retry restores content; focus now moves to the restored heading. | 2 — corrected: O10 |
| 24 | Site member directory and management (`#site-members`, `site-pending`) | Member roles and pending invitations are visible with Owner-only Change access/Remove/Revoke; action labels map to rows; focus restored after re-render. | 2 — corrected: O4 |
| 25 | Editor directory (`#site-members`, `edit`/member) | Editor view withholds Owner-only management columns while retaining permitted Invite members action; model matches permissions. | 0 — pass (source) |
| 26 | Automatic Read directory restricted (`#site-members`, `read`/admin) | Automatic Read redirects to overview, which explains the restriction; no dead-end restricted table. | 0 — pass (source) |
| 27 | Invite members · Owner (`#invite`) | Email/role fields are labelled; eligibility and pending-invite errors explain cause and next step, attach to email and move focus. | 2 — corrected: O4 |
| 28 | Invite members · Editor (`#invite`, `edit`/member) | Editor can create recipient-specific link; pending-invite conflict tells Editor to ask Site Owner. | 2 — corrected: O4 |
| 29 | Copy link fallback (`#invite`, `invite-copy-failed`) | Failed clipboard action focuses/selects the read-only link and tells user to copy manually; no false success claim. | 0 — pass (source) |

### Recipient Site invitation (11)

| # | State (`route` / scenario) | DOET assessment | Finding / status |
|---:|---|---|---|
| 30 | Review & join as current organization member (`#site-invite`, `invite-valid`/member) | Join summary names Site, owning organization, inviter and offered access; Cancel and primary Join Site map clearly to the decision. | 0 — pass (source) |
| 31 | Existing Site member (`#site-invite`, `invite-existing`) | Already-have-access state names current access and offers Open Site; no redundant join action. | 0 — pass (source) |
| 32 | Sign in / verification required (`#site-invite`, `invite-signin`) | Explains matching verified account requirement, keeps link context and offers Sign in or register. | 0 — pass (source) |
| 33 | Wrong account (`#site-invite`, `invite-wrong`) | Alert tells user to use correct organization account; Switch account and Return to Sites provide recovery paths. | 0 — pass (source) |
| 34 | Missing organization membership (`#site-invite`, `invite-not-member`) | Generic unavailable alert explains valid link + membership requirement and suggests asking Site Owner; avoids disclosing link details. | 0 — pass (source) |
| 35 | Expired link (`#site-invite`, `invite-expired`) | Unavailable state blocks join with consistent recovery path (ask for new link / Return to Sites). | 0 — pass (source) |
| 36 | Revoked link (`#site-invite`, `invite-revoked`) | Unavailable state blocks join with consistent recovery path; no misleading expiry-specific claim. | 0 — pass (source) |
| 37 | Used link (`#site-invite`, `invite-used`) | Unavailable state blocks single-use reuse and explains asking for a new link. | 0 — pass (source) |
| 38 | Inviter no longer authorized (`#site-invite`, `invite-inviter-revoked`) | Unavailable state blocks join and preserves owner-recovery instruction. | 0 — pass (source) |
| 39 | Changed access (`#site-invite`, `invite-changed`) | Unavailable state avoids accepting a changed offer silently; points to new link if appropriate. | 0 — pass (source) |
| 40 | Deleted Site (`#site-invite`, `invite-deleted`) | Unavailable state blocks join and return path; no stale Site details exposed. | 0 — pass (source) |

### Site settings and deletion (7)

| # | State (`route` / scenario) | DOET assessment | Finding / status |
|---:|---|---|---|
| 41 | Site settings (`#site-settings`) | Site details form clearly separates Save changes and Cancel; dirty Cancel now opens Keep editing/discard confirmation, defaulting to Keep editing; save focuses restored heading. | 2 — corrected: O5 |
| 42 | Settings error (`#site-settings`, `site-settings-error`) | Error says the Site could not be saved and changes are retained; error receives focus, links to field validation where applicable and clears on edit. | 2 — corrected: O5 |
| 43 | Review Site deletion (`#site-delete`, `site-delete`) | Danger modal repeats scope/consequences, requires exact DELETE, explains 30-day purge and focuses Cancel by default; field error is linked/focused. | 2 — corrected: O4 |
| 44 | Active generation blocks deletion (`#site-delete`, `site-delete-active`) | Blocker modal names active run, explains finish/cancel first, offers Cancel and Return to run, focuses Cancel; no partial deletion. | 0 — pass (source) |
| 45 | Deletion failed (`#site-delete`, `site-delete-error`) | Error says deletion failed, preserves typed confirmation and lets user retry with focus on the field/error. | 2 — corrected: O4 |
| 46 | Uncertain deletion (`#site-delete`, `site-delete-unknown`) | Alert disables retry, explains check original request, focuses Check status, then confirms Site remains available before re-enabling with field association. | 2 — corrected: O5 |
| 47 | Administrator settings denied (`#site-settings`, `read`/admin) | Route redirects to overview with Read explanation; no settings action is exposed in nav. | 0 — pass (source) |

### Copy and replicate shared resources (11)

| # | State (`route` / scenario) | DOET assessment | Finding / status |
|---:|---|---|---|
| 48 | Choose saved version and eligible destination (`#copy`) | Both selects label the choice and source context; read-only users now see an explicit Copy requires Edit/Owner notice; missing selections produce linked field errors with focus. | 2 — corrected: O6 |
| 49 | No eligible destination (`#copy`, `no-destination`) | Notice explains no eligible destination Sites and Review copy is disabled; constraint is visible rather than a failed submit. | 0 — pass (source) |
| 50 | Capacity exceeded (`#copy`, `copy-capacity`) | Review modal shows inline error with Return to review focused, then persistent notice and destination select focus on return. | 2 — corrected: O6 |
| 51 | Included file missing (`#copy`, `copy-missing`) | Error names unavailable included file, explains review current source; recovery returns to review with persistent guidance. | 2 — corrected: O6 |
| 52 | Changed selection (`#copy`, `copy-changed`) | Error says source changed and directs refreshed review; action returns focus to version selection with persistent notice. | 2 — corrected: O6 |
| 53 | Uncertain copy (`#copy`, `copy-unknown`) | Uncertain-outcome error disables confirm and focuses Check status; check confirms no snapshot created, then focuses version and shows persistent notice. | 2 — corrected: O6 |
| 54 | Permission changed (`#copy`, `copy-denied`) | Copy form discloses Read restriction; confirm path no longer silently closes: it reports changed authorization and returns focus to destination with notice. | 2 — corrected: O6 |
| 55 | Independent imported snapshot (`#snapshot`, `snapshot-direct`) | Snapshot view names source Site, copied-by, organization and included counts; View datasets/history and Replicate (permission-gated) map to next actions. | 0 — pass (source) |
| 56 | Replicate Draft (`#replicate`, `replicate-direct`) | Form explains new independent Draft has no inherited approvals/data; direct route seeds replica fixture; empty name shows linked field error and focus. | 2 — corrected: O7 |
| 57 | Replication failed (`#replicate`, `replicate-failed`) | Explicit validation error reports Draft could not be created and retains typed name for retry. | 2 — corrected: O7 |
| 58 | Replication access changed (`#replicate`, `replicate-denied`) | Permission change aborts through access-loss handling rather than creating a misleading Draft; lost-access screen explains next step. | 0 — pass (source) |

### Account and session (8)

| # | State (`route` / scenario) | DOET assessment | Finding / status |
|---:|---|---|---|
| 59 | Account (`#account`) | Grouped profile, security, memberships, usage/billing and close-account panels with labelled actions; destructive closure visually separated; reset-password feedback explicitly marked demo. | 0 — pass (source) |
| 60 | Edit profile (`#account-profile`) | Required first/last labels, read-only email and field-specific errors linked/focused; unsaved changes now trigger Keep editing/discard confirmation on shell navigation; skip link excluded and save feedback clear. | 3 — corrected: O3 |
| 61 | Notification preferences (`#notifications-preferences`) | Optional categories are labelled checkboxes with required-message limitation notice; Save preferences and Cancel are mapped clearly. | 0 — pass (source) |
| 62 | Notifications (`#notifications`) | Filter, unread count, Open and Mark read/unread are labelled; Mark all read disables at zero unread; focus restored after filter/read re-render. | 2 — corrected: O8 |
| 63 | Access loss on notification (`#notifications`, `notifications-revoked`) | Scoped Site update is removed when access is gone and a persistent notice explains removal; focus returns to filter when an item disappears. | 2 — corrected: O8 |
| 64 | Sign out (`#account-logout`) | Clear confirmation, Cancel and primary Sign out; explains saved/authorized work remains after sign-in. | 0 — pass (source) |
| 65 | Active run sign-out (`#account-logout`, `logout-active`) | Warns generation is still running, names Return to run and Stop run and sign out; stop confirmation defaults Keep running. Module termination depends on optional `wb040Terminate` (L3). | 0 — pass (source); L3 |
| 66 | Signed out (`#signed-out`, `guest`) | Session-ended/closure-confirmed heading, clear Sign in/Help/report destinations; reverts to guest shell and clears protected preview state. | 0 — pass (source) |

### Usage, billing and closure (12)

| # | State (`route` / scenario) | DOET assessment | Finding / status |
|---:|---|---|---|
| 67 | Usage (`#usage`) | Storage progress/text and labelled capacity surface; Manage Datasets adjacent to storage; billing/usage context explains illustrative status; no hidden cost model. | 0 — pass (source) |
| 68 | Storage at 80% (`#usage`, `storage-80`) | 80% value, progress bar and approaching-limit notice agree; Manage Datasets points to recovery. | 0 — pass (source) |
| 69 | Storage at 90% (`#usage`, `storage-90`) | 90% value, bar and nearly-full notice align; recovery action remains visible. | 0 — pass (source) |
| 70 | Full storage (`#usage`, `storage-100`) | Full state explains new work requiring storage is blocked while existing data accessible; Manage Datasets remains primary recovery. | 0 — pass (source) |
| 71 | Organization billing (`#billing`) | Owner-only destination names organization/eligibility and pending commercial definition; View usage/Account exits clear; no false pricing. | 0 — pass (source) |
| 72 | Revoked billing link (`#billing`, `revoked-billing`) | Billing unavailable state explains Owner/current-access reason and offers Return to account; no billing details leak. | 0 — pass (source) |
| 73 | Verify identity (`#closure`) | Password field is labelled/required; inline verification error now links, focuses field when invalid and clears on edit; Cancel/Verify clearly mapped. | 2 — corrected: O9 |
| 74 | Active generation before closure (`#closure-review`, `closure-run`/member) | Active-generation panel explains finish/cancel blocker with Return to run and Stop run; confirmation defaults Keep running. | 0 — pass (source) |
| 75 | Transfer prerequisite (`#closure-review`, `closure-owner`) | Ownership-transfer requirement names responsibility and links review transfer; Cancel returns to account; external WF-039 dependency documented (L2). | 0 — pass (source); L2 |
| 76 | Closure review (`#closure-review`, `closure-ready`/member) | Lists deleted/retained data, permanence/30-day expectation and exact DELETE constraint; error linked to word, Enter submits, modal focuses Cancel and names consequences. | 2 — corrected: O9 |
| 77 | Uncertain closure (`#closure-review`, `closure-unknown`/member) | Alert explains unconfirmed outcome, disables input/confirm, focuses Check status; check confirms closure not accepted and returns focus to word. | 2 — corrected: O9 |
| 78 | Retention eligibility (`#account-retention`) | Policy wording explains day 60/83/90 schedule and organization exception; Back link returns to account. | 0 — pass (source) |

### Help and support (29)

| # | State (`route` / scenario) | DOET assessment | Finding / status |
|---:|---|---|---|
| 79 | Help (`#help`) | Search field labelled and Enter submits; Browse topics and Contact us destinations grouped; heading focused on entry; warning/help model clear. | 2 — corrected: O2 |
| 80 | Search results (`#help-search`) | Query remains visible, matching count notice maps to results, topic buttons repeat search; heading focus after render. | 2 — corrected: O2 |
| 81 | No results (`#help-search`, `search-empty`) | Notice suggests shorter search/browse topics; browse actions remain available, avoiding dead end. | 0 — pass (source) |
| 82 | Search unavailable (`#help-search`, `search-error`) | Alert says help could not load and Retry restores results with heading focus; search remains available. | 0 — pass (source) |
| 83 | Help topic (`#help-topic`) | Topic heading, concrete guidance and Return to task/Back to Help; Return to task now restores prior non-help route. | 2 — corrected: O2 |
| 84 | Signed-out Help (`#help`, `guest-help`) | Guest context is explicit; Find your request/security report remain; support/feedback routes respect sign-in; return path preserved. | 2 — corrected: O2 |
| 85 | Account access (`#help-recovery`, `guest-recovery`) | Reply-address requirement and expiring link explained; required validation links/focuses field and clears on edit. | 2 — corrected: O2 |
| 86 | Verify reply address (`#help-recovery-verify`, `guest-verify`) | Expiring-link model; Resend, Change address and Preview verified link mapped; resend feedback and heading focus after re-render. | 0 — pass (source) |
| 87 | Expired verification (`#help-recovery-verify`, `guest-verify-expired`) | Expired notice names resend/change path; Preview link withheld until Resend restores verification. | 0 — pass (source) |
| 88 | Describe issue (`#help-support`) | Step 1 of 2 labels verified email/category/subject/description; required errors list field names, link/focus fields and clear on edit; optional related item constrained by access. | 2 — corrected: O2 |
| 89 | Review request (`#help-review`, `review-example`) | Step 2 recap names recipient/reply/content; Edit/Cancel/Send map clearly; discard draft defaults Keep editing; send failure shows persistent focused notice and retains draft. | 2 — corrected: O2 |
| 90 | Request received (`#help-receipt`, `received`) | Success heading names recipient, reference, timestamp and next actions; copy failure selects reference and displays persistent manual-copy guidance. | 2 — corrected: O2 |
| 91 | Unknown submission status (`#help-receipt`, `send-unknown`) | Says receipt could not be confirmed (no false success); Check status is recovery; guest support redirects to lookup; heading focus on re-render. | 2 — corrected: O2 |
| 92 | Request rejected (`#help-review`, `send-failed`) | Persistent focused notice and toast report request not sent; draft/review preserved for retry. | 2 — corrected: O2 |
| 93 | Related item removed (`#help-review`, `reference-revoked`) | Access-changed notice explains related item removed and requires re-review with reference set to None; entered text preserved. | 0 — pass (source) |
| 94 | Request unavailable (`#help-detail`, `thread-denied`) | Heading says request unavailable, avoids leaking data and keeps contact destinations. | 0 — pass (source) |
| 95 | Reply failed (`#help-reply-review`, `reply-failed`) | Persistent focused notice and toast report reply not sent; review remains with saved text for retry. | 2 — corrected: O2 |
| 96 | Update during review (`#help-reply-review`, `reply-update`) | Focused persistent notice announces new Customer Success reply asking to confirm latest ZIP; review/reply preserved. | 2 — corrected: O2 |
| 97 | Check reply status (`#help-reply-review`, `reply-unknown`) | First send changes action to Check status with focused notice that delivery is uncertain; no false success. | 2 — corrected: O2 |
| 98 | My support requests (`#help-requests`) | Status filter labelled and request summary shows status/unread; no-matches offers Clear filter; focus restored to filter after re-render. | 2 — corrected: O2 |
| 99 | Find your request (`#help-find`, `guest-find`) | Reference and reply email required; validation associates/focuses missing field; scoped verification explains access limit. | 2 — corrected: O2 |
| 100 | Request details (`#help-detail`) | Thread shows status, messages and Reply/Back actions; state-dependent actions map to current thread status. | 0 — pass (source) |
| 101 | Resolved request (`#help-detail`, `resolved`) | Resolved notice suggests fresh ZIP and offers Still need help/Confirm resolution; outcome model clear. | 0 — pass (source) |
| 102 | Closed request (`#help-detail`, `closed`) | Closed thread offers Start a new request and Back; prevents accidental reply to closed request. | 0 — pass (source) |
| 103 | Reply (`#help-reply`) | Warning notice and required reply field; empty reply validation links/focuses field and clears on edit. | 2 — corrected: O2 |
| 104 | Review reply (`#help-reply-review`, `reply-example`) | Review recap and Edit/Cancel/Send reply are clearly separated; heading focus on entry. | 0 — pass (source) |
| 105 | Feedback (`#help-feedback`) | Category, optional subject, required message and consent checkbox labelled; required errors link/focus; warning explains no guaranteed response. | 2 — corrected: O2 |
| 106 | Security or privacy report (`#help-report`) | Issue type/description required, optional email validated, privacy warning names what not to include; errors link/focus fields. | 2 — corrected: O2 |
| 107 | Signed-out security report (`#help-report`, `guest-report`) | Guest variant retains privacy warning and optional reply email validation, with receipt/check path explained. | 2 — corrected: O2 |

### Configurations and authoring (22, external module)

| # | State (`route` / scenario) | DOET assessment | Finding / status |
|---:|---|---|---|
| 108 | Configurations (`#configs`) | Configuration inventory table, Find configuration, New configuration and recent generation links; Read access disables New configuration and explains restrictions in shell. | 0 — pass (source) |
| 109 | Versions and lineage (`#versions`) | Version table names immutable Ready versions, contributor and rule; Edit as new Draft/Copy/Run/Archive/Delete labels map to consequences. | 0 — pass (source) |
| 110 | Configuration details (`#configuration`) | Version history, saved-result table and configuration actions group discovery; Copy/Run disabled when not permitted. | 0 — pass (source) |
| 111 | Read-only configuration (`#configuration`, `automatic-read`) | Read-access notice appears; editing/generation controls disabled and assistant changes require Edit access; model matches permissions. | 0 — pass (source) |
| 112 | Choose configuration start (`#create-config`) | Three labelled cards (Template, Import schema, Start from scratch) explain methods and primary Continue; Cancel returns to configurations. | 0 — pass (source) |
| 113 | Start from template (`#template`) | Industry/template selects and schema summary explain starting point; required configuration name error now linked/focused. | 2 — corrected: O1 |
| 114 | Import schema (`#schema-import`) | File control, schema-only/local mapping explanation and detected fields table; optional calibration and name validation are clear. | 2 — corrected: O1 |
| 115 | Start from scratch (`#scratch`) | Method select, optional use-case textarea and name field explain manual/dave paths; name error linked/focused. | 2 — corrected: O1 |
| 116 | Synthetic Replacement (`#calibration`) | Default-off schema-only model explained; checkbox controls disabled/enabled sample review action; Continue schema-only path clear. | 0 — pass (source) |
| 117 | Transformed sample approval (`#sample-review`) | Locally transformed sample table, explicit approval checkbox and disabled-until-approved Check action make consent explicit; schema-only exit available. | 0 — pass (source) |
| 118 | Privacy gate failed (`#sample-review`, `gate-fail`) | Fail notice says transmission/contribution blocked and tells user to correct replacement or use schema only; Check disabled. | 0 — pass (source) |
| 119 | Flagged privacy pass (`#sample-review`, `gate-flag`) | Flagged pass explains review flagged patterns before proceeding; explicit approval still required. | 0 — pass (source) |
| 120 | Calibration profile (`#profile`) | Profile evidence table, Recalibrate/Keep prior/Accept profile actions; business-rules precedence stated. | 0 — pass (source) |
| 121 | Structure (`#editor-1`, `draft-editor`) | Step tabs, table tabs, field table and Add field; empty/duplicate field errors now inline, linked/focused, Enter submits and clear on edit. | 2 — corrected: O1 |
| 122 | Relationships (`#editor-2`, `draft-editor`) | Parent/child/cardinality table and dependency check notice; cardinality control labelled with valid options. | 0 — pass (source) |
| 123 | Data Rules (`#editor-3`, `draft-editor`) | Rule table, discount style, subtotal threshold and boundary check mirror the rule model; invalid subtotal now shows inline error and blocks save. | 2 — corrected: O1 |
| 124 | Distributions & Behavior (`#editor-4`, `draft-editor`) | Distribution/scenario selects and illustrative preview checkbox; preview data is separated from run/history and labelled illustrative. | 0 — pass (source) |
| 125 | Generation Preferences (`#editor-5`, `draft-editor`) | Count/format/seed controls labelled with min constraints; invalid count/seed now inline errors that focus and block save/start. | 2 — corrected: O1 |
| 126 | Stale save (`#editor-3`, `stale-save`) | Save reports newer revision exists in visible status region and does not claim success; user can review saved changes before retrying. | 0 — pass (source) |
| 127 | Review configuration (`#review`, `draft-review`) | Exact saved Draft recap (structure, relationships, distribution, scenario, rows, rule, calibration, contributor); approval checkbox gates Approve configuration. | 0 — pass (source) |
| 128 | Stale approval (`#review`, `stale-approval`) | Stale-approval notice says saved revision changed and routes to editor for review; Ready version is not silently created. | 0 — pass (source) |
| 129 | Independent replica Draft (`#replica-draft`) | Replica name/threshold form explained as independent from source; direct fixture seeding added; empty name/threshold errors inline and save guarded. | 2 — corrected: O1, O7 |

### Generation and retained data (19, V6 module)

| # | State (`route` / scenario) | DOET assessment | Finding / status |
|---:|---|---|---|
| 130 | Resolved run preflight (`#run-review`) | Requested vs resolved rows, output format/seed, preflight notice and approval checkbox gate Generate Data; changing format/seed requires renewed approval. | 2 — corrected: O1 |
| 131 | Preflight blocked (`#run-review`, `preflight-blocked`) | Preflight reports generation entitlement unavailable; request controls and approval disabled, no misleading start action; route registered in Review States. | 0 — pass (source) |
| 132 | Generation entitlement blocked (`#run-review`, `no-entitlement`) | Notice explains entitlement unavailable; request controls and approval disabled, no misleading start action. | 0 — pass (source) |
| 133 | Storage blocked (`#run-review`, `storage-blocked`) | Notice names storage capacity reached; approval disabled and Generate Data cannot start; recovery context retained. | 0 — pass (source) |
| 134 | Credits blocked (`#run-review`, `credits-blocked`) | Notice names insufficient eligible credits; controls/approval disabled; no hidden credit claim. | 0 — pass (source) |
| 135 | Progress (`#run-progress`) | Status, phase progress bar, table/phase detail and primary next/cancel actions map to run state; focus restored to heading after phase/stop/tab re-render. | 2 — corrected: O1 |
| 136 | Clarification (`#run-progress`, `run-clarify`) | Notice names ambiguous condition and required revised request; primary action Review revised request matches recovery. | 0 — pass (source) |
| 137 | Unknown status (`#run-progress`, `run-unknown`) | Notice says check current status before starting another request; progress bar omits false value; primary Check status maps to it. | 2 — corrected: O1 |
| 138 | Check-All failed (`#run-progress`, `run-check-failed`) | Notice says validation failed and no package available; Repair and recheck primary; progress reflects blocked state. | 0 — pass (source) |
| 139 | Package failure (`#run-progress`, `run-packaging-failed`) | Notice says accepted rows retained locally and retry package verification; primary Retry packaging maps to recovery. | 0 — pass (source) |
| 140 | Cancelled run (`#run-progress`, `run-cancelled`) | Cancellation confirmed and no partial delivery stated; primary Return to run settings; active cancel action disabled. | 2 — corrected: O1 |
| 141 | Accepted results (`#results`, `accepted-result`) | Accepted complete ZIP, record properties/rule/lineage and Download/Preview/Delete actions; entitlement/integrity gates honest; preview focus and delete guard improved. | 2 — corrected: O1 |
| 142 | Datasets (`#datasets`) | Retained dataset table with search, sort, open row and permission-gated history delete; empty state explicit; no-results status now announced. | 2 — corrected: O1 |
| 143 | Dataset details (`#dataset-details`) | Record properties, verification/integrity notice, Download ZIP/Preview rows/Delete dataset and lineage links; preview heading focus and deletion recovery added. | 2 — corrected: O1 |
| 144 | Preview empty (`#dataset-details`, `preview-empty`) | Preview result panel says No rows in this table with Close preview action; empty preview is honest, not a false table. | 0 — pass (source) |
| 145 | Preview eight rows (`#dataset-details`, `preview-eight`) | Preview shows eight rows for the `preview-eight` scenario; route registered in Review States via the existing `dataset-details` route with scenario parameter. | 0 — pass (source) |
| 146 | Unsupported preview (`#dataset-details`, `preview-unsupported`) | Preview result states preview unavailable for retained format; no misleading table; Close preview remains. | 0 — pass (source) |
| 147 | Integrity failure (`#dataset-details`, `integrity-failed`) | Tag/notice state integrity failed and download/preview unavailable; disabled actions match constraints; delete/lineage remain clear. | 0 — pass (source) |
| 148 | History (`#history`) | Generation events table distinguishes Complete/Dataset Deleted markers; delete history describes independence from retained dataset; no partial reconstruction promised. | 2 — corrected: O1 |

## Shell-level assessments

- **Skip link / main focus:** A.2 skip link retained with `event.preventDefault()` and focus to `#app`; A.3 profile navigation guard explicitly ignores `.skip` and `#app` so the skip path still works while a profile form is dirty.
- **Modal sheet:** Existing A.2 dialog focus to `#sheet-close` retained; new recovery/confirm dialogs inherit the modal wrapper and explicitly focus the safe default action (Keep editing, Cancel, Keep working, Keep running) or the recovery action where the primary flow is unavailable.
- **Breadcrumb / nav:** A.2 `Home` fallback and `aria-current` updates retained; account/help routes remain oriented; headings are focused after local re-render actions where content replacement would otherwise drop focus to body.
- **Notifications/toasts:** Background toast remains a transient status; A.3 adds persistent status/alert regions where an action failed or outcome is uncertain so feedback survives the toast timeout.
- **V6 Workbench module boundary:** `P-O.6-workbench.js` is the V6 Workbench module and was modified in this task (3B-04/3B-05/3C-02/3C-03/3C-05). It owns inline field validation, save/start blocking, decoration, focus restoration, termination and Review States registration for Workbench examples (41 examples / 23 routes). Module runtime behavior still requires browser verification (V9).

## Findings and implemented corrections

| ID | Severity | Area | Finding | Implemented correction and rationale |
|---|---:|---|---|---|
| O1 | 3 | Workbench authoring, generation, deletion, preview (external module) | Validation was toast-only or silently reverted/stale; invalid counts/seeds/thresholds could reach save/start or leave fields inconsistent; active-run deletion was toast-only; unknown deletion left a disabled confirm with no recovery; preview/no-results lacked announcements; focus dropped after tabs/actions. | Inline A.3 layer at `P-O.6.html` lines 3240–3583: field rules for threshold/count/seed/run-seed/replica-threshold; inline linked errors and capture blocking for save/start; active-run deletion modal with Keep working/Return to run; Check status recovery for unknown deletion; legacy `wb-error`/delete-status association/focus; inventory no-results status; preview heading focus; focus restoration for tabs/actions; Enter bindings. Shared module remains unmodified. |
| O2 | 3 | Help and support (29 examples) | Required fields could submit without linked errors/focus; send/reply failures were toast-only; return-to-task always went Home; copy fallback gave no selected reference/persistent instruction; help filter/re-render focus could drop; search lacked Enter submit. | Inline help changes at lines 2443–3174 plus `go()`/`safeReturn()`: required validation for recovery/find/support/feedback/report/reply with field linking, focus and `clearOnEdit` clearing; persistent focused failure/update/uncertain notices; receipt reference id and `copyFallback()` selecting reference + notice; draft discard modal defaults Keep editing; `state.helpReturn` restores prior non-help route (guest returns to valid guest routes); heading focus on every help render; filter/clear focus restoration; search Enter submit. |
| O3 | 3 | Edit profile unsaved changes | Editing profile then using rail/breadcrumb/logo/back could discard typed names without warning; errors lacked field association/clearing. | Profile form `novalidate` with field-specific error linking/focus/clearing; global capture navigation guard at lines 3300–3348 prompts Keep editing/Discard changes for any shell link or destination while dirty, excludes skip-link/`#app`/downloads/new-tab links, defaults focus to Keep editing, and preserves profile state until explicit discard. |
| O4 | 2 | Shared site/invite/member/copy/replicate/closure form errors | `fieldError` did not assign stable IDs, clear prior invalid associations, or focus form-level errors; several forms had weak error association; member/invite/copy flows lost focus after re-render. | Upgraded `fieldError()` (lines 662–679) to assign IDs, clear stale `aria-invalid`/`aria-describedby`, link control to alert, focus control or alert; explicit `novalidate` and validation in site create/delete/invite/copy/replicate/closure forms; member update/removal/revoke and settings focus restoration; shared `clearOnEdit` clears linked errors on input/change. |
| O5 | 2 | Settings edit, cancel and deletion recovery | Cancel discarded changed Site details immediately; save error could remain after editing; uncertain deletion did not focus recovery clearly. | Settings dirty Cancel opens Keep editing/Discard changes modal (default Keep editing); save error clears on input and focuses/links correctly; save/discard restore heading focus; deleteSite `fieldError` links confirmation errors; unknown deletion focuses Check status and confirms Site availability before re-enable. |
| O6 | 2 | Copy to Site | Read-only access lacked an explicit copy restriction; modal copy errors had no explicit recovery/focus path; denied authorization could close silently; persistent feedback was missing after returning to review. | Read notice added; form `novalidate` and explicit version/destination errors with linked focus; modal error shows Return to review/Check status button with described-by error and focus; return renders persistent status notice, focuses destination/version select appropriately, and handles `copy-denied` through the same recovery model. |
| O7 | 2 | Replicate Draft | Direct `replicate-direct` could render without an initialized replica; empty-name errors were not linked/focused consistently. | `refresh()` seeds `replica-draft` via `wb040Replicate` when missing; replicate form `novalidate` with explicit field error, linked association and focus; preserves input on failure/denied handling. |
| O8 | 2 | Notifications | Unread count/mark-all state could be inconsistent; re-renders lost focus; revoked scoped notification disappeared without explanation. | Accurate unread computation from visible authorized messages; Mark all read disabled at zero; `notifications(focusSelector)` restores focus to filter or action after filter/read/mark/open/revoked with fallback; revoked state shows persistent removal notice. |
| O9 | 2 | Closure verification/review | Identity and DELETE validation did not consistently link/focus/clear errors; Enter submission and uncertain-outcome recovery needed explicit focus/association. | Closure identity form `novalidate` with linked error/focus; DELETE input described by closure error and supports Enter when enabled; unknown closure disables input/confirm, focuses Check status, confirms non-acceptance and returns focus to word; confirmation modal focuses Cancel. |
| O10 | 2 | Sites/overview/member retry and focus | Retry/re-render replaced focused controls and dropped focus to body; overview retry gave no heading focus. | Sites retry focuses search (`#site-query`); overview retry and downgrade focus heading; invitation/member/update/remove re-renders focus heading; settings save/discard also restore heading focus. |
| O11 | 2 | Navigation during discard confirmation | Repeated navigation while a discard confirmation was open could bypass unsaved-change protection, replace the pending confirmation or create conflicting navigation requests. | `go()` returns immediately while `discardPromptOpen`; the hash-change handler now reuses `showDiscardModal()` and guards on `discardPromptOpen`, so only one confirmation exists, Keep editing preserves the draft and restores the route, Discard executes the intended navigation once, and the bypass flag cannot affect subsequent unrelated navigation. `P-O.6.html` `go()`/`showDiscardModal()`/hashchange. |
| O12 | 2 | Accurate dirty-state tracking | Every edit was treated as permanently dirty; restoring an original value still warned about unsaved changes. | `profileBaseline` captured on profile render; input/change handlers call `recomputeProfileDirty()` comparing current values to baseline, so restoring originals clears the warning. `P-O.6.html`. |
| O13 | 2 | Page-unload protection | `beforeunload` was suppressed while a discard confirmation was open, so closing the tab/browser could silently discard changes. | `beforeunload` now triggers when `profileDirty || discardPromptOpen`; modal dismissal, Escape and hash-change paths guard navigation; bypass flag cleared after one guarded navigation. `P-O.6.html`. |
| O14 | 2 | Workbench validation regression | Migration of inline Workbench handlers into `P-O.6-workbench.js` dropped empty replica-name and empty/duplicate field-name validation. | `P-O.6-workbench.js` `wb-replica-save` validates empty configuration name with inline `aria-invalid`/`aria-describedby` error and focus; editor `wb-add` validates empty and duplicate field names inline with focus and clearing on input; invalid submissions blocked, entered values preserved. |
| O15 | 2 | Workbench listener scope | Workbench validation/error-clearing listeners could interfere with unrelated account, profile, Help and organization forms. | Document input/change error-clearing is scoped to Workbench controls (`field.id.startsWith('wb-')`) instead of document-wide `input,select,textarea` matching; account, profile, Help and organization forms use separate handlers. `P-O.6-workbench.js`. |
| O16 | 1 | Deferred focus reliability | Deferred focus calls captured DOM elements before rerendering, so focus targets could be stale or non-focusable after re-render. | Help read-message focus resolves against the current DOM inside the `setTimeout` (`data-read-msg` re-queried with fallback to notification filter). `P-I.6.html`. |
| O17 | 1 | Clipboard failure recovery | Clipboard rejection/unavailability could report success without copying and offered no manual-copy recovery. | `P-O.6.html` help `copy` writes via `navigator.clipboard.writeText` with a rejection handler and manual-copy notice; success toast only on resolve. Equivalent handling added to `P-I.6.html` incoming Help copy handler (`writeText` success → "Reference copied"; rejection/unavailable → manual-copy instructions). |

### Severity breakdown

| Severity | Findings | Open after source implementation |
|---:|---:|---:|
| 4 — catastrophic | 0 | 0 |
| 3 — major | 3 (O1, O2, O3) | 0 |
| 2 — material | 12 (O4–O15) | 0 |
| 1 — minor | 2 (O16, O17) | 0 |
| **Total** | **17** | **0** |

Residual severity 0–1 observations (not converted into source findings): illustrative/demo actions (reset password, simulated completed run) intentionally retain demo wording; generic invitation-unavailable copy deliberately avoids disclosing link state; some external links leave the prototype and are tracked as limitations below.

## Changes relative to V5

V5 baseline `P-O.5.html` is preserved unmodified. `P-O.6.html` is a copied/extended V6 deliverable:

- **Identity and review-page links:** title, review-page fixture links, and `document.title` strings changed from P-O.5 to P-O.6; no P-O.5 internal hash links remain.
- **A.1/A.2 preserved:** skip-link handling, dialog focus without `tabindex`, breadcrumb `Home`, `aria-current`, `:focus-visible`, and existing permission/routing rules retained; state search and `#states` count remains aligned.
- **Inline routing/help:** `state.helpReturn` recording in `go()`; expanded `safeReturn()`; focused help headings; search Enter; help validation, persistent failure feedback, copy fallback and filter focus.
- **Inline organization/account flows:** shared `fieldError` upgrade; settings discard/error/delete recovery; copy/replicate validation and recovery; sites/overview/member focus; notifications unread/focus/revoked notice; profile dirty navigation guard and validation; closure validation/focus.
- **A.3 layer added at end of document (before final `refresh()`):** global error clearing on edit, profile navigation guard, workbench field validation/save-start blocking, active-run deletion recovery, delete-status recovery focus, Enter bindings, preview/inventory/action focus restoration and mutation-observer decoration. The shared workbench module, CSS and earlier versions are untouched.
- **Size delta:** `03_design/prototypes/P-O.6.html` has 657 insertions / 87 deletions relative to `P-O.5.html` (744 changed lines in the no-index diff), final length 3,583 lines (including added A.3 layer and inline recovery/markup changes).

## Consistency with P-I.6

- **Shared approach:** both V6 prototypes are copied from their V5 baselines; corrections are inline/source-level; `P-O.6-workbench.js` (V6 Workbench module) is edited directly for Workbench behavior; A.1/A.2 changes are retained; A.3 uses the same 0–4 severity scale, DOET quick diagnostic, error-message checklist and source-only validation boundary.
- **Shared patterns:** heading focus after content replacement/route-local re-render, inline `role="alert"` errors with `aria-invalid` + `aria-describedby` and clearing on edit, modal default-safe focus (Keep editing/Keep running/Cancel), persistent notices for failed/uncertain operations, disabled unavailable actions, route/return protection, and explicit read-only/restricted states.
- **Differences:** P-O.6 has a larger organization/Sites/collaboration surface and a V6 Workbench module (`P-O.6-workbench.js`) that carries Workbench validation, termination and fixture registration; P-I.6 has incoming/account/WF-037 shared modules and 94 registered examples. `wb040Terminate` is defined in `P-O.6-workbench.js` (L3 resolved); fixture-registry gaps for `restricted`, `download-denied`, `preflight-blocked` and `preview-eight` are resolved (all registered in Part 3C).
- **Guidance used:** P-I.6 C1–C14 were consulted as Part 1 patterns; no separate Part 1 independent review record was found, so the Part 1 findings are treated as documented guidance rather than an independent approval.

## Source-level validation

### Tooling actually run (source-only)

All checks were run on the final `03_design/prototypes/P-O.6.html` after the last edit:

- Python `html.parser.HTMLParser`: **0 parser errors, 0 unclosed tags**.
- Extracted inline `<script>` blocks: **7 scripts**, each passed `node --check` (**7/7 OK**).
- External module `03_design/prototypes/P-O.6-workbench.js` (V6, modified in this task): `node --check` **OK**.
- Static dependency existence: all linked local paths exist (`P-O.6-workbench.js`, `P-O.1-workbench.css`, `P-O.2.css`, `P-O.1-account.css`, `WF-035.css`, `WF-038.css`, `WF-038.html`, `WF-039.html`).
- Reference check: **0** remaining `P-O.5.html` references in P-O.6.
- Static A.2 markers confirmed: skip link `preventDefault`/`#app` focus (**1**), `<dialog id="sheet" aria-labelledby="sheet-title"></dialog>` without `tabindex` (**1**), `#sheet-close` focus (**1**), breadcrumb `'Home'` fallback (**1**), `aria-current` occurrences (**10**).
- Static A.3 markers confirmed: A.3 layer comment (**1**), skip-link guard (**1**), workbench validation rules/listener (**3** matches), active-run deletion guard (**1**).
- Registration reconciliation script: 11 register calls; 148 registered items (143 explicit + 5 mapped editor steps); 64 distinct route keys; 97 unique fixture tokens; 107 inline examples/41 routes and 41 module examples/23 routes.

### Manual source inspection (not tooling)

- Inspected all 148 registered examples in source, all inline render branches and every workbench render/action path referenced by registered routes/scenarios.
- Walked each error/uncertain/empty/loading/restricted state for focus, error association/clearing, preserved input and recovery path.
- Inspected the diff against P-O.5 and verified no accidental overwrites of A.1/A.2 behavior or permission logic.
- **Not performed / not claimed:** no browser or DOM interaction test, no rendered accessibility-tree verification, no screenshot evidence, no runtime test of MutationObserver behavior, no comprehensive regression suite, no formal usability score, no independent review or CEO acceptance.

## Outstanding limitations, dependencies and deferred V9 work

### Limitations and dependencies

- **L1 — V6 Workbench module:** `P-O.6-workbench.js` is the V6 Workbench module and was modified in this task (empty/duplicate field-name and empty replica-name validation with inline error associations, `wb-*`-scoped error-clearing listeners, `preflight-blocked`/`preview-eight` Review States registration, termination). Runtime interaction with the module is unverified until browser testing. Some module-internal states remain toast-driven (e.g., stale-approval) and are documented rather than claimed as module-native fixes.
- **L2 — External workflow links:** `WF-038.html` (organization/login/restricted workspace) and `WF-039.html` (organization membership/ownership transfer) are cross-prototype dependencies; their behavior and return paths are not tested or modified here and require Part 3 consolidation.
- **L3 — RESOLVED (Part 3A, finalized):** `window.wb040Terminate` defined in `P-O.6-workbench.js`. Validated statuses only (Completed/Cancelled). Idempotent per run. No duplicate datasets on repeated completion; no partial output on cancellation; no status flip-flop. Validation performed via node --check and focused logic review. Runtime/browser verification deferred to V9.
- **L4 — Fixture registry gap (resolved Part 3C):** `delete-unknown` covered by O1/L1 and registered as `site-delete-unknown`. `download-denied`, `restricted`, `preflight-blocked` and `preview-eight` are now registered Review States links (added in Part 3C). No previously unregistered fixture token remains unexposed; direct `?scenario=...` role parameters remain render/role modifiers rather than separate fixtures.
- **L5 — Instrumentation boundary:** `P-O.6.html` remains a static HTML fixture with inline/local scripts; no backend, billing, entitlement, clipboard, network or persistence behavior is exercised. Browser clipboard APIs, native `<dialog>` behavior and real keyboard/screen-reader interaction remain unverified.
- **L6 — Independent review availability:** no separate Part 1 independent review file was present; Part 1 C1–C14 were used as documented guidance. Independent review of this Part 2 deliverable, runtime verification and final acceptance remain required.

### Deferred to V9

- Browser and rendered interaction testing at desktop target size; viewport/responsive and zoom checks.
- Rendered accessibility verification (focus order, ARIA/accessibility tree, screen-reader announcements, native dialog behavior).
- Screenshot evidence and formal usability scoring (0–10 per screen) / final A.3 quality gate.
- Comprehensive regression testing across shared modules and all 148 examples, including keyboard-only traversal and copy/clipboard fallback in a browser.
- Runtime verification of the V6 Workbench module validation/modal focus/error-clearing interactions.
- Cross-prototype reconciliation with P-I.6 and WF-038/WF-039 flows and `wb040Terminate`.
- Independent review/acceptance and final CEO sign-off; no CEO acceptance, validation or delegation is claimed by this document.

## Attribution and status

- **Task:** Session 037 Part 2 of 3 — Task A.3 (Design of Everyday Things) for ongoing-user/organization prototype.
- **Deliverables (this part):** `03_design/prototypes/P-O.6.html`, `03_design/prototypes/P-O.6.md`.
- **Baseline preserved:** `03_design/prototypes/P-O.5.html`; `03_design/prototypes/P-I.6.html` and earlier versions untouched; `03_design/prototypes/P-O.6-workbench.js` modified in this task.
- **Execution:** direct Chief of Staff execution without subagents/delegation for this part.
- **Status:** source implementation complete for identified severity-3/4 and material severity-2 findings; source-level checks passed as listed above. Ready for independent review and Part 3 cross-prototype consolidation; browser/runtime validation, formal scoring and CEO acceptance remain deferred to V9.
