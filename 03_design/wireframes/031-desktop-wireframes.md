# Session 031 · Desktop wireframes

December 21, 2026 · Stage 03 Design · 03-R1 through 03-R2 · Closed with follow-up work · CEO and CoS · COO experience lead

**Objective.** Plan and create a sequential set of core flow wireframes. The CEO chose to review individual desktop screens first. Five screens and ten 1440 × 900 images now cover selected points from an empty personal dashboard through delivery. The CEO advanced through WF-027. WF-030 awaits CEO feedback. This is a partial walkthrough with simulated interactions.

## Design basis

A tester needs linked retail data for a release and later a changed discount rule without losing the first file. [Research 027](../../02_research/customer-discovery/027-followup.md) suggests repeat work. [Research 028](../../02_research/customer-discovery/028-validation.md) supplies the paired exercise. Neither establishes demand, speed or savings. Apply [Product requirements](../../01_product/requirements.md), [approved journeys](../user-flows/030-reconciliation.md), [first delivery](../user-flows/first-delivery.md) and the [Design roadmap](../roadmap.md). P-257 controls deliberate preview activation at Step 4. The [resource list](../../resources-to-consider.txt) supplied candidates only. HTML and Playwright enabled reproducible screen review without choosing production technology.

## Direction and rationale

- **P-276 · CEO direction.** Use the [adapted Cal.com system](../design-systems/design_system.md) with the supplied Times New Roman italic dataConfig wordmark. The example uses bold italic “data” and regular italic “Config”. Use medium-high fidelity, dashboard first, generous dashboard spacing and compact editors. A collapsible right dave panel preserves access to AI help without permanently narrowing the editor. Desktop only for this pass. Mobile scope remains deferred.
- **P-277 · CEO direction.** One name control (first name, last initial and chevron) replaces duplicate profile controls. Use only Account, Usage and Billing in the menu. Account includes identity, password reset and deletion. Usage history and billing information have dedicated destinations. Keep P-274 identity and closure protections. Remove the header bell. Notification access remains open under P-275. Number the three creation choices as alternatives. A simpler menu trades explanatory copy for more space.
- **P-278 · CEO direction.** Separate gray, black-outlined manual entry and soft navy, navy-outlined suggested fields. The latter has a translucent outlined AI icon. Both open dialogs. Keep dave labelled AI without the yellow icon. The visible Actions heading, edit/delete menu and example key protection are proposed details.
- **P-279 · CEO direction and delegated design.** Offer contextual AI assistance in run settings. CoS selected Ask dave with a sparkle. Explain dependencies and propose edits for review, preserving explicit user control. Remove “No run started” and the secondary credit sentence from the passed preflight panel. Retain the earlier approval confirmation, credit checks and separate authorization. Row progress and subsequent delivery checks remain distinct.

These decisions describe design direction. Examples, exact copy, timings, identifiers, credit percentages and sample values do not establish policy or performance. The CEO liked the layouts and advanced between screens. Final refinements were not individually signed off.

## Screen index and downstream handoff

COO owns these annotations and future usability review. CoS integrated the HTML and images. Commit references identify the last screen revisions on main. Each linked note records intended states and dependencies.

| Journey and source | Review evidence and artifacts | Boundary and remaining test |
|---|---|---|
| UF-02, 05, 07–10 · [Dashboard](../user-flows/030-design-initialization.md) | [WF-005](WF-005.md) · [HTML](WF-005.html) · [First visit](WF-005.png) · [Menu](WF-005-menu.png) · 3973fdd → 037c197 → 4375830 | Keep private scope. Verify first confirmed save switches to returning view. Test menu focus and notification discovery. |
| UF-11, 18 · [Workbench](../user-flows/030-workbench.md) | [WF-011](WF-011.md) · [HTML](WF-011.html) · [Structure](WF-011.png) · [Manual](WF-011-add.png) · [Suggestions](WF-011-suggest.png) · cf9cd2c → 6ee10d1 | Verify duplicate feedback, dependency warnings, save conflict recovery and deliberate AI changes. Edits reset on reload. |
| UF-19–20 · P-259–260 | [WF-021](WF-021.md) · [HTML](WF-021.html) · [Draft](WF-021.png) · [Ready](WF-021-ready.png) · [Preflight](WF-021-preflight.png) · 043d67f → 9546ec9 → 9cac99a → 58f9a20 | Ready image predates Ask dave. Test field return, stale approval, blocked capacity and rechecks. Only Generate Data authorizes a checked request. |
| UF-21–23 · [Generation](../user-flows/030-generation.md) | [WF-027](WF-027.md) · [HTML](WF-027.html) · [Running](WF-027.png) · 58f9a20 | 28,000 of 100,000 rows. Test clarification, cancellation, failed validation and disconnect reconciliation. A stopped event cannot resume. |
| UF-24 · P-262 | [WF-030](WF-030.md) · [HTML](WF-030.html) · [Completion](WF-030.png) · 93274f9 | Illustrative DS-1048 from GEN-1048 and REQ-1048. Require Check-All acceptance, packaging, authorization and integrity before download. Test missing ZIP, denial and expired links. |

