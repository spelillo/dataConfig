# Session 038 Part 1 — A.4 Steve Jobs design review and implementation

**PROJECT:** dataConfig  
**STAGE:** 03 — Design / Prototypes  
**SESSION:** 038 · Part 1 — Task A.4 (individual account prototype)  
**BASELINE:** P-I.6 (V6, Session 037, source-complete)  
**DELIVERABLE:** P-I.7 (V7 candidate source baseline)  
**DATE:** 2026-12-25  
**STATUS:** Part 1 source implementation and portable source validation complete; independent review and CEO acceptance pending; Session 038 open (Part 2 not started)  
**REPOSITORY:** https://github.com/spelillo/dataConfig · **BRANCH:** main

## Executive summary

This session part ran the A.4 Steve Jobs design review over the individual-account prototype and implemented the justified in-scope corrections inline in `03_design/prototypes/P-I.7.html`. The working baseline was `03_design/prototypes/P-I.6.html`. P-I.7 was created from P-I.6 and retains **94 registered state examples across 9 groups and 41 routes**.

All 94 registered examples were assessed individually. Findings used the established 0–4 severity scale; `J1–J9` were implemented in source and `U1–U5` remain open/deferred product, copy or production decisions. Two severity-3 misleading-state defects (credit shortfall and storage-block states), four material severity-2 focus/heading/affordance defects, and three severity-1 subtraction/copy defects were corrected. No in-scope severity-3 or severity-4 defect remains open.

The A.4 verdict is **NOT DONE (4/10), provisional source-level**: this task did not run a real browser, rendered visual review, accessibility-tree check, target-device cold walkthrough or formal usability evaluation. Those remain in the V9 deferred register and are prerequisites for acceptance. The CEO/decider owns the final verdict, and independent review is required before acceptance.

No subagents, executive/worker assignments or independent reviews were used. All edits and findings are direct CoS work and remain subject to independent review.

## Scope and boundaries

- **In scope:** Audit every P-I.6 registered state and shell surface using `SKILLS/steve-jobs-design-review/SKILL.md` (One Thing, Steps to Value, Cold Experience, Working Demonstration, Subtraction, Back of the Fence, Conquered Simplicity) and Task A.4 of `03_design/wireframes/wireframeReview.md`; implement justified in-scope source corrections in P-I.7; document and source-validate.
- **Out of scope / not performed:** Part 2 (P-O.7), cross-prototype reconciliation, Session 038 closeout, V9 rendered/browser testing, shared asset changes, deployment, and any consequential product-flow change without CEO authorization.
- **Preserved read-only:** `03_design/prototypes/P-I.6.html`, `P-I.6.md`, `P-O.6.html`, `P-O.6.md`, `P-O.6-workbench.js`, `03_design/wireframes/WF-037-account.js`, `WF-037-help.js`, `03_design/prototypes/P-I.2.css`, `03_design/wireframes/WF-035.css` (git diff clean vs HEAD; SHA-256 hashes printed by `validate-038.js`).

## Method and limitations

- Static source review of every inline render branch and both shared modules, plus a headless-DOM surrogate walkthrough of all 94 registered `#states` examples.
- **Not valid as acceptance evidence:** no browser rendering, screenshots, computed layout, contrast/typography checks, real keyboard traversal, accessibility tree, device walkthrough, real auth/email/backend behavior or formal usability scoring. jsdom lacks native `<dialog>.showModal`; tests polyfill it to assert modal content and CSS classes only.
- Judgments are source-level and provisional. Rendered quality and cold human experience remain unverified.

## Reconciled inventory

| Group | Examples | Source | Routes / scenarios |
|---|---:|---|---|
| Usage and billing | 9 | Inline P-I.7 | `#usage` (base, usage-loading, usage-error, credits-low, credits-last, credits-empty, shortfall, free), `#billing` |
| Storage | 5 | Inline | `#usage` (storage-80, storage-90, storage-100, storage-generate, storage-upload) |
| Personal dashboard | 10 | Inline | `#dashboard` (base, first, first-save, save-failed, recent, clarify, stopped, empty-after, inventory-loading, inventory-error) |
| Session and return | 2 | Inline | `#expired`, `#active-run` |
| Access and registration | 13 | Inline | `#welcome`, `#account-type`, `#register` (base, provider-missing, register-error), `#verify` (base, verify-expired), `#login` (base, login-error), `#reset`, `#reset-verify` (base, reset-expired), `#reset-password` |
| Individual onboarding | 2 | Inline | `#onboarding` (base, onboarding-custom) |
| Account and profile | 14 | `WF-037-account.js` | `#account`, `#profile` (base, profile-error, profile-denied), `#notification-preferences` (base, preferences-error), `#notifications` (base, notifications-empty, notifications-loading, notifications-error, notifications-revoked, notifications-active), `#logout` (base, logout-active) |
| Closure and retention | 10 | `WF-037-account.js` | `#closure` (base, closure-identity-error), `#closure-active`, `#closure-review` (base, closure-empty, closure-unknown), `#closed`, `#retention-warning`, `#retention-reminder`, `#retention-closed` |
| Help and support | 29 | `WF-037-help.js` | 18 help routes / 29 examples (`help`, `help-search`, `help-topic`, `help-recovery`, `help-recovery-verify`, `help-support`, `help-review`, `help-receipt`, `help-reply-review`, `help-requests`, `help-find`, `help-detail`, `help-reply`, `help-feedback`, `help-report`; scenarios as registered) |
| **Total** | **94** | 3 sources | **41 unique routes** |

