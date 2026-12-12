# Decision Log

This file tracks current decisions at a concise level. Detailed discussion and rationale remain in the [Product Architecting Sessions archive](../00_architecting_sessions/README.md).

## Foundational product decisions

| ID | Decision | Status | Origin |
|---|---|---|---|
| P-001 | dataConfig is primarily a configurable synthetic data generation platform. | Agreed direction | [Session 001 — Birth](../00_architecting_sessions/001-birth.md) |
| P-002 | Reusable customer-managed configurations are the foundation of the product. | Agreed direction | [Session 001 — Birth](../00_architecting_sessions/001-birth.md) |
| P-003 | The core generation engine is industry-independent and supports specialized dataset/industry branches. | Agreed direction | [Session 001 — Birth](../00_architecting_sessions/001-birth.md) |
| P-004 | Quality, quantity, and quickness are the primary competitive objectives. | Agreed direction | [Session 001 — Birth](../00_architecting_sessions/001-birth.md) |
| P-005 | AI primarily assists with configuration; deterministic programmatic logic primarily generates and validates data. | Agreed direction | [Session 001 — Birth](../00_architecting_sessions/001-birth.md) |
| P-006 | Historical data is optional and may be used to improve generation quality. | Agreed direction | [Session 001 — Birth](../00_architecting_sessions/001-birth.md) |
| P-007 | Complete business environment generation is a future expansion, not an initial product requirement. | Agreed direction | [Session 001 — Birth](../00_architecting_sessions/001-birth.md) |

## Knowledge and workflow direction from Session 002

| ID | Decision | Status | Origin |
|---|---|---|---|
| P-008 | The Library is a persistent knowledge system independent of AI models and individual agents. | Agreed direction | [Session 002](../00_architecting_sessions/002-the-library-workbench-and-generation-program.md) |
| P-009 | dave is the librarian/brain algorithm that interprets Customer requests and retrieves relevant Library knowledge. | Agreed role direction | [Session 002](../00_architecting_sessions/002-the-library-workbench-and-generation-program.md) |
| P-010 | donationCenter receives Customer contributions; donny reviews and recommends, while a human verifier makes the final approval decision. | Agreed workflow direction | [Session 002](../00_architecting_sessions/002-the-library-workbench-and-generation-program.md) |
| P-011 | Configuration setup supports industry templates, schema import, and building from scratch with dave. | Agreed product direction | [Session 002](../00_architecting_sessions/002-the-library-workbench-and-generation-program.md) |
| P-012 | The Workbench is the configuration workspace; the Generation Program executes approved generation requests within that workflow. | Agreed conceptual direction | [Session 002](../00_architecting_sessions/002-the-library-workbench-and-generation-program.md) |
| P-013 | Explicit Customer approval is required before the Generation Program begins generation. | Agreed direction | [Session 002](../00_architecting_sessions/002-the-library-workbench-and-generation-program.md) |
| P-014 | In the defined import workflow, Synthetic Replacement ON means local replacement before approved upload; OFF means schema-only upload with no row data. | Agreed product behavior; implementation and privacy verification pending | [Session 002](../00_architecting_sessions/002-the-library-workbench-and-generation-program.md) |

## Session 007 — Product experience and collaboration

| ID | Decision | Status | Origin |
|---|---|---|---|
| P-015 | dataConfig is customer-led guided self-service, not a staff-operated managed configuration service. | Approved product direction | [Session 007](../00_architecting_sessions/007-gap-analysis.md) |
| P-016 | Onboarding establishes industry/business context; the Configuration Engine captures specific dataset and output requirements. | Approved product direction | [Session 007](../00_architecting_sessions/007-gap-analysis.md) |
| P-017 | The finished product is intended for all industries through one industry-independent engine; Personal Finance is a starting domain. | Approved; reaffirms P-003 | [Session 007](../00_architecting_sessions/007-gap-analysis.md) |
| P-018 | Customer-defined configuration rules and constraints are authoritative generation inputs. | Approved; reaffirms configuration-first direction | [Session 007](../00_architecting_sessions/007-gap-analysis.md) |
| P-019 | Downloads are the primary launch delivery experience; API-driven generation/retrieval is an additional important path. | Approved product direction | [Session 007](../00_architecting_sessions/007-gap-analysis.md) |
| P-020 | Personal dashboards are private; collaboration occurs through shared Sites with Owner-managed existing-member permissions. | Approved product direction; technical design deferred | [Session 007](../00_architecting_sessions/007-gap-analysis.md) |
| P-021 | Site copies are independent immutable snapshots; Replicate creates a new editable configuration. | Approved product direction; technical design deferred | [Session 007](../00_architecting_sessions/007-gap-analysis.md) |

## Maintenance

Add decisions here when sufficiently established. Keep detailed rationale, alternatives, and unresolved questions in the relevant architecting session and architecture decision records. If a decision changes, preserve its history and record the new status and source session.
