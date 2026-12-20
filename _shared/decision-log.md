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

## Session 008 — Configuration Model & Management

| ID | Decision | Status | Origin |
|---|---|---|---|
| P-022 | A reusable configuration has five components: Structure, Relationships, Data Rules, Distributions & Behavior, and Generation Preferences; management metadata is separate. | Approved conceptual model | [Session 008](../00_architecting_sessions/008-configuration-model-and-management.md) |
| P-023 | Field definitions support optional contextual properties beyond name and data type; business logic is supported at field, table, and cross-table levels. | Approved conceptual model | [Session 008](../00_architecting_sessions/008-configuration-model-and-management.md) |
| P-024 | Template, import, and dave-guided creation use a shared hybrid input and interpretation model; consequential ambiguity requires clarification and lower-impact defaults must be disclosed. | Approved product/architecture direction | [Session 008](../00_architecting_sessions/008-configuration-model-and-management.md) |
| P-025 | Input, configuration, and generation-readiness validation are distinct; material blocking issues prevent Ready, while warnings do not automatically block. | Approved conceptual requirement | [Session 008](../00_architecting_sessions/008-configuration-model-and-management.md) |
| P-026 | Findings retain separate confidence, source, and customer review status; recommendations use Proposed, Accepted, Rejected, or Needs clarification states. | Approved conceptual requirement | [Session 008](../00_architecting_sessions/008-configuration-model-and-management.md) |
| P-027 | Configuration lifecycle is Draft → Ready → Archived; approved versions are immutable, edits create a new Draft, and each generation event requires separate explicit approval. | Approved product direction | [Session 008](../00_architecting_sessions/008-configuration-model-and-management.md) |
| P-028 | Configuration management includes autosave, purpose-based completeness, dependency-aware change analysis, explainability/provenance, iterative sample testing, health monitoring, and a detailed change log. | Approved conceptual capabilities | [Session 008](../00_architecting_sessions/008-configuration-model-and-management.md) |
| P-029 | Configurations support business scenarios, independent and combined conditions, scenario probabilities/frequencies, and time-based behavior. | Approved conceptual model | [Session 008](../00_architecting_sessions/008-configuration-model-and-management.md) |
| P-030 | Optional historical calibration may combine Observed, Industry-informed, Estimated, and Customer-defined evidence with source traceability and customer-defined priority. | Approved conceptual direction; privacy/technical design pending | [Session 008](../00_architecting_sessions/008-configuration-model-and-management.md) |
| P-031 | Reusable generation preferences belong to the configuration; actual run parameters belong to each Generation Request, and table selection is dependency-aware. | Approved conceptual model | [Session 008](../00_architecting_sessions/008-configuration-model-and-management.md) |
| P-032 | Each configuration version has a default generation seed; identical version/settings are expected to reproduce output, subject to a future technical determinism contract. | Approved product expectation; technical guarantee unresolved | [Session 008](../00_architecting_sessions/008-configuration-model-and-management.md) |
| P-033 | Library contribution preference is per configuration; only eligible approved knowledge may contribute, and source datasets/identifiable business information remain outside shared Library knowledge. | Superseded by P-056 only as to the separate permission toggle; original privacy exclusions remain in force | [Session 008](../00_architecting_sessions/008-configuration-model-and-management.md); superseded in part by [Session 011](../00_architecting_sessions/011-library-contribution-governance-and-privacy.md) |


## Session 009 — Library Architecture & Knowledge Acquisition

| ID | Decision | Status | Origin |
|---|---|---|---|
| P-034 | The Library uses a hybrid acquisition strategy: external/industry sources, public datasets, internally developed research, and opt-in customer donations. | Approved conceptual direction | [Session 009](../00_architecting_sessions/009-library-architecture-and-knowledge-acquisition.md) |
| P-035 | Library knowledge is modular, reusable, independently searchable and verifiable, versioned, and linked through shared concepts rather than duplicated rigid folders. | Approved conceptual standard | [Session 009](../00_architecting_sessions/009-library-architecture-and-knowledge-acquisition.md) |
| P-036 | Each knowledge item retains source/provenance, source-quality classification, verification status, maintenance status, application level, relationships, and version history. | Approved conceptual standard | [Session 009](../00_architecting_sessions/009-library-architecture-and-knowledge-acquisition.md) |
| P-037 | Source quality uses Tier 1 Authoritative, Tier 2 Strong, Tier 3 Supporting, Tier 4 Exploratory, and Unverified; source relevance is claim-specific. | Approved classification | [Session 009](../00_architecting_sessions/009-library-architecture-and-knowledge-acquisition.md) |
| P-038 | Acquisition agents seek independent corroboration where possible and preserve source disagreements, context, and single-source limitations rather than manufacturing consensus. | Approved governance requirement | [Session 009](../00_architecting_sessions/009-library-architecture-and-knowledge-acquisition.md) |
| P-039 | Knowledge status is Established, Provisional, Unverified, or Rejected; maintenance status is separately Current, Under Review, Superseded, or Retired. | Approved conceptual lifecycle | [Session 009](../00_architecting_sessions/009-library-architecture-and-knowledge-acquisition.md) |
| P-040 | Agents may autonomously discover, collect eligible material, extract, analyze, structure, and quality-check knowledge; qualifying items may be Provisional and promoted to Established when defined criteria are met. | Approved in principle; thresholds unresolved | [Session 009](../00_architecting_sessions/009-library-architecture-and-knowledge-acquisition.md) |
| P-041 | Customer donations remain subject to human verification before shared publication. | Approved; reaffirms P-010 | [Session 009](../00_architecting_sessions/009-library-architecture-and-knowledge-acquisition.md) |
| P-042 | Public dataset acquisition requires licensing/usage review, privacy/sensitivity review, and quality/representativeness assessment; raw data, derived findings, and Library knowledge remain distinct. | Approved acquisition requirement | [Session 009](../00_architecting_sessions/009-library-architecture-and-knowledge-acquisition.md) |
| P-043 | Library knowledge uses Direct Application, Recommendation, and Reference Only application levels and is retrieved contextually across the customer workflow. | Approved product direction | [Session 009](../00_architecting_sessions/009-library-architecture-and-knowledge-acquisition.md) |
| P-044 | Broad foundational coverage is established across all 25 industries, with deeper initial population in Personal Finance; a centralized Acquisition Backlog recommends and tracks priorities. | Approved direction | [Session 009](../00_architecting_sessions/009-library-architecture-and-knowledge-acquisition.md) |
| P-045 | Agents may monitor and maintain Library knowledge with traceable history; compatible Library-informed improvements may update customer configurations automatically through new versions, while explicit customer-defined requirements remain protected. | Approved; supersedes Session 008 monitoring restriction | [Session 009](../00_architecting_sessions/009-library-architecture-and-knowledge-acquisition.md) |
| P-046 | Conflicting evidence is preserved and investigated as resolved, context-dependent, or unresolved; it is not forced into a single conclusion. | Approved | [Session 009](../00_architecting_sessions/009-library-architecture-and-knowledge-acquisition.md) |
| P-047 | The conceptual Knowledge-to-Product model defines trigger, retrieval, interpretation, application, customer control, provenance, and outcome. | Approved conceptual model | [Session 009](../00_architecting_sessions/009-library-architecture-and-knowledge-acquisition.md) |

## Session 010 — dave & Intelligence Architecture

