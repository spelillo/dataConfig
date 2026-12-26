# Session 040 — Pre-session design brief (V9)

**Status:** Planning only; Session 040 not started.  
**Stage:** 03 — Design / Prototypes  
**Session:** 040 · Part A — V9 Independent Holistic Design Assessment  
**Date:** 2026-12-26  
**Repository:** https://github.com/spelillo/dataConfig  
**Branch:** main  
**Baseline:** P-I.8 and P-O.8 at 259335d59fe8c3ae372401cc02ecba034bb240b4.  
**Authority:** CEO requested integration of the Okular-inspired direction into the Session 040 plan. This is not authorization to execute remediation or grant final acceptance.

---

## 1. Purpose

This pre-doc establishes the design direction for Session 040 Part A: an independent, evidence-backed assessment of the cumulative implementation of all five design skills (A.1 Hillclimb, A.2 UX Heuristics, A.3 Design of Everyday Things, A.4 Steve Jobs Design Review, A.5 Refactoring UI) across both prototypes (P-I.8 individual, P-O.8 organization) against the CEO-requested Okular-inspired Functional Simplicity direction.

This document is a session artifact, not a Product requirement. It carries no authority to change Product requirements or convert hypotheses into facts.

---

## 2. Objective and inputs

Independently assess, test, reconcile and improve the cumulative A.1–A.5 implementation across 242 registered states (94 individual, 148 organization). Use the [existing V9 handoff](039-v9-handoff.md), [31 deferred findings](039-v9-deferred-register.md), [Session 039 closeout](039-session-closeout.md), approved requirements, decision log and original skill documents. Preserve all three open CEO decisions (U1–U3/P-277). Follow 03-R1 and 03-R2 and AGENTS.md.

### Registered inventory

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

---

## 3. Additional design lens: Functional Simplicity

Reference: [Okular](https://okular.kde.org/). The CEO likes its simple, intuitive, human-made feel despite different colors. The following are design interpretations from the discussion, not a verified comparison against rendered V8 or a mandate to copy Okular.

dataConfig should feel like mature, purpose-built productivity software: clarity, utility, familiarity and restraint over decoration. AI is a capability, not the visual identity. Retain approved navy #162456 and existing product behavior.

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

### Integration with existing skills

| Skill | Functional Simplicity lens |
|---|---|
| A.1 Hillclimb | Remove unnecessary complexity; compare task effectiveness before/after. |
| A.2 UX Heuristics | Familiar conventions, visibility, consistency and recovery. |
| A.3 Design of Everyday Things | Discoverable controls, mappings, feedback and affordances. |
| A.4 Steve Jobs | Purposeful reduction, clear hierarchy and coherent experience. |
| A.5 Refactoring UI | Restrained spacing, typography, color, borders, elevation and density. |

This is a cross-cutting lens, not a sixth skill or separate scoring system. Preserve original skill rubrics.

---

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

### Browser tooling requirement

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

---

## 5. Deferred items carried into V9

All 31 existing V9 deferred findings (V9-01 through V9-31) and three open CEO decisions (U1, U2, U3/P-277) are preserved. Part A reconciles each against evidence obtained.

Preserved items:
- U1 — Steps-to-value
- U2 — Production copy
- U3/P-277 — Notification placement
- V9-25 — Notification access-sensitive behavior

---

## 6. Session 040 execution plan

Use Parts A–D within Session 040, approximately 70,000 tokens per part as a planning estimate, not a quota. Checkpoint and resume if necessary. Use the strongest available approved model for independent assessment; record actual model, delegation, evidence and resource limits. No new paid capacity without approval.

### Part A — Independent assessment (read-only baseline)

Render all registered states in a real browser, capture screenshots, inspect accessibility trees, computed contrast/type and keyboard behavior. Evaluate all five skills against original rubrics, including V9-28–31 historical score and heuristic reconciliation. Apply Functional Simplicity to each relevant state: identify unnecessary visual containers, redundant copy, decorative controls, inconsistent affordances, excessive visual weight and poor content density. Record route/state, screenshot, requirement, severity, rationale, proposed correction and acceptance test. Distinguish observed defects from subjective preferences. Do not change V8 or begin remediation.

### Part B — Regression and workflow testing

Execute the handoff's workflow/regression checks, including clipboard, navigation, preflight, preview, history redirects, route shadowing and dirty/discard lifecycle. Test permission boundaries, notification visibility (V9-25), active generation and exceptional states. Establish reproducible failures and preserve evidence. Evaluate whether proposed simplifications would compromise discoverability, feedback, access or recovery. Reconcile findings and prepare prioritized remediation scope; escalate unresolved product decisions.

### Part C — Remediation and independent QA

After assessment and authorized scope, create version-specific P-I.9/P-O.9 from immutable V8. Correct confirmed defects and implement justified Functional Simplicity refinements. Preserve approved functionality, branding, routes, permissions and historical assets. Test responsive layouts, realistic content and exceptional states. Rerun relevant regression tests and skill scorecards, capture before/after evidence and obtain genuinely independent QA. If capacity or review is unavailable, checkpoint rather than claim acceptance.

### Part D — Final verification and CEO acceptance

Reconcile every deferred finding and new defect with evidence, rerun affected tests and final scorecards, review U1–U3 with CEO/Product, and present both V9 prototypes for CEO acceptance. No severity-3/4 defect may be silently waived; apply existing approval and severity rules. Document residual risks, decisions, final version hashes, Command Center updates and 03-R2 closeout. Stage 04 remains blocked until explicit acceptance.

---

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

---

## 8. Evidence and acceptance

For each proposed simplification, show the original state, user problem, changed state, why it improves the task, and evidence that accessibility and functionality remain intact. Prefer removal only when an element has no necessary purpose; retain meaningful status, hierarchy and controls. Avoid arbitrary card-count or aesthetic quotas. Report source checks separately from browser evidence and independent QA. No final design acceptance is implied by this brief.

---

## 9. Boundaries

No prototype edits, V9 creation, testing execution, new product functionality, spending or Stage 04 work is authorized by this pre-document. The existing handoff remains the detailed testing inventory; this brief supplements its execution sequencing and adds the CEO-requested design lens. Session 040 begins only on a separate CEO directive.

---

## 10. Attribution

Direct CoS execution; no subagents, no executive/worker assignments, no independent review, no model switches, no fabricated approvals. Self-authored; requires independent review and CEO acceptance before acceptance.