**Proposed sequence.** Preserve numbering for later coverage. WF-001–005 entry, 006–010 Workbench entry, 011–020 configuration, 021–026 review and authorization, 027–030 progress through completion, 031–038 download and return, 039–046 revised rule and repeat. Intervening states may share a screen. Only the five indexed bases exist. The review demo links to progress. Completion is a separate example. No backend, live dave, real generation or ZIP exists.

## Assignment evidence

| Role and assignment | Requested provider, model, tier and effort | Observed model and effort | Launch and rationale | Evidence | Review and remaining work |
|---|---|---|---|---|---|
| CoS · routing, integration, closeout | OpenAI desktop, no override | Unknown | Existing session, no workers | Screen index and browser checks | Verified transitions, totals and desktop fit. Production behavior untested. |
| COO · sequence, annotations and screen review | OpenAI GPT-6.2 Sol, Advanced medium | Unknown | Planning and review launches accepted, no departmental workers. One experience owner | Five linked notes | COO reviewed base views. CoS checked revisions. WF-030 pending CEO review. |
| CTO · feasibility | OpenAI GPT-6.2 Sol, Advanced medium | Unknown | Nested executive review, zero workers | WF-005, 011, 021 Draft and 027 notes | Static checks passed within scope. New states and delivery need review. |
| CISO · privacy and accessibility | OpenAI GPT-6.2 Sol, Advanced medium | Unknown | Independent nested review, zero workers | Same four notes | WF-005 sample label and account ambiguity corrected. Validate keyboard order, focus, announcements and revocation. |

Three executive roles, zero departmental workers. Initial dashboard annotation work survived an interrupted turn. A fresh COO review completed it. No reported substitutions, launch fallback or active delegated work. Prior Session 030 specialist flow reviews inform WF-030. No fresh CTO/CISO screen checks there or independent runtime QA. No Engineering or Data & Generation batch. Static reviews do not establish accessibility conformance.

Account readings at startup were 31% five-hour and 21% weekly. Final closeout reading was 99% and 31%. Warnings at 76% and 93% prompted essential-only work. No incremental spend reported. Estimates and actual assignment usage are unknown. Account changes are shared.

## Next Session Handoff

**Recommended Session 032 · Stage 03 · 03-R1 · Delivery and return.** Refresh account limits, branch and agent capacity. Start with [WF-030](WF-030.md) and obtain CEO feedback. COO leads. CTO reviews retrieval feasibility and CISO independently checks access, privacy and accessibility. Resolve any corrections before relying on the delivery screen. Then propose WF-031 verified download and WF-032 returning dashboard, followed by dataset details, history and repeat retrieval. Preserve one retained package without creating a new event. Keep the later $100 threshold exercise separate from the original 10% rule.

CoS tracks notification access, account destinations, billing visibility and unresolved [exceptions](../user-flows/030-reconciliation.md). Keep desktop focus unless redirected. CTO must replace illustrative URL inputs with authorized event state in any future implementation. CISO must check late responses and revoked links. COO should test recovery and keyboard use with independent users. [Stage 04](../../04_development_planning/CONTEXT.md) receives traceability only, pending reviewed states, design-system coverage, prototype findings and feasibility evidence.

[Prompt Log](../../02_research/prompt-log.md) R02-001–004 v1 remain Completed for desk scope. No new executable prompt, readiness transition, authorized checkpoint or batch. No automatic restart.

## Feature specifications

No explicit FEATURE SPEC was submitted in Session 031.
