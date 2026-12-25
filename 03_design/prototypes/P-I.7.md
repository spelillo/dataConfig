# P-I.7 · Steve Jobs design review and A.4 implementation

**Session 038 · Part 1 · Stage 03 — Design / Prototypes · Task A.4**  
**Audit of P-I.6; corrected P-I.7 individual-account prototype**

## Design Review: Individual account (P-I.7, provisional source-level)

**Verdict:** NOT DONE (score 4/10) — provisional source-level review; rendered/device acceptance remains open.  
**The One Thing:** Let an individual account holder move through every personal account state — first visit, dashboard, usage and storage, profile, closure and support — with one obvious next action and no misleading status.  
**Keeps its promise?** No (provisional) — the in-scope source defects that broke focus and state honesty are corrected and all 94 registered states were rendered in a headless DOM surrogate with no script errors, one page `<h1>` and at most one `.primary` per view; however, no real browser/target-device cold run has been performed and a new user still needs more than three transitions to reach first generated value.  
**Steps to value:** 6 transitions from Welcome to the external Workbench editor, before review and generation: (1) Get Started → (2) choose Individual → (3) submit registration → (4) verify email via the illustrative link → (5) optional onboarding Continue/Skip → (6) dashboard New Configuration opens `WF-035.html`. First generated dataset completes in the external Workbench/Generation workflows.  
**Cut list:** See [Cut list (implemented)](#cut-list-implemented) — duplicate Help exits, duplicate loading heading, duplicate recovery sentence and topbar create action, internal notification design note, competing primary emphasis and internal “desktop examples” wording. No registered route, state or approved capability was removed.  
**Fix list:** See [Fix list (ranked)](#fix-list-ranked). J1–J9 are implemented in `P-I.7.html`; U1 (steps-to-value), U2 (production copy pass) and the notification-placement decision remain open/deferred.  
**Back of the fence:** See [Back-of-the-fence findings](#back-of-the-fence-findings). Prototype-only demo disclaimers and example-link scaffolding remain visibly present in the shared modules and access screens; they intentionally disclose simulation in this prototype but fail production-copy standards and require a production pass. Notification entry placement remains an undecided product question; only the internal note was removed from the rendered UI.  
**Next review:** Independent Part 1 review, then V9 rendered/browser and target-device walkthrough with screenshots, accessibility-tree checks, keyboard traversal and formal acceptance after A.4/A.5 complete. Part 2 (P-O.7) is out of scope for Part 1.

## Executive summary

Task A.4 applies `steve-jobs-design-review` to the individual-account prototype. The working baseline is `03_design/prototypes/P-I.6.html` (Session 037, A.3 source-complete). `P-I.7.html` was created from that baseline; all A.4 corrections are inline in `P-I.7.html`. Shared assets (`P-I.2.css`, `WF-035.css`, `WF-037-account.js`, `WF-037-help.js`) and historical prototypes (`P-I.6.html`, `P-I.6.md`, `P-O.6.html`, `P-O.6.md`, `P-O.6-workbench.js`) were not modified.

The prototype registers **94 selectable state examples** across **9 registration groups** and **41 routes**, matching `P-I.6.md`. Every registered state is assessed individually below (rows 1–94). A.4 findings are classified as `J` IDs; severity 3/4 and material severity 2 corrections are implemented in source. The in-scope source result has no open severity-3 or severity-4 finding.

The verdict remains **NOT DONE (4/10)** because the review standard is a working demo on the real device and a cold customer experience; this task performed source inspection and a headless jsdom surrogate only. Browser rendering, rendered accessibility-tree verification, screenshot evidence, target-device demo, formal A.4 acceptance and comprehensive regression testing are deferred to V9. No delegation or independent subagent review was used for this task; all findings and edits are self-authored and remain subject to the required independent review before acceptance. The CEO/decider owns the final verdict.

## Method and severity scale

- **Skill:** `SKILLS/steve-jobs-design-review/SKILL.md` and `references/review-protocol.md`; Task A.4 in `03_design/wireframes/wireframeReview.md`.
- **Baseline:** `03_design/prototypes/P-I.6.html`; read-only shared modules `03_design/wireframes/WF-037-account.js` (24 states) and `03_design/wireframes/WF-037-help.js` (29 states).
- **Lenses:** One Thing/focus; steps-to-value; cold experience; working demo; subtraction/simplicity; failure and unseen surfaces/back of the fence; whole-experience seams; one-primary hierarchy; misleading or contradictory state data; prototype-only copy leakage.
- **Method:** Source inspection of every render branch and module surface, plus a full headless-dom walkthrough of all 94 `#states` examples for heading count, primary-action count, page title, modal content and script errors. No claim is made for rendered visual quality, real-device interaction, accessibility-tree output or formal usability scoring.
- **Severity scale:** 0 = not a problem; 1 = cosmetic/minor friction or back-of-fence copy; 2 = material usability/focus/accessibility friction; 3 = major task friction or misleading state; 4 = catastrophic/blocking.
- **Acceptance applied:** Implement severity-3/4 and justified in-scope severity-2 and subtraction fixes directly in source; preserve A.1–A.3 improvements and approved functionality; do not make consequential product-flow changes without CEO authorization.

## Scope and inventory

### Reconciled registered state examples (94)

| Group | Count | Source | Page routes / scenarios |
|---|---:|---|---|
| Access and registration | 13 | Inline `P-I.7.html` | `#welcome`, `#account-type`, `#register` (base, `provider-missing`, `register-error`), `#verify` (base, `verify-expired`), `#login` (base, `login-error`), `#reset`, `#reset-verify` (base, `reset-expired`), `#reset-password` |
| Individual onboarding | 2 | Inline | `#onboarding` (base, `onboarding-custom`) |
| Usage and billing | 9 | Inline | `#usage` (base, `usage-loading`, `usage-error`, `credits-low`, `credits-last`, `credits-empty`, `shortfall`, `free`), `#billing` |
| Storage | 5 | Inline | `#usage` (`storage-80`, `storage-90`, `storage-100`, `storage-generate`, `storage-upload`) |
| Personal dashboard | 10 | Inline | `#dashboard` (base, `first`, `first-save`, `save-failed`, `recent`, `clarify`, `stopped`, `empty-after`, `inventory-loading`, `inventory-error`) |
| Session and return | 2 | Inline | `#expired`, `#active-run` |
| Account and profile | 14 | `WF-037-account.js` | `#account`, `#profile` (base, `profile-error`, `profile-denied`), `#notification-preferences` (base, `preferences-error`), `#notifications` (base, `notifications-empty`, `notifications-loading`, `notifications-error`, `notifications-revoked`, `notifications-active`), `#logout` (base, `logout-active`) |
| Closure and retention | 10 | `WF-037-account.js` | `#closure` (base, `closure-identity-error`), `#closure-active` (`closure-active`), `#closure-review` (base, `closure-empty`, `closure-unknown`), `#closed`, `#retention-warning`, `#retention-reminder`, `#retention-closed` |
| Help and support | 29 | `WF-037-help.js` | `#help` (base, `guest-help`), `#help-search` (base, `search-empty`, `search-error`), `#help-topic`, `#help-recovery` (`guest-recovery`), `#help-recovery-verify` (`guest-verify`, `guest-verify-expired`), `#help-support`, `#help-review` (`review-example`, `send-failed`, `reference-revoked`), `#help-receipt` (`received`, `send-unknown`), `#help-reply-review` (`reply-failed`, `reply-update`, `reply-unknown`, `reply-example`), `#help-requests`, `#help-find` (`guest-find`), `#help-detail` (base, `thread-denied`, `resolved`, `closed`), `#help-reply`, `#help-feedback`, `#help-report` (base, `guest-report`) |
| **Total** | **94** | **41 unique routes** | Inline 41 items/14 routes + account 24 items + help 29 items |

### Shell and review surfaces

- Persistent shell: skip link; rail navigation; collapse control; breadcrumb/topbar; credits meter and `credit-summary` popover; account popover; Help entry; topbar guest Help; context banner; toast feedback; native `<dialog id="sheet">`; `#states` review page with A.2 state search.
- `P-I.7` adds an A.4 inline post-processing layer at the end of the inline script to apply shared-module surface polish without editing read-only modules. This layer removes the internal notification-placement note and resolves single-primary actions on Help surfaces; it re-runs through a `MutationObserver` and after `refresh()`.
- Shared modules remain unmodified; their markup/copy limitations are recorded under [Back-of-the-fence findings](#back-of-the-fence-findings).

## Individual screen and state assessments

Each row is an A.4 assessment of the named incoming state. `0 — pass` means no A.4 defect found at source inspection; referenced `J` findings are implemented in `P-I.7.html` unless marked open under U1/U2.

### Access and registration

| # | State (route / scenario) | A.4 assessment | Finding / status |
|---:|---|---|---|
| 1 | Welcome (`#welcome`) | One clear value heading, primary Get Started, secondary Sign in; product cards explain Configure/Generate/Reuse. Removed duplicate footer Help because topbar Help already serves the same exit. | 1 — corrected: J6 (cut) |
| 2 | Choose account type (`#account-type`) | Two large, equal choices; Sign in escape; no forced path. Organization route is an external WF-038 dependency, unchanged. | 0 — pass (external dependency documented) |
| 3 | Email registration (`#register`) | Single primary Create account; provider, password and identity fields are focused on the task; A.3 validation/error recovery preserved. | 0 — pass (A.3 preserved) |
| 4 | Provider missing identity fields (`#register`, `provider-missing`) | Recovery-first notice and explicit email/password escape remain; user is not trapped in the provider scenario. | 0 — pass (A.3 preserved) |
| 5 | Registration recovery (`#register`, `register-error`) | Honest failure copy, retained identity, cleared password and primary retry path remain; no competing CTA. | 0 — pass (A.3 preserved) |
| 6 | Email verification (`#verify`) | Check-inbox step has one primary example-link action; Resend and Change email are secondary; duplicate footer Help removed. | 1 — corrected: J6 (J8 base affordance preserved) |
| 7 | Expired verification link (`#verify`, `verify-expired`) | Expired state now says the example link expired, promotes Resend link to primary and renders the disabled example link as secondary/disabled instead of a dead primary. | 2 — corrected: J8 |
| 8 | Sign in (`#login`) | Single primary Sign in; demo credentials clearly marked; recovery and Get Started exits remain. | 0 — pass |
| 9 | Sign-in failure (`#login`, `login-error`) | Neutral error copy, retained email, cleared password and reset/Get Started alternatives; recovery is explicit. | 0 — pass (A.3 preserved) |
| 10 | Password recovery (`#reset`) | One required field, account-existence-neutral copy, primary Send reset link and Back to sign in; label matches reset model. | 0 — pass (A.3 preserved) |
| 11 | Reset link (`#reset-verify`) | One primary example reset link, secondary Request a fresh link; expiration is explained before the user attempts the link. | 0 — pass (J8 base affordance) |
| 12 | Expired reset link (`#reset-verify`, `reset-expired`) | Expired notice is clear; Request a fresh link is now primary and the disabled example link is secondary, matching the recovery path. | 2 — corrected: J8 |
| 13 | Choose a new password (`#reset-password`) | Password rules/status remain honest and specific; single primary Reset password; Back to sign in present. | 0 — pass (A.3 preserved) |

### Individual onboarding

| # | State (route / scenario) | A.4 assessment | Finding / status |
|---:|---|---|---|
| 14 | Optional industry context (`#onboarding`) | Setup is explicitly optional (`Skip for now` and Continue); one primary Continue; privacy and consequence copy give a clear reason to participate. | 0 — pass |
| 15 | Custom and multiple industries (`#onboarding`, `onboarding-custom`) | Multi-industry example makes equal weighting concrete; row-level validation and focus/return behavior preserved; no competing primary. | 0 — pass (A.3 preserved) |

### Usage and billing

| # | State (route / scenario) | A.4 assessment | Finding / status |
|---:|---|---|---|
| 16 | Usage (`#usage`) | Informational overview; Credits and Storage cards are peers; View billing and Manage datasets are secondary resource exits, appropriate for a read-only overview. | 0 — pass |
| 17 | Billing (`#billing`) | Plain plan statement, no automatic charges or hidden continuity claim; Usage and Help exits are clear. | 0 — pass |
| 18 | Loading (`#usage`, `usage-loading`) | Status panel reports checking; meter uses Unavailable instead of a false number; heading/back remain; no premature action. | 0 — pass |
| 19 | Unavailable and retry (`#usage`, `usage-error`) | Error names what is unavailable and what remains safe; Retry is now the single primary action with Manage datasets secondary. | 2 — corrected: J5 |
| 20 | 20% remaining (`#usage`, `credits-low`) | Low-credit tone, text status, bar, remaining and used percentages agree; copy explains credits and free downloads. | 0 — pass |
| 21 | Below 1% (`#usage`, `credits-last`) | `<1%` remaining, >99% used and near-empty bar agree; no false precision. | 0 — pass |
| 22 | No credits left (`#usage`, `credits-empty`) | All-credits-used state is explicit and still permits editing/downloads; no dead end. | 0 — pass |
| 23 | Request exceeds credits (`#usage`, `shortfall`) | P-I.6 showed 72% remaining while claiming the request exceeded credits — a contradictory, misleading state. Now 5% remaining/95% used with Low credits, and modal offers primary Adjust request and secondary Cancel. | 3 — corrected: J1 |
| 24 | Free allowance (`#usage`, `free`) | Free allowance is named with its 5,000-row limit and no paid enrollment; beta meter is replaced, not misleading. | 0 — pass |

### Storage

| # | State (route / scenario) | A.4 assessment | Finding / status |
|---:|---|---|---|
| 25 | 80% used (`#usage`, `storage-80`) | Approaching-limit copy and available MB agree; Manage datasets is secondary while usage is still informational. | 0 — pass |
| 26 | 90% used (`#usage`, `storage-90`) | Nearly-full copy is explicit; Manage datasets is promoted to primary to make the recovery action obvious. | 2 — corrected: J2 |
| 27 | Full storage (`#usage`, `storage-100`) | Ordered recovery copy (download, delete, return and check) is complete; primary Manage datasets directs the next action. | 2 — corrected: J2 |
| 28 | Generation exceeds space (`#usage`, `storage-generate`) | P-I.6 showed 94/100 MB with 6 MB available and generic copy. Now 99/100 MB (1 MB available), generation-specific explanation, primary Manage datasets and Cancel. | 3 — corrected: J2 |
| 29 | Upload exceeds space (`#usage`, `storage-upload`) | Same storage contradiction; now upload-specific copy explains deleting unneeded datasets and retrying the upload, with primary Manage datasets. | 3 — corrected: J2 |

### Personal dashboard

| # | State (route / scenario) | A.4 assessment | Finding / status |
|---:|---|---|---|
| 30 | Dashboard (`#dashboard`) | Single primary task action (Resume/Continue Working); topbar New Configuration demoted to outline so it no longer competes with the page primary; recent tables keep secondary row actions. | 2 — corrected: J5, J9 |
| 31 | First visit (`#dashboard`, `first`) | Single hero primary Create your first configuration; duplicate topbar New Configuration removed for this zero state; Personalize suggestions remains secondary. | 1 — corrected: J9 |
| 32 | First autosave (`#dashboard`, `first-save`) | Draft state matches the metrics and primary Resume path; topbar create is a secondary outline; no misleading history. | 0 — pass (J5/J9 shell applies) |
| 33 | Save failed (`#dashboard`, `save-failed`) | P-I.6 made Create your first configuration primary while recovery was a secondary inline link and duplicated the alert sentence. Now recovery is first: Return to editor primary, Start a new configuration secondary, topbar duplicate hidden. | 2 — corrected: J3, J9 |
| 34 | Recent work and versions (`#dashboard`, `recent`) | Multiple rows and versions remain scannable; review modal keeps one primary Continue to review; topbar create does not compete. | 0 — pass (A.3/J5 preserved) |
| 35 | Run needs clarification (`#dashboard`, `clarify`) | Blocker (“Waiting for an answer”) maps to one primary Answer question; no competing primary. | 0 — pass (J5 shell) |
| 36 | Stopped generation (`#dashboard`, `stopped`) | Honest stopped/no-partial-output copy with one primary View details; no false success. | 0 — pass (J5 shell) |
| 37 | Empty after deletion (`#dashboard`, `empty-after`) | Clear empty heading and retained-history distinction; single hero create action; duplicate topbar create removed. | 1 — corrected: J9 |
| 38 | Loading inventory (`#dashboard`, `inventory-loading`) | P-I.6 rendered two `<h1>Personal dashboard</h1>` elements in this branch. Duplicate removed; status panel remains the sole content and the topbar create is secondary. | 2 — corrected: J4 |
| 39 | Inventory unavailable (`#dashboard`, `inventory-error`) | Honest unavailable copy, one primary Retry and secondary Get help; recovery is obvious and no false empty state appears. | 2 — corrected: J5 |

### Session and return

| # | State (route / scenario) | A.4 assessment | Finding / status |
|---:|---|---|---|
| 40 | Session expired (`#expired`) | Short, direct interruption; one primary Sign in plus Get help; explains why re-authentication is needed. | 0 — pass |
| 41 | Help during generation (`#active-run`) | Run state is explicit; Help keeps the run active; one primary View generation progress; persistent run notice offers Return/Cancel with confirmation. | 0 — pass |

### Account and profile

| # | State (route / scenario) | A.4 assessment | Finding / status |
|---:|---|---|---|
| 42 | Account (`#account`) | Hub of equal account tasks with grouped Personal/security/closure areas; no false primary; danger closure is visually separated. | 0 — pass |
| 43 | Profile editing (`#profile`) | One primary Save changes; Cancel and Clear optional context are secondary; private-context consequence copy is explicit. | 0 — pass (A.3 preserved) |
| 44 | Profile save error (`#profile`, `profile-error`) | Error states what failed, retains input and supports retry; A.3 association/clearing preserved. | 0 — pass (A.3 preserved) |
| 45 | Profile access loss (`#profile`, `profile-denied`) | Re-authentication redirect is honest; no work is claimed saved; path back to sign-in is clear. | 0 — pass |
| 46 | Notification preferences (`#notification-preferences`) | Labelled optional checkboxes with explanation; one primary Save preferences; Cancel exits without ambiguity. | 0 — pass |
| 47 | Preferences retry (`#notification-preferences`, `preferences-error`) | Error names the failure and preserves selections for retry; second save succeeds. | 0 — pass |
| 48 | Notifications (`#notifications`) | Filter and per-item actions remain clear; internal “Notification entry placement remains a design decision…” note was prototype scaffolding in customer UI and is removed at render. | 1 — corrected: J7 |
| 49 | Notifications empty (`#notifications`, `notifications-empty`) | Empty heading explains authorized updates will appear; filter remains; Mark all disabled when no unread exist; internal note removed. | 0 — pass (J7, A.3) |
| 50 | Notifications loading (`#notifications`, `notifications-loading`) | Status panel announces loading and resolves; heading/filter context remain; internal note removed. | 0 — pass (J7) |
| 51 | Notifications error (`#notifications`, `notifications-error`) | Unavailable copy with one primary Retry; focus returns to filter through A.3; internal note removed. | 0 — pass (J7, A.3) |
| 52 | Revoked notification (`#notifications`, `notifications-revoked`) | Opening removed update reports it is no longer available and removes the item; focus retained by A.3; internal note removed. | 0 — pass (J7, A.3) |
| 53 | Active run destination held (`#notifications`, `notifications-active`) | Constraint is clearly explained; run is preserved; no false navigation; internal note removed. | 0 — pass (J7) |
| 54 | Sign out (`#logout`) | Confirmation copy explains Drafts/datasets remain; Cancel receives focus; one primary Sign out. | 0 — pass |
| 55 | Sign out during generation (`#logout`, `logout-active`) | Active run warning is explicit; Keep running vs Stop run and sign out names consequences; one primary action. | 0 — pass |

### Closure and retention

| # | State (route / scenario) | A.4 assessment | Finding / status |
|---:|---|---|---|
| 56 | Verify identity (`#closure`) | Purpose and irreversible consequence are stated before the action; one primary Verify identity; Cancel exits. | 0 — pass (A.3 preserved) |
| 57 | Identity verification failure (`#closure`, `closure-identity-error`) | Honest failure with cleared password explained by A.3; field association/clearing and retry remain available. | 0 — pass (A.3 preserved) |
| 58 | Active generation before closure (`#closure-active`, `closure-active`) | Blocker is named (“Stop or finish generation”); Keep running is the safe/default exit and Stop run is danger; confirmation defaults to Keep running. | 0 — pass |
| 59 | Review closure (`#closure-review`, `closure-review`) | Deletion inventory, permanence and 30-day timing are explicit; DELETE constraint prevents slips; disabled confirm correctly not presented as primary. | 0 — pass (A.3 preserved) |
| 60 | Empty account closure (`#closure-review`, `closure-empty`) | Deletion list correctly omits personal data while keeping account consequences; same constraint and warning. | 0 — pass |
| 61 | Unknown closure outcome (`#closure-review`, `closure-unknown`) | Does not claim success or failure; Check status becomes primary; A.3 associates the error, focuses Check status and supports edit recovery/Enter. | 0 — pass (A.3 preserved) |
| 62 | Confirmed closure (`#closed`) | Access-ended copy, 30-day deletion and one primary Return to dataConfig; prototype disclaimer noted under U2. | 0 — pass (U2 noted) |
| 63 | Day 60 warning email (`#retention-warning`) | Email surface explains permanence, explicit date, 30 days remaining and one primary Sign in; required-message model clear; illustrative-fixture note under U2. | 0 — pass (U2 noted) |
| 64 | Day 83 reminder email (`#retention-reminder`) | Same clear model with seven days remaining; one primary Sign in; deletion date explicit. | 0 — pass (U2 noted) |
| 65 | Day 90 retention outcome (`#retention-closed`) | Final state is explicit about ended access, day-90 deletion and no recovery; Get Started is the single next step. | 0 — pass |

### Help and support

| # | State (route / scenario) | A.4 assessment | Finding / status |
|---:|---|---|---|
| 66 | Help (`#help`) | Search is the page task; Contact support no longer competes as a second primary. One primary Search; contact options remain discoverable. | 2 — corrected: J5 |
| 67 | Search results (`#help-search`) | Query remains visible, result count and topic actions appear; Search stays the sole primary after shared support button demotion. | 2 — corrected: J5 |
| 68 | No results (`#help-search`, `search-empty`) | Clear shorter-search/browse guidance; Search remains primary; no dead end. | 2 — corrected: J5 |
| 69 | Search unavailable (`#help-search`, `search-error`) | Failure is honest; Retry is now primary and Search is visually secondary while the form remains available. | 2 — corrected: J5 |
| 70 | Help topic (`#help-topic`) | Actionable guidance with contextual Return to task promoted to primary; Back to Help and Contact support options remain secondary. | 2 — corrected: J5 |
| 71 | Signed-out Help (`#help`, `guest-help`) | Guest context and routing are consistent; Search primary; support remains one click away without competing. | 2 — corrected: J5 |
| 72 | Account access (`#help-recovery`, `guest-recovery`) | Verified reply-address requirement explained; form submit Send verification link is primary; contact options remain secondary. | 2 — corrected: J5 |
| 73 | Verify reply address (`#help-recovery-verify`, `guest-verify`) | Clear check-email step; Preview verified link is primary; Change address/Resend secondary; A.3 focus preserved. | 2 — corrected: J5 |
| 74 | Expired verification (`#help-recovery-verify`, `guest-verify-expired`) | Expired recovery is explicit; Resend becomes primary while the verified-link preview is withheld; support no longer competes. | 2 — corrected: J5, J8 |
| 75 | Describe issue (`#help-support`) | 1 of 2 heading, required subject/description and privacy warning; form submit Review request is primary; contacts secondary. | 2 — corrected: J5 |
| 76 | Review request (`#help-review`, `review-example`) | Step 2 of 2 recaps recipient and entered values; Send request is primary; Edit/Cancel secondary; review prevents slips. | 0 — pass (A.3 preserved) |
| 77 | Request received (`#help-receipt`, `received`) | Honest success reference and timestamp; Return to task now presented as primary; Copy reference/View request/Back secondary. | 2 — corrected: J5 |
| 78 | Unknown submission status (`#help-receipt`, `send-unknown`) | Does not claim success; Check status is the primary recovery; Back to Help remains; A.3 focus preserved. | 0 — pass (A.3 preserved) |
| 79 | Request rejected (`#help-review`, `send-failed`) | Send reports request not sent and retains draft/review for retry; Send request remains primary; no false confirmation. | 0 — pass |
| 80 | Related item removed (`#help-review`, `reference-revoked`) | Access-changed notice updates related item to None and requires re-review; Send request remains primary; draft intact. | 0 — pass |
| 81 | Request unavailable (`#help-detail`, `thread-denied`) | Honest unavailable copy; Get support is restored as the contextual primary after generic support demotion; no data leakage. | 2 — corrected: J5 |
| 82 | Reply failed (`#help-reply-review`, `reply-failed`) | First send reports reply not sent and preserves text; Send reply remains primary; no false confirmation. | 0 — pass |
| 83 | Update during review (`#help-reply-review`, `reply-update`) | New reply notice asks for deliberate re-review; draft preserved; Send reply primary remains clear. | 0 — pass |
| 84 | Check reply status (`#help-reply-review`, `reply-unknown`) | Uncertain delivery is explicit; Check status/action progression and preserved reply; no silent false success. | 0 — pass |
| 85 | My support requests (`#help-requests`) | Status filter visible; View request is primary; Get support is secondary and still discoverable; filter focus via A.3. | 2 — corrected: J5 |
| 86 | Find your request (`#help-find`, `guest-find`) | Required reference/reply email, expiring-link notice and guest scope; form submit Send verification link is primary; contacts secondary. | 2 — corrected: J5 |
| 87 | Request details (`#help-detail`) | Status/last update, threaded context and one primary Reply; Confirm resolution/Back secondary; A.3 focus preserved. | 0 — pass (A.3 preserved) |
| 88 | Resolved request (`#help-detail`, `resolved`) | Resolution explanation and Still need help as primary; Confirm resolution and Back secondary; no automatic closure. | 0 — pass |
| 89 | Closed request (`#help-detail`, `closed`) | Closed status explicit; Start a new request is now the single primary next step; Back remains secondary. | 2 — corrected: J5 |
| 90 | Reply (`#help-reply`) | Required reply area, guidance and privacy warning; form submit Review reply is primary; Cancel/discard behavior clear. | 0 — pass (A.3 preserved) |
| 91 | Review reply (`#help-reply-review`, `reply-example`) | Reply text shown for review; Send reply primary; Edit/Cancel secondary; review-before-send model clear. | 0 — pass |
| 92 | Feedback (`#help-feedback`) | Category/subject/required message and labelled consent; form submit Review feedback primary; Get support secondary; no forced contact expectation. | 2 — corrected: J5 |
| 93 | Security or privacy report (`#help-report`) | Restricted intake warning and safe-content constraint; form submit Review report primary; Get support secondary. | 2 — corrected: J5 |
| 94 | Signed-out security report (`#help-report`, `guest-report`) | Guest can report without sign-in; optional reply email and session-only receipt expectations explicit; form submit primary. | 2 — corrected: J5 |

## Shell-level assessments

| Surface | A.4 assessment | Status |
|---|---|---|
| Skip link | Anchor to `#app` with explicit focus; bypasses rail without losing route/state. | Pass (A.2 preserved) |
| Rail navigation | Text labels, active `aria-current`, collapse with `aria-expanded`; Help remains a distinct labelled control. | Pass (A.1/A.2 preserved) |
| Topbar and breadcrumb | Guest/Home vs signed-in/Personal crumb, page `aria-current`; guest Help present only when it adds an exit; topbar `New Configuration` is now a secondary outline and is suppressed where the hero owns the only create action. | Corrected: J3, J5, J9 |
| Credits meter and popover | Accessible label; shortfall now reflects 5% remaining/95% used; low/zero/unknown/free variants use text as well as tone. | Corrected: J1; pass otherwise |
| Account menu popover | Grouped Personal/Support destinations, native controls and current-page marking; unchanged. | Pass (A.1/A.2 preserved) |
| Modal sheet | Native `<dialog>` labelled by title, focus to close button, review modal Continue to review retained; storage modals now use scenario-specific copy and primary Manage datasets. | Corrected: J2; pass otherwise |
| Toast feedback | Polite atomic live region with auto-hide; A.3 copy fallback preserved. | Pass (A.3 preserved) |
| State review page (`#states`) | A.2 search preserved; copy changed from “WF-037 · 94 desktop examples” to “P-I.7 · 94 state examples” so the review surface does not expose an internal wireframe label or unverified device claim; all 94 links retained. | Corrected: J7 |
| A.4 post layer | Removes internal notification note; resolves Help single-primary context; runs via observer/refresh wrapper without modifying shared modules. | New; layering risk documented |
| Help run notice | Persistent run banner with Return to progress and Cancel generation confirmation; unchanged. | Pass |
| External destinations | WF-035/036/038/034 links remain intact; no external file edited. | Pass (out of scope; unverified in browser) |

## A.4 Quick Diagnostic (7 rows)

| # | Diagnostic question | Result | Evidence / reason |
|---:|---|---|---|
| 1 | Can you state the One Thing in one sentence? | Pass | The One Thing is stated above; every audited row was checked against it. |
| 2 | Does a new user reach core value in ≤3 steps? | Fail | Welcome → account-type → registration → verification → onboarding (skippable) → dashboard New Configuration opens external WF-035; first dataset completes there. Approved flow; changing it requires CEO authorization (U1). |
| 3 | Did the reviewer experience it cold, as a customer? | Fail | Source-level audit and headless-surrogate walkthrough only; no real browser/device cold pass. V9-01/V9-03/V9-05. |
| 4 | Is there a working demo on the real device? | Fail | No browser/target-device demo or demo derby was run; jsdom with a `<dialog>` polyfill is a surrogate, not acceptance evidence. V9-01/V9-03. |
| 5 | Was anything removed this cycle? | Pass | Cut list implemented (duplicate Help links, duplicate heading, duplicate recovery copy/topbar create, internal note, competing primary emphasis). |
| 6 | Do error, empty and edge states match hero-screen quality? | Pass (source-level) | All 94 states audited; contradictory shortfall/storage/save-failed/expired states and duplicate loading heading corrected; headless scan: 94/94 render, 1 h1 each, 0 script errors. Rendered visual/a11y-tree match remains V9. |
| 7 | Would the team proudly use it daily and sign it? | Fail | No rendered design has been seen or signed; prototype-only demo disclaimers/example-link controls and open U1/U2 remain. Cannot claim daily-use confidence before V9. |

**Scoring:** 3 of 7 rows pass → per skill map `3/7 = 4/10` → band `≤4 = NOT DONE (back to demos)`. This is a **provisional source-level verdict**. The source implementation is a candidate baseline for review; it is not rendered-design acceptance.

## Findings and implemented corrections

| ID | Finding (Steve Jobs lens) | Severity | Implementation in `P-I.7.html` |
|---|---|---:|---|
| J1 | `#usage?scenario=shortfall` showed 72% credits remaining and “28% used” while the modal claimed the request exceeded remaining credits (state honesty / Gulf of Evaluation; misleading data). | 3 | `balance()` maps `shortfall` to `pct: 5`; meter/status/Used text now agree (5% remaining, Low credits, 95% used) while modal keeps Adjust request primary. |
| J2 | Storage-exceed states showed 94 MB used / 6 MB available while blocking for insufficient space; modal copy was identical for generation and upload, and Manage datasets was secondary in the modal and on high-storage Usage cards (state honesty, unclear recovery, weak primary). | 3 | `usage()` maps `storage-generate` and `storage-upload` to 99 MB used (1 MB available); scenario-specific modal copy distinguishes generation vs upload; `managePrimary` is used in the modal and when `used >= 90`; 80% keeps secondary Manage datasets. |
| J3 | `#dashboard?scenario=save-failed` made “Create your first configuration” primary while the recovery path “Return to editor” was a plain secondary link; the alert sentence was duplicated (Gulf of Execution, focus). | 2 | Separate recovery-first panel: alert sentence once, title “Welcome, Alex”; primary Return to editor (with arrow), secondary Start a new configuration. |
| J4 | `#dashboard?scenario=inventory-loading` rendered two `<h1>Personal dashboard</h1>` headings in the same view (simplicity, heading hierarchy/accessibility). | 2 | Removed the duplicate inner `<h1>` from the loading branch; loading keeps the outer page heading and status panel. |
| J5 | Multiple primary buttons competed in several states (e.g., dashboard topbar New Configuration vs page primary; Usage error Retry unemphasized; Help root Contact support primary beside Search; Help error Retry secondary; Help receipt no primary; Help topic/closed/thread-denied no contextual primary after support demotion). | 2 | Single-primary hierarchy: topbar `New Configuration` is an outline; Usage/Inventory error Retry primary; Help contextual post layer keeps Search/Retry/Return to task/Start a new request/Manager restore/resend/Get support/Return to task/Review/reply/form submit primary as appropriate and removes competing Contact support primary. Verified 94/94 states have at most one `.primary` in app and in open sheet. |
| J6 | Welcome and Verify repeated a generic footer “Help and support / Need help?” link that duplicated the persistent topbar Help (subtraction; competing exits). | 1 | Removed the footer Help elements and their nav bindings from Welcome and Verify; topbar guest Help remains the single generic Help exit. |
| J7 | Notifications rendered an internal design note (“Notification entry placement remains a design decision. This view demonstrates the approved behavior.”); `#states` described examples as “WF-037 · 94 desktop examples” (internal scaffolding / back-of-fence copy). | 1 | A.4 post layer removes the note from every notifications render (including rerenders) via `p.remove()`; the decision remains tracked as unresolved (not silently decided). `#states` copy now reads “P-I.7 · 94 state examples. Each opens with independent sample data.” |
| J8 | Expired verification/reset states left the disabled example action styled as primary while the recovery action (Resend / Request a fresh link) was secondary, and expired verification copy still invited the user to “Use the illustrative link action” (misleading affordance / recovery). | 2 | `#verify` expired branch: copy says the example link expired and to request a fresh link; Resend link becomes primary, disabled example becomes outline. `#reset-verify` expired toggles Request a fresh link to primary and disabled Open example reset link to outline; base states keep the example action primary. Help expired resend primary is handled in the J5 layer. |
| J9 | Dashboard topbar New Configuration duplicated the hero create CTA on first-visit and empty-after (and duplicated Start new on save-failed) (subtraction/focus). | 1 | `dashboard()` computes `creating` for `state.firstTime`, `first`, `save-failed`, `empty-after`; suppresses `#create037` in those states; otherwise renders it as secondary outline. |

### Open, deferred or out-of-scope findings

| ID | Finding | Severity | Disposition / reason |
|---|---|---:|---|
| U1 | Steps-to-value exceeds 3: a new individual must pass registration, verification, optional onboarding and then open external Workbench before first generated value. | 2 | Open product/flow decision. The approved auth/onboarding flow cannot be restructured in A.4 without CEO authorization; fix direction is to map/experiment with provider-first or deferred verification/onboarding after first draft, then approve through Product. Not implemented. |
| U2 | Production-copy pass for prototype-only scaffolding: shared module copy (“This is a wireframe outcome. No actual account was closed.”, “The date is an illustrative fixture.”), access-screen “Verification wireframe”/illustrative example-link panels, and demo credentials/Fill demo. | 1 | Accepted prototype-only honesty disclosures in this artifact; shared modules are read-only for A.4 and removing simulation disclosures would misrepresent the prototype. Production copy/tooling must remove/replace them; deferred to production handoff/V9. |
| U3 | Notification entry placement remains an undecided product decision (the internal note was removed from rendered UI but the decision was not made). | — | Tracked as open product decision; no notification navigation was invented. |
| U4 | Unknown hash routes fall back to Welcome; no dedicated 404 surface exists in this prototype. | 1 | Documented prototype behavior; production 404 belongs to broader site design, not created in A.4. |
| U5 | `closure-review` has no base route among fixtures; V9-11 carries the product decision. | — | Unchanged; deferred register remains open. |

### Severity breakdown

| Severity | Findings addressed in P-I.7 | Open in scope | Notes |
|---:|---:|---:|---|
| 4 — catastrophic | 0 | 0 | — |
| 3 — major | 2 (J1, J2) | 0 | Misleading credit/storage states corrected |
| 2 — material | 4 in-scope (J3, J4, J5, J8) | 1 (U1 steps-to-value; product decision) | Source focus/heading/affordance corrections complete |
| 1 — minor | 3 (J6, J7, J9) | 2 (U2 production copy, U4 route fallback; plus U3 decision) | Cuts/copy cleanup complete in prototype; production pass open |
| 0 — not a problem | All other assessed behaviors | 0 | Individual rows pass at source inspection |

No open severity-3 or severity-4 finding remains in scope. The provisional verdict is NOT DONE because rendered/device evidence and product-flow decisions are not yet available, not because an in-scope severity-3+ source defect is open.

## Cut list (implemented)

1. **Duplicate footer Help exits** on Welcome and Verify — removed; persistent topbar guest Help already provides the same destination. Serves single-exit focus.
2. **Duplicate loading `<h1>Personal dashboard</h1>`** in dashboard loading — removed; one page heading.
3. **Duplicate save-failed sentence and duplicate recovery/secondary create action** — removed; one alert sentence, recovery primary, Start new secondary; topbar create suppressed where hero owns create/create-recovery.
4. **Internal notification design note** — removed from every rendered notifications state; decision kept in records, not in customer UI.
5. **Competing primary treatment / internal wording** — topbar create demoted to outline, shared Help `Get support` primary demoted where it competed with the page task, `WF-037 desktop examples` wording replaced by `P-I.7 state examples`. No feature, state, route or approved capability was removed.

## Fix list (ranked)

1. **[Implemented, severity 3 — J1] Make shortfall state numerically truthful.** In `P-I.7.html` `balance()`, map `shortfall` to `pct: 5`; render 5% remaining, Low credits and 95% used beside the “More credits needed” modal with primary Adjust request. Evidence: headless shortfall check passed; no contradictory 72%.
2. **[Implemented, severity 3 — J2] Fix storage-block states.** Set `storage-generate`/`storage-upload` to 99 MB used (1 MB available), separate upload vs generation recovery copy, and make Manage datasets primary in the modal and on ≥90% Usage cards. Evidence: headless storage-80/90/generate/upload checks passed.
3. **[Implemented, severity 2 — J5] Establish one primary action per view.** Topbar New Configuration outline; Retry primary on usage/inventory errors; Help contextual primary remapping in the A.4 layer, including Return to task on help-topic, Start a new request on closed, Get support on thread-denied, Return to task on receipt, Resend on expired verify, and demotion of shared Contact support where it competes. Evidence: 94/94 headless states have ≤1 primary in app and sheet; 55/55 focused assertions.
4. **[Implemented, severity 2 — J8] Make expired verification/reset affordances honest.** Change verify expired copy and promote Resend/Request fresh link while disabling/demoting the expired example links. Evidence: headless verify-expired/reset-expired checks passed.
5. **[Implemented, severity 2 — J3] Put save recovery first.** Rework `#dashboard?scenario=save-failed` into a single alert plus primary Return to editor and secondary Start a new configuration. Evidence: focused check passed.
6. **[Implemented, severity 2 — J4] Remove duplicate loading heading.** Delete the inner loading `<h1>`; keep one `Personal dashboard` heading. Evidence: focused check and 94-state scan each show one h1.
7. **[Implemented, severity 1 — J9] Remove duplicate create CTAs in zero states.** Hide topbar `#create037` when `creating` (firstTime/first/save-failed/empty-after); otherwise outline. Evidence: focused first/save-failed/dashboard checks passed.
8. **[Implemented, severity 1 — J6] Cut duplicate Help links.** Remove footer `a-help` links and bindings from Welcome/Verify; keep topbar guest Help. Evidence: source tokens absent; topbar guest Help present.
9. **[Implemented, severity 1 — J7] Remove internal note and internal review wording.** A.4 post layer removes the notification note through rerenders; `#states` copy updated. Evidence: focused notifications rerender and states checks passed.
10. **[Open, severity 2 — U1] Reduce steps-to-value above 3.** Direction: prototype and measure provider-first registration or deferred verification/onboarding after the first draft in Workbench; do not alter approved auth/onboarding in A.4 without CEO authorization. Owner: Product/COO with CTO feasibility; requirement before V9 acceptance if CEO prioritizes. Not implemented.
11. **[Open, severity 1 — U2/U3/U4] Production-copy and product-decision pass.** Replace prototype-only disclaimers/demo controls in production, decide notification entry placement, and define a 404 route policy outside this prototype. Not implemented in A.4; tracked for production/V9.
12. **[Deferred — V9] Render, walk and sign the real experience.** Browser-render all 94 states, run cold walkthrough on target device at realistic scale, capture screenshots, verify accessibility tree and keyboard traversal, and hold the decider verdict. V9-01 through V9-15 remain open; P-O.7 and cross-prototype reconciliation are not part of Part 1.

## Back-of-the-fence findings

- **Prototype-only disclaimers in shared modules (U2):** `WF-037-account.js` still renders “This is a wireframe outcome. No actual account was closed.” on `#closed` and “The date is an illustrative fixture.” on retention emails; `#verify`/`#reset-verify` present “Verification wireframe”/“illustrative link action”/“example link” scaffolding. These fail a production copy bar and must not ship as customer copy. They are intentionally retained in this prototype because the artifact simulates authentication/closure with no backend; editing shared modules is out of scope. Decision needed in production copy pass.
- **Demo-only controls:** Login demo credentials and Fill demo, example verification/reset links, preview verified link, simulated download/generation placeholders and clipboard simulation are prototype affordances. They make the demo usable and honest, but they are not production surfaces; production equivalents require real auth/email flows and security review (CISO/CTO).
- **Notification placement decision (U3):** Removing the internal note from customer view improves the surface but does not decide where notifications are entered. Product must decide; do not infer approval from the prototype copy removal.
- **No 404 surface (U4):** Unknown hash routes fall back to Welcome. Acceptable for this single-prototype shell; not a production not-found experience.
- **Edge/empty/error/email surfaces audited:** usage loading/error/shortfall/free, storage thresholds/block modals, dashboard loading/error/empty/save-failed/stopped/clarify, session expired/active run, notification empty/loading/error/revoked/held, closure verified/error/active/unknown/closed, retention warning/reminder/closed, help empty/error/expired/revoked/unknown/denied/closed/receipts. Source-level consistency is improved by J1–J9; rendered visual quality and accessibility-tree match remain unverified (V9).
- **Layering seam:** The A.4 layer depends on selectors/CSS classes and `data-help` attributes in read-only shared modules (`help037`, `data-help`, `acct037`). Any future shared-module change requires re-running `validate-038.js` and the headless focus test; this is a maintenance risk of the chosen no-shared-edit constraint.

## Changes relative to P-I.6

P-I.7 is derived from P-I.6. Only `P-I.7.html`, `P-I.7.md`, this session record and Session 038 validation artifacts are changed; historical prototypes, shared CSS/JS modules and external wireframes are untouched.

- Version labels/titles updated: `<title>`, `document.title` in core `refresh()` and A.2 layer, `#states` copy; zero `P-I.6` references remain in `P-I.7.html`.
- A.4 access/state corrections: J8 verify/reset expired copy and primary/secondary toggles; J6 duplicate Help cuts on Welcome/Verify; J1 shortfall meter; J2 storage metrics/copy/primary; J5 error retries; J3 save-failed panel; J4 loading heading; J9 duplicate topbar create suppression; J7 states copy.
- A.4 shared-module compatibility layer: removes notification internal note; resolves Help primary hierarchy (support demotion with contextual primary for help-topic, closed request, thread-unavailable, receipt, expired verification, search error, forms and request views) without modifying `WF-037-account.js` or `WF-037-help.js`.
- **Preserved A.1:** grouped account popover, contextual Help return (`state.helpReturn`), storage limit recovery, credit-summary popover, Help destination wiring.
- **Preserved A.2:** skip link `#app` with focus without hash change, native `<dialog>` from `sheet.showModal`/focus `#sheet-close`, Home/Personal crumb logic, `aria-current="page"` states, `#states` search and no-results messaging, visible focus CSS, popover behavior.
- **Preserved A.3:** password rule checklist/live status and specific messages, provider/account-type draft preservation and email/password escape, Enter submit bindings, inline error association/clearing, review modal Continue to review, loading heading correction (de-duplicated), industry picker keyboard/duplicate/error fixes, Help submit guard/clipboard fallback/focus retention, account/closure error recovery and notifications Mark-all state.
- **Preserved functionality:** all 94 state registrations, 9 groups, 41 routes, permissions/redirect rules, scenario semantics, shared module behavior, external workflow hash/query destinations, A.1/A.2/A.3 inline layers. No new product requirement or backend behavior introduced. P-O.7 was not created.

## Validation results and limitations

**Portable source-level harness:** `03_design/validation/validate-038.js` (Node only, no npm dependencies; run `node 03_design/validation/validate-038.js`). It checks HTML tag balance, inline/external JS syntax, asset existence, 9 groups / 94 examples / 41 routes / duplicate keys, version strings, A.1–A.3 preserved tokens, A.4 correction tokens, wiring/navigation tokens, static shell IDs, required audit headings, and git integrity of protected historical/shared files. It does **not** execute the DOM or validate rendering.

Observed result (after final edits and documentation; reproducible):

```text
PASS  P-I.7.html exists
PASS  P-I.7.md exists
PASS  Session 038 Part 1 record exists
PASS  HTML tag balance (static markup) — 0 errors
PASS  Inline JavaScript syntax — 7/7 inline blocks parse
PASS  External script syntax and existence — 2/2 external scripts parse
PASS  Local stylesheet/script asset references exist — all resolve
PASS  Registration groups reconcile to 9 groups / 94 examples
PASS  Unique page routes reconcile to 41
PASS  No duplicate page/scenario registration keys
PASS  No stale P-I.6 references in P-I.7.html
PASS  P-I.7 version markers present
PASS  No P-O.7 artifact created by Part 1
PASS  Preserved A.1–A.3 source tokens present
PASS  Old reset-label copy removed
PASS  A.4 correction tokens present
PASS  Duplicate loading h1 removed
PASS  Footer duplicate Help links removed
PASS  Navigation and interaction wiring tokens present
PASS  Static shell IDs unique
PASS  Required shell landmarks/controls present
PASS  P-I.7.md contains required A.4 output sections
PASS  Historical P-I.6/P-O.6 and shared assets unchanged vs HEAD
SUMMARY: 23 passed, 0 failed
```

**Supplementary headless jsdom checks** (jsdom 29.1.1 temporary install at `/tmp/domtest`; not committed; `<dialog>.showModal/close` polyfilled because jsdom does not implement dialog methods; this is a source/DOM surrogate, **not** a browser or rendered-design acceptance):

- `node 03_design/validation/matrix2.js .../P-I.7.html '#states'` → states page review links 94; rendered 94/94; failures 0.
- Focused A.4 assertions (script preserved in `03_design/validation/test_a4_focus.js`; requires jsdom at `/tmp/domtest/node_modules/jsdom`) → 55/55 pass covering J1–J9: shortfall 5%, storage 99 MB/copy/primary, dashboard first/save-failed/loading h1, topbar create suppression, verify/reset expired affordances, welcome/verify single Help, notification note removal through rerender, help single-primary contexts, states copy.
- 94-state headless scan → 94/94 links render, 0 script errors, every state has exactly one `<h1>` and at most one `.primary` in the app or open sheet; 20/94 states intentionally have no `.primary` (read-only/status/equal-choice/constraint surfaces: Usage base, Billing, usage-loading, credits-low, credits-last, credits-empty, free, storage-80, inventory-loading, account-type, account, notifications base/empty/loading/revoked/active, closure-active, closure-review/empty/unknown) and were individually reviewed. Help-topic, closed request, thread-denied, receipt and expired verification now carry contextual primaries via the A.4 layer.

**Limitations and deferred V9 testing:**

- No real browser, rendered screenshots, accessibility-tree verification, keyboard-only traversal, target-device demo derby, realistic-scale data, contrast/typography verification or independent usability scoring was performed. `V9-01`–`V9-15` stay open; this task did not modify the V9 register or complete any V9 item.
- jsdom lacks native dialog/popover behavior; checks polyfill `showModal`/`close` and verify content/class semantics, not native focus/backdrop/Escape behavior. `matrix2.js` and the new focused script require the temporary jsdom install and cannot run on a clean machine without reinstalling it; the portable `validate-038.js` has no such dependency.
- Shared modules are read-only; A.4 layer selectors may need revalidation if modules change. External WF-035/036/038/034 destinations were not edited or browser-tested.
- Source-level inspection cannot verify visual hierarchy under A.5 (Refactoring UI), final copy, actual email delivery, real auth/security flows or backend behavior.
- Session 038 remains open; Part 2 (P-O.7), cross-prototype reconciliation, V9 testing/remediation and session closeout are not started.
- **Delegation disclosure:** Direct CoS execution in this session; no subagents, no executive/worker assignments, no independent review, no model switches and no fabricated approvals. This artifact is self-authored and requires independent review (and CEO acceptance of verdict) before acceptance.
- **Authority/escalation:** No spending, external service, paid tool or subscription used. No consequential product flow change made; U1/U2/U3 are escalated as open decisions requiring CEO authorization before implementation.

## Attribution and status

- **Task:** Stage 03, Session 038 Part 1, Task A.4 — Steve Jobs design review and source implementation (V7 individual prototype).
- **Skill:** `SKILLS/steve-jobs-design-review/SKILL.md` with `03_design/wireframes/wireframeReview.md` Task A.4.
- **Baseline:** `03_design/prototypes/P-I.6.html`; read-only `WF-037-account.js`, `WF-037-help.js`, `P-I.2.css`, `WF-035.css`.
- **Deliverables:** `03_design/prototypes/P-I.7.html`, `03_design/prototypes/P-I.7.md`, `03_design/038-part1-a4-audit.md`, `03_design/validation/validate-038.js`, `03_design/validation/test_a4_focus.js`, `03_design/validation/038-results.md`.
- **Execution mode:** Direct CoS execution; no delegation, browser run, independent review or fabricated evidence.
- **Status:** Part 1 source implementation and portable source validation complete; provisional verdict NOT DONE (4/10); awaiting independent review. Session 038 remains open; Part 2 not started.