Reconciliation: inline registrations 41 items / 14 routes; account module 24 items; help module 29 items. Total 94 items / 9 groups / 41 routes. No duplicate page+scenario keys. `validate-038.js` verifies these counts against source.

## State-by-state audit (94 examples)

Every registered example was assessed individually. Full A.4 evidence and per-state dispositions are in `03_design/prototypes/P-I.7.md` under "Individual screen and state assessments"; the table is reproduced here for the session record.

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

### Assessment summary by group

| Group | Examples | Pass at source (0) | Corrected in P-I.7 | Open/deferred noted |
|---|---:|---:|---:|---|
| Access and registration | 13 | 9 | 4: J6 (Welcome/Verify duplicate Help), J8 (expired verify/reset) | U2 prototype copy |
| Individual onboarding | 2 | 2 | 0 | — |
| Usage and billing | 9 | 8 | 1: J1 (shortfall) | — |
| Storage | 5 | 1 | 4: J2 (90/100/gen/upload) | — |
| Personal dashboard | 10 | 4 | 6: J3 (save-failed), J4 (loading h1), J5/J9 (topbar/primary); J9 first/empty-after | — |
| Session and return | 2 | 2 | 0 | — |
| Account and profile | 14 | 13 | 1: J7 (notifications internal note) | U2 closed copy |
| Closure and retention | 10 | 10 | 0 | U2/U5 |
| Help and support | 29 | 11 | 18: J5/J8 help single-primary and expired resend (post layer) | U2/U3 |
| **Total** | **94** | **60** | **34 states corrected (J1–J9)** | **U1–U5** |

Counts reflect the per-state disposition recorded in P-I.7.md; shell-level fixes (J5/J9) may also apply to states counted as pass. J1–J9 are implemented across 34 individually corrected states; no state was removed.

## Findings classified by severity

| ID | Severity | Finding | Disposition |
|---|---:|---|---|
| J1 | 3 | `shortfall` contradicted itself: 72% remaining / 28% used while claiming request exceeded credits | Implemented in P-I.7 |
| J2 | 3 | Storage-block states showed 94/100 MB (6 MB available) while blocking for space; identical upload/generation copy; Manage datasets secondary in blocking modals/≥90% cards | Implemented in P-I.7 |
| J3 | 2 | `save-failed` made new-configuration primary while editor recovery was secondary; duplicate alert copy | Implemented in P-I.7 |
| J4 | 2 | `inventory-loading` rendered two page `<h1>` headings | Implemented in P-I.7 |
| J5 | 2 | Competing/missing primaries across dashboard topbar, Usage/Inventory error, Help root/error/topic/receipt/closed/unavailable/forms | Implemented in P-I.7 |
| J8 | 2 | Expired verification/reset left disabled example action styled primary with misleading "use illustrative link" copy; recovery action secondary | Implemented in P-I.7 |
| J6 | 1 | Welcome/Verify repeated footer Help link duplicating persistent topbar Help | Implemented in P-I.7 |
| J7 | 1 | Notifications rendered internal design-decision note; `#states` said "WF-037 · 94 desktop examples" | Implemented in P-I.7 |
| J9 | 1 | Dashboard topbar New Configuration duplicated hero create action in first/empty-after and duplicated Start new on save-failed | Implemented in P-I.7 |
| U1 | 2 | Steps-to-value >3 before first generated value (approved auth/onboarding + external Workbench) | Open product/flow decision; escalate to CEO/Product |
| U2 | 1 | Prototype-only scaffolding copy in shared modules/access screens/demo controls | Accepted in prototype; production copy/security pass deferred |
| U3 | — | Notification entry placement undecided | Open product decision; internal note removed but placement not invented |
| U4 | 1 | Unknown hash routes fall back to Welcome; no dedicated 404 | Documented prototype behavior; production site decision |
| U5 | — | `closure-review` base-route product decision carried by V9-11 | Unchanged deferred register item |

