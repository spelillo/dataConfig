# Session 039 Part 1 — A.5 Refactoring UI audit and implementation

**PROJECT:** dataConfig  
**STAGE:** 03 — Design / Prototypes  
**SESSION:** 039 · Part 1 — Task A.5 (individual account prototype)  
**BASELINE:** P-I.7 (V7, Session 038, A.4 source-complete)  
**DELIVERABLE:** P-I.8 (V8 individual-account prototype)  
**DATE:** 2026-12-26  
**STATUS:** Source implementation and portable source validation complete; independent review and CEO acceptance pending; Session 039 remains open (Part 2 not started)  
**REPOSITORY:** https://github.com/spelillo/dataConfig · **BRANCH:** main

## Executive summary

Task A.5 applies `SKILLS/refactoring-ui/SKILL.md` (Task A.5 of `03_design/wireframes/wireframeReview.md`) to the individual-account prototype. P-I.8 is derived from P-I.7 and retains **94 registered state examples across 9 groups and 41 routes** — unchanged.

The P-I.8 baseline committed at session start contained only 12 lines of A.5 CSS: unused spacing/radius/shadow variables plus generic heading/button/panel overrides that did not alter rendered hierarchy. That was not a substantive A.5 implementation. P-I.8 replaces it with a complete, applied visual foundation — constrained scales for spacing, type, color, surfaces, borders and shadows — wired to actual rendered classes and elements.

All A.1–A.4 corrections are preserved. No shared/read-only asset was modified (`P-I.2.css`, `WF-035.css`, `WF-037-account.js`, `WF-037-help.js`, `P-I.6/7`, `P-O.6/7` all unchanged vs HEAD).

## Scope and inventory

Reconciled registered state examples (94), unchanged from P-I.7:

| Group | Count | Source | Routes / scenarios |
|---|---:|---|---|
| Usage and billing | 9 | Inline `P-I.8.html` | `#usage` (base, usage-loading, usage-error, credits-low, credits-last, credits-empty, shortfall, free), `#billing` |
| Storage | 5 | Inline | `#usage` (storage-80, storage-90, storage-100, storage-generate, storage-upload) |
| Personal dashboard | 10 | Inline | `#dashboard` (base, first, first-save, save-failed, recent, clarify, stopped, empty-after, inventory-loading, inventory-error) |
| Session and return | 2 | Inline | `#expired`, `#active-run` |
| Access and registration | 13 | Inline | `#welcome`, `#account-type`, `#register` (base, provider-missing, register-error), `#verify` (base, verify-expired), `#login` (base, login-error), `#reset`, `#reset-verify` (base, reset-expired), `#reset-password` |
| Individual onboarding | 2 | Inline | `#onboarding` (base, onboarding-custom) |
| Account and profile | 14 | `P-I.8-account.js` | `#account`, `#profile` (base, profile-error, profile-denied), `#notification-preferences` (base, preferences-error), `#notifications` (base, notifications-empty, notifications-loading, notifications-error, notifications-revoked, notifications-active), `#logout` (base, logout-active) |
| Closure and retention | 10 | `P-I.8-account.js` | `#closure` (base, closure-identity-error), `#closure-active`, `#closure-review` (base, closure-empty, closure-unknown), `#closed`, `#retention-warning`, `#retention-reminder`, `#retention-closed` |
| Help and support | 29 | `P-I.8-help.js` | 18 routes / 29 examples |
| **Total** | **94** | 3 sources | **41 unique routes** |

## Method

- **Skill:** `SKILLS/refactoring-ui/SKILL.md`; wireframeReview.md Task A.5.
- **Lenses:** Quick Diagnostic (8 rows) + seven principles: visual hierarchy, spacing & sizing, typography, color, depth & shadows, images & icons, layout & composition.
- **Method:** Source inspection of every render branch (inline + version-specific modules) against the 8 diagnostic rows; grayscale-first hierarchy; WCAG AA contrast (4.5:1 body / 3:1 large); spacing limited to 4/8/16/24/32/48/64; type scale 12/14/16/18/20/24/30/36; transparent-dark shadows matched to elevation.
- **Not valid as acceptance evidence:** no browser rendering, computed styles, accessibility tree, keyboard traversal, target-device walkthrough, or formal usability scoring. Deferred to V9 (V9-01–V9-15).

## A.5 Quick Diagnostic results (94 states)

All 8 diagnostic rows assessed across every registered state. Findings grouped below with shared implementations.

