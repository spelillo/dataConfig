# Session 040 Pre-Doc — V9 Independent Holistic Design Assessment

**PROJECT:** dataConfig  
**STAGE:** 03 — Design / Prototypes  
**SESSION:** 040 · Part A — V9 Independent Holistic Design Assessment  
**DATE:** 2026-12-26  
**REPOSITORY:** https://github.com/spelillo/dataConfig  
**BRANCH:** main  
**V8 BASELINE COMMIT:** 259335d59fe8c3ae372401cc02ecba034bb240b4

## 1. Purpose

This pre-doc establishes the design direction for Session 040 Part A: an independent, evidence-backed assessment of the cumulative implementation of all five design skills (A.1 Hillclimb, A.2 UX Heuristics, A.3 Design of Everyday Things, A.4 Steve Jobs Design Review, A.5 Refactoring UI) across both prototypes (P-I.8 individual, P-O.8 organization) against the CEO-requested Okular-inspired Functional Simplicity direction.

This document is a session artifact, not a Product requirement. It carries no authority to change Product requirements or convert hypotheses into facts.

## 2. CEO-requested design direction: Functional Simplicity

The CEO wants dataConfig to feel like mature, intuitive, human-designed productivity software rather than a generic AI-generated SaaS application. The reference product is Okular (https://okular.kde.org/) — mature, document-centric, conventional-software productivity software.

Functional Simplicity is a cross-cutting design lens, not a sixth design skill. It applies across both prototypes and all five design skills.

### Evaluation lens

Evaluate opportunities to improve:

| Dimension | What to assess |
|---|---|
| Product-first presentation | Does the product present itself as dataConfig first, or as a generic SaaS template? |
| Conventional software controls | Do controls use familiar, standard patterns (native buttons, inputs, menus, dialogs) rather than invented or decorative widgets? |
| Predictable navigation | Is navigation stable, discoverable, and consistent across states and prototypes? |
| Natural typography and hierarchy | Does typography read naturally (not over-styled, not competing labels vs values)? Is information hierarchy clear? |
| Professional data tables | Are data tables dense, scannable, and functional (not cardified or decorated)? |
| Functional information density | Is information density appropriate for professional productivity use (not sparse, not crowded)? |
| Concise, factual, human copy | Is copy plain, factual, and human (not marketing-speak, not apologetic, not jargon)? |
| Restrained colors, borders, shadows, rounding | Are colors, borders, shadows and corner rounding restrained (not excessive, not decorative)? |
| Content-first layouts | Do layouts prioritize content over chrome (not card-heavy, not badge-heavy)? |
| Removal of unnecessary chrome | Are unnecessary cards, badges, decorative icons and redundant descriptions removed? |

### Constraints

- Retain the approved dataConfig navy branding (#162456, P-278).
- Retain all product functionality (no removal of features).
- Do not remove elements that provide necessary feedback, accessibility, permissions, warnings or workflow guidance.
- Functional Simplicity is an assessment lens; it does not authorize remediation in Part A.

## 3. Scope

### Prototypes and inventory

| Prototype | Version | States | Groups | Routes | Source files |
|---|---|---|---|---|---|
| P-I.8 | V8 | 94 | 9 | 41 | `P-I.8.html`, `P-I.8-account.js`, `P-I.8-help.js` |
| P-O.8 | V8 | 148 | 11 | 64 | `P-O.8.html`, `P-O.8-workbench.js` |
| **Combined** | | **242** | **20** | **105** | |

### Design skills assessed

| Skill | Session | Version | Source status | Rendered status |
|---|---|---|---|---|
| A.1 Hillclimb | 035 | V4 | Provisional source remediation | Deferred to V9 |
| A.2 UX Heuristics | 036 | V5 | Source corrections | Deferred to V9 |
| A.3 Design of Everyday Things | 037 | V6 | Source complete | Deferred to V9 |
| A.4 Steve Jobs Design Review | 038 | V7 | Source corrections | Deferred to V9 |
| A.5 Refactoring UI | 039 | V8 | Source complete (29/29 + 25/25) | Deferred to V9 |

### Assessment mandate

- Independently evaluate both prototypes against the original design skill requirements.
- Assess each skill individually and assess the cumulative design experience.
- Preserve the original scoring methodologies. Do not invent replacement scoring systems.
- Do not inflate scores based on source implementation completion.
- Reconcile historical scoring discrepancies (V9-28 through V9-31).
- Do not substitute source validation for rendered evidence.

## 4. Execution boundaries (Part A)

Part A is an independent assessment, not a remediation task:

- Do not modify P-I.8 or P-O.8 source files.
- Do not create P-I.9 or P-O.9.
- Do not modify historical prototype versions.
- Do not implement recommended corrections.
- Do not begin Part B.
- Do not begin Stage 04.
- Do not grant final design acceptance.

Documentation, testing artifacts and evidence collection are authorized.

## 5. Browser tooling requirement

Part A requires an actual browser for:
- Rendered appearance and visual hierarchy
- Layout consistency
- Computed contrast and typography
- Accessibility trees
- Keyboard navigation and focus behavior
- Control discoverability
- Information density
- Empty, loading, error, disabled and recovery states
- Cross-prototype visual consistency
- Customer workflow clarity
- Functional Simplicity

If browser tooling is unavailable, the blocker must be disclosed and the incomplete assessment preserved. Source validation is not a substitute for rendered evidence.

## 6. Deferred items carried into V9

All 31 existing V9 deferred findings (V9-01 through V9-31) and three open CEO decisions (U1, U2, U3/P-277) are preserved. Part A reconciles each against evidence obtained.

Preserved items:
- U1 — Steps-to-value
- U2 — Production copy
- U3/P-277 — Notification placement
- V9-25 — Notification access-sensitive behavior

## 7. Deliverables (Part A)

1. Independent assessment report
2. Browser coverage inventory
3. Screenshot and evidence index
4. Five individual design skill scorecards (A.1–A.5)
5. Cross-prototype design assessment
6. Functional Simplicity assessment
7. Updated V9 deferred register
8. Prioritized remediation recommendations
9. Session 040 checkpoint
10. Part B execution handoff

## 8. Attribution

Direct CoS execution; no subagents, no executive/worker assignments, no independent review, no model switches, no fabricated approvals. Self-authored; requires independent review and CEO acceptance before acceptance.
