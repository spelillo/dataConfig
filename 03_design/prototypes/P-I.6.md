# P-I.6 · Design of Everyday Things audit and implementation

**Session 037 · Part 1 of 3 · Stage 03 — Design / Prototypes · Task A.3**
**Design of Everyday Things audit of P-I.5 and corrected P-I.6 prototype**

## Summary

Task A.3 applies `design-everyday-things` to every incoming-user screen, interaction, shared component and edge state exposed by `P-I.5.html`. The audit covers discoverability, affordances, signifiers, mapping, constraints, feedback, conceptual models, error prevention and recovery, and the gulfs of execution and evaluation.

The working baseline was `03_design/prototypes/P-I.5.html` (Session 036). `P-I.6.html` was created from that baseline and all corrections are inline in `P-I.6.html`; no shared CSS or JavaScript module was modified, and `P-I.5.html` was not overwritten. Session 036 A.1 and A.2 improvements are preserved.

The prototype registers **94 selectable state examples** across **9 registration groups** and **41 routes**, plus the `#states` review page and persistent shell. All 94 states are assessed individually below. Corrections were implemented in source for every identified severity-3 and severity-2 finding; no severity-3 or severity-4 finding remains open. Browser rendering, rendered accessibility-tree checks, screenshots, formal usability scoring, comprehensive regression testing and CEO acceptance are deferred to V9.

No delegation or independent subagent review was used for this task; all findings and edits are self-authored and remain subject to the required independent review before acceptance.

## Method and severity scale

- **Source:** `03_design/prototypes/P-I.5.html`; `03_design/prototypes/P-I.6.html` (deliverable); linked modules `03_design/wireframes/WF-037-account.js` and `03_design/wireframes/WF-037-help.js` (read-only dependencies).
- **Criteria:** `SKILLS/design-everyday-things/SKILL.md` and `03_design/wireframes/wireframeReview.md` Task A.3 (discoverability, affordances, signifiers, mapping, constraints, feedback, conceptual model, errors, both gulfs, error-message checklist).
- **Method:** source inspection of every route, scenario and render branch; walk through screen goals, controls, state transitions, validation, focus behavior, error clearing and return paths. Findings applied the DOET quick diagnostic (discoverability, evaluation, error recovery, mapping, constraints).
- **Severity scale:** 0 = not a problem; 1 = cosmetic/minor friction; 2 = material usability or accessibility friction; 3 = major task friction or misleading state; 4 = catastrophic/blocking failure.
- **Acceptance applied:** implement severity-3 and severity-4 corrections and material severity-2 corrections directly in source; preserve A.1/A.2 fixes and approved functionality.
- **Honesty boundary:** validation below is source-level only (HTML parser, JavaScript syntax, dependency and registration checks). No browser rendering, interaction testing, accessibility-tree verification or scoring was performed in this task.

## Scope and inventory

### Registered state examples (94)

| Group | Count | Page routes / scenarios |
|---|---:|---|
| Access and registration | 13 | `#welcome`, `#account-type`, `#register` (base, `provider-missing`, `register-error`), `#verify` (base, `verify-expired`), `#login` (base, `login-error`), `#reset`, `#reset-verify` (base, `reset-expired`), `#reset-password` |
| Individual onboarding | 2 | `#onboarding` (base, `onboarding-custom`) |
| Usage and billing | 9 | `#usage` (base, `usage-loading`, `usage-error`, `credits-low`, `credits-last`, `credits-empty`, `shortfall`, `free`), `#billing` |
| Storage | 5 | `#usage` (`storage-80`, `storage-90`, `storage-100`, `storage-generate`, `storage-upload`) |
| Personal dashboard | 10 | `#dashboard` (base, `first`, `first-save`, `save-failed`, `recent`, `clarify`, `stopped`, `empty-after`, `inventory-loading`, `inventory-error`) |
| Session and return | 2 | `#expired`, `#active-run` |
| Account and profile | 14 | `#account`, `#profile` (base, `profile-error`, `profile-denied`), `#notification-preferences` (base, `preferences-error`), `#notifications` (base, `notifications-empty`, `notifications-loading`, `notifications-error`, `notifications-revoked`, `notifications-active`), `#logout` (base, `logout-active`) |
| Closure and retention | 10 | `#closure`, `#closure` (`closure-identity-error`), `#closure-active` (`closure-active`), `#closure-review` (base, `closure-empty`, `closure-unknown`), `#closed`, `#retention-warning`, `#retention-reminder`, `#retention-closed` |
| Help and support | 29 | `#help` (base, `guest-help`), `#help-search` (base, `search-empty`, `search-error`), `#help-topic`, `#help-recovery` (`guest-recovery`), `#help-recovery-verify` (`guest-verify`, `guest-verify-expired`), `#help-support`, `#help-review` (base, `review-example`, `send-failed`, `reference-revoked`), `#help-receipt` (base, `received`, `send-unknown`), `#help-reply-review` (base, `reply-failed`, `reply-update`, `reply-unknown`, `reply-example`), `#help-requests`, `#help-find` (`guest-find`), `#help-detail` (base, `thread-denied`, `resolved`, `closed`), `#help-reply`, `#help-feedback`, `#help-report` (base, `guest-report`) |

### Shell and review surfaces

- Persistent shell: skip link, rail navigation, collapse control, breadcrumb/topbar, credits meter and `credit-summary` popover, account menu popover, Help entry, context banners, toast feedback, native `<dialog>` modal sheet, sidebar collapse.
- Review page: `#states` (A.2 state search, grouped links to all 94 examples).
- Shared loaded modules remain unmodified: `WF-037-account.js` supplies the 24 account/closure states; `WF-037-help.js` supplies the 29 help states.