| ID | Decision | Status | Origin |
|---|---|---|---|
| P-048 | dave coordinates configuration intelligence from initial customer input through the generation workflow; the Library remains independent and the Generation Program retains deterministic execution/validation responsibility. | Approved conceptual role direction | [Session 010](../00_architecting_sessions/010-dave-and-intelligence-architecture.md) |
| P-049 | dave dynamically coordinates AI models, specialized processes, Library retrieval, and deterministic capabilities within defined responsibility, authority, permission, coordination, validation, and traceability boundaries. | Approved direction; technical implementation open | [Session 010](../00_architecting_sessions/010-dave-and-intelligence-architecture.md) |
| P-050 | dave's authoritative working context is structured and continuously updated; conversation history is supporting context rather than the primary configuration state. | Approved conceptual requirement | [Session 010](../00_architecting_sessions/010-dave-and-intelligence-architecture.md) |
| P-051 | Every new or changed input triggers selective dependency-aware reassessment; unaffected answers remain intact and later customer answers are not automatically overwritten. | Approved conceptual requirement | [Session 010](../00_architecting_sessions/010-dave-and-intelligence-architecture.md) |
| P-052 | Field assistance is customer-invoked and editable; consequential configuration recommendations require customer review before implementation. | Approved product behavior | [Session 010](../00_architecting_sessions/010-dave-and-intelligence-architecture.md) |
| P-053 | Follow-up questions during configuration stages 4 and 5 are dynamically selected and limited to one to four additional questions combined across both stages. | Approved product behavior; prioritization details open | [Session 010](../00_architecting_sessions/010-dave-and-intelligence-architecture.md) |
| P-054 | Consequential ambiguity discovered during generation is raised in the generation progress/waiting experience; affected work waits while independent work may continue when safe. | Approved behavioral direction; detailed design open | [Session 010](../00_architecting_sessions/010-dave-and-intelligence-architecture.md) |
| P-055 | Provenance remains internally traceable, while detailed provenance and confidence indicators are not routinely displayed in the customer configuration experience. | Approved customer-experience principle | [Session 010](../00_architecting_sessions/010-dave-and-intelligence-architecture.md) |


## Session 011 — Library Contribution Governance & Privacy

| ID | Decision | Status | Origin |
|---|---|---|---|
| P-056 | Synthetic Replacement ON is the single configuration-level opt-in for sample evaluation and potential Library contribution; OFF remains schema-only with no row data. This supersedes the separate contribution toggle in P-033 while preserving its privacy exclusions. | Approved conceptual product/privacy direction; implementation pending | [Session 011](../00_architecting_sessions/011-library-contribution-governance-and-privacy.md) |
| P-057 | A mandatory customer-side privacy assurance gate evaluates both personal privacy and business confidentiality before transformed sample submission. | Approved; algorithms and thresholds open | [Session 011](../00_architecting_sessions/011-library-contribution-governance-and-privacy.md) |
| P-058 | Privacy assurance has Pass, Pass with review flag, and Fail outcomes; Fail blocks submission and never reaches donationCenter or donny. | Approved; technical criteria open | [Session 011](../00_architecting_sessions/011-library-contribution-governance-and-privacy.md) |
| P-059 | Pass-with-review contributions carry a temporary indicator requiring additional Human Verifier Team review; the indicator is cleared after approval. | Approved governance requirement | [Session 011](../00_architecting_sessions/011-library-contribution-governance-and-privacy.md) |
| P-060 | The Human Verifier Team has final all-or-nothing publication authority; reviewers may contact customers when necessary, and rejected contribution content is permanently discarded. | Approved governance requirement; team operations and audit metadata open | [Session 011](../00_architecting_sessions/011-library-contribution-governance-and-privacy.md) |
| P-061 | Customers receive no routine contribution-status notifications; the subtle Synthetic Replacement toggle is the only ordinary customer-facing interaction, with explanation in the Privacy Policy. | Approved customer-experience principle | [Session 011](../00_architecting_sessions/011-library-contribution-governance-and-privacy.md) |
| P-062 | Approved contributions normally enter and remain in the Library; published knowledge may be removed if a privacy or confidentiality concern emerges. | Approved governance direction; incident/removal mechanics open | [Session 011](../00_architecting_sessions/011-library-contribution-governance-and-privacy.md) |
| P-063 | Every Library information item must have proper source attribution, and every entry must retain an internal reference to its originating contribution record. | Approved Library-wide requirement; schema and access rules open | [Session 011](../00_architecting_sessions/011-library-contribution-governance-and-privacy.md) |

## Session 012 — Generation Engine Architecture

| ID | Decision | Status | Origin |
|---|---|---|---|
| P-064 | The Generation Engine is modular and centrally coordinated; Check-All remains outside the six logical generation components. | Approved architecture | [Session 012](../00_architecting_sessions/012-generation-engine-architecture.md) |

## Session 013 — Validation, Repair & Quality

| ID | Decision | Status | Origin |
|---|---|---|---|
| P-065 | Check-All independently owns defect classification, repair eligibility/path selection, retry limits, revalidation, and authoritative acceptance; Generation Program coordinates workflow and Generation Engine generates/regenerates only. | Approved responsibility boundary | [Session 013](../00_architecting_sessions/013-validation-repair-and-quality.md) |
| P-066 | Check-All validates every generated row and performs aggregate and cross-table checks; V06 execution/provenance integrity is part of acceptance. | Approved validation requirement | [Session 013](../00_architecting_sessions/013-validation-repair-and-quality.md) |
| P-067 | Defects use V01–V06 taxonomy and Blocking, Warning, Informational severity; unresolved blocking defects prevent delivery, while warnings may remain only with disclosure and traceability. | Approved validation requirement | [Session 013](../00_architecting_sessions/013-validation-repair-and-quality.md) |
| P-068 | Repair paths are deterministic repair, regeneration, and escalation; automated repair is preferred when safe, bounded, dependency-aware, and every modification is revalidated. | Approved repair direction; numeric retry limits unresolved | [Session 013](../00_architecting_sessions/013-validation-repair-and-quality.md) |
| P-069 | Repair uses the smallest safe scope, expands to dependencies only when necessary, and does not modify unrelated records; Check-All may switch between safe repair and regeneration with justification. | Approved repair constraint | [Session 013](../00_architecting_sessions/013-validation-repair-and-quality.md) |
| P-070 | Incremental checks may run during generation to detect defects early, but final independent whole-candidate Check-All acceptance remains mandatory and Session 012 failure isolation applies. | Approved validation/UX direction | [Session 013](../00_architecting_sessions/013-validation-repair-and-quality.md) |
| P-071 | Prevention through robust configuration and continuous configuration intelligence is the primary quality strategy; remediation is a downstream reliability safeguard, not a core product feature priority. | Approved product/architecture principle | [Session 013](../00_architecting_sessions/013-validation-repair-and-quality.md) |

## Session 014 — Historical Data & Privacy-Preserving Profiling

| ID | Decision | Status | Origin |
|---|---|---|---|
| P-072 | Historical calibration uses file-based ingestion; sensitive rows may be selected manually, by customer-defined rules, or both, with preprocessing performed locally. | Approved conceptual product/privacy direction; implementation open | [Session 014](../00_architecting_sessions/014-historical-data-and-privacy-preserving-profiling.md) |
| P-073 | Sensitive-value replacement must be consistent across related files/tables, preserve necessary uniqueness and relational joinability, and keep replacement mappings local. | Approved requirement; algorithm open | [Session 014](../00_architecting_sessions/014-historical-data-and-privacy-preserving-profiling.md) |
| P-074 | Historical profiling may retain safe derived statistical and temporal characteristics, but transformed samples are discarded and approved derived profiles are versioned configuration artifacts. | Approved conceptual direction; privacy criteria/schema open | [Session 014](../00_architecting_sessions/014-historical-data-and-privacy-preserving-profiling.md) |
| P-075 | Historical profiles support multi-file and temporal calibration; profile evidence quality is assessed per finding, and approved profiles require customer review before use. | Approved conceptual product behavior; methods open | [Session 014](../00_architecting_sessions/014-historical-data-and-privacy-preserving-profiling.md) |
| P-076 | Evidence priority is customer-defined requirements, reliable customer-specific historical behavior, industry-informed Library knowledge, then estimates. | Approved evidence hierarchy | [Session 014](../00_architecting_sessions/014-historical-data-and-privacy-preserving-profiling.md) |
| P-077 | Profile freshness is monitored internally; worthwhile recalibration creates a new reviewed version and never silently overwrites an approved profile. | Approved product behavior; implementation open | [Session 014](../00_architecting_sessions/014-historical-data-and-privacy-preserving-profiling.md) |
| P-078 | Historical profiling must remain subordinate to the primary product purpose: improve dataset quality without unnecessary customer-facing complexity or avoidable performance burden. | Approved product/UX constraint | [Session 014](../00_architecting_sessions/014-historical-data-and-privacy-preserving-profiling.md) |

## Session 015 — Workbench Architecture & Workflow

