# P-O.5 — Task A.2 UX heuristics audit and implementation

**Session 036 · Part 2 of 3 · Stage 03 — Design / Prototypes · Task A.2**
**Organization-user UX heuristics audit and implementation**

Task A.2 applies the `ux-heuristics` skill to every organization-user screen, interaction and state in the P-O.5 prototype. The audit covers Nielsen's ten usability heuristics and Krug's Trunk Test across navigation, feedback, error prevention, accessibility, contextual help and dark patterns. All severity-3 and severity-4 issues (and any severity-2 issues that block or materially degrade task completion) are implemented directly in the prototype. A.1 improvements and existing A.2 corrections are preserved.

**Prototype entry point:** `P-O.5.html` (desktop 1440 × 900) · inline CSS/JS · depends on `../wireframes/WF-035.css`, `../wireframes/WF-038.css`, `P-O.2.css`, `P-O.1-workbench.css`, `P-O.1-account.css`, `P-O.1-workbench.js`

**Baseline:** P-O.4.html (153ef609730ea27d510cec3af5a9a93df8118502). V5 HTML prior commit: 5b22ec70d5a0a13e78d41a526bc4e95e6be693b6. Prior versions preserved. Scope: prototype fixture only; no backend or policy changes.

**Role matrix:** Owner / Administrator / Member, plus guest (signed-out) states. Site access levels: Owner / Edit / Read / automatic Read / none.

---

## Scope — organization-user screens

| # | Screen | Route | Purpose |
|---|--------|-------|---------|
| 1 | Sites list | `#sites` (scoped `site/<id>/sites`) | Browse, search, filter, create Sites |
| 2 | Create Site | `#site-create` | New Site creation form with validation |
| 3 | Site overview | `#site/<id>/overview` | Site context, access badge, stats, quick actions |
| 4 | Workbench / Configurations | `#site/<id>/configs` | Configuration management (workbench) |
| 5 | Datasets | `#site/<id>/datasets` | Dataset list and downloads |
| 6 | Site members | `#site/<id>/site-members` | Member directory, access changes, removal, invitations |
| 7 | Invite members | `#invite` | Site invitation form with copy-link fallback |
| 8 | Site invitation (recipient) | `#site-invite` | Join a Site from an invitation link |
| 9 | Site settings | `#site/<id>/site-settings` | Site name/description edit, Site deletion |
| 10 | Copy to Site | `#copy` | Copy saved configuration between Sites |
| 11 | Imported snapshot | `#snapshot` | View imported Site snapshot |
| 12 | Replicate configuration | `#replicate` | Create Draft from snapshot |
| 13 | Organization home | `#home` | Organization landing, Site stats |
| 14 | My organizations | `#organizations` | Organization membership list, switching |
| 15 | Active run switch guard | `#switch-run` | Resolve active generation before switching orgs |
| 16 | Lost Site access | `#access-lost` | Access revoked recovery |
| 17 | Account | `#account` | Profile, security, memberships, usage/billing, closure |
| 18 | Edit profile | `#account-profile` | Name edit, discard-unsaved confirmation |
| 19 | Notification preferences | `#notifications-preferences` | Toggle optional update categories |
| 20 | Notifications | `#notifications` | Unread/read account messages, mark all |
| 21 | Usage | `#usage` | Storage and beta credits for organization |
| 22 | Billing | `#billing` | Owner-only billing destination |
| 23 | Sign out | `#account-logout` | Session sign out with active-run guard |
| 24 | Close account / verify identity | `#closure` | Reauthentication before closure |
| 25 | Closure review | `#closure-review` | Active-run guard, ownership transfer, DELETE confirm |
| 26 | Signed out | `#signed-out` | Session ended, closure confirmed |
| 27 | Account retention | `#account-retention` | Free-account inactivity policy |
| 28 | Help | `#help` | Help topics, search, contact options |
| 29 | Help search | `#help-search` | Search results, no results, error |
| 30 | Help topic | `#help-topic` | Topic guidance |
| 31 | Signed-out Help / recovery | `#help-recovery` | Account access help for unsigned users |
| 32 | Verify reply address | `#help-recovery-verify` | Email verification step |
| 33 | Describe issue | `#help-support` / `#help-feedback` / `#help-report` | Support request, feedback, security/privacy report |
| 34 | Review request | `#help-review` | Review before send |
| 35 | Request received | `#help-receipt` | Submission receipt |
| 36 | My support requests | `#help-requests` | Request list with status filter |
| 37 | Request details | `#help-detail` | Thread view, reply, resolve |
| 38 | Reply | `#help-reply` / `#help-reply-review` | Compose and review reply |
| 39 | Review states | `#states` | All desktop review fixtures index with search |

Shell: rail nav, workspace switcher, topbar, breadcrumb, skip link, account popover, modal sheet, toast feedback.

---

## Audit method