## Individual screen and state assessments

Findings listed as `0` pass at source inspection. Corrected findings reference correction IDs in the next section. Routes are hash targets on `P-I.6.html`; scenarios use `?scenario=...`.

### Access and registration

| # | State (route / scenario) | DOET assessment | Finding / status |
|---:|---|---|---|
| 1 | Welcome (`#welcome`) | Plain-language value heading; product cards label Configure, Generate and Reuse; primary Get Started, secondary Sign in and Help exits; no forced path. Affordances and model are clear. | 0 — pass |
| 2 | Choose account type (`#account-type`) | Two large labelled choices with icon, title, description and arrow signifier; Individual and Organization mapping is explicit; Sign in escape present. Organization routes to external WF-038.html (documented cross-prototype dependency). | 0 — pass; external link limitation documented |
| 3 | Email registration (`#register`) | Required labels, provider choices, Show/Hide password with pressed state, rule checklist and live count, field-specific errors, Enter submit, draft preserved when switching provider or account type. | 2–3 — corrected: C1, C2, C3, C4, C5 |
| 4 | Provider missing identity fields (`#register`, `provider-missing`) | External notice explains password is provider-managed; blank identity inputs signal missing details; user can now explicitly switch to email/password without being forced back to Microsoft. | 3 — corrected: C3, C5 (plus C4) |
| 5 | Registration recovery (`#register`, `register-error`) | Failure message says creation was not confirmed, tells user to re-enter password and retry, retains identity fields; password is cleared and marked invalid; error clears on next edit. | 2 — corrected: C2, C5 |
| 6 | Email verification (`#verify`) | Address is stated, 24-hour expiry explained, live status region present, Change email modal, Resend and illustrative link actions; resend re-renders and moves focus to main. | 2 — corrected: C6, C9 |
| 7 | Expired verification link (`#verify`, `verify-expired`) | Expiry named in status; illustrative link disabled prevents a slip; Resend supersedes the old link and restores the action; feedback toast and focus retention after re-render. | 2 — corrected: C9 |
| 8 | Sign in (`#login`) | Provider and email/password paths, demo credentials plus Fill demo affordance, Show/Hide password, Enter submits from both fields, field-specific validation and recovery links. | 2 — corrected: C4, C5 |
| 9 | Sign-in failure (`#login`, `login-error`) | Neutral failure copy avoids revealing which credential failed; reset and Get Started alternatives; password cleared, associated as invalid and cleared on edit. | 2 — corrected: C5 |
| 10 | Password recovery (`#reset`) | Account-existence-neutral copy, one required email field, Enter submits, Back to sign in, primary label now matches the reset-link model, invalid email associated with field. | 2 — corrected: C4, C5, C7 |
| 11 | Reset link (`#reset-verify`) | Explains same message is shown for every email; expiration notice; disabled example action until fresh link requested; resend gives toast and focuses main. | 2 — corrected: C9 |
| 12 | Expired reset link (`#reset-verify`, `reset-expired`) | Expired notice and disabled illustrative action; Request a fresh link is the clear recovery action and restores the enabled example link with focus retained. | 2 — corrected: C9 |
| 13 | Choose a new password (`#reset-password`) | Rules show true unmet state (`○`) with live met-count, Show/Hide, specific unmet-rule error, invalid association and clearing, Enter submits, Back to sign in added. | 3 — corrected: C1, C2, C4, C5, C7 |

### Individual onboarding

| # | State (route / scenario) | DOET assessment | Finding / status |
|---:|---|---|---|
| 14 | Optional industry context (`#onboarding`) | Skip for now and Continue are both visible; optional wording and privacy note. Picker trigger names selection, exposes expanded/haspopup/controls; Escape and outside click close; focus returns; duplicate options are disabled rather than accepted; row errors and guidance text explain consequences. | 2 — corrected: C8 |
| 15 | Custom and multiple industries (`#onboarding`, `onboarding-custom`) | Prefilled multi-industry example demonstrates equal weighting; Custom reveals labelled name input; blank custom and duplicate selections produce row-level messages; typing clears the custom error; add/remove/undo preserve values; guidance adapts to selection count. | 2 — corrected: C8 |

### Usage and billing

| # | State (route / scenario) | DOET assessment | Finding / status |
|---:|---|---|---|
| 16 | Usage (`#usage`) | Heading plus remaining credits, progress bar, percentage used and text status; storage uses the same model with MB available; lifetime activity labelled with units; billing and dataset management exits present. | 0 — pass |
| 17 | Billing (`#billing`) | States plan, no paid subscription or automatic charges, beta-credit expiry and free-allowance model; links to Usage and Help; no hidden cost or forced continuity. | 0 — pass |
| 18 | Loading (`#usage`, `usage-loading`) | Checking-credits message uses status role, page heading and Back remain available, and the simulated load resolves automatically; meter reports unavailable rather than a false value. | 0 — pass |
| 19 | Unavailable and retry (`#usage`, `usage-error`) | Alert says balance/storage could not be confirmed and saved work is still available; Retry and Manage datasets provided; Retry restores the base view and moves focus to main. | 2 — corrected: C9 |
| 20 | 20% remaining (`#usage`, `credits-low`) | Low-credit tone paired with text “Low credits”, 20% remaining, 80% used and progress bar; copy explains credits cover generation and downloads use none. | 0 — pass |
| 21 | Below 1% (`#usage`, `credits-last`) | Below-1% value, >99% used text and near-empty bar agree; low tone and copy explain downloads remain available. | 0 — pass |
| 22 | No credits left (`#usage`, `credits-empty`) | All credits used is shown in text and meter; copy states configurations can still be edited and datasets downloaded; no dead end. | 0 — pass |
| 23 | Request exceeds credits (`#usage`, `shortfall`) | Modal heading “More credits needed” states the request exceeds credits, saved configuration is acknowledged, Cancel and primary Adjust request are offered; the adjustment path is discoverable. | 0 — pass |
| 24 | Free allowance (`#usage`, `free`) | Free allowance titled with 5,000-row limit; beta-credit meter is replaced rather than showing a misleading percentage; Billing confirms no paid enrollment. | 0 — pass |