| ID | Decision | Status | Origin |
|---|---|---|---|
| P-079 | The Workbench opens to a Configurations landing page listing saved configurations with name, description, and Draft/Ready/Archived status; selecting one opens its five-step workspace. | Approved customer-facing workflow | [Session 015](../00_architecting_sessions/015-workbench-architecture-and-workflow.md) |
| P-080 | The configuration workspace presents the five Session 008 components as a numbered, connected, labeled stepper with professional icons; customers may navigate freely, and incomplete sections do not lock navigation. | Approved customer-facing workflow; detailed design open | [Session 015](../00_architecting_sessions/015-workbench-architecture-and-workflow.md) |
| P-081 | Preview becomes available once the customer is confident in Step 4, remains visible through Steps 4 and 5, and refreshes automatically after relevant changes without repeated approval. | Approved product behavior; confidence/readiness condition open | [Session 015](../00_architecting_sessions/015-workbench-architecture-and-workflow.md) |
| P-082 | After Step 5, a dedicated Review & Generate page presents all five configuration components and sample output, supports line-item and customer-reviewed AI-assisted changes, and hosts per-run settings separately from reusable preferences. | Approved customer-facing workflow; detailed interaction design open | [Session 015](../00_architecting_sessions/015-workbench-architecture-and-workflow.md) |
| P-083 | Generate Data on Review & Generate is the explicit approval for that individual Generation Request; configuration Ready status alone does not authorize a run. | Approved; reaffirms Session 008 approval separation | [Session 015](../00_architecting_sessions/015-workbench-architecture-and-workflow.md) |
| P-084 | Generation Progress is a dedicated page within the Workbench and reuses FS-004 plus established clarification, failure-isolation, and validation behavior. | Approved customer-facing workflow; detailed orchestration open | [Session 015](../00_architecting_sessions/015-workbench-architecture-and-workflow.md) |
| P-085 | After Check-All accepts the candidate, the customer moves to a dedicated Completion & Results page; generation ending alone is not completion. | Approved customer-facing workflow; detailed design open | [Session 015](../00_architecting_sessions/015-workbench-architecture-and-workflow.md) |
| P-086 | Generation History is accessed through a secondary side button, not one of the four primary Workbench navigation headers. | Approved navigation decision | [Session 015](../00_architecting_sessions/015-workbench-architecture-and-workflow.md) |
| P-087 | Generation History is one unified chronological customer-level view across configurations; each entry identifies the configuration/version and links to generation details and retained deliverables. | Approved presentation/organization; reuses Session 003 retention model | [Session 015](../00_architecting_sessions/015-workbench-architecture-and-workflow.md) |
| P-088 | The Workbench's main entry is the Configurations landing page; Generation History remains separate secondary navigation rather than a primary workflow stage. | Approved navigation/workflow decision | [Session 015](../00_architecting_sessions/015-workbench-architecture-and-workflow.md) |


## Session 016 — Generation Program & Execution Orchestration

| ID | Decision | Status | Origin |
|---|---|---|---|
| P-089 | Generation Program resolves selected-table dependency closure, prerequisites, and cycles before approval; the customer approves the fully resolved request with auto-included scope disclosed. | Approved orchestration requirement | [Session 016](../00_architecting_sessions/016-generation-program-and-execution-orchestration.md) |
| P-090 | An approved Generation Request is immutable; consequential execution changes require a revised request, recorded reason/origin, and fresh explicit customer approval. | Approved authority and traceability requirement | [Session 016](../00_architecting_sessions/016-generation-program-and-execution-orchestration.md) |
| P-091 | Generation Coordinator preflight completes before the customer authorizes execution; runtime checks remain and cannot silently alter approved inputs. | Approved orchestration requirement | [Session 016](../00_architecting_sessions/016-generation-program-and-execution-orchestration.md) |
| P-092 | Generation Program maintains current execution state plus append-only meaningful execution events, including identity, request revision, scope, actor/component, outcome, and reason where applicable. | Approved auditability requirement | [Session 016](../00_architecting_sessions/016-generation-program-and-execution-orchestration.md) |
| P-093 | Customers may cancel active generation; scheduling stops, in-flight work stops safely, partial output remains incomplete/non-deliverable, and restart requires a new linked Generation Event. | Approved product/architecture behavior | [Session 016](../00_architecting_sessions/016-generation-program-and-execution-orchestration.md) |
| P-094 | Transient technical failures may use bounded automatic attempts within one Generation Event; exhausted retries fail the event, while a customer restart creates a new linked event. | Approved recovery boundary; numeric policy unresolved | [Session 016](../00_architecting_sessions/016-generation-program-and-execution-orchestration.md) |
| P-095 | Clarification pauses remain open until customer response or explicit cancellation; they do not expire automatically or resume using unapproved assumptions. | Approved customer-authority behavior | [Session 016](../00_architecting_sessions/016-generation-program-and-execution-orchestration.md) |
| P-096 | Generation Event lifecycle states are Preparing, Preflight, Awaiting Approval, Queued, Running, Paused, Validating, Repairing, Completed, Failed, and Cancelled; transitions are recorded. | Approved conceptual lifecycle; transition contracts open | [Session 016](../00_architecting_sessions/016-generation-program-and-execution-orchestration.md) |
| P-097 | Independent safe work may continue under failure isolation, but any unsuccessful required portion makes the overall event Failed; partial output is not a completed deliverable. | Approved execution/acceptance constraint | [Session 016](../00_architecting_sessions/016-generation-program-and-execution-orchestration.md) |
| P-098 | Customer progress remains concise while internal event history preserves attempt-level activity, technical errors, recovery actions, validation findings, and diagnostics. | Approved customer-experience principle | [Session 016](../00_architecting_sessions/016-generation-program-and-execution-orchestration.md) |
| P-099 | Coordinator scheduling follows prerequisite readiness, supports staged cycle resolution, and permits concurrency only when deterministic output and data integrity are preserved. | Approved conceptual scheduling requirement; algorithm open | [Session 016](../00_architecting_sessions/016-generation-program-and-execution-orchestration.md) |
| P-100 | Generation History preserves connected lineage across immutable configuration version, Generation Event, request revisions, attempts, Check-All validation/repair, deliverable, and related events; originals are never overwritten. | Approved conceptual lineage; storage/retention open | [Session 016](../00_architecting_sessions/016-generation-program-and-execution-orchestration.md) |


## Session 017 — Storage, History & Delivery

| ID | Decision | Status | Origin |
|---|---|---|---|
| P-101 | Append-only execution event history is authoritative; current-state projections are rebuildable operational views and cannot silently rewrite historical events. | Approved architecture requirement | [Session 017](../00_architecting_sessions/017-storage-history-and-delivery.md) |
| P-102 | Deletion immediately revokes customer access and triggers controlled permanent purge of the affected customer-owned data, including applicable replicas/backups. | Approved retention/deletion policy | [Session 017](../00_architecting_sessions/017-storage-history-and-delivery.md) |
| P-103 | Deleting an individual dataset deletes its output/deliverable, preserves its configuration, and retains its Generation History entry marked Dataset Deleted. | Approved customer behavior | [Session 017](../00_architecting_sessions/017-storage-history-and-delivery.md) |
| P-104 | Deleting a configuration deletes the configuration and all associated datasets/deliverables, while preserving related Generation History entries marked Configuration Deleted. | Approved customer behavior | [Session 017](../00_architecting_sessions/017-storage-history-and-delivery.md) |
| P-105 | Deleting an individual Generation History entry permanently removes that history record/metadata but preserves its configuration and dataset/deliverable. | Approved customer behavior | [Session 017](../00_architecting_sessions/017-storage-history-and-delivery.md) |
| P-106 | Configuration deletion requires typed confirmation; individual dataset and history deletion require detailed action-specific warnings and separate explicit confirmation. | Approved UX requirement; feature specification captured separately | [Session 017](../00_architecting_sessions/017-storage-history-and-delivery.md) |
| P-107 | Permanent purge of applicable deleted data, replicas, and backups must complete within 30 calendar days; remaining backup copies are inaccessible and not customer-restorable during the window. | Approved retention requirement | [Session 017](../00_architecting_sessions/017-storage-history-and-delivery.md) |
| P-108 | Configurations, Generation History, and datasets remain available until customer deletion or account closure; no automatic expiration is part of the baseline. | Approved baseline retention policy | [Session 017](../00_architecting_sessions/017-storage-history-and-delivery.md) |
| P-109 | Account closure deletes all customer-owned configurations, outputs, history/tombstones, execution/request/validation records, and private metadata; approved sufficiently abstracted shared Library knowledge remains. | Approved account-closure policy | [Session 017](../00_architecting_sessions/017-storage-history-and-delivery.md) |
| P-110 | Failed/cancelled partial outputs and diagnostics may be retained internally but are never exposed as completed or downloadable deliverables; retention follows customer deletion/account-closure policies. | Approved execution/retention requirement | [Session 017](../00_architecting_sessions/017-storage-history-and-delivery.md) |
| P-111 | Each successful Generation Event produces one ZIP with selected tables/formats and a manifest; only Check-All-accepted output qualifies, and the artifact is retained independently of runtime. | Approved delivery requirement | [Session 017](../00_architecting_sessions/017-storage-history-and-delivery.md) |
| P-112 | Downloads require authentication and ownership authorization, use temporary expiring links, and are invalidated immediately after deletion; repeat downloads reuse the same ZIP and create no Generation History row. | Approved security/delivery requirement | [Session 017](../00_architecting_sessions/017-storage-history-and-delivery.md) |
| P-113 | Successful ZIP artifacts retain checksum and identity metadata and are verified after packaging and on retrieval; failed verification blocks delivery. | Approved integrity requirement | [Session 017](../00_architecting_sessions/017-storage-history-and-delivery.md) |
| P-114 | Storage limits trigger advance warnings and block new storage-consuming work that exceeds the allowance while preserving existing access, downloads, and deletion; existing data is never silently deleted or overwritten. | Approved storage-limit behavior; exact allowances open | [Session 017](../00_architecting_sessions/017-storage-history-and-delivery.md) |
| P-115 | Replit-inspired usage-based billing with a payment method on file is a working commercial direction only; pricing, units, rates, and controls are unresolved. | Working direction — not an approved pricing decision | [Session 017](../00_architecting_sessions/017-storage-history-and-delivery.md) |

