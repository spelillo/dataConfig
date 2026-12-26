# Session 039 Part 3 — Cross-Prototype Visual Reconciliation (A.5)

**PROJECT:** dataConfig  
**STAGE:** 03 — Design / Prototypes  
**SESSION:** 039 · Part 3 — Task A.5 Cross-Prototype Reconciliation  
**TARGET:** P-I.8 and P-O.8  
**DATE:** 2026-12-26  
**REFERENCE:** Commit 7ef982a (Part 2 completion)  
**REPOSITORY:** https://github.com/spelillo/dataConfig · **BRANCH:** main

## 1. Reconciliation scope

Systematically compared P-I.8 (individual, 94 states / 9 groups / 41 routes) and P-O.8 (organization, 148 states / 11 groups / 64 routes) against the complete Refactoring UI skill. Combined inventory: **242 registered state examples**.

## 2. Common V8 visual baseline (shared foundation)

Both prototypes share a common applied CSS foundation in their respective HTML files. The foundation targets rendered classes and elements — it is not unused variables. The common foundation governs shared components (panels, buttons, inputs, labels, tables, dialogs, notices, badges, empty/loading/error states, shell). Prototype-specific surfaces (e.g., P-I.8 `.a037` welcome card, P-O.8 `.workspace040` site stats) use the same variables but retain component-internal padding/gap values documented as justified exceptions below.

| Scale | Values | Applied to |
|---|---|---|
| Spacing | 4/8/16/24/32/48/64px (`--s-1` through `--s-16`) | `.p-*`, `.gap-*`, `.mt-*`, `.mb-*`, shell padding/gaps |
| Type size | 12/14/16/18/20/24/30/36px (`--text-xs` through `--text-4xl`) | `.text-*`, heading elements |
| Type weight | 400/500/600/700 (`--fw-normal` through `--fw-bold`) | `.fw-*`, labels, buttons, headings |
| Line height | 1.2 / 1.5 / 1.75 (`--lh-tight`, `--lh-normal`, `--lh-relaxed`) | `.leading-*`, body text |
| Color — ink | `#111827` (`--ink`) | Headings, values, body base |
| Color — ink-600 | `#4b5563` (`--ink-600`) | Body text, labels, secondary text |
| Color — ink-400 | `#6b7280` (`--ink-400`) | Table headers, `dt` labels, de-emphasized text |
| Color — brand | `#162456` (`--brand`, navy, P-278) | Primary buttons, links, active nav, icons |
| Color — brand-bg | `#e8eef7` (`--brand-bg`) | Notice backgrounds |
| Color — brand-border | `#c7d2ea` (`--brand-border`) | — |
| Color — line | `#e5e7eb` (`--line`) | Borders, dividers |
| Color — line-strong | `#d1d5db` (`--line-strong`) | Outline button borders |
| Color — surface | `#ffffff` (`--surface`) | Panel backgrounds, inputs |
| Color — surface-muted | `#f9fafb` (`--surface-muted`) | Muted surfaces, hover states |
| Shadow — sm | `0 1px 2px rgba(0,0,0,0.05)` (`--shadow-sm`) | Panels, cards |
| Shadow — xl | `0 20px 25px rgba(0,0,0,0.10)` (`--shadow-xl`) | Dialogs, sheets |
| Radius | 10px (`--radius`) | Panels, buttons, inputs, dialogs |

### Component rules (shared foundation for common components)

Common component rules use the same variables in both prototypes. Prototype-specific surfaces (e.g., `.a037`, `.workspace040`, `.acct037`, `.help037`) use the same color variables but retain component-internal padding/gap values documented as justified exceptions.