### Storage

| # | State (route / scenario) | DOET assessment | Finding / status |
|---:|---|---|---|
| 25 | 80% used (`#usage`, `storage-80`) | Storage 80 MB of 100 MB, bar, available MB and approaching-limit guidance agree; Manage datasets action is adjacent to the affected resource. | 0 — pass |
| 26 | 90% used (`#usage`, `storage-90`) | 90% value, high-tone status and “Storage nearly full” guidance aligned; recommends reviewing/removing files before a large request. | 0 — pass |
| 27 | Full storage (`#usage`, `storage-100`) | 100% full is explicit; copy gives ordered recovery (download needed files, delete unneeded datasets, return and check capacity); Manage datasets signifier present. | 0 — pass |
| 28 | Generation exceeds space (`#usage`, `storage-generate`) | Generation-paused modal uses alert copy explaining insufficient storage and the delete-datasets fix; Cancel and Manage datasets actions provided; outcome model is honest. | 0 — pass |
| 29 | Upload exceeds space (`#usage`, `storage-upload`) | Upload-paused modal states the storage shortage and same recovery action; Cancel preserves user control; no false success claim. | 0 — pass |

### Personal dashboard

| # | State (route / scenario) | DOET assessment | Finding / status |
|---:|---|---|---|
| 30 | Dashboard (`#dashboard`) | Greeting, metric cards with labels/units, primary task card with clear Continue Working action, Recent Configurations and Datasets tables with row actions, New Configuration entry in topbar. | 0 — pass |
| 31 | First visit (`#dashboard`, `first`) | First-name welcome, single primary Create your first configuration with arrow, secondary Personalize suggestions; zero-state model clear. | 0 — pass |
| 32 | First autosave (`#dashboard`, `first-save`) | First draft metrics (1 configuration) and primary Continue Working Resume match the saved-draft state; no misleading history rows. | 0 — pass |
| 33 | Save failed (`#dashboard`, `save-failed`) | Persistent alert states the first draft has not been saved and links Return to editor; alternate creation action remains but recovery is explicitly named. | 0 — pass |
| 34 | Recent work and versions (`#dashboard`, `recent`) | Multiple rows show version history, Draft badge, Resume v3 and Review & Generate v2; review modal now gives both Return to dashboard and primary Continue to review. | 2 — corrected: C11 (for review modal action) |
| 35 | Run needs clarification (`#dashboard`, `clarify`) | Task card names “Generation needs your input”, Waiting for an answer and primary Answer question routed to clarification; blocker and next action map directly. | 0 — pass |
| 36 | Stopped generation (`#dashboard`, `stopped`) | Task card states generation stopped and no partial output was saved; View details is the sole next action; outcome feedback is honest. | 0 — pass |
| 37 | Empty after deletion (`#dashboard`, `empty-after`) | Heading states workspace is empty; copy distinguishes retained generation history from missing configurations/datasets; primary create path and history link provided. | 0 — pass |
| 38 | Loading inventory (`#dashboard`, `inventory-loading`) | Status role reports loading and auto-resolves; heading was absent, leaving the page and main landmark unlabelled during load; h1 added. | 2 — corrected: C10 |
| 39 | Inventory unavailable (`#dashboard`, `inventory-error`) | Alert explains saved items could not be loaded, offers Retry and Get help; Retry restores inventory and moves focus to main when content is replaced. | 2 — corrected: C9 |

### Session and return

| # | State (route / scenario) | DOET assessment | Finding / status |
|---:|---|---|---|
| 40 | Session expired (`#expired`) | Heading Sign in again explains why re-authentication is needed to check saved work; primary Sign in and Get help exits; guest shell context is consistent. | 0 — pass |
| 41 | Help during generation (`#active-run`) | Heading and state copy state generation is in progress; Get help and View generation progress; help shell adds persistent run notice with Return to progress and Cancel generation confirmation. | 0 — pass |

### Account and profile

