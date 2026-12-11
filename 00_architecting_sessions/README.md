# Product Architecting Sessions

This directory is the durable record of dataConfig's product and architecture discussions. Sessions preserve the reasoning behind the product: what was discussed, what was agreed, what remains a proposal, what is unresolved, and why future work should be approached in a particular way.

## Session archive

| Session | Title | Focus | Record |
|---|---|---|---|
| 001 | Birth | Product identity, configuration philosophy, generation engine, industry branches, historical data, AI, and future business environments | [001 — Birth](./001-birth.md) |
| 002 | The Library, Workbench, and Generation Program | Central knowledge architecture, customer workflow, configuration setup, contribution review, Generation Program, and export formats | [002 — The Library, Workbench, and Generation Program](./002-the-library-workbench-and-generation-program.md) |
| 003 | Generation, Validation, Privacy, and Platform Direction | Generation scope and scale, relationship-first generation, independent validation, reproducibility, history and replication, privacy, storage, security, historical profiling, interface sequencing, and future development workflow | [003 — Generation, Validation, Privacy, and Platform Direction](./003-generation-validation-privacy-and-platform-direction.md) |
| 004 | Product & Architecture Baseline | Product definition, initial domain and use cases, modularity principle, project lifecycle, architectural gap register, and preliminary roadmap | [004 — Product & Architecture Baseline](./004-product-and-architecture-baseline.md) |\n| 005 | AI-PVDLC Framework & Command Center Direction | Framework portability, separation of methodology/workspace/interface, repository-based Command Center architecture, session operating prompts, and revised roadmap | [005 — AI-PVDLC Framework & Command Center Direction](./005-ai-pvdlc-framework-and-command-center-direction.md) |

## Current direction and next session

Session 004 closed the initial clarity and roadmap-building phase. It consolidated the product baseline, clarified the repository lifecycle, established logical modularity as a guiding principle, and recorded the major architectural gaps.

**Next: Session 005 — Gap Analysis.** The goal is to review the gap register, identify missing areas and overlaps, examine dependencies, and establish a deliberate order for the detailed architecture sessions. The preliminary roadmap is recorded in Session 004 and may be refined during Session 005.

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
