# Product Architecting Sessions

This directory is the durable record of dataConfig's product and architecture discussions. Sessions preserve the reasoning behind the product: what was discussed, what was agreed, what remains a proposal, what is unresolved, and why future work should be approached in a particular way.

## Session archive

| Session | Title | Focus | Record |
|---|---|---|---|
| 001 | Birth | Product identity, configuration philosophy, generation engine, industry branches, historical data, AI, and future business environments | [001 — Birth](./001-birth.md) |
| 002 | The Library, Workbench, and Generation Program | Central knowledge architecture, customer workflow, configuration setup, contribution review, Generation Program, and export formats | [002 — The Library, Workbench, and Generation Program](./002-the-library-workbench-and-generation-program.md) |
| 003 | Generation, Validation, Privacy, and Platform Direction | Generation scope and scale, relationship-first generation, independent validation, reproducibility, history and replication, privacy, storage, security, historical profiling, interface sequencing, and future development workflow | [003 — Generation, Validation, Privacy, and Platform Direction](./003-generation-validation-privacy-and-platform-direction.md) |
| 004 | Product & Architecture Baseline | Product definition, initial domain and use cases, modularity principle, project lifecycle, architectural gap register, and preliminary roadmap | [004 — Product & Architecture Baseline](./004-product-and-architecture-baseline.md) |
| 005 | AI-PVDLC Framework & Command Center Direction | Framework portability, separation of methodology/workspace/interface, repository-based Command Center architecture, session operating prompts, and revised roadmap | [005 — AI-PVDLC Framework & Command Center Direction](./005-ai-pvdlc-framework-and-command-center-direction.md) |
| 006 | AI-PVDLC Command Center Build | Static Command Center implementation, repository map, navigation, GitHub Pages publication, root redirect, and maintenance workflow | [006 — AI-PVDLC Command Center Build](./006-ai-pvdlc-command-center-build.md) |
| 007 | Gap Analysis | Customer-led self-service, industry-first onboarding, product value/use cases/delivery, private dashboards and Sites, permissions, Copy versus Replicate, and feature specifications | [007 — Gap Analysis](./007-gap-analysis.md) |
| 008 | Configuration Model & Management | Five-component configuration model, customer input and interpretation, validation, lifecycle/versioning, provenance, scenarios, calibration, and generation-request boundaries | [008 — Configuration Model & Management](./008-configuration-model-and-management.md) |
| 009 | Library Architecture & Knowledge Acquisition | Library organization and records, hybrid acquisition, evidence standards, agent autonomy, dataset eligibility, contextual product application, maintenance, Acquisition Backlog, and progressive preview feature specification | [009 — Library Architecture & Knowledge Acquisition](./009-library-architecture-and-knowledge-acquisition.md) |
| 010 | dave & Intelligence Architecture | End-to-end intelligence coordination, bounded dynamic orchestration, structured context, dependency-aware reassessment, customer authority, generation clarification, and provenance presentation | [010 — dave & Intelligence Architecture](./010-dave-and-intelligence-architecture.md) |
| 011 | Library Contribution Governance & Privacy | Contribution opt-in, local privacy boundary, privacy assurance outcomes, Human Verifier Team governance, customer interaction, source attribution, traceability, and post-publication removal | [011 — Library Contribution Governance & Privacy](./011-library-contribution-governance-and-privacy.md) |

| 012 | Generation Engine Architecture | Modular generation engine, governed inputs, staged/cycle-aware generation, temporal and behavioral modeling, reproducibility, preflight, failure isolation, and independent validation handoff | [012 — Generation Engine Architecture](./012-generation-engine-architecture.md) |
| 013 | Validation, Repair & Quality | Independent Check-All authority, defect taxonomy, severity, exhaustive coverage, bounded repair/retry, revalidation, acceptance, auditability, early detection, and prevention over remediation | [013 — Validation, Repair & Quality](./013-validation-repair-and-quality.md) |
| 014 | Historical Data & Privacy-Preserving Profiling | File-based historical ingestion, local sensitive-data replacement, derived profile versioning, temporal/multi-file calibration, evidence priority, provenance, and UX scope guardrails | [014 — Historical Data & Privacy-Preserving Profiling](./014-historical-data-and-privacy-preserving-profiling.md) |
| 015 | Workbench Architecture & Workflow | Configurations landing page, five-step configuration workspace, preview, Review & Generate, progress/results pages, and unified Generation History | [015 — Workbench Architecture & Workflow](./015-workbench-architecture-and-workflow.md) |
| 016 | Generation Program & Execution Orchestration | Generation approvals, request resolution/revisions, dependency-aware scheduling, execution events/states, cancellation, retries, failure isolation, and history lineage | [016 — Generation Program & Execution Orchestration](./016-generation-program-and-execution-orchestration.md) |
| 017 | Storage, History & Delivery | Authoritative event history and projections, deletion/retention policies, account closure, partial-output handling, ZIP artifacts, secure downloads, integrity, storage limits, and FS-017-01 | [017 — Storage, History & Delivery](./017-storage-history-and-delivery.md) |

## Current direction and next session

