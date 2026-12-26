# Session 039 Part 2 — A.5 Refactoring UI audit and implementation (organization prototype)

**PROJECT:** dataConfig  
**STAGE:** 03 — Design / Prototypes  
**SESSION:** 039 · Part 2 — Task A.5 (organization account prototype)  
**BASELINE:** P-O.7 (V7, Session 038, A.4 source-complete)  
**DELIVERABLE:** P-O.8 (V8 organization/Sites/Workbench prototype)  
**DATE:** 2026-12-26  
**STATUS:** Source implementation and portable source validation complete; independent review and CEO acceptance pending; Session 039 remains open (Part 3 not started)  
**REPOSITORY:** https://github.com/spelillo/dataConfig · **BRANCH:** main

## Executive summary

Task A.5 applies `SKILLS/refactoring-ui/SKILL.md` (Task A.5 of `03_design/wireframes/wireframeReview.md`) to the organization prototype. P-O.8 is derived from P-O.7 and retains **148 registered state examples across 11 groups and 64 routes** — unchanged.

The P-O.7 baseline had **no A.5 visual foundation at all** — it relied entirely on shared stylesheets using arbitrary spacing/typography values with no constrained scale. P-O.8 adds a complete, applied Refactoring UI foundation — constrained scales for spacing, type, color, surfaces, borders and shadows — wired to actual rendered classes and elements.

All A.1–A.4 corrections are preserved. No shared/read-only asset was modified (`P-O.2.css`, `P-O.1-workbench.css`, `P-O.1-account.css`, `WF-035.css`, `WF-038.css` all unchanged vs HEAD).