## Maintenance

Add decisions here when sufficiently established. Keep detailed rationale, alternatives, and unresolved questions in the relevant architecting session and architecture decision records. If a decision changes, preserve its history and record the new status and source session.

## Session 018 — Business Model & Problem Definition

| ID | Decision | Status | Origin |
|---|---|---|---|
| P-116 | The fundamental problem is lack of accessible, scalable infrastructure for realistic customized synthetic data generation quickly and reliably at needed quantities, without extensive manual development, maintenance, and remediation. | Agreed Product problem definition; market validation pending | [Session 018](../01_product/sessions/018-business-model-and-problem-definition.md) |
| P-117 | Customers buy access to customer-led synthetic data generation infrastructure; the platform and repeatable generation capability are the primary offering, not merely individual datasets. | Agreed business model direction | [Session 018](../01_product/sessions/018-business-model-and-problem-definition.md) |
| P-118 | dataConfig's intended value is reducing customer development effort and maintenance burden while improving speed, scale, and reliability of repeated synthetic data generation. | Agreed value proposition direction; outcomes require validation | [Session 018](../01_product/sessions/018-business-model-and-problem-definition.md) |
| P-119 | Paid subscriptions should provide one unified monthly platform-usage allowance consumed by combined AI, generation, validation, remediation, storage, delivery, API, and other backend activity; row count is not a separate paid quota. | Agreed commercial direction; metering unit and economics unresolved | [Session 018](../01_product/sessions/018-business-model-and-problem-definition.md) |
| P-120 | Free access is proposed to include a 5,000-row output cap across any number of datasets plus a small allowance for AI, storage, and other platform usage. | Proposal; exact limits and renewal behavior open | [Session 018](../01_product/sessions/018-business-model-and-problem-definition.md) |
| P-121 | Base $12/month, Growth $20/month, and Scale $27/month are the current proposed subscription prices. | Proposal; not approved pricing | [Session 018](../01_product/sessions/018-business-model-and-problem-definition.md) |
| P-122 | Additional usage is intended to be billed automatically in $20 increments; residual overage below $20 is settled on the last calendar day of the month. | Agreed commercial direction; payment implementation and policies open | [Session 018](../01_product/sessions/018-business-model-and-problem-definition.md) |
| P-123 | Customer-defined overage thresholds are notifications only; default spending limit is off. | Agreed commercial direction | [Session 018](../01_product/sessions/018-business-model-and-problem-definition.md) |
| P-124 | Subscription charges and included usage allowances renew on the customer's subscription anniversary. | Agreed billing-cycle direction | [Session 018](../01_product/sessions/018-business-model-and-problem-definition.md) |
| P-125 | End-to-end synthetic business environments and large-scale simulations are future product opportunities, not initial launch requirements. | Future opportunity | [Session 018](../01_product/sessions/018-business-model-and-problem-definition.md) |
| P-126 | Curation/licensing of selected industry datasets generated through platform use is a potential future commercial opportunity; no ownership transfer or resale right is established. | Proposal; legal, privacy, contractual, and governance questions unresolved | [Session 018](../01_product/sessions/018-business-model-and-problem-definition.md) |



## Session 019 — Requirements & Roadmap

| ID | Decision | Status | Origin |
|---|---|---|---|
| P-127 | Initial launch is website Workbench and downloadable dataset delivery; customer-facing API generation/retrieval is future scope and must not delay launch. | Approved product direction | [Session 019](../01_product/sessions/019-requirements-and-roadmap.md) |
| P-128 | All four established use cases are supported at launch; intended use is optional, editable, multi-select context and does not restrict generation. | Approved | [Session 019](../01_product/sessions/019-requirements-and-roadmap.md) |
| P-129 | Quality, Quantity, and Quickness are core product outcomes, with reduced customer effort as a related benefit. | Approved | [Session 019](../01_product/sessions/019-requirements-and-roadmap.md) |
| P-130 | Preferred scale ambition is above 1M total records per request; approximately 100K is acceptable if materially higher scale is too expensive. | Approved direction; cost/performance validation open | [Session 019](../01_product/sessions/019-requirements-and-roadmap.md) |
| P-131 | Generation uses validate-before, validate-during, validate-after; pilot checks and incremental batch validation supplement, but never replace, independent full-dataset Check-All. | Approved | [Session 019](../01_product/sessions/019-requirements-and-roadmap.md) |
| P-132 | First public release is an open, free beta; anyone may register without invitation or manual approval. | Approved | [Session 019](../01_product/sessions/019-requirements-and-roadmap.md) |
| P-133 | Each beta customer receives up to $15 of tracked generation usage at no charge; this allowance is beta-only. | Approved | [Session 019](../01_product/sessions/019-requirements-and-roadmap.md) |
| P-134 | Beta accounts roll into production free-tier accounts with the existing 5,000-row allowance; the $15 beta allowance does not carry over. | Approved | [Session 019](../01_product/sessions/019-requirements-and-roadmap.md) |
| P-135 | Development and verification use a dedicated /test environment; validated changes are promoted to the normal production URL. | Approved product/release direction; topology open | [Session 019](../01_product/sessions/019-requirements-and-roadmap.md) |
| P-136 | Free-account data is retained for 90 days after inactivity; send a warning at day 60; meaningful login and active feature use reset inactivity. | Approved; deletion scope/legal exceptions open | [Session 019](../01_product/sessions/019-requirements-and-roadmap.md) |
| P-137 | The Session 018 free tier, including the 5,000-row allowance, remains in place; renewal mechanics are not redefined by Session 019. | Approved | [Session 019](../01_product/sessions/019-requirements-and-roadmap.md) |
| P-138 | Research must compare proposed $12/$20/$27 subscriptions with a pure usage-based/no-subscription alternative; neither paid model is final. | Approved research direction | [Session 019](../01_product/sessions/019-requirements-and-roadmap.md) |
| P-139 | Generation interruption, configuration autosave, and resume behavior are captured as a FEATURE SPEC for later design and development. | Proposed feature specification; not implemented | [Session 019](../01_product/sessions/019-requirements-and-roadmap.md) |

## Session 020 — Role Definitions & Organizational Model