| # | State (route / scenario) | DOET assessment | Finding / status |
|---:|---|---|---|
| 42 | Account (`#account`) | Grouped headings for profile, security, usage/billing and close account; labelled actions and back control; destructive close separated in danger panel; header reflects current sign-in method. | 0 — pass |
| 43 | Profile editing (`#profile`) | Required first/last labelled, read-only email, industry picker inherits C8 behavior, Save/Cancel, unsaved-change discard modal with Keep editing default. Validation error association and clearing added. | 2 — corrected: C8, C13 |
| 44 | Profile save error (`#profile`, `profile-error`) | Error states changes could not be confirmed and input is retained; retry works; missing-name errors associate invalid fields and error clears on input via A.3 layer. | 2 — corrected: C13 |
| 45 | Profile access loss (`#profile`, `profile-denied`) | Expired-session path redirects to sign-in with toast telling user to sign in to continue; no false claim that unsaved changes were saved. | 0 — pass |
| 46 | Notification preferences (`#notification-preferences`) | Each optional category is a labelled checkbox with explanatory text; required-message notice explains limits; Save/Cancel available. | 0 — pass |
| 47 | Preferences retry (`#notification-preferences`, `preferences-error`) | Error says preferences could not be saved and changes are retained for retry; checkboxes keep state; second save succeeds. | 0 — pass |
| 48 | Notifications (`#notifications`) | Filter select, unread styling plus text status, Open, Mark read/unread and Mark all actions. A.3 disables Mark all when no unread exist and restores focus after re-renders or navigation. | 2 — corrected: C14 |
| 49 | Notifications empty (`#notifications`, `notifications-empty`) | Empty heading explains authorized updates will appear; filter remains, Mark all is disabled via A.3, no broken action. | 0 — pass; C14 applies |
| 50 | Notifications loading (`#notifications`, `notifications-loading`) | Status panel announces loading notifications and resolves to the list after a short simulated delay; heading and filter context remain. | 0 — pass |
| 51 | Notifications error (`#notifications`, `notifications-error`) | Unavailable heading, explanatory copy and primary Retry; after retry, filter receives focus for keyboard continuity. | 2 — corrected: C14 |
| 52 | Revoked notification (`#notifications`, `notifications-revoked`) | Opening removed update reports it is no longer available and removes it; focus moves to filter when the item disappears. | 2 — corrected: C14 |
| 53 | Active run destination held (`#notifications`, `notifications-active`) | Opening a destination during an active run explains the destination can be opened after the run ends; run is preserved and constraint is communicated. | 0 — pass |
| 54 | Sign out (`#logout`) | Confirmation heading and copy explain Drafts/datasets remain after sign-in; Cancel receives initial focus and Sign out is clearly primary. | 0 — pass |
| 55 | Sign out during generation (`#logout`, `logout-active`) | Heading warns a generation is running; buttons renamed Keep running and Stop run and sign out; copy explains the run cannot resume and saved configuration remains. | 0 — pass |

### Closure and retention

| # | State (route / scenario) | DOET assessment | Finding / status |
|---:|---|---|---|
| 56 | Verify identity (`#closure`) | Explains signed-in verification requirement and illustrative nature; password input or provider note; Cancel/Verify identity; error association and clearing added via A.3. | 2 — corrected: C13 |
| 57 | Identity verification failure (`#closure`, `closure-identity-error`) | Error says identity could not be verified; A.3 clarifies that the password was cleared, marks the field invalid and removes invalid state on edit; retry remains available. | 2 — corrected: C13 |
| 58 | Active generation before closure (`#closure-active`, `closure-active`) | Heading “Stop or finish generation” explains the blocker; Keep running exit and danger Stop run; confirmation modal defaults focus to Keep running; no partial output promised. | 0 — pass |
| 59 | Review closure (`#closure-review`, `closure-review`) | Lists what will be deleted, states permanence and 30-day completion, requires exact DELETE entry before enabling confirmation; A.3 supports Enter submission and invalid/error association. | 2 — corrected: C13 |
| 60 | Empty account closure (`#closure-review`, `closure-empty`) | Deletion list correctly omits personal data while retaining account/closure consequences; same DELETE constraint and irreversible warning remain. | 0 — pass |
| 61 | Unknown closure outcome (`#closure-review`, `closure-unknown`) | Alert says closure could not be confirmed and disables input/confirm to prevent duplicate action; Check status appears; A.3 associates error, focuses check/input and clears error when editing. | 2 — corrected: C13 |
| 62 | Confirmed closure (`#closed`) | Closure heading, access-ended copy, 30-day deletion explanation and single Return to dataConfig action; prototype disclaimer present; no misleading sign-in state. | 0 — pass |
| 63 | Day 60 warning email (`#retention-warning`) | Email-style metadata, heading permanent deletion, explicit date, 30 days remain, Sign in primary resets inactivity, required-message note explains why preferences do not suppress it. | 0 — pass |
| 64 | Day 83 reminder email (`#retention-reminder`) | Same model with seven days remain; deletion date explicit and Sign in action remains the obvious recovery path. | 0 — pass |
| 65 | Day 90 retention outcome (`#retention-closed`) | States access ended, day-90 deletion, no recovery or grace period, Get Started next step; honest final state. | 0 — pass |

### Help and support

