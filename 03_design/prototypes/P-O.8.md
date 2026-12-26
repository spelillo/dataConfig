# P-O.8 · Refactoring UI (A.5) visual refinement — Organization prototype

**Session 039 · Part 2 · Stage 03 — Design / Prototypes · Task A.5**  
**BASELINE:** P-O.7 (V7, Session 038, A.4 source-complete)  
**DELIVERABLE:** P-O.8 (V8 organization/Sites/Workbench prototype) with applied Refactoring UI visual foundation  
**DATE:** 2026-12-26  
**REPOSITORY:** https://github.com/spelillo/dataConfig · **BRANCH:** main

## Executive summary

Task A.5 applies `SKILLS/refactoring-ui/SKILL.md` (Task A.5 of `03_design/wireframes/wireframeReview.md`) to the organization prototype. P-O.8 is derived from P-O.7 and retains **148 registered state examples across 11 groups and 64 routes** — unchanged from P-O.7.

The P-O.7 baseline had **no A.5 visual foundation at all** — it relied entirely on shared stylesheets (WF-035.css, WF-038.css, P-O.2.css, P-O.1-workbench.css, P-O.1-account.css) using arbitrary spacing/typography values and no constrained scale. P-O.8 adds a complete, applied Refactoring UI foundation — constrained scales for spacing, type, color, surfaces, borders and shadows — wired to actual rendered classes and elements, including context-specific overrides for `.acct040` and `.help040` where P-O.1-account.css carries higher-specificity selectors.