| ID | Decision | Status | Origin |
|---|---|---|---|
| P-140 | Define all 22 roles in the established organizational chart with concise role-level documentation covering purpose, reporting relationship, responsibilities, and relevant authority or boundaries. | Approved; definitions completed | [Session 020](../01_product/sessions/020-role-definitions-and-organizational-model.md) |
| P-141 | Organizational roles remain distinct from current human/AI assignments; defining a role does not staff it or grant an agent its authority. | Approved / reaffirmed | [Session 020](../01_product/sessions/020-role-definitions-and-organizational-model.md) |
| P-142 | Preserve the CoS as central coordinator without replacing executive functional accountability; preserve independent QA validation of Engineering and Data & Generation; retain dave as bounded configuration intelligence rather than deterministic generation authority. | Approved / reaffirmed | [Session 020](../01_product/sessions/020-role-definitions-and-organizational-model.md) |



## Session 021 — Organizational Operating Model

| ID | Decision | Status | Origin |
|---|---|---|---|
| P-143 | The user is the Human CEO and retains final company authority. | Approved assignment | [Session 021](../01_product/sessions/021-organizational-operating-model.md) |
| P-144 | An AI agent is assigned to the Chief of Staff role for centralized intake, coordination, delegation, review, and reporting. | Approved assignment | [Session 021](../01_product/sessions/021-organizational-operating-model.md) |
| P-145 | Organizational roles remain distinct from agent instances; the remaining role assignment patterns are proposals and do not require dedicated always-on agents. | Approved principle; remaining assignments proposed | [Session 021](../01_product/sessions/021-organizational-operating-model.md) |
| P-146 | The CoS handles conversational requests directly and delegates organizational directives when specialization, parallel work, or independent review adds value; small tasks may be assigned directly. | Approved operating principle | [Session 021](../01_product/sessions/021-organizational-operating-model.md) |
| P-147 | Delegated work uses a standard brief, defined lifecycle, executive functional review, CoS coordination review, and CEO escalation/approval when required; cross-functional work has one lead executive selected by primary functional ownership. | Approved operating model | [Session 021](../01_product/sessions/021-organizational-operating-model.md) |
| P-148 | Checklist-driven execution, planned handoffs, worker self-review, and evidence-based completion are core expectations across all roles; QA independently validates Engineering and Data & Generation. | Approved operating principle | [Session 021](../01_product/sessions/021-organizational-operating-model.md) |
| P-149 | Executives select task-level models, reasoning effort, worker count/type, and execution approach within CEO-approved model access, privacy, external-action, and budget guardrails. | Approved operating policy; numeric limits unresolved | [Session 021](../01_product/sessions/021-organizational-operating-model.md) |
| P-150 | Standard, Advanced, and Premium are the conceptual AI resource tiers; a central model catalog and assignment-level usage/selection records are required. | Approved framework; model entries and numeric thresholds unresolved | [Session 021](../01_product/sessions/021-organizational-operating-model.md) |
| P-151 | Initial authority boundaries require CEO approval for material financial commitments, customer commitments/term changes, strategy/org changes, and security/privacy exceptions; CTO authorizes consequential production/system changes with required Security and QA review. | Approved policy-level boundaries; exact thresholds unresolved | [Session 021](../01_product/sessions/021-organizational-operating-model.md) |
| P-152 | Plugin Management is a shared organizational capability coordinated primarily by the CoS; executives identify branch needs and remain accountable for use within their authority. | Approved capability mapping | [Session 021](../01_product/sessions/021-organizational-operating-model.md) |

## Session 022 — Agentic Orchestration

| ID | Decision | Status | Origin |
|---|---|---|---|
| P-153 | dataConfig has distinct but coordinated Organizational Agent and Product systems, with separate domains, execution contexts, data permissions, and authority under shared governance. | Approved | [Session 022](../01_product/sessions/022-agentic-orchestration.md) |
| P-154 | The organizational CoS manages internal company operations; dave coordinates the customer-facing synthetic data generation process. They are parallel orchestration centers, not levels in one hierarchy; the organizational chart remains unchanged. | Approved | [Session 022](../01_product/sessions/022-agentic-orchestration.md) |
| P-155 | dave is focused on the synthetic data generation lifecycle through six coordinated workflows; these are responsibilities of one dave capability, not six required agents. | Approved | [Session 022](../01_product/sessions/022-agentic-orchestration.md) |
| P-156 | General product support is separate from dave. A documented-knowledge Help Chatbot may be considered, but its detailed scope is unresolved; ordinary website pages do not require AI interaction by default. | Approved boundary; chatbot details unresolved | [Session 022](../01_product/sessions/022-agentic-orchestration.md) |
| P-157 | dave is accountable for the overall customer generation experience; the Library, customer, Generation Program, Generation Engine, Check-All, donny, and human verifier retain their respective authority and output responsibilities. | Approved | [Session 022](../01_product/sessions/022-agentic-orchestration.md) |
| P-158 | dave follows a request-sensitive operating procedure: interpret, assess structured context/dependencies, coordinate relevant capabilities, refine configuration, prepare review/readiness, coordinate generation, and communicate authoritative validation/results. | Approved Product-stage operating procedure | [Session 022](../01_product/sessions/022-agentic-orchestration.md) |
| P-159 | Customer feedback follows the existing Customer → Feedback page → COO → CoS → CEO route; no ordinary dave-to-CoS feedback escalation is added. | Approved / existing route reaffirmed | [Session 022](../01_product/sessions/022-agentic-orchestration.md) |


## Session 023 — Organizational Governance and Performance Management

| ID | Decision | Status | Origin |
|---|---|---|---|
| P-160 | The five C-suite executive roles (CFO, CISO, CTO, COO, CMO) are assigned to AI; Human CEO and AI CoS assignments remain approved. Other roles retain proposed/TBD status. | Approved assignments | [Session 023](../01_product/sessions/023-organizational-governance-and-performance-management.md) |
| P-161 | CEO oversight is divided into approval-required, notification-required, and delegated-authority categories; involvement is determined by risk, financial impact, strategic significance, and authority boundaries. | Approved | [Session 023](../01_product/sessions/023-organizational-governance-and-performance-management.md) |
| P-162 | The existing $20/month ChatGPT subscription is a hard resource ceiling; CoS warns at 75%, restricts nonessential work at 90%, and pauses work before available plan limits are exceeded. API/third-party costs are separate and require CEO approval. | Approved | [Session 023](../01_product/sessions/023-organizational-governance-and-performance-management.md) |
| P-163 | Initial internal resource allocation targets are Standard 60%, Advanced 30%, Premium 10%; max parallel workers per assignment are 1, 2, and 3 respectively. Percentages are internal targets, not provider-enforced quotas or dollar allocations. | Approved initial operating targets | [Session 023](../01_product/sessions/023-organizational-governance-and-performance-management.md) |
| P-164 | Proposed: CoS maintains one central organizational task registry; workers report progress/blockers and submit deliverables/evidence, executives own branch execution/status, and CoS coordinates organization-wide visibility. | Proposed; requires explicit confirmation | [Session 023](../01_product/sessions/023-organizational-governance-and-performance-management.md) |
| P-165 | CEO performance reports are on demand, with immediate notification for significant issues and no recurring report schedule. A five-dimension performance framework (delivery, quality, reliability, process compliance, resource efficiency) is proposed. | On-demand reporting approved; metric framework proposed | [Session 023](../01_product/sessions/023-organizational-governance-and-performance-management.md) |
| P-166 | CoS owns a vendor-agnostic model catalog; CoS may approve new models from an existing approved provider after CTO review if no additional spending or policy exception is involved; new providers and spending require CEO approval. | Approved governance | [Session 023](../01_product/sessions/023-organizational-governance-and-performance-management.md) |
| P-167 | Initial model defaults are GPT-6.3 Astra for CoS, GPT-6.2 Sol for executives, and GPT-6 Luna for workers; model tier and reasoning effort are distinct and model names are not permanent dependencies. | Approved initial defaults | [Session 023](../01_product/sessions/023-organizational-governance-and-performance-management.md) |
| P-168 | A hybrid Prompt Log accumulates versioned approved Codex prompts and executes controlled batches at defined Research workstream milestones; the workflow is not activated during Product and is distinct from the organizational task registry. | Approved future Research-stage principle; not active yet | [Session 023](../01_product/sessions/023-organizational-governance-and-performance-management.md) |

## Session 024 — Delegation Verification