| Component | P-I.8 | P-O.8 | Status |
|---|---|---|---|
| `.panel`, `.card` | border + shadow-sm + radius | border + shadow-sm + radius | Shared foundation |
| `.stack` | grid gap var(--s-4) | grid gap var(--s-4) | Shared foundation |
| `label`/`dt` | text-sm, fw-semibold, ink-600, uppercase | text-sm, fw-semibold, ink-600, uppercase | Shared foundation |
| `dd` | text-base, fw-medium, ink | text-base, fw-medium, ink | Shared foundation |
| `.primary` | brand-filled, min-height 39px | brand-filled, min-height 39px | Shared foundation |
| `.outline` | line-strong border, ink text | line-strong border, ink text | Shared foundation |
| `.danger` | error-filled | error-filled | Shared foundation |
| `.link` | transparent, brand color | transparent, brand color | Shared foundation |
| `input`/`textarea`/`select` | line border, radius, surface bg | line border, radius, surface bg | Shared foundation |
| `:focus-visible` | 3px brand ring | 3px brand ring | Shared foundation |
| `[aria-invalid]` | error border + inset shadow | error border + inset shadow | Shared foundation |
| `.notice` | brand-bg bg, brand text | brand-bg bg, brand text | Shared foundation |
| `.notice.error` | error-bg bg, error text | error-bg bg, error text | Shared foundation |
| `.notice.success` | success-bg bg, success text | success-bg bg, success text | Shared foundation |
| `table`/`th`/`td` | collapse, line borders, ink-400 headers | collapse, line borders, ink-400 headers | Shared foundation |
| `.badge` | surface-muted bg, ink-600 text | surface-muted bg, ink-600 text | Shared foundation |
| `.badge.success` | success-bg bg, success text | success-bg bg, success text | Shared foundation |
| `dialog` | line border, radius, shadow-xl | line border, radius, shadow-xl | Shared foundation |
| `.empty-state` | center, 65ch max-width | center, 65ch max-width | Shared foundation |
| `.loading-state` | center, padding var(--s-12) | center, padding var(--s-12) | Shared foundation |
| `.error-state` | center, padding var(--s-12) | center, padding var(--s-12) | Shared foundation |
| `.state-actions` | flex gap var(--s-2) | flex gap var(--s-2) | Shared foundation |
| `#rail` | #fafafa bg, line border-right | #fafafa bg, line border-right | Shared foundation |
| `#rail nav .active` | brand-bg bg, brand text | brand-bg bg, brand text | Shared foundation |
| `#topbar` | line border-bottom | line border-bottom | Shared foundation |
| `#app` | max-width 1192px, calc(100% - 80px) | max-width 1192px, calc(100% - 80px) | Shared foundation |
| `.skip` | fixed, focus-visible top:10px | fixed, focus-visible top:10px | Shared foundation |

### Claim boundaries (source level only)

The following claims are **source-level only** and do not constitute rendered acceptance:

- "Hardcoded colors replaced with CSS variables": Verified by source inspection for the specific hardcoded colors checked (#315bb5, #9b2525, #9ca3af, #2563eb, #555b65, #1e40af, #edcece, #e2e4e8, #f2f5fa, #d9e0ef, #e0e3e8, #f4f6fa, #eceff6, #c7d1db, #b7c4d1, #dfe1e5, #f0f2f7) in HTML and version-specific JS modules. Other hardcoded layout values (e.g., component padding 9px 13px, notice padding 13px 16px) remain as justified exceptions. Computed/rendered color verification deferred to V9.
- "Focus outline fix applied": `.help037 h1:focus{outline:none}` changed to `:focus-visible{outline:3px solid var(--brand)}` in P-I.8-help.js source. Rendered focus indicator verification deferred to V9.
- "All registered states validated": Source-level registration, group counts, route uniqueness, and wiring verified. Rendered state validation deferred to V9.

### Justified exceptions (component-internal, not on scale)

These are deliberate deviations from the spacing scale where component proportions require finer granularity:

| Exception | Prototype | Rationale |
|---|---|---|
| Button padding 9px 13px, min-height 39px | Both | WF-035/Cal.com component proportions; scale steps too coarse |
| Notice padding 13px 16px, border-radius 9px | Both | WF-035 component proportions |
| Input padding 10px 12px, min-height 42px | Both | WF-035 component proportions |
| Badge padding 4px 9px, border-radius 6px | Both | WF-035 component proportions |
| Dialog padding 25px | Both | WF-035 component proportions |
| P-I.8 `.a037 .a-welcome` padding 44px 35px, gap 17px | P-I.8 only | Individual welcome card specific proportions |
| P-I.8 `.a037 .a-callout` padding 16px | P-I.8 only | Individual callout specific proportions |
| P-I.8 `.a037 .a-illustration` padding 21px, min-height 145px | P-I.8 only | Individual illustration card specific proportions |
| P-I.8 `.acct037 .acct-card` padding 13px 0, gap 16px | P-I.8 only | Individual account card specific proportions |
| P-I.8 `.acct037 .acct-message` padding 14px, gap 9px | P-I.8 only | Individual message card specific proportions |
| P-I.8 `.acct037 .acct-mail` padding 24px | P-I.8 only | Individual mail card specific proportions |
| P-I.8 `.industry037 .ind-pop` padding 9px | P-I.8 only | Individual industry picker popup proportions |
| P-O.8 `.workspace040 .site-stat` padding var(--s-6), min-height 150px | P-O.8 only | Organization site stat card specific proportions |
| P-O.8 `.workspace040 .site-tile` 42px × 42px | P-O.8 only | Organization site tile icon proportions |
| P-O.8 `.workspace040 .avatar040` 38px × 38px | P-O.8 only | Organization avatar proportions |

## 3. Intentional organization-specific differences

These differences are **not** inconsistencies — they reflect different user tasks and information architectures:

| Area | P-I.8 (Individual) | P-O.8 (Organization) | Rationale |
|---|---|---|---|
| Navigation | Personal dashboard, usage, billing, account | Sites, workbench, datasets, memberships, copy/replicate | Individual manages personal data; org manages shared Sites |
| Shell | `#rail` with Help + credits | `#rail` with org switcher + scoped site nav | Org needs multi-Site scoping; individual does not |
| Page containers | `.welcome037`, `.acct037`, `.help037` | `.workspace040`, `.acct040`, `.help040` | Different class namespaces per prototype version |
| Site management | N/A | `.site-grid`, `.site-stat`, `.site-empty` | Only org prototype has Sites |
| Member directory | N/A | `.member-list`, `.avatar040` | Only org prototype has membership |
| Workbench | N/A | `.wb-steps`, `.wb-tabs`, `.wb-cards`, `.wb-progress` | Only org prototype has configuration authoring |
| Context overrides | None needed | `.acct040`/`.help040` equal-specificity overrides | P-O.1-account.css has higher-specificity selectors requiring overrides |

## 4. R1–R4 disposition

| Review finding | Disposition | Evidence |
|---|---|---|
| **R1** Hardcoded passing assertion (`check(..., true)`) | **CORRECTED** | Replaced with meaningful check verifying P-I.8 Part 2 corrections (navy brand, #6b7280 contrast, fixed calc) are present and old values absent |
| **R2** Historical asset integrity vs HEAD | **CORRECTED** | Both validators now compare protected files against pinned baseline commit `287951c` instead of HEAD; P-I.8 excluded from "unchanged" check (authorized Part 2 modifications verified separately) |
| **R3** Inconsistent validation totals | **CORRECTED** | Both validators rerun: P-I.8 28/28 passed, P-O.8 24/24 passed. Reports agree with observed results |
| **R4** Visual consistency reconciliation | **CORRECTED** | Focus ring unified to var(--brand); notice color unified to var(--brand); invalid `outline:0`/`outline:none` removed from #app; hardcoded colors (#315bb5, #9b2525, #555b65, #9ca3af, #2563eb, #1e40af, #edcece, #e2e4e8, #f2f5fa, #d9e0ef, #e0e3e8, #f4f6fa, #eceff6, #c7d1db, #b7c4d1, #dfe1e5, #f0f2f7) replaced with CSS variables; `.help037 h1:focus{outline:none}` accessibility regression fixed. Source-level only — rendered acceptance deferred to V9. |

## 5. Corrections implemented

### P-I.8.html
- Inline `#account .group` style: hardcoded `gap:4px/padding:8px/color:#555b65` → CSS variables
- Focus ring: hardcoded `#315bb5` → `var(--brand)`
- Notice color: hardcoded `#1e40af` → `var(--brand)`
- Removed `outline:0` from `#app`
- Injected stylesheet: all hardcoded colors replaced with CSS variables (`#162456`→`var(--brand)`, `#555b65`→`var(--ink-600)`, `#27643c`→`var(--success)`, `#9b2525`→`var(--error)`, `#f8f9fb`→`var(--surface-muted)`, `#e0e3e9`→`var(--line)`, `#f4f6fa`→`var(--surface-muted)`, `#eceff6`→`var(--surface-muted)`, `#dfe1e5`→`var(--line)`, `white`→`var(--surface)`, `#16245616` shadow→`var(--shadow-md)`, `#f0f2f7`→`var(--surface-muted)`)
- Provider button icon colors: `#315aa8`/`#355b96` → `var(--brand)`
- Inline `style="max-width:760px;margin:auto"` → `.narrow` class + `style="margin:auto"` (justified layout exception)
- Added `.narrow{max-width:760px;width:100%}` utility

### P-I.8-account.js
- `.acct037 .acct-meta dt` color: `#555b65` → `var(--ink-600)`
- `.acct037 .acct-danger` border-color: `#edcece` → `var(--error-border)`
- `.acct037 .acct-card` gap: `16px` → `var(--s-4)`; border-bottom: `#e5e7eb` → `var(--line)`
- `.acct037 .acct-message` border: `#e2e4e8` → `var(--line)`; border-radius: `10px` → `var(--radius)`
- `.acct037 .acct-message.unread` background: `#f2f5fa` → `var(--surface-muted)`; border-color: `#d9e0ef` → `var(--line)`
- `.acct037 .acct-message-time` color: `#555b65` → `var(--ink-600)`
- `.acct037 .acct-mail` border: `#e0e3e8` → `var(--line)`; border-radius: `12px` → `var(--radius)`; background: `white` → `var(--surface)`
- `.acct037 .acct-mail-meta` border-bottom: `#e5e7eb` → `var(--line)`
- Inline `style="max-width:730px"` → `.narrow` class
- Inline `style="max-width:760px"` → `.narrow` class

### P-I.8-help.js
- `.help037 input/select/textarea` border: `#b7c4d1` → `var(--line)`; border-radius: `8px` → `var(--radius)`; background: `var(--white,#fff)` → `var(--surface)`
- `.help037 .actions` gap: `8px` → `var(--s-2)`
- `.help037 h1:focus{outline:none}` → `.help037 h1:focus-visible{outline:3px solid var(--brand);outline-offset:2px}` (accessibility fix)
- `.help037 .thread` border-bottom: `#c7d1db` → `var(--line)`

### P-O.8.html
- Notice color: `#1e3a5f` → `var(--brand)` (both main and context-override rules)
- Removed `#app:focus{outline:none}` and `outline:0` from `#app`

### P-O.8-workbench.js
- No changes needed (only dynamic progress bar width, which is legitimate)

### Validators
- `validate-039.js`: Replaced hardcoded `true` assertion with meaningful P-I.8 correction check; changed historical integrity comparison from HEAD to baseline `287951c`; added R4 hardcoded color and outline assertions
- `validate-039-part2.js`: Replaced hardcoded `true` assertion with meaningful P-I.8 correction check; changed historical integrity comparison from HEAD to baseline `287951c` (excluding P-I.8); added R4 hardcoded color and outline assertions

## 6. Validation results

| Validator | Result | Command |
|---|---|---|
| `validate-039.js` (P-I.8) | **28 passed, 0 failed** | `node 03_design/validation/validate-039.js` |
| `validate-039-part2.js` (P-O.8) | **24 passed, 0 failed** | `node 03_design/validation/validate-039-part2.js` |

### Historical asset integrity (vs baseline `287951c`)
- All protected historical assets (P-I.6, P-I.7, P-O.6, P-O.7, shared CSS/JS) unchanged vs pinned baseline
- P-I.8.html/P-I.8.md authorized Part 2 modifications verified separately (navy brand, #6b7280 contrast, fixed calc)

## 7. Remaining risks and blockers

- **No rendered/browser acceptance:** V9-01–V9-15 open; source-level verdict is not final acceptance
- **Independent QA not performed:** required before CEO acceptance; no subagent/executive review used (direct CoS execution only)
- **Notification placement (U3 / P-277):** rendered internal note removed (A.4 J7 preserved); placement decision remains with Product — NOT silently decided
- **Steps-to-value (U1):** open product decision, CEO authorization needed for any flow change
- **Production copy (U2):** prototype-only disclaimers retained intentionally; production pass deferred
- Session 039 remains open; Part 4 not started

## 8. Attribution

Direct CoS execution; no subagents, no executive/worker assignments, no independent review, no model switches, no fabricated approvals. Self-authored; requires independent review and CEO acceptance before acceptance.