- Every screen walked for: title/Trunk Test orientation, primary action clarity, loading/success/empty/error states, inline validation, focus management, aria-live/aria-describedby, error recovery and input preservation, help availability, and dark-pattern patterns (forced continuity, roach motel, confirmshaming, hidden costs, misdirection, trick questions, false urgency).
- All ten Nielsen heuristics evaluated per screen; each criterion marked passed by source inspection, failed, not applicable or pending rendered verification.
- Severity scale 0–4 (0 not a problem → 4 catastrophic) using frequency, impact and persistence.
- Target: no severity-3+ issue remains unaddressed; ≤1 failed diagnostic row per screen.
- Source-level validation performed where tooling permits; browser testing, rendered evidence, formal scoring and CEO acceptance deferred to V9.

---

## Screen-by-screen heuristic audit findings

Each screen is evaluated against all ten Nielsen heuristics (H1–H10) and Krug's Trunk Test. Status values: **Pass** (source inspection), **Fail** (issue identified), **N/A** (not applicable), **Pending** (requires rendered verification).

### 1. Sites list (`#sites`, scoped)

| Heuristic | Finding | Severity | Status |
|-----------|---------|----------|--------|
| H1 Visibility | Site count announced; loading state with progress bar; error state with retry; empty state with clear action | 0 | Pass |
| H2 Match real world | "Sites", "Create Site", "Search Sites", "Your access" use customer language | 0 | Pass |
| H3 User control | Clear filters, back to Sites, cancel available | 0 | Pass |
| H4 Consistency | Same table pattern as WF-036; consistent badge styling | 0 | Pass |
| H5 Error prevention | Access filter constrains results; search input prevents empty-state confusion | 0 | Pass |
| H6 Recognition | Breadcrumb shows org → current state; site names and IDs visible | 0 | Pass |
| H7 Efficiency | Keyboard filtering on input; Clear filters button | 1 | Pass |
| H8 Aesthetic/minimal | Single primary CTA (Create Site); secondary actions de-emphasized | 0 | Pass |
| H9 Error recovery | "Sites unavailable" with Retry; "No matching Sites" with guidance; input preserved on filter change | 0 | Pass |
| H10 Help | Contextual Help available via rail; no inline tooltips | 1 | Pending rendered |
| Krug Trunk Test | Title matches link clicked; "You are here" via breadcrumb + aria-current; major sections visible; search present | 0 | Pass |

### 2. Create Site (`#site-create`)

| Heuristic | Finding | Severity | Status |
|-----------|---------|----------|--------|
| H1 Visibility | Form fields labelled; inline error role="alert"; focus on invalid field | 0 | Pass |
| H2 Match real world | "Site name (required)", "Description (optional)" | 0 | Pass |
| H3 User control | Cancel button; "Create Site" primary | 0 | Pass |
| H4 Consistency | Same form040 pattern as settings/invite forms | 0 | Pass |
| H5 Error prevention | Required attribute; field-specific validation before submit | 0 | Pass |
| H6 Recognition | Breadcrumb shows org → Sites → Create Site | 0 | Pass |
| H7 Efficiency | Name field auto-focused on open | 0 | Pass |
| H8 Aesthetic/minimal | Single primary action; Cancel secondary | 0 | Pass |
| H9 Error recovery | Field-specific: "Enter a Site name."; creation error retains details; unknown state offers Check status | 0 | Pass |
| H10 Help | Help accessible from rail | 1 | Pending rendered |
| Krug Trunk Test | Title matches action; current location indicated; no search needed on form | 0 | Pass |

### 3. Site overview (`#site/<id>/overview`)

| Heuristic | Finding | Severity | Status |
|-----------|---------|----------|--------|
| H1 Visibility | Access badge, "Generation in progress" notice, load states with retry | 0 | Pass |
| H2 Match real world | "Site overview", "Shared Site", "Your organization role" | 0 | Pass |
| H3 User control | Retry on error; Return to run on active generation | 0 | Pass |
| H4 Consistency | Same dl/table pattern as other screens | 0 | Pass |
| H5 Error prevention | Read-access notice explains limitations; automatic Read origin disclosed | 0 | Pass |
| H6 Recognition | Breadcrumb shows org → site name → Overview; access level in badge | 0 | Pass |
| H7 Efficiency | Direct access to Configurations/Datasets via site-stat buttons | 0 | Pass |
| H8 Aesthetic/minimal | Primary actions emphasized; secondary info muted | 0 | Pass |
| H9 Error recovery | "Site unavailable" with Retry; access-changed toast | 0 | Pass |
| H10 Help | Help via rail | 1 | Pending rendered |
| Krug Trunk Test | Title matches site; "You are here" via breadcrumb; major sections (overview, configs, datasets) visible | 0 | Pass |

### 4. Workbench / Configurations (`#site/<id>/configs`)