Severity totals: **4 catastrophic: 0**; **3 major: 2 (J1, J2), 0 open**; **2 material: 4 implemented (J3, J4, J5, J8) plus 1 open product decision (U1)**; **1 minor: 3 implemented (J6, J7, J9) plus open/deferred U2/U4 and informational U5**; **0: remaining assessed behavior**.

## A.4 Quick Diagnostic (7 rows)

| # | Question | Result | Evidence |
|---:|---|---|---|
| 1 | One Thing stateable in one sentence? | Pass | Stated below and used for every row. |
| 2 | New user reaches core value in ≤3 steps? | Fail | Welcome → account type → registration → verification → skippable onboarding → dashboard New Configuration opens external WF-035; first dataset completes there (U1). |
| 3 | Reviewer experienced cold as customer? | Fail | Source audit + headless surrogate only; no real browser/device cold pass (V9). |
| 4 | Working demo on real device? | Fail | jsdom with dialog polyfill is surrogate; no device demo/derby (V9). |
| 5 | Anything removed this cycle? | Pass | Duplicate Help links, duplicate h1, duplicate recovery copy/topbar create, internal note, competing primary emphasis removed. |
| 6 | Error/empty/edge states match hero quality? | Pass (source-level) | All 94 assessed; J1–J9 corrected; headless scan 94/94 render, one h1 each, 0 errors, ≤1 primary per app/sheet. Rendered match V9. |
| 7 | Team would proudly use daily and sign? | Fail | No rendered design seen/signed; prototype scaffolding and U1/U2 open. Cannot claim daily-use confidence. |

Score mapping: 3/7 pass → **4/10** → `≤4 = NOT DONE (back to demos)`. Provisional source-level verdict only.

## Provisional verdict, rationale, One Thing and promise

- **Verdict:** **NOT DONE (4/10)** — binary provisional; rendered/device acceptance open.
- **The One Thing:** Let an individual account holder move through every personal account state — first visit, dashboard, usage and storage, profile, closure and support — with one obvious next action and no misleading status.
- **Keeps its promise?** No (provisional). The in-scope source defects that broke focus and state honesty are corrected and all 94 states render in the headless surrogate without script errors and with one `<h1>`; however no browser/device cold run, rendered accessibility check or visual sign-off occurred, and a new user still needs more than three transitions to first generated value (U1).
- **Steps to value:** 6 transitions before external Workbench review/generation: Welcome Get Started → account type Individual → registration submit → illustrative email verification → optional onboarding Continue/Skip → dashboard New Configuration opens WF-035. First generated dataset occurs in external Workbench/Generation workflows.
- **Rationale:** Source-level findings J1–J9 are resolved without changing approved flow, permissions, shared modules or historical artifacts. Remaining Fail rows are evidence/product-flow gaps outside authorized A.4 changes, not unresolved in-scope source defects.

## Cut list (implemented)

1. Duplicate footer Help links on Welcome and Verify (topbar guest Help remains the single generic exit).
2. Duplicate `<h1>Personal dashboard</h1>` in inventory loading.
3. Duplicate save-failed alert sentence and duplicate create/recovery emphasis; topbar create suppressed where hero owns create/recovery.
4. Internal notification design note removed from rendered notifications surface (decision content preserved in records only; placement itself undecided).
5. Competing primary treatment on dashboard topbar and shared Help `Get support`; internal `WF-037 desktop examples` wording replaced by `P-I.7 state examples`.

No registered state, route, approved capability, permission rule or scenario was removed.

## Fix list (ranked)