| # | State (route / scenario) | DOET assessment | Finding / status |
|---:|---|---|---|
| 66 | Help (`#help`) | Labelled search field, Browse help topics buttons, Contact us panel separating support, feedback, security/privacy and request lookup; clear affordances and destinations. | 0 — pass |
| 67 | Search results (`#help-search`) | Query remains visible in search field, matching count notice and topic buttons appear; Search can be repeated; feedback maps directly to query. | 0 — pass |
| 68 | No results (`#help-search`, `search-empty`) | Notice suggests shorter search or browsing topics below; browse list stays available; no dead end. | 0 — pass |
| 69 | Search unavailable (`#help-search`, `search-error`) | Notice says help could not be loaded and offers Retry; Retry re-renders and moves focus to heading; search form remains available. | 2 — corrected: C12 |
| 70 | Help topic (`#help-topic`) | Topic heading, actionable guidance and Return to task / Back to Help actions; context mapping clear. | 0 — pass |
| 71 | Signed-out Help (`#help`, `guest-help`) | Guest context shown in breadcrumb; lookup action becomes Find your request; support/feedback routing respects sign-in; security and request options remain clear. | 0 — pass |
| 72 | Account access (`#help-recovery`, `guest-recovery`) | Explains reachable reply-address requirement and single-use expiring link; required email validated with association/clearing via A.3; contact alternatives remain. | 2 — corrected: C12 |
| 73 | Verify reply address (`#help-recovery-verify`, `guest-verify`) | Clear check-email step; Resend, Change address and Preview verified link actions; resend toast and focus to heading; no password or sensitive detail requested. | 2 — corrected: C9, C12 |
| 74 | Expired verification (`#help-recovery-verify`, `guest-verify-expired`) | Expired notice names expiry; Preview link is withheld until fresh link requested; Resend or Change address recovery; resend re-renders with focus to heading. | 2 — corrected: C9 |
| 75 | Describe issue (`#help-support`) | Step 1 of 2 heading, verified reply email read-only, category, required subject/description, privacy warning, Review request action; A.3 adds required-field association and error clearing. | 2 — corrected: C12 |
| 76 | Review request (`#help-review`, `review-example`) | Step 2 of 2, recipient/reply address and entered fields recapped, Edit/Cancel/Send request; Cancel opens discard confirmation when draft exists; review prevents slips. | 0 — pass |
| 77 | Request received (`#help-receipt`, `received`) | Success heading and destination, reference number, timestamp, Copy reference, View request where permitted, Return to task and Back to Help; copy fallback toast added. | 1 — corrected: C12 |
| 78 | Unknown submission status (`#help-receipt`, `send-unknown`) | “We couldn’t confirm receipt” avoids false success; Check receipt is the recovery action; guest support route redirects to lookup; focus moves to heading after re-render. | 2 — corrected: C9 |
| 79 | Request rejected (`#help-review`, `send-failed`) | Send reports request not sent via toast and keeps draft/review intact for retry; no false confirmation and no data loss. | 0 — pass |
| 80 | Related item removed (`#help-review`, `reference-revoked`) | Access-changed notice explains related item removed, updates the review to None and requires re-review before sending; entered text preserved. | 0 — pass |
| 81 | Request unavailable (`#help-detail`, `thread-denied`) | Heading says request unavailable; copy tells user to check reference or use original verified account; contact destinations remain; no data leakage. | 0 — pass |
| 82 | Reply failed (`#help-reply-review`, `reply-failed`) | First send reports reply not sent and says message is saved here; review remains with text intact for retry. | 0 — pass |
| 83 | Update during review (`#help-reply-review`, `reply-update`) | Notice announces new Customer Success reply asking to confirm latest ZIP link; review state and reply are preserved, requiring deliberate resend. | 0 — pass |
| 84 | Check reply status (`#help-reply-review`, `reply-unknown`) | First send changes action to Check status and explains delivery is uncertain; second action resolves status; reply text preserved; no silent false success. | 0 — pass |
| 85 | My support requests (`#help-requests`) | Status filter labelled, request summary shows status and Unread, View request action; empty filter result offers Clear filter; A.3 restores focus to filter after re-render. | 2 — corrected: C9 |
| 86 | Find your request (`#help-find`, `guest-find`) | Reference and reply email labelled required; expiring-link notice; guest scope explained; A.3 validates required fields with association/clearing. | 2 — corrected: C12 |
| 87 | Request details (`#help-detail`) | Request heading, status/last update, threaded messages, Reply/Confirm resolution/Back actions by status; resolution re-renders and moves focus to heading. | 2 — corrected: C9 |
| 88 | Resolved request (`#help-detail`, `resolved`) | Status Resolved, Customer Success suggestion explains the resolution, Still need help and Confirm resolution choices; no automatic closure. | 0 — pass |
| 89 | Closed request (`#help-detail`, `closed`) | Status Closed and Start a new request action make the end state explicit; Back stop remains; closed thread cannot be mistaken for open. | 0 — pass |
| 90 | Reply (`#help-reply`) | Required reply area with guidance and privacy warning, Review reply submit action; A.3 catches whitespace-only required input and clears error/invalid state on edit. | 2 — corrected: C12 |
| 91 | Review reply (`#help-reply-review`, `reply-example`) | Reply text displayed for review; Edit returns to reply, Cancel returns to request details, Send reply is primary; review-before-send model clear. | 0 — pass |
| 92 | Feedback (`#help-feedback`) | Category, optional subject, required message, labelled consent checkbox and Customer Success contact explanation; Review feedback action; no forced response expectation. | 0 — pass |
| 93 | Security or privacy report (`#help-report`) | Explicit restricted-intake destination and warning not to include records/passwords/links; issue type, required short description, optional fields; clear and safe constraints. | 2 — corrected: C12 |
| 94 | Signed-out security report (`#help-report`, `guest-report`) | Guest can report without sign-in; optional reply email and session-only receipt note set expectations; contact options remain available. | 0 — pass |

## Shell-level assessments