Session 004 closed the initial clarity and roadmap-building phase. Session 005 was an impromptu architecture session that established the AI-PVDLC framework and Command Center direction, and added permanent session operating prompts to the root README.

Session 007 closed the product-level gap analysis. It clarified the customer experience, industry-first onboarding, delivery direction, and collaboration model, and captured FS-005 and FS-006. The Command Center map was reconciled with the new record.

Session 008 closed the high-level configuration model and management direction, including the five-component model, input interpretation, validation, versioning, approval, provenance, scenarios, historical calibration, and generation-request boundaries.

Session 009 closed the Library architecture and acquisition direction, including modular evidence-backed knowledge, autonomous acquisition governance, public-dataset safeguards, contextual product application, automated maintenance, the Acquisition Backlog, and FS-007.

Session 010 established dave's end-to-end intelligence coordination role, bounded orchestration, structured configuration context, dependency-aware reassessment, and generation-period clarification.

Session 011 established customer contribution governance and privacy controls: Synthetic Replacement as the single opt-in, a three-outcome customer-side privacy gate, Human Verifier Team approval, all-or-nothing decisions, permanent discard of rejected contributions, universal source attribution, origin traceability, and exception-based post-publication removal.

Session 012 established the modular Generation Engine architecture and independent Check-All handoff. Session 013 defined Check-All authority, defect taxonomy/severity, validation coverage, repair/retry/revalidation, acceptance, auditability, early detection, and prevention over remediation. Its employee quality-review workspace is preserved only as a proposed feature specification.

Session 015 established the customer-facing Workbench flow, including the Configurations landing page, flexible five-step configuration workspace, automatic preview behavior, Review & Generate, dedicated progress and results pages, and unified Generation History. It captured FS-015-01 and FS-015-02.

Session 016 established the Generation Program's approval boundary, resolved-request and preflight sequence, immutable request revisions, append-only execution history, lifecycle states, cancellation, bounded technical retries, clarification pauses, failure isolation, dependency-aware scheduling, and Generation History lineage.

Session 017 completed the final architecting-stage topic: storage/history persistence principles, distinct deletion semantics, retention and account closure, partial-output handling, ZIP delivery, secure repeat downloads, artifact integrity, storage limits, and FS-017-01.

**00 — Architecting is closed through Session 017. The Product lifecycle began with Session 018 — Business Model & Problem Definition. The next Product session is Session 019 — Requirements & Roadmap.**

## How to use this archive

- Treat each session as a historical decision record, not automatically as a complete implementation specification.
- Preserve the distinction between agreed decisions, working models, proposals, assumptions, and open questions.
- Do not silently rewrite prior sessions when the product direction changes. Record the change in a later session and update relevant current-state documents.
- When a session produces approved decisions, carry them into the appropriate living documents under `01_product`, `04_development_planning`, and `_shared`, where applicable.
- Link requirements, architecture decisions, and development tasks back to the session(s) that motivated them.
- Before implementation, review the relevant session records and current-state documents together.
- Follow the project lifecycle documented in Session 004: architecting, product, research, design, development planning, development, quality, remediation, delivery, and growth. Each stage has a distinct purpose and should not be bypassed.

## How feature specifications are captured

When the user explicitly writes the all-caps callout **FEATURE SPEC**, capture that idea in a dedicated Feature Specifications section at the bottom of the current session record. Assign a stable identifier (FS-001, FS-002, etc.) and preserve the idea for later requirements and implementation work. A feature specification is not automatically an approved technical design.

## Suggested format for future sessions

1. Session number, title, date, and status.
2. Purpose and context.
3. Topics discussed and reasoning.
4. Explicitly agreed decisions.
5. Proposals and assumptions that are not yet decisions.
6. Open questions.
7. Implications for product, architecture, design, and development.
8. Links to documents updated as a result.
9. Feature specifications at the bottom of the session record, when applicable.

Session notes should capture the substance of the discussion—not merely a short summary or list of conclusions.


## Revised roadmap

- **006 — AI-PVDLC Command Center Build (completed)**
- **007 — Gap Analysis (completed)**
- **008 — Configuration Model & Management (completed)**
- **009 — Library Architecture & Knowledge Acquisition (completed)**
- **010 — dave & Intelligence Architecture (completed)**
- **011 — Library Contribution Governance & Privacy (completed)**
- **011 — Library Contribution Governance & Privacy (completed)**
- **012 — Generation Engine Architecture (completed)**
- **013 — Validation, Repair & Quality (completed)**
- **014 — Historical Data & Privacy-Preserving Profiling (completed)**
- **015 — Workbench Architecture & Workflow (completed)**
- **016 — Generation Program & Execution Orchestration (completed)**
- **017 — Storage, History & Delivery (completed)**
- **01 — Product (in progress): Session 018 — Business Model & Problem Definition (completed); next Session 019 — Requirements & Roadmap**
- **Deferred architecture topics for later planning:** Security, Identity & Tenant Architecture; Platform Infrastructure & Integration; Platform-Wide Architecture Review

Session 005 and Session 006 were inserted ahead of the original planned sequence. The original Gap Analysis and subsequent planned sessions therefore move forward by two numbers. See Session 005 for the reasoning and updated sequence.
