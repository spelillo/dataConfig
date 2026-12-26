# Session 040 Part A — Cross-Prototype Design Assessment

**PROJECT:** dataConfig  
**STAGE:** 03 — Design / Prototypes  
**SESSION:** 040 · Part A — V9 Independent Holistic Design Assessment  
**DATE:** 2026-12-26  
**REPOSITORY:** https://github.com/spelillo/dataConfig  
**BRANCH:** main  
**V8 BASELINE COMMIT:** 259335d59fe8c3ae372401cc02ecba034bb240b4  
**DELIVERABLE:** 5 of 10 — Cross-prototype design assessment

---

## Current Part A result

**Assessment complete. Acceptance withheld.** The [rendered A.1–A.5 report](040-partA-rendered-report.md) supersedes the earlier source-only conclusions below. All [94 individual](040-partA-I.md) and [148 organization](040-partA-O.md) entries received visual review. See [browser validation](040-partA-validation.md), [entry evidence](evidence/040-validation/README.md) and [independent QA](040-partA-independent-QA.md).

**Shared issue.** I77/O131 and I81–83/I90/O135–137/O144 contradict their support outcomes in the breadcrumb. Both shells need label alignment. O100 and O31 additionally require independent organization recovery and sign-in tests. Preserve distinct personal and organization account scopes.

## Earlier targeted review

[Purposeful depth findings and acceptance tests](040-partA-depth.md) · [Screenshot index](evidence/040-depth/README.md)

**Shared rule, different priorities.** The [personal dashboard](evidence/040-depth/I14.png) should lead a returning customer to the draft. [Organization home](evidence/040-depth/O0.png) should establish the active organization and route to Sites. Compare [personal storage at capacity](evidence/040-depth/I11.png) and [organization storage at capacity](evidence/040-depth/O110.png) as useful controls. Both make Manage datasets prominent when recovery matters. Preserve the different entitlement copy.

The [personal menu](evidence/040-depth/I14-menu.png) and [organization menu](evidence/040-depth/O0-menu.png) float beside their triggers. The [cancellation dialog](evidence/040-depth/O2-modal.png) dims the workspace. Keep that distinction between temporary choices and an interrupting decision. A persistent panel needs neither treatment.


---

## Original assessment record


## 1. Purpose

Assess both prototypes (P-I.8 individual, P-O.8 organization) together, comparing visual consistency, cumulative design experience, and cross-cutting quality across all five design skills (A.1–A.5) and the Functional Simplicity lens.

---

## 2. Prototype inventory

| Prototype | Version | States | Groups | Routes | Primary user task |
|---|---|---|---|---|---|
| P-I.8 | V8 | 94 | 9 | 41 | Individual account: personal dashboards, usage, billing, profile, closure |
| P-O.8 | V8 | 148 | 11 | 64 | Organization: Sites, memberships, workbench, configurations, generation |
| **Combined** | | **242** | **20** | **105** | |

---

## 3. Source-level consistency (verified)

### Shared A.5 visual foundation

Both prototypes share identical CSS custom properties and component rules:

