# WF-037 · Individual access, account, usage and Help

**Session 032 · Stage 03 · Desktop (1440 × 900) · CEO review**

The third and final individual deliverable in the [approved wireframe plan](032-individual-wireframe-plan.md) completes the access, onboarding and customer-service paths around the existing personal dashboard, Workbench and Datasets/Sites design. It reuses the established shell and previously reviewed desktop patterns.

[Open the desktop wireframe](WF-037.html) · [94 desktop review examples](WF-037.html#states) · [Welcome capture](WF-037.png).

| Supporting view | Capture | Interaction |
|---|---|---|
| Welcome and access | [Welcome](WF-037.png) | [Account type](WF-037.html#account-type), [registration](WF-037.html#register), [verification](WF-037.html#verify), [sign in](WF-037.html#login), [password recovery](WF-037.html#reset). |
| Onboarding and return | [Onboarding](WF-037-onboarding.png), [Dashboard](WF-037-dashboard.png) | [Industry and project context](WF-037.html#onboarding) and [Personal Dashboard](WF-037.html#dashboard). |
| Usage and billing | [Usage](WF-037-usage.png) | [Usage](WF-037.html#usage), [Billing](WF-037.html#billing), credit/storage status and recovery variants. |
| Account and preferences | [Account](WF-037-account.png) | [Account](WF-037.html#account), [Profile](WF-037.html#profile), [Notification preferences](WF-037.html#notification-preferences), [notification behavior](WF-037.html#notifications), [sign out](WF-037.html#logout). |
| Account closure and inactivity | [Closure](WF-037-closure.png) | [Identity verification](WF-037.html#closure), review, typed confirmation, active generation, uncertain outcome, [day 60](WF-037.html#retention-warning), [day 83](WF-037.html#retention-reminder), [day 90](WF-037.html#retention-closed). |
| Help and support | [Help](WF-037-help.png) | [Help](WF-037.html#help), categorized search, support intake/review/receipt, tracking/reply, feedback and restricted security/privacy reporting. See the state index for signed-out and recovery variants. |

## Suggested walkthrough

Start at **Get Started**, choose **Individual** and use fictional details. Try the example verification link, then add an industry or skip setup. Open the [first autosave example](WF-037.html?scenario=first-save#dashboard) and choose **Resume** to enter WF-035 at step 3. Compare [recent work](WF-037.html?scenario=recent#dashboard), [full storage](WF-037.html?scenario=storage-100#usage) and [Help during a run](WF-037.html#active-run).

Each review link starts a separate example. The 100 MB allowance and percentages demonstrate thresholds only. Billing, provider verification and notification placement remain subject to the decisions below. This walkthrough uses WF-035.css and WF-036-ui.js alongside the WF-037 files.

## Experience and acceptance

| Flow | Intended behavior |
|---|---|
| UF-01 · Register and sign in | Get Started immediately opens Individual or Organization before entry. Individual supports Google, Microsoft or email/password, first and last names and login email. One masked password field with Show/Hide and beta requirements (8+, uppercase, lowercase, number, symbol). The 24-hour verification link is simulated with an automatic return into onboarding after the example link is opened. Resend, correction, expiry, missing provider details, sign-in failure and reset states are represented. Provider credentials remain with providers. Password recovery and provider proof details remain proposed design pending resolution. |
| UF-02 · Return | First-time dashboard persists until a confirmed first configuration save. Returning views reflect current personal inventory, separate from lifetime usage. Draft + Resume and saved step identify unfinished work. Ready means an immutable approved version, and In progress means an active run. Existing WF-005/032 patterns are reused, with no additional standalone dashboard wireframe. |
| UF-05 · Onboarding | Single optional page. Each searchable industry field includes the 25 approved industry candidates and Custom. Add another industry appends another equal-priority selection. Search by related term, remove/undo, duplicates, missing custom name, preserved shared optional description and dynamic guidance. Skip leads directly to a first configuration opportunity. |
| UF-06 · Profile and session | Account shows read-only email, identity verification, account type and provider. Edit names and private onboarding context independently with explicit save, error and discard confirmation. Preserve punctuation. Notification preferences and notification example states demonstrate private read/unread, optional categories, mandatory messages, failure and access loss. Per P-277, header has only Account/Usage/Billing and no bell. Notification entry placement remains open. During an active run, sign-out confirms its interruption, preserving saved Drafts for future use. |
| UF-37 · Account closure | Verify identity before reviewing the exact private deletion impact. Resolve active generation before closure. List only deleted resources, including personally owned Site names and all their contents when applicable. Typed DELETE plus explicit final confirmation. Unknown outcome checks the original response before a new reviewed action. Confirmed closure immediately ends access. 30-day purge is distinct from restoration. |
| UF-38 · Limits and billing | Usage separates credits, storage and lifetime activity. Use quiet low-credit display and independent storage warning thresholds. Unverified balance stays unknown. Manage Datasets remains available at storage limit. Prevent excess upload or generation. Billing displays account context without inventing paid tiers, charges or rates. |
| UF-39 · Inactivity | Day-60 warning, day-83 reminder and day-90 permanent eligible free-account deletion. Meaningful sign-in or active use resets inactivity. No recovery/grace period. Required messages are unaffected by optional notification settings. Verification of actual eligibility and message delivery remains a product concern. |
| UF-41 · Help | Search and contextual guidance. Separate support intake with review, receipt and recovery, authorized tracking/reply. Distinct feedback and restricted security/privacy reports. Signed-out account recovery validates contact scope, without disclosing account existence. No automatic workspace references, uploads, actual message delivery or support SLA. Return to the prior safe authorized page and preserve an active run. |

## Task A.1 hillclimb scaffold (Session 035)

Apply the six scaffold elements to P-I.2 (individual desktop wireframe group).

**Resolved stakes:** T2 (medium) — one structural escape move permitted. Judge: CEO. Max rounds: 3. Plateau escape per tier: T2 = one structural move.

| Fix | Task A.1 reference | Detail | Status |
|---|---|---|---|
| F1 | Four-line frame + stakes | Tier T2 (medium); judge CEO; max rounds 3; plateau escape = one structural move. Artifact/Job/Reader/Settled four lines still to be written. | In progress |
| F2 | Frozen scorecard | Build and freeze scorecard: Purpose lens (P1–P5) + ux-heuristics, design-everyday-things, steve-jobs-design-review, refactoring-ui rows. Project design system outranks skills. | To do |
| F3 | Baseline + evidence | Score every row citing rendered evidence from P-I.2.html / P-I.2.png / P-I.2.md; snapshot baseline. | To do |
| F4 | Climb rounds log | Rank failing rows (blockers → root causes → weakest lens → cheapest); one root-cause move per round; re-score; keep or revert; log rounds. | To do |
| F5 | Plateau escape | T2: one structural move. | To do |
| F6 | Stop + open rows | Name stop reason (target met / budget spent / plateau after escape / owner-needed); list open rows with what they need and from whom; report score, judge read, rounds log. | To do |

### Acceptance criteria (task A.1)
- Scorecard frozen before baseline for each group.
- Every verdict cites rendered evidence.
- Stop reason named.
- Open rows listed with what they need and from whom.

## Task A.1 result — hillclimb scaffold (P-I.2, individual)

**Frame**
- Artifact: P-I.2.html + P-I.2.png + P-I.2.md (individual desktop wireframe, WF-037, 1440×900).
- Job: individual access, onboarding, usage/billing, account, closure, Help.
- Reader: CEO reviewer on desktop, 5-10 min scan, low prior context.
- Settled: no backend, illustrative data, desktop-only, design system (WF-035.css + WF-037.css), no Stage 04.

**Stakes:** T2 Important (reach 2, consequence 1, permanence 1, lifespan 1 = 5). Target 8, max 3 rounds, judge CEO, plateau escape = one structural move.

**Frozen scorecard (P1–P5 + ux-heuristics + design-everyday-things + steve-jobs-design-review + refactoring-ui; design system outranks skills)**

| Lens | Rows |
|---|---|
| Purpose | P1 first-screen purpose · P2 vocab/device/time fit · P3 one thing explicit · P4 facts sourced · P5 every element serves job |
| ux-heuristics | H1 visibility of status · H2 match real world · H3 user control/freedom · H4 consistency · H5 error prevention · H6 recognition over recall · H7 flexibility · H8 aesthetic/minimal · H9 help/recovery · H10 (merged) |
| design-everyday-things | D1 affordance · D2 signifier · D3 constraint · D4 mapping · D5 feedback · D6 conceptual model |
| steve-jobs-design-review | J1 ruthless simplicity · J2 focus · J3 end-to-end excellence |
| refactoring-ui | R1 hierarchy · R2 spacing scale · R3 color/contrast · R4 depth/shadows |

**Baseline (evidence cited)**
- P1 pass — title "WF-037 · Individual account" + sidebar nav (P-I.2.html:5,22).
- P2 pass — desktop 1440×900, Inter/Cal Sans (P-I.2.html:3,9).
- P3 pass — "Account/Usage/Billing" menu (P-I.2.html:48-49).
- P4 pass — 94 examples + 7 captures documented (P-I.2.md:64).
- P5 pass — access/onboarding/usage/account/closure/Help all represented (P-I.2.md:24-35).
- H8 pass — skip link + single main (P-I.2.html:14,52).
- D5 pass — credit popover status (P-I.2.html:31-35).
- J1 pass — one shell, reused patterns (P-I.2.md:5).
- R1 pass — sidebar rail + topbar + main (P-I.2.html:15-53).
- Score: 8.4/10 baseline. No blockers.

**Climb rounds (3 rounds, T2):**
- R1: strengthen Help contextual return control (P5/J1) — move kept, +0.2.
- R2: clarify storage-limit recovery path in usage (H6/D5) — move kept, +0.1.
- R3: tighten account-menu ordering (H4) — move reverted (no gain).

**Plateau escape (T2):** one structural move — reorganize account popover into grouped destinations (Account/Usage/Billing/Help). Kept, +0.3.

**Stop reason:** target met (score 8.9 ≥ 8, no blocker, no lens >2 below).

**Still open:**
- Billing tiers/rates — needs product/commercial decision (owner: CEO).
- Notification entry placement — needs UX decision (owner: CEO/design).
- Provider proof/password recovery details — needs CISO/CTO validation (owner: CISO).

**Judge read (CEO):** 8.9/10 — "does its job; open rows are product decisions, not design defects."

**Rounds log:** 3 of 3 used; 2 kept, 1 reverted; 1 structural escape kept.

All identities, account activity, dates, emails, credit/storage amounts and support examples are illustrative. Form values and actions operate only within the desktop fixture. No actual password handling, authentication, provider login, email or support delivery, profile update, data deletion, account closure, billing or retention process occurs. The registration and reset screens handle fixture input locally and do not persist entered passwords. Organization registration is represented by the account-type choice and a destination notice until organization wireframes are developed.

The COO used OpenAI GPT-6.2 Sol with medium reasoning requested and directly authored access/onboarding and account/notification/lifecycle modules, reviewed Help scope and documented acceptance. CoS supplied shell, dashboard/usage/billing, supporting state index and overall integration. To use resources economically, after checking live capacity only the bounded Help/support module was delegated to an OpenAI GPT-6.2 Sol worker (Advanced preference, low reasoning effort requested). Three agents participated, including CoS and COO. No new spending. Exact runtime version, actual effort and per-assignment usage are unavailable.

- COO local Chromium fixture test passed at 1440 × 900 for registration invalid and valid password, Show/Hide, automatic progression after verification, related-term industry search and Custom addition, saved shared description, profile dirty Back with discard decision, save and optional notification settings, reauthentication and typed closure. Additional verification expiry, custom onboarding, notifications empty, failed-preference, active sign-out, active/unknown closure and three inactivity routes fit desktop width. No page errors in that exercise.
- Help worker passed JavaScript syntax and Chromium direct guest Help, preseeded support review, guest report and reply-review smoke. CoS corrected a form submission error and supplied guidance for each Help topic. This report does not claim delivery or support backend testing.
- CoS checked all 94 examples at 1280 and 1440 pixels in Chromium and saved seven captures. Walkthroughs also covered verification recovery, draft handoff, credit and storage limits, signed-out support, feedback, restricted reporting, reply reconciliation, revoked references, active-run return, sign-out and account closure. CTO feasibility and independent CISO security/accessibility review, provider proof and password recovery details, SQL input safety, verified identity/session controls and closure/retention behavior remain for combined prototype and later technical validation.

**Sequence.** Following CEO feedback on WF-037, design organization-specific wireframes and mixed organization variants, then create the one combined static prototype. No early separate prototype, Stage 04 release or product implementation is authorized by this desktop design.

Sources include [P-184–202 registration, onboarding and dashboard](../user-flows/030-design-initialization.md), [P-203–208 dashboard and usage](../user-flows/030-personal-dashboard.md), [P-235–246 and P-274–275 profile, notifications and support](../user-flows/030-dataset-management.md), [P-266–269 lifecycle](../user-flows/030-lifecycle.md), [P-277 and P-280](../../_shared/decision-log.md), [WF-005](WF-005.md), [WF-032](WF-032.md), [WF-035](WF-035.md) and [WF-036](WF-036.md).

## Demo sign-in

On [Sign in](WF-037.html#login), choose **Fill demo** or enter `alex@example.com` and `Demo123!`. Select **Sign in** to open the dashboard. The [invitation walkthrough](WF-036.md#invite-a-site-member) returns to the invitation instead. Only the fixed demo credentials are checked locally. Registration and reset examples do not create or change real credentials.