| Surface | DOET assessment | Status |
|---|---|---|
| Skip link | Standard anchor to `#app` with `event.preventDefault()` and programmatic focus on main; bypasses rail navigation without losing route/state. | Pass (A.2 preserved) |
| Rail navigation | Text labels accompany icons; active link uses `aria-current` and visible styling; collapse control exposes `aria-expanded` and updates accessible label; Help is a labelled button. | Pass (A.1/A.2 preserved) |
| Breadcrumb and topbar | Visitor/guest crumb shows Home; signed-in crumb shows Personal; current page marked `aria-current`; account trigger label carries full name; guest Help and account menu remain distinct. | Pass (A.2 preserved) |
| Credits meter and popover | Meter has accessible label with balance/status; low/zero/unknown/free variants change text as well as tone; popover repeats balance and links to Usage; native popover light dismiss. | Pass (A.1/A.2 preserved) |
| Account menu popover | Grouped Personal and Support destinations with group labels; destination buttons are native controls with current-page marking; native popover behavior closes on navigation refresh. | Pass (A.1/A.2 preserved) |
| Modal sheet | Native `<dialog>` labelled by title; focus moves to close button on open rather than a non-interactive container; Escape/native close returns focus; review modal adds a primary Continue to review action (C11). | Pass; C11 corrected |
| Toast feedback | Live status region (`role="status"`, polite, atomic) announces confirmations and failures; auto-hides after 8 seconds and is reused consistently. | Pass |
| States review page (`#states`) | A.2 state search has a visible associated label, live match count and no-results copy; all 94 examples are grouped links with scenario parameters; search does not alter prototype state. | Pass (A.2 preserved) |
| Runtime help-run notice | When a run is active on help pages, persistent notice names the run, links Return to progress and offers Cancel generation with confirmation modal. | Pass |
| Inline refresh actions | Dashboard inventory Retry and Usage Retry replace main content; A.3 moves focus to main after inline refresh so keyboard users are not dropped on removed controls (C9). | Corrected |

## Findings and implemented corrections

| ID | Finding (DOET concept) | Severity | Implementation in `P-I.6.html` |
|---|---|---:|---|
| C1 | Password rule checklist showed green/check met styling before any typing, contradicting the actual unmet state; no live count announced (feedback, conceptual model, error prevention). | 3 | Initial `ruleMarkup()` shows `○` and no valid styling; rule descriptions and live status (`N of 5…` / `All 5…`) are associated via `aria-describedby` on both registration and reset-password fields. |
| C2 | Password failures used one generic message instead of naming unmet rules (error recovery, Gulf of Evaluation). | 2 | `unmetRules()` generates specific messages for registration and reset-password errors. |
| C3 | Switching sign-in provider or account type discarded entered identity fields; provider-missing state could not be left for email/password because the scenario override re-forced Microsoft (constraints, work preservation, Gulf of Execution). | 3 | Draft capture/read helpers preserve identity fields across provider and account-type changes; “Use email and password instead” escape added; `providerExplicit` stops the scenario override looping; focus and toast confirm the switch. |
| C4 | Enter did not consistently submit registration fields, login email, reset email, new password or verify change-email (affordance, efficiency). | 2 | Shared `bindEnter()` applied to registration, login email/password, reset email, reset-password; modal keydown handler submits change-email. |
| C5 | Inline errors were not associated with invalid fields, did not mark `aria-invalid`, and stale errors stayed visible while editing (error recovery, feedback). | 2 | `error()` marks invalid, appends error id to `aria-describedby`, focuses invalid field (unless initial load), clears prior invalid associations, and per-field input listener removes invalid state/error; global input cleanup remains in A.2 layer; A.3 layer extends clearing/association to loaded account/help forms. |
| C6 | Change-email modal lacked visible error styling/association, clearing on input, Enter submit and explicit focus return after save (error recovery, feedback). | 2 | Modal error is hidden initially, sets `aria-invalid`/`aria-describedby`, focuses field, clears on input, supports Enter; save updates pending/state/token, closes, re-renders verify and focuses main with toast. |
| C7 | Reset screen button said “Send verification link” while page title/actions described reset links; reset-password had no direct sign-in exit (mapping, consistency). | 2 | Primary reset action renamed “Send reset link”; “Back to sign in” added to reset-password. |
| C8 | Industry picker allowed selecting already-taken industries, lacked Escape/outside-click close and focus return, did not expose expanded/haspopup/controls consistently, and validation lacked per-row error association (constraints, error prevention, signifiers). | 2 | Duplicate options disabled with “Already selected”; row-level error nodes rendered with `role="alert"` and per-row messages; custom input clears its row error; Escape closes from trigger or popup with focus return; outside click closes and detaches listener; trigger exposes `aria-haspopup`, `aria-controls`, `aria-expanded`; ArrowDown skips disabled options; guidance text explains weighting and examples. |
| C9 | In-place re-renders after resend/retry/check/resolve/filter actions and inline Retry refresh dropped focus to the document; help/client error recovery lacked focus destination (Gulf of Evaluation, control). | 2 | Inline resend/save flows focus main; A.3 click/change layer moves focus to heading or relevant filter after help/notification re-renders and focuses main after inline `refresh()` actions. |
| C10 | Dashboard loading-inventory state rendered only a status paragraph with no page heading, leaving orientation and main-landmark labelling incomplete (orientation, signifier). | 2 | Added `<h1>Personal dashboard</h1>` above the loading status message. |
| C11 | Dashboard review-example modal said work was ready for review but offered only Return to dashboard; no primary continuation action (Gulf of Execution). | 2 | Added primary “Continue to review” link to the review destination alongside Return to dashboard. |
| C12 | Help forms relied on plain error text without invalid association/clearing; help re-render actions could lose focus; copy action failed silently when Clipboard API absent (error recovery, feedback). | 2 | A.3 capture-phase submit guard prevents missing/whitespace-only required submissions, marks invalid controls and associates `#help-error`, focuses first missing, and input clearing removes error/invalid; help action focus retention (C9); copy fallback toast when clipboard API unavailable. |
| C13 | Account closure/profile errors did not associate or clear on edit; identity failure cleared password without saying so; unknown closure error did not support edit recovery/Enter confirm and focus recovery (error recovery, prevention). | 2 | A.3 associates profile/verify/closure errors, clears them on input, clarifies password-cleared verify message, focuses and associates Check status, clears closure error when editing DELETE, and supports Enter to confirm closure. |
| C14 | Notifications Mark all remained enabled when no unread items existed; action re-renders lost focus and revoked/open-cycle actions lacked a stable focus destination (signifiers, feedback). | 2 | A.3 mutation sync disables Mark all when no unread items; focus is placed on the next toggle, filter or retry-recovered filter after notifications re-renders. |
| C15 | Deferred focus calls captured DOM elements before re-rendering, so focus targets could be stale or non-focusable after re-render (focus management). | 1 | Help read-message focus resolves against the current DOM inside the deferred callback (`data-read-msg` re-queried with fallback to notification filter). `P-I.6.html`. |
| C16 | Clipboard rejection or unavailable Clipboard API could report success without copying and offered no manual-copy recovery (clipboard failure recovery). | 1 | Help `copy` writes via `navigator.clipboard.writeText` with a `copyFallback()` rejection handler and manual-copy notice; success toast only on resolve. `P-I.6.html`; matching behavior in `P-O.6.html`. |