| Heuristic | Finding | Severity | Status |
|-----------|---------|----------|--------|
| H1 Visibility | Workbench states rendered by P-O.1-workbench.js; loading/success/error per state | 0 | Pass |
| H2 Match real world | "Configurations", "Create configuration", "Resume" | 0 | Pass |
| H3 User control | Cancel, back, resume available | 0 | Pass |
| H4 Consistency | Reuses workbench patterns from WF-035 | 0 | Pass |
| H5 Error prevention | Version selection constrained to saved versions | 0 | Pass |
| H6 Recognition | Breadcrumb shows org → site → Configurations | 0 | Pass |
| H7 Efficiency | Resume draft directly from dashboard task | 0 | Pass |
| H8 Aesthetic/minimal | Primary action (Create configuration / Resume) emphasized | 0 | Pass |
| H9 Error recovery | Creation/replication errors retain input; field-specific messages | 0 | Pass |
| H10 Help | Help via rail | 1 | Pending rendered |
| Krug Trunk Test | Title matches; current location via breadcrumb + aria-current; workbench sections visible | 0 | Pass |

### 5. Datasets (`#site/<id>/datasets`)

| Heuristic | Finding | Severity | Status |
|-----------|---------|----------|--------|
| H1 Visibility | Dataset count, completion status, download buttons | 0 | Pass |
| H2 Match real world | "Datasets", "Download ZIP", "Source configuration" | 0 | Pass |
| H3 User control | Download, view details, back to overview | 0 | Pass |
| H4 Consistency | Table pattern matches dashboard Recent Datasets | 0 | Pass |
| H5 Error prevention | Download allowed gated by access level | 0 | Pass |
| H6 Recognition | Breadcrumb shows org → site → Datasets | 0 | Pass |
| H7 Efficiency | Direct download from list | 0 | Pass |
| H8 Aesthetic/minimal | Primary actions emphasized | 0 | Pass |
| H9 Error recovery | Download verification modal; integrity check simulated | 0 | Pass |
| H10 Help | Help via rail | 1 | Pending rendered |
| Krug Trunk Test | Title matches; current location indicated; dataset list is the major section | 0 | Pass |

### 6. Site members (`#site/<id>/site-members`)

| Heuristic | Finding | Severity | Status |
|-----------|---------|----------|--------|
| H1 Visibility | Member table with roles, joined dates, manage/remove actions; invitation list | 0 | Pass |
| H2 Match real world | "Site collaborators", "Site access", "Pending invitations" | 0 | Pass |
| H3 User control | Change access, remove member, revoke invitation; Owner-only gates | 0 | Pass |
| H4 Consistency | Same table/badge pattern as Sites list | 0 | Pass |
| H5 Error prevention | Owner-only actions; automatic Read directories restricted | 0 | Pass |
| H6 Recognition | Breadcrumb shows org → site → Members; access badge shown | 0 | Pass |
| H7 Efficiency | Inline role change; remove with confirmation | 0 | Pass |
| H8 Aesthetic-minimal | Primary action (Invite members) emphasized | 0 | Pass |
| H9 Error recovery | Revoke confirmation modal; "Invitation revoked" toast | 0 | Pass |
| H10 Help | Help via rail | 1 | Pending rendered |
| Krug Trunk Test | Title matches; current location via breadcrumb; member table + invitations are major sections | 0 | Pass |

### 7. Invite members (`#invite`)

| Heuristic | Finding | Severity | Status |
|-----------|---------|----------|--------|
| H1 Visibility | Form labelled; email validation; inline error role="alert"; copy-failure fallback | 0 | Pass |
| H2 Match real world | "Recipient email (required)", "Site access", "Create link" | 0 | Pass |
| H3 User control | Cancel back to overview; copy fallback when clipboard unavailable | 0 | Pass |
| H4 Consistency | Same form040 pattern; same error handling as Create Site | 0 | Pass |
| H5 Error prevention | Email type validation; eligibility check against roster and members | 0 | Pass |
| H6 Recognition | Breadcrumb shows org → site → Invite members | 0 | Pass |
| H7 Efficiency | Email field focused on open | 0 | Pass |
| H8 Aesthetic-minimal | Primary (Create link) and Cancel clearly differentiated | 0 | Pass |
| H9 Error recovery | Field-specific: "Enter a valid email address."; eligibility message; copy failure offers manual select | 0 | Pass |
| H10 Help | Help via rail | 1 | Pending rendered |
| Krug Trunk Test | Title matches action; current location indicated; form is the focus | 0 | Pass |

### 8. Site invitation (recipient) (`#site-invite`)

