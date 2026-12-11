# Product Architecting Sessions

This directory is the durable record of dataConfig's product and architecture discussions. Sessions preserve the reasoning behind the product: what was discussed, what was agreed, what remains a proposal, what is unresolved, and why future work should be approached in a particular way.

## Session archive

| Session | Title | Focus | Record |
|---|---|---|---|
| 001 | Birth | Product identity, configuration philosophy, generation engine, industry branches, historical data, AI, and future business environments | [001 — Birth](./001-birth.md) |
| 002 | The Library, Workbench, and Generation Program | Central knowledge architecture, Customer workflow, configuration setup, contribution review, Generation Program, and export formats | [002 — The Library, Workbench, and Generation Program](./002-the-library-workbench-and-generation-program.md) |
| 003 | Generation, Validation, Privacy, and Platform Direction | Generation scope and scale, relationship-first generation, independent validation, reproducibility, history and replication, privacy, storage, security, historical profiling, interface sequencing, and future development workflow | [003 — Generation, Validation, Privacy, and Platform Direction](./003-generation-validation-privacy-and-platform-direction.md) |

## How to use this archive

- Treat each session as a historical decision record, not automatically as a complete implementation specification.
- Preserve the distinction between agreed decisions, working models, proposals, assumptions, and open questions.
- Do not silently rewrite prior sessions when the product direction changes. Record the change in a later session and update relevant current-state documents.
- When a session produces approved decisions, carry them into the appropriate living documents under 01_product, 04_architecture, and _shared.
- Link requirements, architecture decisions, and development tasks back to the session(s) that motivated them.
- Before implementation, review the relevant session records and current-state documents together.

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
9. Feature specifications at the bottom of the session record.

Session notes should capture the substance of the discussion—not merely a short summary or list of conclusions.