### Part 3C cross-prototype and independent-review reconciliation (Session 037)

**IR-I03 — Finding-count reconciliation.** Original A.3 baseline: 94 incoming state assessments (P-I.6) + 144 ongoing state assessments (P-O.6 Part 3C baseline) = 238. P-O.6 ongoing assessments were subsequently reconciled to 148 (107 inline + 41 module, including `restricted` and `download-denied` added under D-01), making the current combined assessment count 242 = 94 + 148. The provider-missing recovery finding (P-I.6 row 4, severity 3, corrected under C3/C5 plus C4) is a single distinct finding with identifier `provider-missing` and correction references C3, C5 (plus C4). It is counted once within the 94 incoming assessments and once only in the P-I.6 severity-3 total; it is not double-counted in P-O.6 or in any cross-prototype total. 94 incoming assessments remain unchanged; no P-I.6 count was changed without a documented reason.

**IR-O05 — Missing Review States.** `download-denied` and `restricted` are now exposed as Review States links in `P-O.6.html` (Sites section; Organization navigation section). `delete-unknown` was already exposed (`site-delete`, `site-delete-unknown`, O1/L1). `preview-eight` (`dataset-details`, `preview-eight`) and `preflight-blocked` (`run-review`, `preflight-blocked`) are also registered Review States links in `P-O.6.html`; `preflight-blocked` and `preview-eight` require V9 runtime confirmation of the preflight/eight-row-preview outcome.

**IR-O06 — External workflow navigation.** P-O.6 ↔ WF-038/WF-039 return links and scenario parameters (registration `WF-038.html?scenario=restricted-empty#restricted`, login `WF-038.html#login`, home-member `WF-038.html?scenario=home-member#home`, organization `WF-039.html?role=...#members`, transfer `WF-039.html#transfer`) were source-inspected for destination/return/state-parameter consistency; no historical wireframe or shared asset was modified. Organization registration/login, restricted workspace access, membership, ownership transfer, individual-to-organization transition, organization switching and return-path parameters preserve existing authorization rules. External workflow dependencies requiring V9 runtime verification are noted below.

**Cross-prototype consistency.** P-I.6 and P-O.6 preserve intentional differences (incoming individual vs returning organization user) and retain A.1/A.2 improvements (skip links, native dialog accessibility, breadcrumb navigation, current-page indicators). No new product requirements introduced; no A.4 design begun.

### Severity breakdown

| Severity | Findings addressed | Open after implementation |
|---:|---:|---:|
| 4 — catastrophic | 0 | 0 |
| 3 — major | 2 (C1, C3) | 0 |
| 2 — material | 12 (C2, C4, C5, C6, C7, C8, C9, C10, C11, C12, C13, C14) | 0 |
| 1 — minor | 2 standalone (C15, C16; copy fallback included within C12) | 0 |
| 0 — not a problem | All other assessed behaviors above | 0 |

All identified severity-3 and severity-2 findings were implemented directly in `P-I.6.html`. No severity-3+ issue is deferred without sign-off. One documented severity-2 cross-prototype dependency remains outside this task's scope: Organization registration links to external `WF-038.html`; the Individual prototype does not alter that module.

## Changes relative to V5

P-I.6 is derived from P-I.5. The only source deliverable changed is `P-I.6.html`; `P-I.5.html`, `P-I.2.css`, `WF-035.css`, `WF-037-account.js` and `WF-037-help.js` were not edited.