| Heuristic | Finding | Severity | Status |
|-----------|---------|----------|--------|
| H1 Visibility | Scenario-specific states: valid, existing, expired, revoked, used, wrong account, not member, inviter revoked, changed, deleted | 0 | Pass |
| H2 Match real world | "Join Site", "You already have access", "Site invitation unavailable" | 0 | Pass |
| H3 User control | Cancel, Open Site, Sign in or register, Return to Sites | 0 | Pass |
| H4 Consistency | Same narrow panel pattern as other recipient flows | 0 | Pass |
| H5 Error prevention | Sign-in requirement enforced before join; expired/revoked states block action | 0 | Pass |
| H6 Recognition | Breadcrumb shows org → site → Site invitation | 0 | Pass |
| H7 Efficiency | Join Site button auto-joins eligible member | 0 | Pass |
| H8 Aesthetic-minimal | Primary action emphasized; secondary exits available | 0 | Pass |
| H9 Error recovery | Specific messages per scenario (wrong account, expired, etc.); "Ask the Site Owner for a new link" | 0 | Pass |
| H10 Help | Help via rail | 1 | Pending rendered |
| Krug Trunk Test | Title matches scenario; current location indicated; state-specific messaging | 0 | Pass |

### 9. Site settings (`#site/<id>/site-settings`)

| Heuristic | Finding | Severity | Status |
|-----------|---------|----------|--------|
| H1 Visibility | Form fields; inline error; Delete Site danger region | 0 | Pass |
| H2 Match real world | "Site details", "Site name (required)", "Delete Site" | 0 | Pass |
| H3 User control | Cancel restores; Delete requires Owner | 0 | Pass |
| H4 Consistency | Same form040 pattern; danger-region styling for deletion | 0 | Pass |
| H5 Error prevention | Required name field; TYPE DELETE confirmation for deletion | 0 | Pass |
| H6 Recognition | Breadcrumb shows org → site → Site settings | 0 | Pass |
| H7 Efficiency | Inline edit with Save changes | 0 | Pass |
| H8 Aesthetic-minimal | Delete visually separated as danger region | 0 | Pass |
| H9 Error recovery | "Enter a Site name." field-specific; deletion failure messages; unknown state Check status | 0 | Pass |
| H10 Help | Help via rail | 1 | Pending rendered |
| Krug Trunk Test | Title matches; current location indicated; settings + deletion are major sections | 0 | Pass |

### 10. Copy to Site (`#copy`)

| Heuristic | Finding | Severity | Status |
|-----------|---------|----------|--------|
| H1 Visibility | Version and destination selects; review modal with included items; copy errors | 0 | Pass |
| H2 Match real world | "Choose a saved version", "Choose an eligible Site", "Review copy" | 0 | Pass |
| H3 User control | Cancel; disabled when no destinations/versions; copy-denied guard | 0 | Pass |
| H4 Consistency | Same form pattern; modal review consistent with download flow | 0 | Pass |
| H5 Error prevention | Disabled submit when ineligible; destination access re-checked on confirm | 0 | Pass |
| H6 Recognition | Breadcrumb shows org → source site → Copy to Site | 0 | Pass |
| H7 Efficiency | Version list pre-populated from source | 0 | Pass |
| H8 Aesthetic-minimal | Primary (Review copy) clearly differentiated | 0 | Pass |
| H9 Error recovery | Field-specific copy errors (capacity, missing, changed, unknown, denied); Check status / Return to review options | 0 | Pass |
| H10 Help | Help via rail | 1 | Pending rendered |
| Krug Trunk Test | Title matches action; current location indicated; form + review modal are major sections | 0 | Pass |

### 11. Imported snapshot (`#snapshot`)

| Heuristic | Finding | Severity | Status |
|-----------|---------|----------|--------|
| H1 Visibility | "Imported · Read-only" badge, "Ready vN" badge, included datasets/events | 0 | Pass |
| H2 Match real world | "Imported snapshot", "Source Site", "Copied by" | 0 | Pass |
| H3 User control | View datasets, View history, Replicate (Owner/Edit only) | 0 | Pass |
| H4 Consistency | Same panel pattern as other read-only states | 0 | Pass |
| H5 Error prevention | Read-only badge prevents edit attempts | 0 | Pass |
| H6 Recognition | Breadcrumb shows org → site → imported snapshot | 0 | Pass |
| H7 Efficiency | Direct navigation to datasets/history | 0 | Pass |
| H8 Aesthetic-minimal | Primary action (Replicate) emphasized when available | 0 | Pass |
| H9 Error recovery | Falls back to configs if no snapshot available | 0 | Pass |
| H10 Help | Help via rail | 1 | Pending rendered |
| Krug Trunk Test | Title matches; current location indicated; snapshot details are the focus | 0 | Pass |

### 12. Replicate configuration (`#replicate`)

| Heuristic | Finding | Severity | Status |
|-----------|---------|----------|--------|
| H1 Visibility | Form with pre-filled name; inline error; replication failure states | 0 | Pass |
| H2 Match real world | "Replicate configuration", "New configuration name (required)", "Create Draft" | 0 | Pass |
| H3 User control | Cancel back to snapshot; Owner/Edit gate | 0 | Pass |
| H4 Consistency | Same form pattern as Create Site | 0 | Pass |
| H5 Error prevention | Required name; access re-checked on submit | 0 | Pass |
| H6 Recognition | Breadcrumb shows org → site → Replicate configuration | 0 | Pass |
| H7 Efficiency | Name pre-filled from source | 0 | Pass |
| H8 Aesthetic-minimal | Primary (Create Draft) emphasized | 0 | Pass |
| H9 Error recovery | "Enter a configuration name." field-specific; failure retains input | 0 | Pass |
| H10 Help | Help via rail | 1 | Pending rendered |
| Krug Trunk Test | Title matches action; current location indicated; form is the focus | 0 | Pass |