1. **J1 (severity 3) — implemented:** `balance()` maps shortfall to 5% remaining (95% used); meter, tone, text and modal agree.
2. **J2 (severity 3) — implemented:** generation/upload scenarios map to 99/100 MB (1 MB available); upload vs generation modal copy; Manage datasets primary in blocking modals and on ≥90% Usage cards; 80% stays secondary.
3. **J5 (severity 2) — implemented:** single-primary hierarchy via outline topbar create, primary Retry on Usage/Inventory errors and an A.4 post-processing layer for Help (demote generic Support primary; context primaries for search/retry/topic return/receipt return/closed/thread-denied/resend/form submits).
4. **J8 (severity 2) — implemented:** expired verify copy says example link expired; Resend/Request fresh link becomes primary and disabled example link becomes secondary/disabled; base states unchanged.
5. **J3 (severity 2) — implemented:** save-failed panel alert once, primary Return to editor, secondary Start a new configuration.
6. **J4 (severity 2) — implemented:** duplicate loading h1 removed.
7. **J9 (severity 1) — implemented:** topbar `#create037` hidden for firstTime/first/save-failed/empty-after; otherwise outline.
8. **J6 (severity 1) — implemented:** footer Help links and bindings removed on Welcome/Verify.
9. **J7 (severity 1) — implemented:** notification note removed via MutationObserver/refresh wrapper; `#states` copy updated.
10. **U1 (severity 2) — open:** reduce steps-to-value direction (provider-first or deferred verification/onboarding after first draft) requires Product/CEO approval; not implemented.
11. **U2/U3/U4 (severity 1/decision) — open/deferred:** production copy pass for prototype scaffolding, notification entry placement, 404 route policy.
12. **V9 — deferred:** real browser/rendered/accessibility/device walkthrough, screenshots, demo derby, comprehensive regression and final acceptance.

## Back-of-the-fence findings

- **Shared-module prototype disclaimers (U2):** "This is a wireframe outcome. No actual account was closed." (`#closed`), "The date is an illustrative fixture." (retention emails), and access-screen "Verification wireframe"/"Use the illustrative link action"/example-link scaffolding remain visible. They are honest simulation disclosures in this backend-less prototype but fail production copy standards; shared modules are read-only in A.4 and removing them would misrepresent simulation. Required in production pass.
- **Demo-only controls:** Demo credentials/Fill demo, example verification/reset/verified links, simulated retrieval/clipboard, placeholder external Workbench/Generation destinations. Production requires real auth/email/backend and security review (CISO/CTO).
- **Notification placement (U3):** note removed from customer view, but placement decision not made; do not infer approval from removal.
- **Unknown route fallback (U4):** falls back to Welcome; no 404 experience in this prototype.
- **Layering seam:** A.4 Help/notification corrections depend on read-only module markup/CSS classes/`data-help` selectors; any shared-module change requires rerunning `validate-038.js` and `test_a4_focus.js`.
- **External destinations:** WF-035/036/038/034 links preserved; not edited or browser-verified in Part 1.

## Implemented changes and source references (`03_design/prototypes/P-I.7.html`)

| Change | Source location |
|---|---|
| Version/title strings P-I.7 | lines 6, 227, 263, 1488 |
| J1 shortfall 5% | line 332 (`balance()`) |
| J2 storage 99 MB, modal copy, `managePrimary` | lines 416–490 (usage/storage/modal branch) |
| J9 `creating` suppression of topbar create | lines 516–521 |
| J4/J3 loading h1, save-failed panel | lines 526–546 |
| J8 verify expired copy/affordance toggles | line 974 |
| J8 reset-verify expired toggles | line 1130 |
| J6 removed footer Help links/bindings | welcome/verify render functions (source token check: no `id="a-help"`) |
| J7 states copy | line 263 |
| J5/J7 A.4 post-processing layer | lines 1700–1727 (wraps `refresh`, MutationObserver on `#app`; removes internal notification note; demotes shared Help support primary and sets contextual primaries) |

Detailed source references and per-state evidence are in `03_design/prototypes/P-I.7.md`.

### Removed or simplified elements

- Footer Help elements and `nav('a-help','help')` binding on Welcome and Verify.
- Duplicate loading `<h1>` in `inventory-loading`.
- Duplicate save-failed copy and duplicate topbar create on create-first/save-recovery states.
- Internal "Notification entry placement remains a design decision…" text from rendered notifications.
- `WF-037` internal label and unverified "desktop" claim on `#states`.
- Competing `.primary` classes where a single task focus exists (topbar create, shared Help Contact support, disabled expired example links).

### Preserved functionality

- All **94 examples**, **9 registration groups**, **41 routes**, scenario semantics and review links.
- A.1: grouped Personal/Support account popover, `state.helpReturn`, storage-limit recovery, credit-summary popover, Help destinations.
- A.2: skip link to `#app` with focus and no hash change, native `<dialog>` with `showModal`, title label and `#sheet-close` focus, Home/Personal breadcrumb, `aria-current="page"`, `#states` search/no-results, visible focus, popovers.
- A.3: password checklist/live rule status and specific messages, provider/account-type draft retention and email/password escape, Enter submit bindings, error association/clearing, review modal Continue to review, industry picker keyboard/duplicate/error fixes, Help submit guard/clipboard fallback/focus retention, account/closure error recovery, notifications Mark-all state.
- Shared assets and historical P-I.6/P-O.6 artifacts unchanged; external workflow destinations unchanged. No P-O.7 created.