| Scale/Category | P-I.8 | P-O.8 | Status |
|---|---|---|---|
| Spacing (4/8/16/24/32/48/64px) | Same variables | Same variables | Consistent |
| Type scale (12–36px) | Same variables | Same variables | Consistent |
| Type weights (400/500/600/700) | Same variables | Same variables | Consistent |
| Line heights (1.2/1.5/1.75) | Same variables | Same variables | Consistent |
| Ink (#111827), ink-600 (#4b5563), ink-400 (#6b7280) | Same | Same | Consistent |
| Brand navy (#162456) | Same | Same | Consistent |
| Brand-bg (#e8eef7), brand-border (#c7d2ea) | Same | Same | Consistent |
| Success/warning/error colors | Same | Same | Consistent |
| Shadows (transparent-dark, sm/xl) | Same | Same | Consistent |
| Radius (10px) | Same | Same | Consistent |
| `.panel`, `.stack`, `.primary`, `.outline`, `.danger`, `.link` | Same rules | Same rules | Consistent |
| `label`/`dt`/`dd` treatment | Same | Same | Consistent |
| `input`/`textarea`/`select` styling | Same | Same | Consistent |
| `:focus-visible` ring (3px var(--brand)) | Same | Same | Consistent |
| `[aria-invalid]` error border/shadow | Same | Same | Consistent |
| `.notice`/`.notice.error`/`.notice.success` | Same | Same | Consistent |
| `table`/`th`/`td` styling | Same | Same | Consistent |
| `.badge`/`.badge.success` | Same | Same | Consistent |
| `dialog`/`#sheet-close` | Same | Same | Consistent |
| `.empty-state`/`.loading-state`/`.error-state` | Same | Same | Consistent |
| Shell (`#rail`, `#topbar`, `#app`, `.skip`) | Same | Same | Consistent |

**Source-level conclusion:** The common V8 visual baseline is consistently applied in both prototypes. No source-level inconsistencies detected in shared component rules.

### Preserved A.1–A.4 corrections

| Correction set | P-I.8 tokens | P-O.8 tokens | Status |
|---|---|---|---|
| A.1–A.3 preserved | 29/29 | 23/23 | All present (validator-confirmed) |
| A.4 corrections | 20/20 | N/A (P-O.8 has own equivalents) | All present |

**Source-level conclusion:** All A.1–A.4 corrections are preserved in both prototypes with no regressions.

### Historical asset integrity

All protected historical assets (P-I.6/7, P-O.6/7, WF-037-account/help.js, P-I.2.css, WF-035.css, WF-038.css, P-O.2.css, P-O.1-workbench.css, P-O.1-account.css) unchanged vs pinned baseline commit `287951c`.

---

## 4. Intentional differences (not inconsistencies)

Documented in `039-part3-reconciliation.md` Section 3:

| Area | P-I.8 (Individual) | P-O.8 (Organization) | Rationale |
|---|---|---|---|
| Navigation | Dashboard, usage, billing, account | Sites, workbench, datasets, memberships, copy/replicate | Individual manages personal data; org manages shared Sites |
| Shell | `#rail` with Help + credits | `#rail` with org switcher + scoped site nav | Org needs multi-Site scoping |
| Page containers | `.welcome037`, `.acct037`, `.help037` | `.workspace040`, `.acct040`, `.help040` | Different class namespaces per version |
| Site management | N/A | `.site-grid`, `.site-stat`, `.site-empty` | Only org prototype has Sites |
| Member directory | N/A | `.member-list`, `.avatar040` | Only org prototype has membership |
| Workbench | N/A | `.wb-steps`, `.wb-tabs`, `.wb-cards`, `.wb-progress` | Only org prototype has configuration authoring |
| Context overrides | None needed | `.acct040`/`.help040` equal-specificity overrides | P-O.1-account.css has higher-specificity selectors |

---

## 5. What cannot be verified (no browser)

All of the following require rendered evidence and are blocked:

| Assessment | Blocker |
|---|---|
| Cross-prototype visual consistency under rendered conditions | No browser |
| Whether the shared foundation renders identically in both prototypes | No browser |
| Whether context overrides (`.acct040`/`.help040`) work correctly in browser | No browser |
| Whether the navy brand renders consistently across prototypes | No browser |
| Whether focus rings are visible and consistent | No browser |
| Whether contrast meets WCAG AA in rendered state | No browser |
| Whether typography renders at the specified scale | No browser |
| Whether shadow/elevation is perceptible | No browser |
| Cross-prototype workflow navigation (registration → org switch → Sites → return) | No browser |
| Customer workflow clarity across both prototypes | No browser |

---

## 6. Cumulative design experience

All five skills (A.1–A.5) have been applied across the V4→V8 progression:

| Skill | Session | Version | Source status | Rendered status |
|---|---|---|---|---|
| A.1 Hillclimb | 035 | V4 | Provisional source remediation | Deferred to V9 |
| A.2 UX Heuristics | 036 | V5 | Source corrections | Deferred to V9 |
| A.3 Design of Everyday Things | 037 | V6 | Source complete | Deferred to V9 |
| A.4 Steve Jobs Design Review | 038 | V7 | Source corrections | Deferred to V9 |
| A.5 Refactoring UI | 039 | V8 | Source complete | Deferred to V9 |

**Source-level observation:** The cumulative implementation shows a consistent design system evolving across versions. Each skill's corrections are preserved. No regressions detected in shared/historical assets.

**Cannot assess:** The interaction between skills in rendered state (e.g., A.4 single-primary focus + A.5 button hierarchy + A.3 affordances + A.2 heuristics working together). The cumulative design experience cannot be scored without rendered evidence.

---

## 7. Overall design quality assessment (provisional)

| Prototype | Source-level quality | Rendered quality | Definitive score? |
|---|---|---|---|
| P-I.8 | Foundations applied; validators pass; no regressions | Cannot assess | No |
| P-O.8 | Foundations applied; validators pass; no regressions | Cannot assess | No |

**Overall:** Source-level design quality appears solid but unverified. All definitive scoring is blocked by the absence of browser tooling.

---

## 8. Attribution

Direct CoS execution; no subagents, no executive/worker assignments, no independent review, no model switches, no fabricated approvals. Self-authored; requires independent review and CEO acceptance before acceptance.