- Version labels and `<title>`/document titles updated from P-I.5 to P-I.6.
- A.3 access-state corrections: honest password-rule initial state and live status, specific unmet-rule messages, Enter submission, inline error association/clearing, provider/account-type draft preservation and explicit email/password escape, verify change-email recovery, reset terminology and back-to-sign-in exit.
- A.3 onboarding corrections: industry picker keyboard/outside-click behavior, focus return, disabled duplicate options, per-row error nodes, live custom-error clearing, guidance text and ARIA relationships.
- A.3 shell/dashboard corrections: loading h1, review modal primary Continue to review link, CSS for invalid fields, disabled industry options and non-italic rule markers.
- A.3 inline compatibility layer for loaded modules: submit guard and error clearing/association for help/account forms, focus retention after re-renders and inline refresh actions, notifications Mark all disabled state, closure error recovery and Enter confirmation.
- **Preserved A.1 improvements:** grouped account menu, contextual Help return, storage-limit recovery, and existing navigation/help copy.
- **Preserved A.2 corrections:** skip-link `href="#app"` routing without hash change, native dialog focus to `#sheet-close` without `tabindex` on `<dialog>`, visitor/guest Home versus signed-in Personal breadcrumb, state-search on `#states`, focus-visible styling and `aria-current` orientation/highlighting.
- **Not changed:** route permissions, scenario semantics (except fixing the provider-missing dead end), saved-draft/closure data rules, shared module registrations, and all other state fixtures.

## Source-level validation

Validation was run after the final source edit to `P-I.6.html`. These are tooling checks plus source inspection, not browser/runtime verification.

| Check | Result |
|---|---|
| HTML parse and tag balance (`html.parser`, custom strict stack) | 0 parser errors; no unclosed tags at EOF; 8 `<script>` elements (6 inline, 2 external) and 2 `<style>` elements |
| Inline script syntax (`new Function` per block) | 6/6 inline blocks parse OK |
| External script syntax (`node --check`) | `WF-037-account.js` OK; `WF-037-help.js` OK |
| Dependency existence | `WF-037-account.js`, `WF-037-help.js`, `WF-035.css`, `P-I.2.css` all exist from prototype-relative paths |
| Route/registration consistency | 9 `register()` groups, 94 state examples, 41 unique page routes; no duplicate page/scenario key detected; `#states` handled separately by `refresh()` |
| Version string check | 0 `P-I.5` references; 3 `P-I.6` references |
| Preserved A.2 token checks | skip-link anchor/`preventDefault` present; `<dialog id="sheet" aria-labelledby="sheet-title">` without tabindex; `#sheet-close` focus selector present; `guest ? 'Home' : 'Personal'` crumb logic present; `aria-current="page"` present |
| A.3 token checks | Password live status present; reset action reads “Send reset link” and old “Send verification link” absent; review modal “Continue to review” present; loading h1 present; industry `aria-controls` present |
| Referenced controls in added layer | Spot-checked IDs referenced by the A.3 inline layer against markup/module source; all resolved (`acct-*`, `help-*`, `ind-*`) |
| Static duplicate IDs | Literal duplicate strings `a-help`, `a-login`, `a-reset-error` occur in mutually exclusive screen templates (never rendered simultaneously); no simultaneous duplicate within one template identified by source inspection |

**Inference vs tooling:** route counts, registration keys, syntax, parser balance, token preservation and dependency existence are tooling-verified. Individual DOET assessments, severity ratings, accessibility behavior after script execution and focus-management behavior are source-inspection inferences only. Browser testing, rendered screenshot evidence, formal 0–10 scoring and accessibility-tree verification remain outstanding.

## Outstanding limitations, dependencies and deferred V9 work

- **Cross-prototype links:** Organization path routes to `WF-038.html`; dashboard/datasets actions route to `WF-035`/`WF-036`/`WF-034`. Those modules are outside this task and were not modified or browser-verified.
- **Shared-module layering:** `WF-037-account.js` and `WF-037-help.js` remain unmodified. A.3 account/help improvements are applied by an inline post-processing layer in `P-I.6.html`; future changes to those shared modules could require re-validation of selectors, IDs and event ordering.
- **Native validation:** Some required-empty form submissions are still handled by browser native constraint validation before a `submit` event fires; the custom `#help-error` guard covers cases where the event fires (including whitespace-only values and module-level checks). Rendered behavior needs V9 verification.
- **Simulated services:** Authentication, provider flows, email links, uploads/generation, notifications and account closure are illustrative simulations; no backend, real email, credential storage or payment occurs. State is session-local and reload fixtures are illustrative.
- **Prototype architecture:** Inline `onclick` handlers and app-level DOM replacement remain in the prototype; no CSP hardening or performance claim is made.
- **Documentation scope:** This artifact audits P-I.6 source; it does not modify or close Session 037, start A.4, create `P-O.6`, or alter `P-O.5`.

### Deferred to V9

- Browser and rendered interaction testing across all 94 examples and shell components.
- Screenshots/rendered evidence and accessibility-tree verification.
- Formal usability scoring and acceptance scoring for Task A.3.
- Comprehensive regression testing across linked workflows and shared modules.
- Any remediation from rendered testing and final CEO acceptance.
- Session 037 Part 2 independent review and Part 3 closeout.

## Attribution and status

- **Task:** Stage 03, Session 037 Part 1 of 3, Task A.3 — Design of Everyday Things audit and remediation.
- **Skill:** `SKILLS/design-everyday-things/SKILL.md` with `03_design/wireframes/wireframeReview.md` Task A.3 acceptance checklist.
- **Baseline:** `03_design/prototypes/P-I.5.html`.
- **Deliverables:** `03_design/prototypes/P-I.6.html` and `03_design/prototypes/P-I.6.md`.
- **Execution mode:** Direct CoS execution; no subagents, delegation, browser testing or fabricated independent review.
- **Status:** Part 1 source implementation complete; awaiting independent review before Part 2. Session 037 remains open.