## Unresolved decisions

- **U1:** approve/experiment with shorter steps-to-value; requires CEO/Product decision before flow changes.
- **U2:** production copy pass and removal/replacement of demo/illustrative scaffolding; requires Product + CISO/CTO review for auth/security surfaces.
- **U3:** decide notification entry placement.
- **U4:** define production unknown-route/404 policy.
- **U5:** `closure-review` base-route product question remains with V9-11.
- **Verdict ownership:** CEO/decider owns final A.4 verdict; independent Part 1 review required before acceptance.

## Validation results and limitations

**Portable harness:** `03_design/validation/validate-038.js` (Node built-ins only; no npm dependencies). Run from anywhere: `node 03_design/validation/validate-038.js`. Checks: existence; static HTML tag balance; 7 inline script blocks parse via `vm.Script`; 2 external scripts parse; local stylesheet/script references exist; 9 groups/94 examples/41 routes/no duplicate keys; P-I.7 markers/no stale P-I.6; no P-O.7; 29 preserved A.1–A.3 tokens; 20 A.4 correction tokens; old reset copy absent; duplicate loading h1 absent; no `a-help`; 19 wiring tokens; static shell IDs unique/required present; required A.4 headings in P-I.7.md; git diff clean for 9 protected historical/shared files with SHA-256 hashes printed.

**Observed portable result:** `SUMMARY: 23 passed, 0 failed` (see `03_design/validation/038-results.md` for captured output).

**Supplementary headless jsdom checks** (jsdom 29.1.1 temporary at `/tmp/domtest`; not committed; dialog methods polyfilled; surrogate only):

- `matrix2.js` on P-I.7 `#states`: 94 review links, rendered 94/94, failures 0.
- `test_a4_focus.js`: **55/55** assertions pass (J1–J9 focused states, single primary, notification note removal through rerender, states copy).
- 94-state scan: 94/94 render; 0 jsdom errors; every state has exactly one `<h1>`; at most one `.primary` in app or open sheet; 20/94 states intentionally have no primary (read-only/status/equal-choice/constraint surfaces: Usage base, Billing, usage-loading, credits-low, credits-last, credits-empty, free, storage-80, inventory-loading, account-type, account, notifications base/empty/loading/revoked/active, closure-active, closure-review/empty/unknown). Help-topic, closed request, thread-denied, receipt and expired verification have contextual primaries via the A.4 layer.

**Limitations:**

- No real browser, rendered screenshot, computed layout/contrast/typography, accessibility-tree, keyboard-only traversal, target-device demo derby or formal usability score. Source validation is **not** rendered or usability acceptance.
- jsdom lacks native dialog behavior; polyfill validates content/classes, not native focus/backdrop/Escape. `matrix2.js`/`test_a4_focus.js` require temporary jsdom and are supplementary; portable harness has no dependencies.
- Shared modules read-only; A.4 layer selectors may require revalidation if shared modules change.
- External WF-035/036/038/034 destinations not edited or browser-tested.
- Session 038 remains open; Part 2 (P-O.7), cross-prototype reconciliation, V9 testing and closeout not started.

## Deferred testing (V9)

V9-01 through V9-15 remain open and untouched. Deferred: browser-rendered inspection of all 94 states, screenshots and visual hierarchy review (including A.5 Refactoring UI), accessibility-tree and keyboard traversal, cold target-device demo derby, realistic-scale data, contrast/typography verification, comprehensive regression suite, independent final QA, final CEO acceptance of verdict. No V9 item was implemented or verified here.

## Delegation and review disclosure

Direct CoS execution only. No subagents, executive/worker agents, parallel workers, model changes or paid tools/services were used. No independent review or simulated approval occurred. The CoS authored findings, edits and this record; independent review is required before Part 1 acceptance. Authority/escalation: no spending, no consequential product-flow change; U1–U4 are escalated as open decisions requiring CEO authorization. Assigned model/effort telemetry: not observable in this session; no fabricated usage data.

## Attribution and next step

- **Task:** Stage 03 / Session 038 Part 1 / Task A.4 — individual account prototype.
- **Artifacts:** `03_design/prototypes/P-I.7.html`, `03_design/prototypes/P-I.7.md`, `03_design/038-part1-a4-audit.md`, `03_design/validation/validate-038.js`, `03_design/validation/test_a4_focus.js`, `03_design/validation/038-results.md`.
- **Status:** Part 1 source implementation + source validation complete; provisional NOT DONE (4/10); awaiting independent review. Stop after Part 1; do not start Part 2/P-O.7 until directed.
