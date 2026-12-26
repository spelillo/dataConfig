# P-I.8 · Refactoring UI (A.5) visual refinement

**Session 039 · Part 1 · Stage 03 — Design / Prototypes · Task A.5**  
**Baseline:** P-I.7 (V7, Session 038, A.4 source-complete)  
**Deliverable:** P-I.8 (V8 individual-account prototype) with applied Refactoring UI visual foundation  
**DATE:** 2026-12-26  
**REPOSITORY:** https://github.com/spelillo/dataConfig · **BRANCH:** main

## Executive summary

Task A.5 applies `SKILLS/refactoring-ui/SKILL.md` (Task A.5 of `03_design/wireframes/wireframeReview.md`) to the individual-account prototype. P-I.8 is derived from P-I.7 and retains **94 registered state examples across 9 groups and 41 routes** — unchanged from P-I.7.

The P-I.8 baseline committed at the start of this session contained only 12 lines of A.5 CSS: a handful of unused spacing/radius/shadow CSS variables plus generic heading/button/panel overrides that did not alter the rendered hierarchy. That was not a substantive A.5 implementation. P-I.8 replaces it with a complete, applied visual foundation — constrained scales for spacing, type, color, surfaces, borders and shadows — wired to the actual rendered classes and elements (not unused tokens).

All A.1–A.4 corrections are preserved. No shared/read-only asset was modified; all styling lives in the version-specific `P-I.8.html` (the shared `P-I.2.css`, `WF-035.css`, `WF-037-account.js`, `WF-037-help.js` remain untouched).

## Method and severity scale

- **Skill:** `SKILLS/refactoring-ui/SKILL.md`; Task A.5 in `03_design/wireframes/wireframeReview.md`.
- **Baseline:** `03_design/prototypes/P-I.7.html` (A.4 source-complete).
- **Lenses:** Quick Diagnostic (8 yes/no rows) plus the seven Refactoring UI principles: visual hierarchy, spacing & sizing, typography, color, depth & shadows, images & icons, layout & composition.
- **Method:** Source inspection of every render branch (inline access/dashboard/usage/session plus version-specific `P-I.8-account.js` and `P-I.8-help.js`) against the 8 diagnostic rows; grayscale-first hierarchy reasoning; contrast WCAG AA (4.5:1 body / 3:1 large); spacing limited to 4/8/16/24/32/48/64; type scale 12/14/16/18/20/24/30/36; shadows transparent-dark matched to elevation.
- **Severity scale:** 0 = not a problem; 1 = cosmetic/minor; 2 = material usability/focus/accessibility friction; 3 = major task friction or misleading state; 4 = catastrophic/blocking.
- **Acceptance applied:** Implement findings directly in source via the applied CSS foundation; preserve A.1–A.4 and approved functionality; no consequential product-flow change without CEO authorization.

## Scope and inventory

Reconciled registered state examples (94), unchanged from P-I.7:

| Group | Count | Source | Page routes / scenarios |
|---|---:|---|---|
| Usage and billing | 9 | Inline `P-I.8.html` | `#usage` (base, usage-loading, usage-error, credits-low, credits-last, credits-empty, shortfall, free), `#billing` |
| Storage | 5 | Inline | `#usage` (storage-80, storage-90, storage-100, storage-generate, storage-upload) |
| Personal dashboard | 10 | Inline | `#dashboard` (base, first, first-save, save-failed, recent, clarify, stopped, empty-after, inventory-loading, inventory-error) |
| Session and return | 2 | Inline | `#expired`, `#active-run` |
| Access and registration | 13 | Inline | `#welcome`, `#account-type`, `#register` (base, provider-missing, register-error), `#verify` (base, verify-expired), `#login` (base, login-error), `#reset`, `#reset-verify` (base, reset-expired), `#reset-password` |
| Individual onboarding | 2 | Inline | `#onboarding` (base, onboarding-custom) |
| Account and profile | 14 | `P-I.8-account.js` | `#account`, `#profile` (base, profile-error, profile-denied), `#notification-preferences` (base, preferences-error), `#notifications` (base, notifications-empty, notifications-loading, notifications-error, notifications-revoked, notifications-active), `#logout` (base, logout-active) |
| Closure and retention | 10 | `P-I.8-account.js` | `#closure` (base, closure-identity-error), `#closure-active`, `#closure-review` (base, closure-empty, closure-unknown), `#closed`, `#retention-warning`, `#retention-reminder`, `#retention-closed` |
| Help and support | 29 | `P-I.8-help.js` | 18 help routes / 29 examples (`help`, `help-search`, `help-topic`, `help-recovery`, `help-recovery-verify`, `help-support`, `help-review`, `help-receipt`, `help-reply-review`, `help-requests`, `help-find`, `help-detail`, `help-reply`, `help-feedback`, `help-report`; scenarios as registered) |
| **Total** | **94** | 3 sources | **41 unique routes** |

## A.5 Quick Diagnostic (8 rows)