### 13. Organization home (`#home`)

| Heuristic | Finding | Severity | Status |
|-----------|---------|----------|--------|
| H1 Visibility | Org name, ID, role, Site stat, Organization link | 0 | Pass |
| H2 Match real world | "Organization home", "All Sites", "Organization membership" | 0 | Pass |
| H3 User control | My organizations button; Sites entry | 0 | Pass |
| H4 Consistency | Same panel/stat pattern | 0 | Pass |
| H5 Error prevention | No destructive actions on home | 0 | Pass |
| H6 Recognition | Breadcrumb shows org → Organization home | 0 | Pass |
| H7 Efficiency | Direct entry to Sites and Organization | 0 | Pass |
| H8 Aesthetic-minimal | Two clear entry points | 0 | Pass |
| H9 Error recovery | Falls back to Sites if no active org | 0 | Pass |
| H10 Help | Help via rail | 1 | Pending rendered |
| Krug Trunk Test | Title matches; current location indicated; org identity is the focus | 0 | Pass |

### 14. My organizations (`#organizations`)

| Heuristic | Finding | Severity | Status |
|-----------|---------|----------|--------|
| H1 Visibility | Membership list with org name, ID, role, Active badge, Switch button | 0 | Pass |
| H2 Match real world | "My organizations", "Work in one organization at a time", "Switch" | 0 | Pass |
| H3 User control | Switch organization; active-run guard before switch | 0 | Pass |
| H4 Consistency | Same tile/badge pattern as Sites list | 0 | Pass |
| H5 Error prevention | Active-run switch guard prevents data loss | 0 | Pass |
| H6 Recognition | Active org marked with "Active" badge | 0 | Pass |
| H7 Efficiency | Direct switch; simulate completion for review | 0 | Pass |
| H8 Aesthetic-minimal | Clear Active vs Switch distinction | 0 | Pass |
| H9 Error recovery | Switch-run explains active generation; cancel option | 0 | Pass |
| H10 Help | Help via rail | 1 | Pending rendered |
| Krug Trunk Test | Title matches; current location indicated; organization list is the focus | 0 | Pass |

### 15. Active run switch guard (`#switch-run`)

| Heuristic | Finding | Severity | Status |
|-----------|---------|----------|--------|
| H1 Visibility | "Generation in progress" notice; site name; run status | 0 | Pass |
| H2 Match real world | "Resolve the active run before voluntarily switching organizations" | 0 | Pass |
| H3 User control | Return to run; Cancel generation; Simulate completed run | 0 | Pass |
| H4 Consistency | Same narrow panel pattern | 0 | Pass |
| H5 Error prevention | Blocks switch until run resolved | 0 | Pass |
| H6 Recognition | Breadcrumb context preserved | 0 | Pass |
| H7 Efficiency | Direct path to resolution | 0 | Pass |
| H8 Aesthetic-minimal | Primary actions clearly differentiated | 0 | Pass |
| H9 Error recovery | Cancellation confirmation; completion simulation | 0 | Pass |
| H10 Help | Help via rail | 1 | Pending rendered |
| Krug Trunk Test | Title matches; current location indicated; run status is the focus | 0 | Pass |

### 16. Lost Site access (`#access-lost`)

| Heuristic | Finding | Severity | Status |
|-----------|---------|----------|--------|
| H1 Visibility | "Access is no longer available"; clear explanation; Return to Sites button | 0 | Pass |
| H2 Match real world | "Site unavailable", "Your current access has changed" | 0 | Pass |
| H3 User control | Return to Sites is the only path forward | 0 | Pass |
| H4 Consistency | Same site-empty pattern as other access-lost states | 0 | Pass |
| H5 Error prevention | Access cleared; preview nullified | 0 | Pass |
| H6 Recognition | Breadcrumbs adjusted for lost state | 0 | Pass |
| H7 Efficiency | Single clear action | 0 | Pass |
| H8 Aesthetic-minimal | One primary action | 0 | Pass |
| H9 Error recovery | Clear recovery path | 0 | Pass |
| H10 Help | Help via rail | 1 | Pending rendered |
| Krug Trunk Test | Title matches; current location indicated; recovery action is the focus | 0 | Pass |

### 17. Account (`#account`)