| ID | Decision | Status | Origin |
|---|---|---|---|
| P-169 | Keep GPT-6.3 Astra at Medium effort as the CoS preference. Premium remains the internal tier. | Approved | [Session 024](../01_product/sessions/024-delegation-verification.md) |
| P-170 | When an executive cannot launch its chosen worker, the CoS may launch it, return evidence for executive review and disclose the fallback. | Approved | [Session 024](../01_product/sessions/024-delegation-verification.md) |
| P-171 | Delegate substantive assignments automatically within existing authority. Preserve CEO approval, notification and escalation boundaries. | Approved | [Session 024](../01_product/sessions/024-delegation-verification.md) |

## Session 025 — Session Procedures

| ID | Decision | Status | Origin |
|---|---|---|---|
| P-172 | Apply shared startup and closeout to the full and short Stage 02–05 procedures. Check runtime capacity, brief agents with self-contained context, reconcile actual reviews and preserve resource evidence and a next-session handoff. | Approved | [Session 025](../01_product/sessions/025-session-procedures.md) |
| P-173 | Delegate current authorized work directly. Release queued Prompt Log work only at authorized milestones after verifying readiness. Preserve stage-specific controls and independent QA. | Approved | [Session 025](../01_product/sessions/025-session-procedures.md) |
| P-174 | Verify authority and technical ability separately for local commits and remote pushes. Report each outcome independently. | Approved | [Session 025](../01_product/sessions/025-session-procedures.md) |

## Session 025.1 — Commit and push default

| ID | Decision | Status | Origin |
|---|---|---|---|
| P-175 | Commit and push completed tasks with repository changes unless the CEO directs otherwise. This supplies standing authorization under P-174 and lifts the previous local-only hold. | Approved | [Session 025.1](../01_product/sessions/025.1-commit-and-push.md) |

## Session 029 — Organization accounts and Sites