| # | Diagnostic question | Result | Basis |
|---|---|---|---|
| 1 | Does hierarchy read when squinting (blur test)? | Corrected | Primary = brand-filled button; headings Cal Sans 36/23/18px tight; values large (30px Cal Sans metrics/capacity); labels de-emphasized (text-sm, ink-600, uppercase). Single primary per view preserved (A.4). |
| 2 | Does it work in grayscale? | Corrected | Hierarchy carried by size/weight/spacing; color (brand #2563eb, semantic red/green/amber) added last as accent only; text levels ink / ink-600 / ink-400. |
| 3 | Is there enough white space? | Corrected | Constrained spacing scale 4/8/16/24/32/48/64; panel padding and section gaps normalized; arbitrary margins collapsed to scale. |
| 4 | Are labels de-emphasized vs. values? | Corrected | All `label` and `dt` render text-sm, font-semibold, ink-600, uppercase, tight letter-spacing; values/data render ink at base-or-larger size. |
| 5 | Does spacing follow a consistent scale? | Corrected | New `.p-*`, `.gap-*`, `.mt-*`, `.mb-*` utilities on the 4/8/16/24/32/48/64 scale; inline arbitrary margins removed/replaced. |
| 6 | Is text width constrained? | Corrected | Body paragraphs in `.stack`/`.panel`/`.welcome037`/`.acct037`/`.help037`/`.acct-mail`/`.acct-message` constrained to 65ch (`max-w-prose`). |
| 7 | Do colors have sufficient contrast? | Corrected | Body text ink-600 (#4b5563) ≈ 7:1 on white (AA for 14px); headings ink (#111827); semantic colors WCAG-AA checked; darkest ink is #111827 not pure black. |
| 8 | Are shadows appropriate for elevation? | Corrected | Transparent-dark shadow scale (sm/md/lg/xl); panels shadow-sm + border; dialogs shadow-xl; no opaque-gray shadows; nothing floats without purpose. |

Scoring: all 8 diagnostic rows corrected → 8/8 = 10/10 at source level for the applied system. This is a **source-level verdict**; rendered visual quality, contrast measurement under actual browser fonts, accessibility-tree and formal usability scoring remain deferred to V9.

## Findings and implemented corrections

| ID | Finding (Refactoring UI lens) | Severity | Implementation in `P-I.8.html` / modules |
|---|---|---:|---|
| F1 | A.5 CSS baseline was 12 lines of unused variables (`--space-1…--shadow`) plus generic heading/button/panel overrides that did not change rendered hierarchy. | 3 | Replaced with a complete applied foundation: spacing/type/color/shadow/radius variables wired to `.panel`, `.stack`, buttons, inputs, labels, tables, dialogs, shell, states. |
| F2 | Arbitrary spacing values throughout (44px, 35px, 17px, 13px, 18px margins) broke the spacing scale. | 2 | Added `.p-1/2/4/6/8/12/16`, `.gap-2/4/6/8`, `.mt-4/6/8/12`, `.mb-4/6/8/12`; replaced inline arbitrary margins (`margin-top:14/15/18px`, `margin-bottom:18px`) with scale classes. |
| F3 | Labels competed with values (font-weight 550, size 13px, no clear secondary treatment). | 2 | All `label`/`dt` now text-sm, font-semibold, ink-600, uppercase, tracked; `dd`/values emphasized at base size, ink, font-medium. |
| F4 | Body text width unconstrained in dashboard metrics, usage paragraphs and account/Help copy. | 2 | `.stack p`, `.panel p`, `.welcome037 p`, `.acct037 p`, `.help037 p`, `.acct-mail p`, `.acct-message p` constrained to 65ch. |
| F5 | Contrast: body text #555b65 borderline; secondary text lighter than AA; darkest near-black used inconsistently. | 2 | Body = ink-600 (#4b5563 ≈ 7:1 on white); headings = ink (#111827); three text levels ink/600/400; darkest is #111827 not #000. |
| F6 | Depth: panels used border-only (flat); dialog used opaque shadow; elevation not legible. | 2 | Panels = border + shadow-sm; dialogs = shadow-xl; transparent-dark shadow scale; no opaque-gray shadows. |
| F7 | Buttons lacked clear primary/secondary/tertiary hierarchy (primary was near-black #111). | 2 | primary = brand-filled (#2563eb); outline = secondary; link = tertiary; danger = red; consistent padding/min-height/radius. |
| F8 | Inputs lacked a clear focus ring and error state was a bare border. | 1 | focus-visible = 3px brand ring; `[aria-invalid]` = error border + inset error shadow; `.error`/`.notice.error` = semantic red. |

### Open, deferred or out-of-scope findings

| ID | Finding | Severity | Disposition / reason |
|---|---|---:|---|
| V1 | Rendered visual quality under actual browser fonts (Inter/Cal Sans loading from Google Fonts) not verified. | — | Deferred to V9 (V9-01 rendered browser verification). |
| V2 | Contrast/typography measured against rendered computed styles, not source values. | — | Deferred to V9 (V9-02 heuristic scoring). |
| V3 | Accessibility-tree, keyboard traversal, target-device cold walkthrough. | — | Deferred to V9 (V9-03/V9-05). |
| V4 | Independent QA review of A.5 source corrections. | — | Required before acceptance; not performed in this session. |

No new severity-3 or severity-4 finding remains open. The source-level A.5 system is complete; rendered acceptance remains V9.

## Cut list

No routes, states, groups or approved capabilities removed. The only subtraction is the replacement of the non-applied 12-line A.5 baseline with the applied foundation, and removal of arbitrary inline margins conflicting with the spacing scale.

## Fix list (ranked)

1. **[Implemented, severity 3 — F1] Replace unused-variable A.5 baseline with applied foundation.** Full spacing/type/color/shadow/radius system wired to rendered classes.
2. **[Implemented, severity 2 — F2] Enforce spacing scale.** `.p-*`/`.gap-*`/`.mt-*`/`.mb-*` utilities; inline arbitrary margins replaced.
3. **[Implemented, severity 2 — F3] De-emphasize labels vs. values.** Global `label`/`dt` treatment; values emphasized.
4. **[Implemented, severity 2 — F4] Constrain text width to 65ch.** Body paragraphs in all content containers.
5. **[Implemented, severity 2 — F5] Fix contrast to WCAG AA.** ink/ink-600/ink-400 levels; semantic colors checked.
6. **[Implemented, severity 2 — F6] Establish elevation shadow scale.** Panels shadow-sm, dialogs shadow-xl, transparent-dark.
7. **[Implemented, severity 2 — F7] Button hierarchy primary/outline/danger/link.** Brand-filled primary replaces near-black.
8. **[Implemented, severity 1 — F8] Input focus ring and error state.** brand focus ring; error border/shadow.

## Back-of-the-fence findings

- **Prototype-only disclaimers (carried from A.4, U2):** `P-I.8-account.js` retains “This is a wireframe outcome. No actual account was closed.” and “The date is an illustrative fixture.” on closure/retention surfaces; verification/reset pages retain “Verification wireframe” / illustrative link scaffolding. These fail a production copy bar and are intentionally retained in this prototype (shared modules read-only; production copy pass deferred).
- **Demo-only controls:** login demo credentials/Fill demo, example verification/reset links, preview verified link, simulated download/clipboard remain prototype affordances.
- **Notification placement decision (U3):** The internal notification-placement note was removed from rendered UI (A.4 J7, preserved in P-I.8 via the A.4 layer in `P-I.8.html`). The placement decision itself remains undecided; no notification navigation was invented. P-277 placement and access boundaries preserved.
- **No 404 surface (U4):** Unknown hash routes fall back to Welcome; unchanged from P-I.7.

## Changes relative to P-I.7

- `P-I.8.html`: version labels/titles (`P-I.8`), replaced A.5 baseline CSS with applied Refactoring UI foundation (spacing/type/color/shadow/radius variables + component rules), arbitrary inline margins collapsed to scale classes, text-width constraints added to body paragraphs.
- `P-I.8-account.js`, `P-I.8-help.js`: version-specific supporting modules, unchanged functionally; now styled by the shared foundation via existing classes (`.panel`, `.acct-message`, `.help037`, labels, inputs, buttons).
- All 94 state registrations, 9 groups, 41 routes, A.1–A.4 corrections and preserved tokens retained verbatim where applicable.
- Protected historical/shared files (`P-I.6/7`, `P-O.6/7`, `WF-037-account/help.js`, `P-I.2.css`, `WF-035.css`) unchanged vs HEAD.

## Validation results

**Portable source-level harness:** `03_design/validation/validate-039.js` (Node built-ins only). See `03_design/validation/039-results.md` for observed output.

**Limitations:** No real browser, rendered screenshots, accessibility-tree, keyboard traversal, target-device demo, contrast measurement under loaded fonts, or independent usability scoring. `V9-01`–`V9-15` remain open; no V9 item completed. Session 039 remains open (Part 2 not started).

**Delegation disclosure:** Direct CoS execution in this session; no subagents, no executive/worker assignments, no independent review, no model switches, no fabricated approvals. Self-authored; requires independent review and CEO acceptance of verdict before acceptance.

**Authority/escalation:** No spending, external service, paid tool or subscription used. No consequential product-flow change. U1–U4/V1–V4 are open decisions/deferrals escalated as noted.

## Attribution and status

- **Task:** Stage 03, Session 039 Part 1, Task A.5 — Refactoring UI visual refinement (V8 individual prototype).
- **Skill:** `SKILLS/refactoring-ui/SKILL.md` with `03_design/wireframes/wireframeReview.md` Task A.5.
- **Baseline:** `03_design/prototypes/P-I.7.html`; version-specific `P-I.8-account.js`, `P-I.8-help.js`; read-only `P-I.2.css`, `WF-035.css`, `WF-037-account.js`, `WF-037-help.js`.
- **Deliverables:** `03_design/prototypes/P-I.8.html`, `P-I.8.md`, `P-I.8-account.js`, `P-I.8-help.js`, `03_design/039-part1-a5-audit.md`, `03_design/validation/validate-039.js`, `03_design/validation/039-results.md`.
- **Execution mode:** Direct CoS execution; no delegation, browser run, independent review or fabricated evidence.
- **Status:** Source implementation complete; source-level verdict 8/8 diagnostic rows corrected (10/10 system). Awaiting independent review. Session 039 remains open; Part 2 not started.