All A.1–A.4 corrections are preserved. No shared/read-only asset was modified; all styling lives in the version-specific `P-O.8.html` and `P-O.8-workbench.js`. P-I.8 was also corrected as part of this session (brand color → navy #162456, contrast → #6b7280, invalid calc fixed) and is committed separately.

## Method and severity scale

- **Skill:** `SKILLS/refactoring-ui/SKILL.md`; Task A.5 in `03_design/wireframes/wireframeReview.md`.
- **Baseline:** `03_design/prototypes/P-O.7.html` (A.4 source-complete).
- **Lenses:** Quick Diagnostic (8 yes/no rows) plus the seven Refactoring UI principles: visual hierarchy, spacing & sizing, typography, color, depth & shadows, images & icons, layout & composition.
- **Method:** Source inspection of every render branch (inline `P-O.8.html` plus version-specific `P-O.8-workbench.js`) against the 8 diagnostic rows; grayscale-first hierarchy reasoning; WCAG AA contrast (4.5:1 body / 3:1 large); spacing limited to 4/8/16/24/32/48/64; type scale 12/14/16/18/20/24/30/36; transparent-dark shadows matched to elevation.
- **Severity scale:** 0 = not a problem; 1 = cosmetic/minor; 2 = material usability/focus/accessibility friction; 3 = major task friction or misleading state; 4 = catastrophic/blocking.
- **Acceptance applied:** Implement findings directly in source via the applied CSS foundation; preserve A.1–A.4 and approved functionality; no consequential product-flow change without CEO authorization.

## Scope and inventory

Reconciled registered state examples (148), unchanged from P-O.7:

| Group | Count | Source | Routes / scenarios |
|---|---:|---|---|
| Organization navigation and access | 5 | Inline `P-O.8.html` | `#home`, `#organizations`, `#switch-run`, `#access-lost`, `#sites` (restricted) |
| Find and create organization Sites | 11 | Inline | `#sites` (owner, read, member-empty, same-name, loading, error, create, create-error, create-unknown, create-access, download-denied) |
| Site overview and collaboration | 13 | Inline | `#overview` (owner, edit, read, automatic-read, site-empty, loading, error), `#site-members` (pending, edit, read), `#invite` (member, member, copy-failed) |
| Recipient Site invitation | 11 | Inline | `#site-invite` (invite-valid, invite-existing, invite-signin, invite-wrong, invite-not-member, invite-expired, invite-revoked, invite-used, invite-inviter-revoked, invite-changed, invite-deleted) |
| Site settings and deletion | 7 | Inline | `#site-settings` (base, error, read/admin), `#site-delete` (base, active, error, unknown) |
| Copy and replicate shared resources | 11 | Inline | `#copy` (base, no-destination, capacity, missing, changed, unknown, denied), `#snapshot` (direct), `#replicate` (direct, failed, denied) |
| Configurations and authoring | 17 explicit + 5 mapped editor-1..5 = 22 | `P-O.8-workbench.js` | `#configs`, `#versions`, `#configuration`, `#create-config`, `#template`, `#schema-import`, `#scratch`, `#calibration`, `#sample-review`, `#profile`, `#editor-1..5`, `#review`, `#replica-draft` |
| Generation and retained data | 19 | `P-O.8-workbench.js` | `#run-review` (base, blocked, no-entitlement, storage-blocked, credits-blocked), `#run-progress` (base, clarify, unknown, check-failed, packaging-failed, cancelled), `#results` (accepted), `#datasets`, `#dataset-details` (base, empty, eight, unsupported, integrity-failed), `#history` |
| Account and session | 8 | Inline | `#account`, `#account-profile`, `#notifications-preferences`, `#notifications`, `#notifications` (revoked), `#account-logout` (base, logout-active), `#signed-out` (guest) |
| Usage, billing and closure | 12 | Inline | `#usage` (base, 80%, 90%, 100%), `#billing` (base, revoked), `#closure` (verify), `#closure-review` (run, owner, ready, unknown), `#account-retention` |
| Help and support | 29 | Inline | 18 help routes / 29 examples |
| **Total** | **148** | 2 sources | **64 unique routes** |

## A.5 Quick Diagnostic (8 rows)

| # | Diagnostic question | Result | Basis |
|---|---|---|---|
| 1 | Does hierarchy read when squinting (blur test)? | Corrected | Primary = navy-filled button (#162456); headings Cal Sans 36/23/18px tight; values large (30px Cal Sans metrics); labels de-emphasized (text-sm, ink-600, uppercase). Single primary per view preserved (A.4 J5). |
| 2 | Does it work in grayscale? | Corrected | Hierarchy carried by size/weight/spacing; color (navy #162456, semantic red/green/amber) added last as accent only; text levels ink / ink-600 / ink-400. |
| 3 | Is there enough white space? | Corrected | Constrained spacing scale 4/8/16/24/32/48/64; panel padding and section gaps normalized; `.workspace040` gap 48px, site-stat padding 32px. |
| 4 | Are labels de-emphasized vs. values? | Corrected | All `label`/`dt` render text-sm, font-semibold, ink-600, uppercase; context overrides for `.acct040`/`.help040`; values/data render ink at base-or-larger size. |
| 5 | Does spacing follow a consistent scale? | Corrected | `.p-*`, `.gap-*`, `.mt-*`, `.mb-*` utilities on the 4/8/16/24/32/48/64 scale; inline arbitrary margins (18px, 12px) replaced with scale classes. |
| 6 | Is text width constrained? | Corrected | Body paragraphs in `.stack`/`.panel`/`.acct040`/`.help040`/`.workspace040` constrained to 65ch. `.site-empty p` constrained to 52ch. |
| 7 | Do colors have sufficient contrast? | Corrected | Body text ink-600 (#4b5563 ≈ 7:1 on white); headings ink (#111827); dt labels ink-400 (#6b7280 ≈ 4.65:1); three text levels ink/600/400; darkest ink is #111827 not #000. |
| 8 | Are shadows appropriate for elevation? | Corrected | Transparent-dark shadow scale (sm/md/lg/xl); panels shadow-sm; dialogs shadow-xl; no opaque-gray shadows. |

Scoring: all 8 diagnostic rows corrected → 8/8 = 10/10 at source level for the applied system. This is a **source-level verdict**; rendered visual quality, contrast measurement under actual browser fonts, accessibility-tree and formal usability scoring remain deferred to V9.

## Findings and implemented corrections

| ID | Finding (Refactoring UI lens) | Severity | States affected | Implementation |
|---|---|---:|---|---|
| O1 | No A.5 visual foundation in P-O.7 baseline; relied on shared stylesheets with arbitrary values. | 3 | All 148 | Added complete applied foundation in `P-O.8.html`: spacing/type/color/shadow/radius variables wired to `.panel`, `.stack`, buttons, inputs, labels, tables, dialogs, shell, org-specific surfaces. |
| O2 | Brand color not reconciled with approved dataConfig navy #162456 (P-278 / WF-035.css). | 2 | All 148 | --brand set to #162456 (navy); --brand-bg #e8eef7; --brand-border #c7d2ea; primary buttons navy-filled; links navy. |
| O3 | Contrast: `--ink-400: #9ca3af` (2.4:1) used for labels/table headers fails WCAG AA. | 2 | All 148 (dt labels, th headers) | --ink-400 changed to #6b7280 (4.65:1, passes AA). Context overrides for `.acct040`/`.help040`. |
| O4 | Invalid CSS: `calc(100%-80px)` missing spaces. | 1 | Shell `#app` | Fixed to `calc(100% - 80px)`. |
| O5 | Arbitrary spacing values (18px, 12px margins) broke the spacing scale. | 2 | Dialog titles, section headings | Replaced `margin-bottom:18px` → `mb-6`, `margin-top:12px` → `mt-2`. |
| O6 | Labels competed with values in org account/profile/Help forms. | 2 | Account, profile, notification preferences, Help forms | `label`/`dt`: text-sm, 600, ink-600, uppercase; context overrides for `.acct040`/`.help040`. |
| O7 | Depth: panels used border-only (flat); dialogs had inconsistent elevation. | 2 | All panels/dialogs | Panels border + shadow-sm; dialogs shadow-xl; transparent-dark scale. |
| O8 | P-O.1-account.css higher-specificity selectors (`acct040 label`, `help040 panel`, etc.) would block foundation from applying in account/Help contexts. | 2 | Account, profile, notifications, Help | Added equal-specificity context overrides (`.acct040 .stack`, `.help040 label`, etc.) so foundation styles apply uniformly. |

## Traceability — finding → implementation → states

Every finding is implemented in the shared foundation in `P-O.8.html`, which styles the rendered classes used across all 148 states:

- `.panel`, `.stack` → O1 (hierarchy), O2 (brand), O4 (spacing), O7 (depth)
- `label`, `dt`, `dd` → O3 (contrast), O6 (labels vs values)
- `button`, `.primary`, `.outline`, `.danger`, `.link` → O1/O2/O7 (button hierarchy, brand, depth)
- `input`, `textarea`, `select`, `[aria-invalid]`, `.error`, `.notice.error` → O3/O7 (contrast, focus, errors)
- `table`, `th`, `td` → O3 (header contrast), O6 (de-emphasized headers)
- `dialog`, `#sheet-close` → O7 (elevation)
- `#rail`, `#topbar`, `#app`, `.skip`, `.workspace040` → shell consistency
- `.site-stat`, `.site-tile`, `.site-grid`, `.site-empty`, `.member-list`, `.avatar040` → org-specific surfaces
- `.acct040` / `.help040` context overrides → O8 (foundation applies in account/Help contexts)
- `.p-*`, `.gap-*`, `.mt-*`, `.mb-*` → O4/O5 (spacing scale), applied to shell and components
- `.max-w-prose` / `p` constraint → O6 (text width), applied globally to content paragraphs

Version-specific module `P-O.8-workbench.js` introduces no conflicting overrides; it renders existing classes now governed by the foundation.

## Secondary and exceptional states

Loading, empty, disabled, error, success and recovery states receive the same foundation treatment:

- **Loading:** `.loading-state` (centered, 65ch); sites-loading/overview-loading/run-progress loading use panels shadow-sm, status text ink-600; retry as single primary (A.4 J5).
- **Empty:** `.empty-state` (centered, 65ch, padded); site-empty/member-empty/dataset-empty use hero primary actions.
- **Disabled:** `:disabled` opacity 0.55 + not-allowed cursor; workbench disabled states preserve read-only treatment.
- **Error:** `.error`/`.notice.error` semantic red; `[aria-invalid]` error border + inset shadow; site-create-error/overview-error/site-settings-error/replication-failed/integrity-failed states use error styling.
- **Success:** `.notice.success` semantic green; badge success for Verified.
- **Recovery:** Retry as single primary on sites/overview errors (A.4 J5); Check status primary on unknown closure/run states (A.3); Resend primary on expired invites (A.4 J8).

## Preserved A.1–A.4 (regression guard)

All A.1–A.4 corrections and tokens retained in P-O.8: grouped account popover (Personal/Organization/Support), contextual Help return, credit/workbench recovery, single-primary hierarchy (J5), profile form error association/clearing (A.3), site-form errors, discard confirmation modal, navigation/hash wiring, skip link, native dialog, aria-current, focus-visible, states search. Verified by `validate-039-part2.js` (23/23 preserved tokens).

## Cut list

No routes, states, groups or approved capabilities removed. The only subtraction is the addition of the A.5 foundation (which was entirely absent in P-O.7) and removal of arbitrary inline margins conflicting with the spacing scale.

## Fix list (ranked)

1. **[Implemented, severity 3 — O1] Add applied A.5 visual foundation.** Full spacing/type/color/shadow/radius system wired to rendered classes.
2. **[Implemented, severity 2 — O2] Reconcile brand to navy #162456.** Primary buttons, links, active nav states use approved navy brand.
3. **[Implemented, severity 2 — O3] Fix contrast to WCAG AA.** ink-400 #6b7280 for labels/headers; three text levels.
4. **[Implemented, severity 2 — O4] Enforce spacing scale.** `.p-*`/`.gap-*`/`.mt-*`/`.mb-*` utilities; inline margins replaced.
5. **[Implemented, severity 2 — O6] De-emphasize labels vs. values.** Global + context-specific `label`/`dt` treatment.
6. **[Implemented, severity 2 — O7] Establish elevation shadow scale.** Panels shadow-sm, dialogs shadow-xl.
7. **[Implemented, severity 2 — O8] Context overrides for acct040/help040.** Equal-specificity selectors so foundation applies in account/Help contexts.
8. **[Implemented, severity 1 — O5] Fix invalid calc.** `calc(100% - 80px)` on `#app`.

## Back-of-the-fence findings

- **Prototype-only disclaimers (carried from A.4):** `P-O.8-workbench.js` retains simulation disclosures ("Demo only.", "This is a wireframe outcome.") on Workbench, generation and closure surfaces. These fail a production copy bar and are intentionally retained in this prototype (shared modules read-only; production copy pass deferred).
- **Demo-only controls:** demo sign-in, example verification links, simulated download/clipboard remain prototype affordances.
- **Notification placement decision (U3):** P-277 placement remains open; no notification navigation was invented. P-277 placement and access boundaries preserved.
- **No 404 surface:** Unknown hash routes fall back to Sites; unchanged from P-O.7.

## Changes relative to P-O.7

- `P-O.8.html`: version labels/titles (`P-O.8`), added A.5 Refactoring UI foundation (spacing/type/color/shadow/radius variables + component rules + context overrides), replaced invalid calc, fixed contrast, replaced inline margins with scale classes.
- `P-O.8-workbench.js`: version-specific supporting module, unchanged functionally; now styled by the shared foundation via existing classes (`.panel`, `.stack`, `.badge`, `.primary`, `.danger`, `.notice`, labels, inputs).
- All 148 state registrations, 11 groups, 64 routes, A.1–A.4 corrections and preserved tokens retained verbatim where applicable.
- Protected historical/shared files (`P-I.6/7/8`, `P-O.6/7`, `WF-037-account/help.js`, `P-I.2.css`, `WF-035.css`, `WF-038.css`, `P-O.2.css`, `P-O.1-workbench.css`, `P-O.1-account.css`) unchanged vs HEAD.

## Validation results

**Portable source-level harness:** `03_design/validation/validate-039-part2.js` (Node built-ins only). See `03_design/validation/039-part2-results.md` for observed output.

**Limitations:** No real browser, rendered screenshots, accessibility-tree, keyboard traversal, target-device demo, contrast measurement under loaded fonts, or independent usability scoring. `V9-01`–`V9-15` remain open; no V9 item completed. Session 039 remains open (Part 3 not started).

**Delegation disclosure:** Direct CoS execution in this session; no subagents, no executive/worker assignments, no independent review, no model switches, no fabricated approvals. Self-authored; requires independent review and CEO acceptance of verdict before acceptance.

**Authority/escalation:** No spending, external service, paid tool or subscription used. No consequential product-flow change. U1–U4/V1–V4 are open decisions/deferrals escalated as noted.

## Attribution and status

- **Task:** Stage 03, Session 039 Part 2, Task A.5 — Refactoring UI visual refinement (V8 organization prototype).
- **Skill:** `SKILLS/refactoring-ui/SKILL.md` with `03_design/wireframes/wireframeReview.md` Task A.5.
- **Baseline:** `03_design/prototypes/P-O.7.html`; version-specific `P-O.8-workbench.js`; read-only `P-O.2.css`, `P-O.1-workbench.css`, `P-O.1-account.css`, `WF-035.css`, `WF-038.css`.
- **Deliverables:** `03_design/prototypes/P-O.8.html`, `P-O.8.md`, `P-O.8-workbench.js`, `03_design/039-part2-a5-audit.md`, `03_design/validation/validate-039-part2.js`, `03_design/validation/039-part2-results.md`.
- **Execution mode:** Direct CoS execution; no delegation, browser run, independent review or fabricated evidence.
- **Status:** Source implementation complete; source-level verdict 8/8 diagnostic rows corrected (10/10 system). Awaiting independent review. Session 039 remains open; Part 3 not started.