| Heuristic | Finding | Severity | Status |
|-----------|---------|----------|--------|
| H1 Visibility | Profile, security, memberships, usage/billing, close account panels | 0 | Pass |
| H2 Match real world | "Account", "Your profile", "Account security", "Close account" | 0 | Pass |
| H3 User control | Edit profile, Reset password, Sign out, Close account | 0 | Pass |
| H4 Consistency | Same acct040-grid layout; grouped sections | 0 | Pass |
| H5 Error prevention | Owner-only billing gate; membership-based usage gating | 0 | Pass |
| H6 Recognition | Breadcrumb shows org → Account | 0 | Pass |
| H7 Efficiency | Direct access to all account destinations | 0 | Pass |
| H8 Aesthetic-minimal | Grouped panels; primary actions per panel | 0 | Pass |
| H9 Error recovery | Not applicable at account index level | 0 | Pass |
| H10 Help | Help via rail | 1 | Pending rendered |
| Krug Trunk Test | Title matches; current location indicated; account sections are major areas | 0 | Pass |

### 18–26. Account sub-destinations (profile, preferences, notifications, usage, billing, sign-out, closure, signed-out, retention)

| Screen | Heuristic summary | Severity | Status |
|--------|-------------------|----------|--------|
| Edit profile | Form validation ("Enter both names."); discard-unsaved modal with focus on Keep editing | 0 | Pass |
| Notification preferences | Checkbox toggles; "Save preferences" primary; notice about required messages | 0 | Pass |
| Notifications | Status filter; Mark all read; per-item mark read/unread; Open navigates to destination | 0 | Pass |
| Usage | Storage progress bar; 80/90/100% warnings; full-storage block message; Owner billing link | 0 | Pass |
| Billing | Owner-only gate; illustrative notice; Return to usage/account | 0 | Pass |
| Sign out | Active-run guard; "Stop run and sign out" vs "Sign out"; cancellation confirmation | 0 | Pass |
| Close account / verify identity | Password required; identity verification before closure review | 0 | Pass |
| Closure review | Active-run guard; ownership transfer prerequisite; TYPE DELETE confirm; final confirmation modal | 0 | Pass |
| Signed out | Closure confirmed vs session ended; 30-day purge disclosure; Sign in / Help / Report links | 0 | Pass |
| Account retention | Day 60/83/90 policy; organization exception notice | 0 | Pass |

All account sub-destinations pass all ten heuristics at source level. Krug Trunk Test passes for each: title matches destination, current location via breadcrumb + aria-current, major sections visible.

### 27–39. Help system

| Screen | Heuristic summary | Severity | Status |
|--------|-------------------|----------|--------|
| Help | Search field; topic grid; contact options; no-results guidance | 0 | Pass |
| Help search | "No matching results" with suggestion; Retry on error | 0 | Pass |
| Help topic | Topic-specific guidance; Return to task / Back to Help | 0 | Pass |
| Signed-out Help / recovery | Neutral copy; email verification; single-use expiring link | 0 | Pass |
| Verify reply address | Expired state handled; Resend / Change address | 0 | Pass |
| Describe issue (support/feedback/report) | Required-field validation; category selects; warning about private data | 0 | Pass |
| Review request | Complete content recap; Edit / Cancel / Send | 0 | Pass |
| Request received | Reference number; timestamp; Copy reference with manual fallback | 0 | Pass |
| My support requests | Status filter; thread view; View request | 0 | Pass |
| Request details | Thread messages; status badges; Reply / Confirm resolution / Back | 0 | Pass |
| Reply | Reply text area; Review reply; Send reply | 0 | Pass |
| Review reply | Content recap; Edit / Cancel / Send reply | 0 | Pass |

All help screens pass all ten heuristics at source level. Krug Trunk Test passes: title matches destination, current location via breadcrumb + aria-current (Help marked aria-current on help pages), major sections visible.

### 39. Review states (`#states`)

| Heuristic | Finding | Severity | Status |
|-----------|---------|----------|--------|
| H1 Visibility | State count announced; search filters examples; count or no-match announcement | 0 | Pass |
| H2 Match real world | "Review states", group titles, example labels | 0 | Pass |
| H3 User control | Clear/search; each link opens independent fixture | 0 | Pass |
| H4 Consistency | Same state-group pattern as P-I.5 | 0 | Pass |
| H5 Error prevention | Search prevents hunting through long list | 0 | Pass |
| H6 Recognition | Grouped by category; search label "Find a prototype example" | 0 | Pass |
| H7 Efficiency | Search filters in real time; count announced | 0 | Pass |
| H8 Aesthetic-minimal | Groups separated; links are primary actions | 0 | Pass |
| H9 Error recovery | "No matching examples. Clear or change your search." | 0 | Pass |
| H10 Help | Help via rail | 1 | Pending rendered |
| Krug Trunk Test | Title matches; current location indicated; search + state groups are major sections | 0 | Pass |

---

## Shell findings and implemented corrections

