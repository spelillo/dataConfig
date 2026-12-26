# Session 040 — Pre-session design brief (V9)

**Status:** Planning only; Session 040 not started.
**Stage:** 03 — Design / Prototypes
**Baseline:** P-I.8 and P-O.8 at 259335d59fe8c3ae372401cc02ecba034bb240b4.
**Authority:** CEO requested integration of the Okular-inspired direction into the Session 040 plan. This is not authorization to execute remediation or grant final acceptance.

## Objective and inputs

Independently assess, test, reconcile and improve the cumulative A.1–A.5 implementation across 242 registered states (94 individual, 148 organization). Use the [existing V9 handoff](039-v9-handoff.md), [31 deferred findings](039-v9-deferred-register.md), [Session 039 closeout](039-session-closeout.md), approved requirements, decision log and original skill documents. Preserve all three open CEO decisions (U1–U3/P-277). Follow 03-R1 and 03-R2 and AGENTS.md.

## Additional design lens: Functional Simplicity

Reference: [Okular](https://okular.kde.org/). The CEO likes its simple, intuitive, human-made feel despite different colors. The following are design interpretations from the discussion, not a verified comparison against rendered V8 or a mandate to copy Okular.

dataConfig should feel like mature, purpose-built productivity software: clarity, utility, familiarity and restraint over decoration. AI is a capability, not the visual identity. Retain approved navy #162456 and existing product behavior.

- Product-first presentation: actual interfaces, dataset examples and Workbench previews rather than abstract AI imagery; landing-page recommendations only where in scope.
- Conventional toolbars, recognizable icons, clear action labels, predictable text-driven navigation and obvious affordances.
- Open sections and thin functional separators instead of unnecessary nested cards; modest corners, restrained shadows and accents.
- Natural typography and hierarchy, concise factual human copy; remove redundant descriptions, decorative icons, excessive badges and oversized headings.
- Professional compact tables, meaningful whitespace and content-first work areas. Keep the preview and actual data central to Workbench.
- Animation only when conveying meaningful state changes. Preserve accessibility, feedback, status visibility and necessary grouping; simplicity must not hide important controls or warnings.

Apply to application shell, dashboards, Configurations, Datasets, Sites, Workbench, generation/results, Account/Help and landing page if present. Do not force uniformity where organization permissions or workflows justify differences.

### Integration with existing skills

| Skill | Functional Simplicity lens |
|---|---|
| A.1 Hillclimb | Remove unnecessary complexity; compare task effectiveness before/after. |
| A.2 UX Heuristics | Familiar conventions, visibility, consistency and recovery. |
| A.3 Design of Everyday Things | Discoverable controls, mappings, feedback and affordances. |
| A.4 Steve Jobs | Purposeful reduction, clear hierarchy and coherent experience. |
| A.5 Refactoring UI | Restrained spacing, typography, color, borders, elevation and density. |

This is a cross-cutting lens, not a sixth skill or separate scoring system. Preserve original skill rubrics.

## Session 040 execution plan

Use Parts A–D within Session 040, approximately 70,000 tokens per part as a planning estimate, not a quota. Checkpoint and resume if necessary. Use the strongest available approved model for independent assessment; record actual model, delegation, evidence and resource limits. No new paid capacity without approval.

### Part A — Independent assessment (read-only baseline)

Render all registered states in a real browser, capture screenshots, inspect accessibility trees, computed contrast/type and keyboard behavior. Evaluate all five skills against original rubrics, including V9-28–31 historical score and heuristic reconciliation. Apply Functional Simplicity to each relevant state: identify unnecessary visual containers, redundant copy, decorative controls, inconsistent affordances, excessive visual weight and poor content density. Record route/state, screenshot, requirement, severity, rationale, proposed correction and acceptance test. Distinguish observed defects from subjective preferences. Do not change V8 or begin remediation.

### Part B — Regression and workflow testing

Execute the handoff's workflow/regression checks, including clipboard, navigation, preflight, preview, history redirects, route shadowing and dirty/discard lifecycle. Test permission boundaries, notification visibility (V9-25), active generation and exceptional states. Establish reproducible failures and preserve evidence. Evaluate whether proposed simplifications would compromise discoverability, feedback, access or recovery. Reconcile findings and prepare prioritized remediation scope; escalate unresolved product decisions.

### Part C — Remediation and independent QA

After assessment and authorized scope, create version-specific P-I.9/P-O.9 from immutable V8. Correct confirmed defects and implement justified Functional Simplicity refinements. Preserve approved functionality, branding, routes, permissions and historical assets. Test responsive layouts, realistic content and exceptional states. Rerun relevant regression tests and skill scorecards, capture before/after evidence and obtain genuinely independent QA. If capacity or review is unavailable, checkpoint rather than claim acceptance.

### Part D — Final verification and CEO acceptance

Reconcile every deferred finding and new defect with evidence, rerun affected tests and final scorecards, review U1–U3 with CEO/Product, and present both V9 prototypes for CEO acceptance. No severity-3/4 defect may be silently waived; apply existing approval and severity rules. Document residual risks, decisions, final version hashes, Command Center updates and 03-R2 closeout. Stage 04 remains blocked until explicit acceptance.

## Evidence and acceptance

For each proposed simplification, show the original state, user problem, changed state, why it improves the task, and evidence that accessibility and functionality remain intact. Prefer removal only when an element has no necessary purpose; retain meaningful status, hierarchy and controls. Avoid arbitrary card-count or aesthetic quotas. Report source checks separately from browser evidence and independent QA. No final design acceptance is implied by this brief.

## Boundaries

No prototype edits, V9 creation, testing execution, new product functionality, spending or Stage 04 work is authorized by this pre-document. The existing handoff remains the detailed testing inventory; this brief supplements its execution sequencing and adds the CEO-requested design lens. Session 040 begins only on a separate CEO directive.