| # | Diagnostic | Pre-A.5 state | Post-A.5 state | Finding IDs |
|---|---|---|---|---|
| 1 | Hierarchy reads when squinting | Competing emphasis; near-black primary; value/label parity | Brand primary; Cal Sans headings tight; values emphasized; labels de-emphasized | F1, F3, F7 |
| 2 | Works in grayscale | Color carried hierarchy (navy #162456, #111) | Size/weight/spacing carry hierarchy; color as accent only | F1, F5 |
| 3 | Enough white space | Dense; arbitrary margins (44/35/17/13/18px) | Scale 4/8/16/24/32/48/64; normalized panel/gap | F2 |
| 4 | Labels de-emphasized vs. values | Labels 550/13px, competitive | label/dt: text-sm, 600, ink-600, uppercase; values base/medium ink | F3 |
| 5 | Spacing on consistent scale | Arbitrary px values throughout | `.p-*`/`.gap-*`/`.mt-*`/`.mb-*` utilities; inline margins replaced | F2 |
| 6 | Text width constrained | Many unconstrained paragraphs | body paragraphs in content containers → 65ch | F4 |
| 7 | Contrast sufficient | #555b65 body borderline; lighter secondary | body ink-600 (#4b5563 ≈ 7:1); headings ink (#111827); three text levels | F5 |
| 8 | Shadows appropriate elevation | Border-only panels; opaque dialog shadow | shadow scale sm/md/lg/xl transparent-dark; panels sm, dialogs xl | F6 |

## Findings and implemented corrections

| ID | Finding (Refactoring UI lens) | Severity | States affected | Implementation |
|---|---|---:|---|---|
| F1 | A.5 baseline was 12 lines of unused variables + generic overrides; no rendered change. | 3 | All 94 | Replaced with applied foundation in `P-I.8.html`: spacing/type/color/shadow/radius variables wired to `.panel`, `.stack`, buttons, inputs, labels, tables, dialogs, shell, states. |
| F2 | Arbitrary spacing values broke the spacing scale. | 2 | All 94 | `.p-1/2/4/6/8/12/16`, `.gap-2/4/6/8`, `.mt-4/6/8/12`, `.mb-4/6/8/12`; inline arbitrary margins replaced with scale classes. |
| F3 | Labels competed with values. | 2 | All 94 (every form/field/meta) | `label`/`dt`: text-sm, font-semibold, ink-600, uppercase, tracked; `dd`/values emphasized. |
| F4 | Body text width unconstrained. | 2 | Dashboard, usage, account, Help long copy | `.stack/.panel/.welcome037/.acct037/.help037/.acct-mail/.acct-message p` → 65ch. |
| F5 | Contrast below/near AA; darkest inconsistent. | 2 | All 94 (body/secondary text) | body ink-600 (#4b5563); headings ink (#111827); ink/600/400 three levels; darkest #111827 not #000. |
| F6 | Depth not legible; panels flat, dialog opaque shadow. | 2 | All panels/dialogs | panels border + shadow-sm; dialogs shadow-xl; transparent-dark scale; no opaque gray. |
| F7 | Buttons lacked primary/secondary/tertiary hierarchy; primary near-black. | 2 | All 94 (every action) | primary brand-filled (#2563eb); outline secondary; link tertiary; danger red; consistent padding/min-height/radius. |
| F8 | Inputs lacked focus ring; error state bare border. | 1 | All 94 (every form) | focus-visible 3px brand ring; `[aria-invalid]` error border + inset shadow; semantic `.error`/`.notice.error`. |

## Traceability — finding → implementation → states

Every finding is implemented in the shared foundation in `P-I.8.html`, which styles the rendered classes used across all 94 states:

- `.panel`, `.stack` → F1 (hierarchy), F2 (spacing), F6 (depth), F5 (contrast via text levels)
- `label`, `dt`, `dd` → F3 (labels vs values), F5 (contrast)
- `button`, `.primary`, `.outline`, `.danger`, `.link` → F1/F7 (button hierarchy)
- `input`, `textarea`, `select`, `[aria-invalid]`, `.error`, `.notice.error` → F5/F8 (contrast, focus, errors)
- `table`, `th`, `td` → F3 (de-emphasized headers), F5 (contrast)
- `dialog`, `#sheet-close` → F6 (elevation)
- `#rail`, `#topbar`, `#app`, `.skip` → shell consistency
- `.empty-state`, `.loading-state`, `.error-state`, `.state-actions` → secondary/exceptional state treatment
- `.p-*`, `.gap-*`, `.mt-*`, `.mb-*` → F2 (spacing scale), applied to shell and components
- `.max-w-prose` / `p` constraint → F4 (text width), applied globally to content paragraphs

Because the foundation styles shared rendered classes, a single CSS change corrects each finding across all 94 states and all shell surfaces (navigation, topbar, credits meter, dialog, toast, sheet, state review page). Version-specific modules (`P-I.8-account.js`, `P-I.8-help.js`) introduce no conflicting overrides; they render existing classes now governed by the foundation.

## Secondary and exceptional states

Loading, empty, disabled, error, success and recovery states receive the same foundation treatment:

- **Loading:** `.loading-state` (centered, 65ch), panels shadow-sm, status text ink-600; usage-loading/inventory-loading use Retry as single primary (A.4 J5 preserved).
- **Empty:** `.empty-state` (centered, 65ch, padded); notifications-empty/dashboard-empty-after use a single hero primary action.
- **Disabled:** `:disabled` opacity 0.55 + not-allowed cursor; Mark all disabled when no unread (A.3 preserved).
- **Error:** `.error`/`.notice.error` semantic red; `[aria-invalid]` error border + inset shadow; A.3 error association/clearing preserved (shortfall/profile/closure/revoked/unknown states).
- **Success:** `.notice.success` semantic green; badge success for Verified.
- **Recovery:** Retry as single primary on usage/inventory/search errors (A.4 J5); Check status primary on unknown closure (A.3); Resend primary on expired verify (A.4 J8).

## Preserved A.1–A.4 (regression guard)

All A.1–A.4 corrections and tokens retained in P-I.8: grouped account popover, contextual Help return, storage/credit recovery, credit-summary popover, skip link, native dialog, aria-current, focus-visible, states search, single-primary hierarchy (J5), shortfall 5% (J1), storage 99 MB/managePrimary (J2), save-failed recovery-first (J3), single loading h1 (J4), duplicate topbar create suppression (J9), duplicate Help cuts (J6), notification note removal + states copy (J7), expired verify/reset affordances (J8). Verified by `validate-039.js` (29/29 preserved tokens, 20/20 A.4 tokens).

## Open and carried-forward findings

Session 038 carried-forward items remain OPEN and are NOT silently resolved:

- **Notification visibility / placement (U3 / P-277):** internal note removed from rendered UI (preserved in P-I.8 A.4 layer); notification entry placement decision remains with Product. No notification navigation invented. P-277 placement and access boundaries preserved.
- **Regression coverage:** comprehensive V9 regression testing deferred (V9-04); source-level `validate-039.js` is the regression guard for this session.
- **Steps-to-value (U1):** open product decision, not addressed in A.5.
- **Production copy (U2):** prototype-only disclaimers retained; production pass deferred.
- **V9 items V1–V4:** rendered visual quality, computed contrast/typography, accessibility-tree/keyboard/device walkthrough, independent QA — all deferred to V9.

## Validation results

`03_design/validation/validate-039.js` — Node built-ins, no npm dependencies. Observed result in `03_design/validation/039-results.md`.

No protected historical/shared file modified (git diff clean). No P-O.8 artifact created (Part 1 scope boundary respected).

**Delegation disclosure:** Direct CoS execution; no subagents, no executive/worker assignments, no independent review, no model switches, no fabricated approvals. Self-authored; requires independent review and CEO acceptance before acceptance.

**Authority/escalation:** No spending, external service, paid tool or subscription used. No consequential product-flow change. Open decisions (U1–U3, V1–V4) escalated as noted.

## Attribution and status

- **Task:** Stage 03, Session 039 Part 1, Task A.5 — Refactoring UI audit + implementation.
- **Skill:** `SKILLS/refactoring-ui/SKILL.md`; `03_design/wireframes/wireframeReview.md` Task A.5.
- **Baseline:** `03_design/prototypes/P-I.7.html`; version-specific `P-I.8-account.js`, `P-I.8-help.js`.
- **Deliverables:** `03_design/prototypes/P-I.8.html`, `P-I.8.md`, `P-I.8-account.js`, `P-I.8-help.js`, `03_design/039-part1-a5-audit.md`, `03_design/validation/validate-039.js`, `03_design/validation/039-results.md`.
- **Status:** Source implementation complete; source-level verdict 8/8 diagnostic rows corrected (applied system 10/10). Awaiting independent review. Session 039 remains open; Part 2 not started.