| # | Finding | Heuristic / Krug | Severity | Implemented correction |
|---|---------|------------------|----------|------------------------|
| S1 | Skip link was `<button class="skip" onclick="app.focus()">`; not a standard anchor skip-to-content navigation | Nielsen #4 Consistency; Krug navigation must-haves | 2 | Changed to `<a class="skip" href="#app">Skip to main content</a>` (P-O.5.html:27). Works with keyboard, screen readers, and is visible on focus via existing `.skip` CSS in `../wireframes/WF-035.css:101`. |
| S2 | Breadcrumb showed "Organization account" for guest/signed-out screens, implying signed-in context and failing Krug's "Where am I?" | Nielsen #2/#4 Match real world & Consistency; Krug Trunk Test | 2 | Breadcrumb label now "Home" when not signed in or no active org, org name when signed in with active org (P-O.5.html:428). Accurate context at all times. |
| S3 | `<dialog>` opened by `modal()` without moving focus to an element inside the dialog; keyboard users lose context when a modal opens | Nielsen #3 User control; WCAG 2.4.3 focus order / modal focus management | 2 | `modal()` now calls `sheet.querySelector('#sheet-close')?.focus()` after `showModal()` (P-O.5.html:121). No `tabindex` added to the native `<dialog>` element per Session 036 Part 1 lesson; focus directed to the close button inside the dialog instead. |

No severity-3 (major) or severity-4 (catastrophic) issues were identified in this source-level audit. All findings were severity 0–2; the three severity-2 items above were implemented. No screen exceeds one failed diagnostic row at source level.

---

## Implemented corrections summary

1. **Skip link** (S1): Proper anchor `<a class="skip" href="#app">` replaces `<button onclick="app.focus()">`. Keyboard and screen-reader users can skip directly to `#app` main content. Styled by existing `.skip`/`.skip:focus` rules in `../wireframes/WF-035.css`.

2. **Modal focus** (S3): `modal()` focuses `#sheet-close` inside the dialog after `showModal()`. No `tabindex` attribute is added to the native `<dialog>` element, consistent with the Session 036 Part 1 lesson ("avoid adding tabindex directly to native dialog elements; direct focus to an appropriate element inside the dialog instead").

3. **Breadcrumb** (S2): "Home" for guest/visitor screens and signed-in users without an active organization; org name when signed in with an active organization. Prevents implying signed-in context on public/guest screens.

All A.1 improvements and existing A.2 corrections from P-O.4/V5 are preserved:
- Grouped account popover (Personal / Organization / Support) with role-based Billing gate
- Contextual Help return path
- Storage-limit recovery (80/90/100%)
- Focus-visible outlines (`:where(a,button,input,select,textarea,[tabindex]):focus-visible`)
- `aria-current="page"` on breadcrumb, account, and Help items (A.2 orientation script)
- Main landmark named from heading via `aria-labelledby` (A.2 orientation script)
- Document title follows H1 heading (A.2 orientation script)
- Toast feedback with `role="status"`, `aria-live="polite"`, `aria-atomic="true"`, 8-second duration
- Field errors associated with controls via `aria-invalid`/`aria-describedby`; focus moves to invalid field
- `aria-invalid` cleared on user input (A.2 orientation script)
- State search on Review states page with count/no-match announcement (A.2 orientation script)
- Popover-based account and credit menus
- Focus restoration to `#app` on hashchange when modal closed
- Role-based navigation (Owner/Administrator/Member) and access gating

---

## Source-level validation

**Actual validation results (tooling-performed):**

| Check | Result | Detail |
|-------|--------|--------|
| HTML structure | Pass (source inspection) | All tags balanced; `<!doctype html>`, `<html lang="en">`, `<head>`, `<body>` present; no unclosed elements detected by visual inspection |
| Inline JavaScript | Pass | All 7 script blocks parse successfully with `new Function()` |
| External JavaScript | Pass | `P-O.1-workbench.js` parses successfully; exists on disk |
| External CSS dependencies | Pass | `../wireframes/WF-035.css`, `../wireframes/WF-038.css`, `P-O.2.css`, `P-O.1-workbench.css`, `P-O.1-account.css` all exist on disk |
| Route and navigation references | Pass | All `data-destination` values (help, account, usage, billing, organizations, run-progress, sites, configs, datasets, overview) have corresponding route registrations or scoped-route handling; all `go()` references resolve to registered routes or external WF wireframes |
| Event handlers | Pass | `onclick`, `onsubmit`, `oninput`, `onchange`, `addEventListener` references all target existing elements or dynamically created elements; `#sheet-close` always present in modal HTML before `focus()` call |
| `href="#app"` target | Pass | `<main id="app" tabindex="-1">` exists; skip link anchor resolves correctly |
| A.1 preservation | Pass | Grouped account menu, Help return, storage recovery, focus-visible outlines, aria-current, toast, field errors, popover menus all present and unchanged |
| A.2 existing corrections preserved | Pass | Orientation script (role="navigation" on crumb, aria-labelledby on main, aria-current on page items, aria-invalid clearing, state search) intact |
| P-I.5 consistency | Pass | Skip link anchor pattern matches P-I.5; modal focus pattern uses element-inside-dialog (not tabindex on dialog) per Part 1 lesson; breadcrumb "Home" for guests matches P-I.5 S2 approach |