P-I.8 was also corrected as part of this session (brand color → navy #162456, contrast → #6b7280, invalid calc fixed) and is committed separately.

## Scope and inventory

Reconciled registered state examples (148), unchanged from P-O.7:

| Group | Count | Source |
|---|---:|---|
| Organization navigation and access | 5 | Inline `P-O.8.html` |
| Find and create organization Sites | 11 | Inline |
| Site overview and collaboration | 13 | Inline |
| Recipient Site invitation | 11 | Inline |
| Site settings and deletion | 7 | Inline |
| Copy and replicate shared resources | 11 | Inline |
| Configurations and authoring | 17 explicit + 5 mapped editor-1..5 = 22 | `P-O.8-workbench.js` |
| Generation and retained data | 19 | `P-O.8-workbench.js` |
| Account and session | 8 | Inline |
| Usage, billing and closure | 12 | Inline |
| Help and support | 29 | Inline |
| **Total** | **148** | 2 sources |

Routes: 64 unique, including 4 dynamically-mapped editor routes (editor-1, editor-2, editor-4, editor-5) captured alongside explicit registrations.

Secondary/exceptional states included: loading (sites-loading, overview-loading, run-progress loading), empty (site-empty, member-empty, preview-empty), disabled (workbench read-only, restricted access), error (site-create-error, overview-error, site-settings-error, replication-failed, integrity-failed, notifications-revoked), success (badge Verified, accepted results), recovery (retry on sites/overview errors, Check status on closure, Resend on expired invites).

## Method

- **Skill:** `SKILLS/refactoring-ui/SKILL.md`; wireframeReview.md Task A.5.
- **Lenses:** Quick Diagnostic (8 rows) + seven principles: visual hierarchy, spacing & sizing, typography, color, depth & shadows, images & icons, layout & composition.
- **Method:** Source inspection of every render branch (inline + workbench module) against the 8 diagnostic rows; grayscale-first hierarchy; WCAG AA contrast (4.5:1 body / 3:1 large); spacing limited to 4/8/16/24/32/48/64; type scale 12/14/16/18/20/24/30/36; transparent-dark shadows matched to elevation.
- **Not valid as acceptance evidence:** no browser rendering, computed styles, accessibility tree, keyboard traversal, target-device walkthrough, or formal usability scoring. Deferred to V9 (V9-01–V9-15).

## A.5 Quick Diagnostic results (148 states)

All 8 diagnostic rows assessed across every registered state. Findings grouped below with shared implementations.

| # | Diagnostic | Pre-A.5 state | Post-A.5 state | Finding IDs |
|---|---|---|---|---|
| 1 | Hierarchy reads when squinting | Competing emphasis; no brand consistency | Navy primary; Cal Sans headings tight; values emphasized; labels de-emphasized | O1, O2, O6 |
| 2 | Works in grayscale | Color carried hierarchy inconsistently | Size/weight/spacing carry hierarchy; color as accent only | O1, O3 |
| 3 | Enough white space | Dense; arbitrary spacing throughout | Scale 4/8/16/24/32/48/64; normalized gaps/padding | O4, O5 |
| 4 | Labels de-emphasized vs. values | Labels competitive in forms | label/dt: text-sm, 600, ink-600, uppercase; values emphasized | O6 |
| 5 | Spacing on consistent scale | Arbitrary px values throughout | `.p-*`/`.gap-*`/`.mt-*`/`.mb-*` utilities; inline margins replaced | O4, O5 |
| 6 | Text width constrained | Many unconstrained paragraphs | body paragraphs → 65ch; site-empty → 52ch | O6 |
| 7 | Contrast sufficient | #9ca3af labels fail AA (2.4:1) | body ink-600 (#4b5563); headings ink (#111827); ink-400 #6b7280 (4.65:1) | O3 |
| 8 | Shadows appropriate elevation | Border-only panels; inconsistent dialogs | shadow scale sm/md/lg/xl transparent-dark; panels sm, dialogs xl | O7 |

## Findings and implemented corrections

| ID | Finding (Refactoring UI lens) | Severity | States affected | Implementation |
|---|---|---:|---|---|
| O1 | No A.5 visual foundation in P-O.7 baseline. | 3 | All 148 | Complete applied foundation in `P-O.8.html`: spacing/type/color/shadow/radius variables wired to `.panel`, `.stack`, buttons, inputs, labels, tables, dialogs, shell, org surfaces. |
| O2 | Brand color not reconciled with approved navy #162456. | 2 | All 148 | --brand = #162456; --brand-bg #e8eef7; --brand-border #c7d2ea; primary buttons navy-filled; links navy; active nav navy. |
| O3 | Contrast: --ink-400 #9ca3af (2.4:1) fails WCAG AA for labels/headers. | 2 | All 148 (dt labels, th headers) | --ink-400 → #6b7280 (4.65:1); context overrides for `.acct040`/`.help040`. |
| O4 | Invalid CSS: `calc(100%-80px)` missing spaces. | 1 | Shell `#app` | Fixed to `calc(100% - 80px)`. |
| O5 | Arbitrary spacing (18px, 12px margins) broke scale. | 2 | Dialog titles, section headings | margin-bottom:18px → mb-6; margin-top:12px → mt-2. |
| O6 | Labels competed with values in org forms. | 2 | Account, profile, notifications, Help | label/dt: text-sm, 600, ink-600, uppercase; context overrides for `.acct040`/`.help040`. |
| O7 | Depth not legible; flat panels, inconsistent dialog elevation. | 2 | All panels/dialogs | Panels border + shadow-sm; dialogs shadow-xl; transparent-dark scale. |
| O8 | P-O.1-account.css higher-specificity selectors block foundation in acct040/help040 contexts. | 2 | Account, profile, notifications, Help | Equal-specificity context overrides (`.acct040 .stack`, `.help040 label`, etc.) so foundation applies uniformly. |

## Traceability — finding → implementation → states

Every finding is implemented in the shared foundation in `P-O.8.html`, which styles rendered classes across all 148 states:

- `.panel`, `.stack` → O1 (hierarchy), O2 (brand), O4 (spacing), O7 (depth)
- `label`, `dt`, `dd` → O3 (contrast), O6 (labels vs values)
- `button`, `.primary`, `.outline`, `.danger`, `.link` → O1/O2/O7 (button hierarchy, brand, depth)
- `input`, `textarea`, `select`, `[aria-invalid]`, `.error`, `.notice.error` → O3/O7 (contrast, focus, errors)
- `table`, `th`, `td` → O3 (header contrast), O6 (de-emphasized headers)
- `dialog`, `#sheet-close` → O7 (elevation)
- `#rail`, `#topbar`, `#app`, `.skip`, `.workspace040` → shell consistency
- `.site-stat`, `.site-tile`, `.site-grid`, `.site-empty`, `.member-list`, `.avatar040` → org-specific surfaces
- `.acct040` / `.help040` context overrides → O8 (foundation applies in account/Help contexts)
- `.p-*`, `.gap-*`, `.mt-*`, `.mb-*` → O4/O5 (spacing scale)
- `.max-w-prose` / `p` constraint → O6 (text width)

## Secondary and exceptional states

Loading, empty, disabled, error, success and recovery states receive the same foundation treatment:

- **Loading:** `.loading-state` (centered, 65ch); sites-loading/overview-loading/run-progress use panels shadow-sm, status ink-600; retry as single primary (A.4 J5).
- **Empty:** `.empty-state` (centered, 65ch, padded); site-empty/member-empty/dataset-empty use hero primary actions.
- **Disabled:** `:disabled` opacity 0.55 + not-allowed cursor; workbench disabled states preserve read-only treatment.
- **Error:** `.error`/`.notice.error` semantic red; `[aria-invalid]` error border + inset shadow; site-create-error/overview-error/site-settings-error/replication-failed/integrity-failed use error styling.
- **Success:** `.notice.success` semantic green; badge success for Verified.
- **Recovery:** Retry as single primary on sites/overview errors (A.4 J5); Check status primary on unknown closure/run states (A.3); Resend primary on expired invites (A.4 J8).

## Preserved A.1–A.4 (regression guard)

All A.1–A.4 corrections retained: grouped account popover (Personal/Organization/Support), contextual Help return, credit/workbench recovery, single-primary hierarchy (J5), profile form error association/clearing (A.3), site-form errors, discard confirmation modal, navigation/hash wiring, skip link, native dialog, aria-current, focus-visible, states search. Verified by `validate-039-part2.js` (23/23 preserved tokens).

## Open and carried-forward findings

Session 038 carried-forward items remain OPEN and are NOT silently resolved:

- **Notification visibility / placement (U3 / P-277):** placement decision remains with Product. No notification navigation invented. P-277 placement and access boundaries preserved.
- **Regression coverage:** V9-04 comprehensive regression deferred; source validator is the Part 2 guard.
- **Steps-to-value (U1):** open product decision, not addressed in A.5.
- **Production copy (U2):** prototype-only disclaimers retained; production pass deferred.
- **V9 items V1–V4:** rendered visual quality, computed contrast/typography, accessibility-tree/keyboard/device, independent QA — all deferred to V9.

## Validation results

`03_design/validation/validate-039-part2.js` — Node built-ins, no npm dependencies. Observed result in `03_design/validation/039-part2-results.md`.

No protected historical/shared file modified (git diff clean). No new product functionality introduced.

**Delegation disclosure:** Direct CoS execution; no subagents, no executive/worker assignments, no independent review, no model switches, no fabricated approvals. Self-authored; requires independent review and CEO acceptance before acceptance.

**Authority/escalation:** No spending, external service, paid tool or subscription used. No consequential product-flow change. Open decisions (U1–U3, V1–V4) escalated as noted.

## Attribution and status

- **Task:** Stage 03, Session 039 Part 2, Task A.5 — Refactoring UI audit + implementation (organization prototype).
- **Skill:** `SKILLS/refactoring-ui/SKILL.md`; `03_design/wireframes/wireframeReview.md` Task A.5.
- **Baseline:** `03_design/prototypes/P-O.7.html`; version-specific `P-O.8-workbench.js`.
- **Deliverables:** `03_design/prototypes/P-O.8.html`, `P-O.8.md`, `P-O.8-workbench.js`, `03_design/039-part2-a5-audit.md`, `03_design/validation/validate-039-part2.js`, `03_design/validation/039-part2-results.md`.
- **Status:** Source implementation complete; source-level verdict 8/8 diagnostic rows corrected (applied system 10/10). Awaiting independent review. Session 039 remains open; Part 3 not started.