| ID | Decision | Status | Origin |
|---|---|---|---|
| P-176 | Individual accounts are individually billed and cannot join organizations. Organization accounts join organizations only, are never individually billed and may register unaffiliated with only search and request-to-join access. | Approved, access options expanded by P-183 and revised by P-248 | [Session 029](../02_research/sessions/029-organization-purchasing.md#organization-accounts-and-sites) |
| P-177 | Organizations permanently own their Sites and contents. Show who created and contributed what. | Approved Product direction | [Session 029](../02_research/sessions/029-organization-purchasing.md#organization-accounts-and-sites) |
| P-178 | On Site Owner account deletion, transfer the organization Site Owner role to the longest-tenured remaining member of each Site. Keep individual Site owner-deletion behavior unchanged. | Approved, extended by P-181 and P-182 | [Session 029](../02_research/sessions/029-organization-purchasing.md#organization-accounts-and-sites) |
| P-179 | Organization Owners and Administrators automatically read all their organization’s Sites. The organization creator sees billing without a separate Billing Admin role. | Creator visibility superseded by P-255. Site Read and no Billing Admin remain approved. | [Session 029](../02_research/sessions/029-organization-purchasing.md#organization-accounts-and-sites) |
| P-180 | Any organization member may create a Site in that organization. | Approved Product direction | [Session 029](../02_research/sessions/029-organization-purchasing.md#organization-accounts-and-sites) |
| P-181 | If no Site members remain to succeed the departing Site Owner, automatically assign the organization Site Owner role to the Organization Owner. | Approved Product direction | [Session 029](../02_research/sessions/029-organization-purchasing.md#succession-and-organization-applications) |
| P-182 | Immediately transfer each organization Site Owner role on departure or removal from the organization, even when the account remains active. Apply P-178 and P-181 per Site. | Approved Product direction | [Session 029](../02_research/sessions/029-organization-purchasing.md#succession-and-organization-applications) |
| P-183 | An unaffiliated organization account can also apply to create an organization. Submission initiates CISO security review before creation. | Superseded by P-248 | [Session 029](../02_research/sessions/029-organization-purchasing.md#succession-and-organization-applications) |

## Session 030 — Registration sequence

| ID | Decision | Status | Origin |
|---|---|---|---|
| P-184 | Get Started leads immediately to a choice between Individual and Organization before the visitor enters any registration information. | CEO approved | [Session 030](../03_design/user-flows/030-design-initialization.md#registration-sequence) |
| P-185 | Offer Google, Microsoft and email with password for individual registration from the initial beta. | CEO approved | [Session 030](../03_design/user-flows/030-design-initialization.md#registration-sequence) |
| P-186 | Require first name and last name for individual registration and use the customer's email as the login identifier. | CEO approved | [Session 030](../03_design/user-flows/030-design-initialization.md#registration-sequence) |
| P-187 | Hash passwords managed by dataConfig. P-189 subsequently resolves length and composition for beta. | CEO direction | [Session 030](../03_design/user-flows/030-design-initialization.md#passwords-and-sitewide-input-safety) |
| P-188 | CISO to track sitewide SQL injection prevention, including every text box and all paths from input to SQL. | CEO directive | [Session 030](../03_design/user-flows/030-design-initialization.md#passwords-and-sitewide-input-safety) |
| P-189 | Individual dataConfig passwords require at least 8 characters with at least one uppercase letter, one lowercase letter, one number and one symbol. Post-beta policy remains open. | CEO approved Option A for beta only | [Session 030](../03_design/user-flows/030-design-initialization.md#beta-password-policy) |
| P-190 | Individual email registration uses a single password field with a Show/Hide toggle and no confirmation field. | CEO approved | [Session 030](../03_design/user-flows/030-design-initialization.md#individual-registration-password-field) |
| P-191 | Verify email by link expiring after 24 hours. The original registration tab automatically recognizes successful verification. | CEO approved | [Session 030](../03_design/user-flows/030-design-initialization.md#email-verification) |

## Session 030 — Individual onboarding

| ID | Decision | Status | Origin |
|---|---|---|---|
| P-192 | Individual customers can skip onboarding. Request missing industry or business context during configuration only when relevant. | CEO approved | [Session 030](../03_design/user-flows/030-design-initialization.md#individual-onboarding) |
| P-193 | Use single-page individual onboarding with dynamic industry-specific content. Preserve the option to skip under P-192. | CEO approved | [Session 030](../03_design/user-flows/030-design-initialization.md#individual-onboarding) |
| P-194 | Use a searchable dropdown with the 25 established industries, intelligent matching of related terms and “My industry isn't listed”. | CEO approved | [Session 030](../03_design/user-flows/030-design-initialization.md#industry-selection--uf-05) |
| P-195 | Allow multiple industries through an Add another industry prompt beneath the dropdown. Repeat the same dropdown with Custom available in every instance, including the first. | CEO directed | [Session 030](../03_design/user-flows/030-design-initialization.md#industry-selection--uf-05) |
| P-196 | Treat all onboarding industry selections equally. No industry is primary, regardless of type or selection order. | CEO approved | [Session 030](../03_design/user-flows/030-design-initialization.md#industry-selection--uf-05) |
| P-197 | Offer one shared, optional business or project description across all onboarding industry selections. | CEO approved | [Session 030](../03_design/user-flows/030-design-initialization.md#business-or-project-description) |

## Session 030 — Personal Dashboard and beta communication

| ID | Decision | Status | Origin |
|---|---|---|---|
| P-198 | Use a collapsible sidebar for primary navigation and a top header for contextual actions, notifications and profile controls. | CEO approved | [Session 030](../03_design/user-flows/030-design-initialization.md#personal-dashboard--uf-02) |
| P-199 | Use credits for customer-facing beta usage information. Keep the P-133 monetary limit internal across all surfaces. | CEO directed | [Session 030](../03_design/user-flows/030-design-initialization.md#personal-dashboard--uf-02) |
| P-200 | Switch the Personal Dashboard to the returning experience on the first successful configuration save, including an autosaved Draft. | CEO approved | [Session 030](../03_design/user-flows/030-design-initialization.md#personal-dashboard--uf-02) |
| P-201 | Show current personal configurations, datasets, rows stored and storage used on the returning dashboard. Show lifetime activity separately on the Usage page. | CEO approved | [Session 030](../03_design/user-flows/030-design-initialization.md#dashboard-statistics) |
| P-202 | Use hybrid dashboard quick actions with persistent New Configuration, dedicated Continue Working and contextual actions on each resource. | CEO approved | [Session 030](../03_design/user-flows/030-design-initialization.md#hybrid-quick-actions) |

## Session 030 Part B · Personal Dashboard

| ID | Decision | Status | Source |
|---|---|---|---|
| P-203 | Show up to five distinct personal configurations by latest deliberate use, excluding the featured configuration, archived, deleted and Site work. Prioritize Draft resume and offer version-specific Ready review in the same row. | CEO approved | [Session 030 Part B](../03_design/user-flows/030-personal-dashboard.md#phase-35--recent-configurations) |
| P-204 | Below Recent Configurations, show up to five retained personal Check-All-accepted datasets by newest completion. List runs separately, preserve archived-source results and history-independent access, and offer Download ZIP and View all datasets. | CEO approved | [Session 030 Part B](../03_design/user-flows/030-personal-dashboard.md#phase-36--recent-datasets) |
| P-205 | Show Beta credits above the profile in the authenticated sidebar, with a bar and percentage when expanded, a ring when collapsed and drawer access on mobile. Open a summary linking to Usage. Use amber for low and red with explanation for exhausted. | CEO approved | [Session 030 Part B](../03_design/user-flows/030-personal-dashboard.md#phase-37--usage-visibility-and-beta-credits) |
| P-206 | Standard above 20% beta credits remaining, amber at positive balances up to 20%, “<1% remaining” below 1% while positive, red at zero. Explain insufficient credits on generation attempts. No automatic credit pop-ups, dashboard banners or warning emails. | CEO approved | [Session 030 Part B](../03_design/user-flows/030-personal-dashboard.md#phase-372--credit-warning-thresholds) |
| P-207 | Personal Usage shows beta credits remaining and used, current storage with available space and allowance once defined, and lifetime configurations created, accepted datasets generated and rows generated. Exclude shared Site work from personal totals. | CEO approved | [Session 030 Part B](../03_design/user-flows/030-personal-dashboard.md#phase-373--usage-page-metrics) |
| P-208 | Keep aggregate personal lifetime counts after individual configuration, dataset or history deletion. Do not retain deleted details through Usage. Purge private totals on account closure. | CEO approved | [Session 030 Part B](../03_design/user-flows/030-personal-dashboard.md#phase-373--usage-page-metrics) |
| P-209 | Open Sites from the sidebar or mobile drawer through an authorized list, even for one Site. Keep shared workspace navigation scoped to the named Site. Provide All Sites and a direct Personal Dashboard return for individual accounts. | CEO approved | [Session 030 Part B](../03_design/user-flows/030-personal-dashboard.md#381--entering-and-leaving-a-site) |
| P-210 | Use Read, Edit and Owner as the only Site access levels. Edit includes Read. This supersedes the separate combined permission in Session 007. | CEO directed | [Session 030 Part B](../03_design/user-flows/030-personal-dashboard.md#382--sites-listing-page-and-available-actions) |
| P-211 | List authorized Sites A–Z with name, Site Owner and effective access. Search by name and filter by Read, Edit or Owner. Offer Create Site and Open Site on the list. Keep invitations, permissions and deletion inside the Site. | CEO approved with P-210 correction | [Session 030 Part B](../03_design/user-flows/030-personal-dashboard.md#382--sites-listing-page-and-available-actions) |
| P-212 | Create Site uses a required name and optional description, shows ownership context and permits duplicate names. Assign the creator Owner and enter the empty workspace immediately. Invitations and configuration creation are separate next steps. | CEO approved | [Session 030 Part B](../03_design/user-flows/030-personal-dashboard.md#383--site-creation-workflow) |
| P-213 | Open and create Sites on Overview with Site identity, access and linked inventory totals. All levels see Overview, Workbench and Datasets. Edit and Owner can create configurations and invite. Members management, settings and Site deletion are Owner-only. | CEO approved | [Session 030 Part B](../03_design/user-flows/030-personal-dashboard.md#384--site-overview-and-internal-navigation) |
| P-214 | Owners and Editors create a link for one verified email address. Default to Read, optionally Edit. Copy and share the link directly without automatic email. | CEO approved | [Session 030 Part B](../03_design/user-flows/030-personal-dashboard.md#385--site-membership-and-invitation-workflow) |
| P-215 | Site invitations are single-use, revocable and expire 21 days after creation. Join Site grants eligible recipients immediate access after validation. Existing membership permissions never change by invitation. | CEO approved | [Session 030 Part B](../03_design/user-flows/030-personal-dashboard.md#385--site-membership-and-invitation-workflow) |
| P-216 | All Site members can view collaborators. Only the Owner manages existing members and pending invitations. Editors retain the Overview invitation action. | CEO approved | [Session 030 Part B](../03_design/user-flows/030-personal-dashboard.md#385--site-membership-and-invitation-workflow) |
| P-217 | Only the Site Owner edits the required name and optional description. Ownership, organization and Site ID are read-only. Renaming preserves resources, membership, permissions and links. | CEO approved | [Session 030 Part B](../03_design/user-flows/030-personal-dashboard.md#386--site-settings-and-deletion) |
| P-218 | Identify the exact Site and explain permanent loss before requiring typed DELETE and final confirmation. Revoke access, downloads and invitations immediately. Independent copies and personal originals remain unaffected. | CEO approved | [Session 030 Part B](../03_design/user-flows/030-personal-dashboard.md#386--site-settings-and-deletion) |
| P-219 | Block Site deletion during active generation in that Site. Offer Generation Progress and require fresh confirmation after the run ends. No automatic cancellation or deferred deletion. | CEO approved | [Session 030 Part B](../03_design/user-flows/030-personal-dashboard.md#386--site-settings-and-deletion) |
| P-220 | Copy one saved configuration version to one eligible Site with Edit or Owner access per operation. Include associated retained datasets and remaining history. | CEO approved | [Session 030 Part B](../03_design/user-flows/030-personal-dashboard.md#387--copy-to-site-and-replicate) |
| P-221 | Review contents, storage and destination access before confirming. Label the independent immutable snapshot and history as imported. Preserve the original and offer View copy. | CEO approved | [Session 030 Part B](../03_design/user-flows/030-personal-dashboard.md#387--copy-to-site-and-replicate) |
| P-222 | Edit or Owner can Replicate an imported snapshot as a named editable Draft in the current Site with source attribution. No inherited results, history or approvals. | CEO approved | [Session 030 Part B](../03_design/user-flows/030-personal-dashboard.md#387--copy-to-site-and-replicate) |
| P-223 | Keep personal and Site dataset inventories separate. Show one row per retained accepted dataset with source version, ID, generation time, rows, formats and ZIP size. Label imports. | CEO approved | [Session 030 Part B](../03_design/user-flows/030-personal-dashboard.md#391--datasets-list-and-available-actions) |
| P-224 | Search by configuration or dataset ID, filter by date, format and applicable Site origin, and sort by generation time, rows or ZIP size. Default newest first. | CEO approved | [Session 030 Part B](../03_design/user-flows/030-personal-dashboard.md#391--datasets-list-and-available-actions) |
| P-225 | Offer authorized Download ZIP as primary. Provide View details, View configuration, View history and confirmed Delete dataset as applicable in the menu. | CEO approved | [Session 030 Part B](../03_design/user-flows/030-personal-dashboard.md#391--datasets-list-and-available-actions) |
| P-226 | Open a dedicated Dataset Details page in the active workspace with ID, exact configuration version, original generation time, acceptance, rows, formats, ZIP size and authorized provenance. | CEO approved | [Session 030 Part B](../03_design/user-flows/030-personal-dashboard.md#392--dataset-details-page) |
| P-227 | Show table names, verified counts and included formats once per table. Do not load records automatically. Label unavailable metadata. | CEO approved | [Session 030 Part B](../03_design/user-flows/030-personal-dashboard.md#392--dataset-details-page) |
| P-228 | Keep authorized download, exact configuration and retained history links, separate confirmed deletion and list state restoration. Preserve details after history-only deletion and clear stale data on access loss. | CEO approved | [Session 030 Part B](../03_design/user-flows/030-personal-dashboard.md#392--dataset-details-page) |
| P-229 | Offer Preview rows per supported table on Dataset Details. Open one inline panel only on request and restore focus when closed. | CEO approved | [Session 030 Part B](../03_design/user-flows/030-personal-dashboard.md#393--dataset-preview-capability) |
| P-230 | Show up to the first 25 saved rows in original order, read-only and without pagination or regeneration. Preserve column names, row count context and accessible wide-table navigation. | CEO approved | [Session 030 Part B](../03_design/user-flows/030-personal-dashboard.md#393--dataset-preview-capability) |
| P-231 | Require current download authorization and integrity checks for each preview. Respect Site access and history-only deletion. Clear rows on deletion or revocation. | CEO approved | [Session 030 Part B](../03_design/user-flows/030-personal-dashboard.md#393--dataset-preview-capability) |

## Session 030 Part C · Dataset management and support

| ID | Decision | Status | Source |
|---|---|---|---|
| P-232 | Allow personal owners and Site Edit or Owner to delete one dataset from the list or Details, including individual imported Site results. Preserve the configuration, originals, other runs and independent copies. | CEO approved | [Session 030 Part C](../03_design/user-flows/030-dataset-management.md#394--dataset-deletion-workflow) |
| P-233 | Identify the exact result and workspace in a detailed warning. Focus Cancel and require separate explicit confirmation without typing. Recheck permission. Revoke access immediately and purge affected data including applicable backups and replicas within 30 calendar days. | CEO approved | [Session 030 Part C](../03_design/user-flows/030-dataset-management.md#394--dataset-deletion-workflow) |
| P-234 | Clear links and previews, mark retained history Dataset Deleted and never recreate erased history. Restore authorized list state, refresh inventory and verified storage, preserve lifetime totals and verify uncertain outcomes before retry. | CEO approved | [Session 030 Part C](../03_design/user-flows/030-dataset-management.md#394--dataset-deletion-workflow) |
| P-235 | Place Help above Beta credits and in the mobile drawer. Offer contextual help from onboarding and errors. Use a linkable page or task panel that preserves active generation. Keep general guidance, recovery and security reporting available when signed out or restricted. | CEO approved | [Session 030 Part C](../03_design/user-flows/030-dataset-management.md#3101--help-access-and-routing) |
| P-236 | Provide searchable documented guidance and direct access to Customer Success, restricted security or privacy reporting and the separate Feedback page. Preserve technical escalation, the existing feedback route and dave’s generation scope. | CEO approved | [Session 030 Part C](../03_design/user-flows/030-dataset-management.md#3101--help-access-and-routing) |
| P-237 | Limit help context to safe topics or error categories. Never submit automatically or grant workspace access. Review optional references explicitly. Clear stale context, handle search and load failures, and restore authorized work and focus. | CEO approved | [Session 030 Part C](../03_design/user-flows/030-dataset-management.md#3101--help-access-and-routing) |
| P-238 | Use a two-step support form with verified reply address, category, subject, description and one optional authorized run or dataset reference. Allow signed-out Account access requests after verifying email without revealing account existence. Keep incident reporting independent. | CEO approved | [Session 030 Part C](../03_design/user-flows/030-dataset-management.md#3102--support-request-intake-and-confirmation) |
| P-239 | Show recipient and exact contents before explicit Send request. Allow edits and cancellation. Recheck authorization and contact, remove stale references for renewed review, prevent duplicates and preserve active work. | CEO approved | [Session 030 Part C](../03_design/user-flows/030-dataset-management.md#3102--support-request-intake-and-confirmation) |
| P-240 | Confirm only accepted requests with reference, category and local time. Preserve permitted input on rejection. Check uncertain outcomes before retry. Signed-out checks require renewed contact verification bound to that attempt. | CEO approved | [Session 030 Part C](../03_design/user-flows/030-dataset-management.md#3102--support-request-intake-and-confirmation) |
| P-241 | Give signed-in requesters a private My support requests list and View request from receipts. Require fresh, request-specific verification for signed-out follow-up. No inherited access, email-based merging, feedback or security reports in the list. | CEO approved | [Session 030 Part C](../03_design/user-flows/030-dataset-management.md#3103--support-request-tracking-and-follow-up) |
| P-242 | Use Received, In progress, Awaiting your reply, Resolved and Closed. Review text replies before sending. Customers may reopen a resolved case or confirm resolution to close it. Closed requests are read-only. No automatic closure. | CEO approved | [Session 030 Part C](../03_design/user-flows/030-dataset-management.md#3103--support-request-tracking-and-follow-up) |
| P-243 | Show unread updates in Help, preserve active runs, verify access, remove protected details after revocation and reconcile uncertain replies before retry. Defer alert preferences to Notifications. | CEO approved | [Session 030 Part C](../03_design/user-flows/030-dataset-management.md#3103--support-request-tracking-and-follow-up) |
| P-244 | Require sign-in for ordinary feedback. Collect category and message, optional subject and explicit opt-in to contact. Preserve the P-159 feedback route. | CEO approved | [Session 030 Part C](../03_design/user-flows/030-dataset-management.md#3104--feedback-and-security-or-privacy-reporting) |
| P-245 | Offer restricted CISO reporting without login or email verification. Require issue type and description, allow optional feature, approximate time and contact. Restrict misdirected incident content. | CEO approved | [Session 030 Part C](../03_design/user-flows/030-dataset-management.md#3104--feedback-and-security-or-privacy-reporting) |
| P-246 | Review exact content and destination before sending. Never copy drafts between routes or attach private context. Confirm accepted submissions only, reconcile uncertain attempts before retry, preserve active work and exclude both routes from My support requests. | CEO approved | [Session 030 Part C](../03_design/user-flows/030-dataset-management.md#3104--feedback-and-security-or-privacy-reporting) |
| P-247 | Organizations can represent teams or groups within or across companies. The creator names the group and oversees invited and admitted users. No employment, company affiliation or corporate authority check. Email domain grants no membership. P-183 security review remains separate. | CEO clarification, review clause superseded by P-248 | [Session 030 Part C](../03_design/user-flows/030-dataset-management.md#313--organization-registration-and-membership) |
| P-248 | Unaffiliated organization accounts can create an organization immediately through self-service. Remove routine CISO preapproval. CISO handles suspicious activity and reported abuse as needed. Preserve creator accountability under P-247. | CEO approved, supersedes P-183 | [Session 030 Part C](../03_design/user-flows/030-dataset-management.md#313--organization-registration-and-membership) |
| P-249 | Organization invitations offer optional dataConfig email delivery and Copy link. One revocable, single-use invitation lasts 21 days and requires explicit acceptance by an eligible account with matching verified email. Site invitations remain copy-only. | CEO approved | [Session 030 Part C](../03_design/user-flows/030-dataset-management.md#313--organization-registration-and-membership) |
| P-250 | Allow requests to join by organization name or code. An approved request or accepted invitation grants standard Member access only. No automatic Site or spending rights. | CEO approved | [Session 030 Part C](../03_design/user-flows/030-dataset-management.md#313--organization-registration-and-membership) |
| P-251 | Organization Owners and Administrators can invite, revoke invitations, adjudicate requests and remove standard Members. Only Owners promote Members to Administrator or remove Administrators. Owners can see invitations, admissions and authorizing actors. | CEO approved | [Session 030 Part C](../03_design/user-flows/030-dataset-management.md#313--organization-registration-and-membership) |
| P-252 | Allow explicit switching among current organization memberships, one active at a time. Preserve authorized account notifications. Require completion or confirmed cancellation of active generation before voluntary switching or departure. | CEO approved | [Session 030 Part C](../03_design/user-flows/030-dataset-management.md#313--organization-registration-and-membership) |
| P-253 | Confirm voluntary departure and scoped member removal. Revoke access immediately on removal, preserve organization resources, apply Site succession independently and return to restricted home after the final membership. | CEO approved | [Session 030 Part C](../03_design/user-flows/030-dataset-management.md#313--organization-registration-and-membership) |
| P-254 | Require an accepted ownership transfer to a current Member or Administrator before voluntary Owner departure. The successor assumes sole ownership and oversight. The former Owner becomes a Member and can leave separately. | CEO approved | [Session 030 Part C](../03_design/user-flows/030-dataset-management.md#313--organization-registration-and-membership) |
| P-255 | Billing visibility follows the current Organization Owner on confirmed transfer. Remove former Owner visibility immediately. Supersede the creator visibility clause of P-179 without granting spending authority. | CEO approved | [Session 030 Part C](../03_design/user-flows/030-dataset-management.md#313--organization-registration-and-membership) |