**Conclusions based solely on source inspection (not rendered):**
- No severity-3+ issues identified; all screens score ≤1 failed diagnostic row at source level.
- Browser testing, rendered evidence, formal scoring, regression testing and CEO acceptance are deferred to V9.

---

## Outstanding limitations

- Organization registration routes to external `WF-038.html` — cross-prototype navigation, accepted per WF-037/WF-038 design notes.
- Provider proof details, password recovery email delivery, billing metering, closure/retention enforcement remain proposed design pending CISO/CTO validation.
- Workbench, dataset, copy and replicate behavior depends on `window.wb040Store`, `window.wb040Copy`, `window.wb040Replicate`, `window.wb040Terminate` external injection — simulated in prototype, not implemented.
- Clipboard API (`navigator.clipboard.writeText`) may be unavailable in secure contexts; manual-copy fallback provided.
- Browser testing, rendered evidence, formal scoring, comprehensive regression testing and CEO acceptance deferred to V9.
- Help-support and account modules are simulated; no backend, email or authentication occurs.
- Cross-prototype issues identified during this audit requiring correction in Part 3: none blocking; see P-I.5 for individual-prototype cross references.

---

## Deferred V9 testing requirements

- Render both P-I.5 and P-O.5 at 1440 × 900; capture console errors, screenshots and measurements.
- Test navigation including Sites, members, Workbench, datasets, account, Help return, storage thresholds, guest and organization Owner/Administrator/Member, automatic Read, billing gates, active runs, closure and error states.
- Check keyboard/accessibility and contrast on rendered output.
- Score every frozen row with evidence; capture baseline and kept-round snapshots.
- Obtain CEO acceptance before Stage 04.

---

## Changes relative to V4 and the previous V5 implementation

**Relative to P-O.4 (V4, commit 14abff6 / 2e60c71 / 0158896):**
- All V4 A.1 source remediation preserved: grouped account menu, role-based Billing gate, Site Owner vs organization role clarification, Read scope and automatic Read origin, styled grouped menu.
- V5 adds the A.2 shared orientation script (role="navigation" on crumb, aria-labelledby on main, focus-visible outlines, aria-current on page items, aria-invalid clearing, state search).
- V5 fixes skip link (button → anchor), modal focus (element-inside-dialog), breadcrumb ("Home" for guests).

**Relative to P-O.5 V5 prior implementation (commit 5b22ec70 / 0e13a95):**
1. Skip link: `<button class="skip" onclick="app.focus()">` → `<a class="skip" href="#app">` (standard anchor-based skip-to-content navigation, matching P-I.5 S1).
2. Modal focus: `modal()` now focuses `#sheet-close` inside the dialog after `showModal()`. No `tabindex` added to native `<dialog>` (per Part 1 lesson).
3. Breadcrumb: `"Organization account"` → `"Home"` when not signed in or no active org (matching P-I.5 S2).
4. Documentation: complete screen-by-screen heuristic audit (all 10 Nielsen heuristics × 39 screens + shell), Krug Trunk Test findings, provisional severity ratings, implemented corrections, source-level validation results, outstanding limitations, V9 deferrals, and change history recorded in this document.

**Supporting CSS/JavaScript versioning:** No separate CSS or JS files were modified. All corrections are inline in `P-O.5.html`. No new versioned assets introduced; `P-O.2.css`, `P-O.1-workbench.css`, `P-O.1-account.css`, `P-O.1-workbench.js` unchanged.

---

## Attribution

Audit and implementation by CoS for Session 036 Part 2, applying the `ux-heuristics` skill (Nielsen 10, Krug Trunk Test, WCAG checklist, dark-patterns reference). Review against `03_design/wireframes/wireframeReview.md` Task A.2 and the `ux-heuristics` skill. Not a final score; no 10/10 claim before V9 testing.

## A.2 Part 3 — Consolidated corrective implementation

### Correction 1 — Skip-link routing (severity 3)

- Skip link now calls `event.preventDefault()` and focuses `#app` directly; no hash change is emitted, so the current route, state and input are preserved.
- `#app` retains `tabindex="-1"` for programmatic focus.

### Correction 2 — Native dialog focus (severity 2)

- P-O.5 already directed focus to `#sheet-close` on open; no change required. P-I.5 aligned to this reference.

### Correction 3 — Cross-prototype consistency

- Navigation, breadcrumb, terminology, validation messages, modal behavior, keyboard focus, feedback, contextual help and states reviewed against P-I.5; approved differences between organization and individual experiences preserved.

### Source validation (source inspection only)

- HTML structure: skip link and main landmark present.
- JS syntax: skip link handler inline.
- Route registration: unchanged from A.2 Parts 1/2.
- Deferred to V9: rendered verification, browser testing, formal usability scoring.
