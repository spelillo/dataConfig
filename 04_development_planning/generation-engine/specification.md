# Generation Engine — Technical Architecture Specification

**Status:** Foundational architecture approved in Session 012; detailed technical design incomplete  
**Source:** `00_architecting_sessions/012-generation-engine-architecture.md`  
**Scope:** Development Planning — Generation Engine  
**Implementation:** Not implemented by this document

---

## 1. Purpose

Translate the approved Generation Engine architecture into a technical design baseline for a deterministic, relational-first, cycle-aware synthetic data generation engine. This specification captures approved architecture and explicitly separates unresolved design work from decisions already made.

The Generation Engine is responsible for producing candidate datasets from approved, structured inputs. It does not replace dave's intelligence coordination or the independent Check-All Validation Engine.

## 2. Governing inputs

The engine receives three coordinated inputs:

### 2.1 Approved Configuration
The immutable, versioned configuration defines the dataset blueprint: tables, fields, types, keys, relationships, cardinality, hard rules, behavioral distributions, scenarios, temporal behavior, and reusable preferences.

### 2.2 Generation Request
The request defines the individual run and its resolved parameters. It may specify record counts, selected tables, scenarios, seed, timeline, temporal granularity, and other per-run settings. Defaults may be inherited from configuration and overridden for the run where permitted. The resolved request must be recorded and must not mutate the underlying approved configuration.

### 2.3 Intelligence Context
A structured context prepared through dave, containing accepted interpretations, resolved clarifications, and approved recommendations relevant to the run. The engine must not treat open-ended conversation history as an execution contract. Intelligence context cannot override approved customer requirements.

The exact structured context used must be snapshotted with references and provenance. A replay must use that snapshot, not reconstruct or refresh it from dave or the Library.

## 3. Logical component architecture

The architecture consists of six logical components coordinated by the Generation Coordinator.

| Component | Technical responsibility |
|---|---|
| Generation Coordinator | Owns preflight and central coordination; maintains request/seed/version context; coordinates component workflow and staged iteration; manages candidate-output handoff. |
| Configuration Interpreter | Converts approved configuration into generation-ready instructions. |
| Generation Planner | Analyzes selected tables, dependencies, cycles, prerequisites, and stage scheduling. |
| Behavior & Rules Processor | Evaluates distributions, scenarios, conditional relationships, temporal behavior, statistical targets, and constraints. |
| Record Generation Engine | Produces records and assigns deterministic values under the approved instructions. |
| Relationship Resolver | Establishes PK/FK assignments, cardinality, cycle resolution, and deferred relationships. |

These boundaries are logical modules, not separate services or deployment units. The Coordinator is the central coordinator. The independent Check-All Validation Engine is not a seventh generation component and remains outside this architecture.

### 3.1 Component contracts — pending design
The component responsibilities are approved; interfaces are not. Future technical design must define:
- Input/output contracts and error/result types.
- Whether the Configuration Interpreter emits a normalized intermediate representation.
- Planner representation for dependency graphs and cycle groups.
- Behavior/rule evaluation contract and precedence model.
- Record-generation interface and deterministic value assignment.
- Relationship Resolver contract for staged/deferred assignments.
- Coordinator state, scheduling, cancellation, and handoff semantics.

Do not invent or implement these contracts from this high-level table alone.

## 4. Execution architecture

### 4.1 Dependency-aware staged execution
The approved conceptual stages are:
1. Establish dataset structure.
2. Allocate primary keys.
3. Generate foundational attributes independent of unresolved relationships.
4. Resolve relationships, including deferred/circular assignments.
5. Resolve dependent behavior and values.
6. Validate and reconcile at the generation workflow level, then hand off to independent Check-All Validation.

The stages are iterative, not a rigid linear pipeline. The planner may revisit stages when prerequisites become available. A dependency-aware plan determines which work is ready, blocked, or independent.

### 4.2 Cycle support
Cycles are supported rather than automatically rejected. The engine must detect cycles and mutually dependent record groups; create records in stages; defer relationship assignments where necessary; and preserve PK/FK integrity, cardinality, and cross-table rules.

A contradictory or mathematically unsatisfiable set of requirements is not made valid merely by cycle support. Such conflicts must be surfaced for clarification.

### 4.3 Selected-table dependency closure
The planner must distinguish customer-selected tables from automatically included dependencies. Required dependencies are included; optional dependencies may be excluded only where configuration permits. Auto-included tables must be visible to the customer before execution. If the requested scope cannot be independently generated, explain why. Overrides cannot silently bypass required dependencies or produce invalid output.

## 5. Behavior, scenarios, and distributions

### 5.1 Scenario scopes and probabilities
Scenario application supports dataset-level and record/group-level scopes, including compatible combinations and time-dependent behavior. Individual scenario selection remains supported.

Scenario percentages are probabilities used for random sampling. Actual proportions vary; they are not exact quotas. The probability model must eventually define normalization, conditional probabilities, mutual exclusivity, and scope-specific application. Those semantics are unresolved.

### 5.2 Compatibility
Customer-defined compatibility rules take priority. The engine evaluates combinations against configured business rules, identifies and explains incompatible or unrealistic combinations, and does not silently select a priority. Consequential ambiguity requires customer clarification. Compatibility may depend on time.

### 5.3 Distribution types
The framework must accommodate:
- Standard statistical distributions.
- Empirical distributions (including customer/historical frequency tables).
- Custom-defined distributions.

The architecture should be extensible to new distribution types without redesign. Specific algorithms, libraries, parameter contracts, and extension mechanisms remain unresolved.

### 5.4 Conditional and correlated behavior
The behavior processor must support independent distributions, correlated distributions, and conditional relationships based on fields, business conditions, scenarios, or related records. No statistical model family or correlation algorithm has been selected.

### 5.5 Statistical targets
Targets may be defined at dataset, table, field, scenario, segment, group, and conditional-subset levels. Applicable targets are evaluated together; specific conditions refine broader targets rather than automatically replacing them. Conflicts are surfaced, not silently overridden.

Statistical targets are approximations, not exact quotas. Hard structural constraints and business rules remain exact. Approximation quality measures and reconciliation algorithms are unresolved.

### 5.6 Evidence provenance and priority
Behavior may be informed by customer-defined relationships, optional historical calibration, and eligible Library/industry-informed relationships. Provenance categories remain Observed, Industry-informed, Estimated, and Customer-defined. Customer-defined requirements take priority. Historical source data remains private and separate from shared Library content.

### 5.7 Constraint reconciliation
The engine evaluates behavioral relationships and constraints collectively. It identifies conflicts and may attempt reconciliation, but cannot silently weaken customer-defined requirements. If the requirements cannot be reconciled, explain the conflict and request clarification. Distinguish impossible configuration from unsupported engine capability.

## 6. Temporal generation

### 6.1 Timeline and granularity
The engine generates across a defined timeline, not only as a snapshot. It supports trends, seasonality, recurring patterns, events, time-dependent scenarios, and rules. Different tables/behaviors may use coordinated granularities such as hourly, daily, weekly, or monthly; resolved choices are part of the Generation Request.

### 6.2 Time basis
UTC is the standard time basis. Temporal intervals and timestamps are interpreted in UTC. Local timezone conversions, regional holidays, operating hours, and regional calendars are outside the approved model.

### 6.3 Event sequences and dependency windows
Records may be timestamped and participate in ordered business-event sequences. Temporal dependencies enforce event order across related records/tables. Customer-defined minimum and/or maximum delays between dependent events must be enforced. Impossible or conflicting windows are surfaced rather than weakened.

### 6.4 Timestamp assignment
Timestamp selection within configured temporal windows uses seeded randomness and preserves event ordering. This is a bounded timestamp-assignment decision, not approval for general behavioral time distributions.

### 6.5 Unresolved temporal design
Granularity bounds, interval representation, event graph, calendar representation, window semantics, interaction with scenario sampling, and temporal sampling algorithms remain open.

## 7. Determinism and reproducibility

Reproducibility is guaranteed within a supported engine version, not across all future versions.

The execution identity must include:
- Approved configuration version.
- Fully resolved Generation Request.
- Random seed.
- Engine and relevant logic-version identifiers.
- Runtime/dependency information required for deterministic behavior.
- Exact structured intelligence-context snapshot and source provenance.

Identical inputs under the same supported engine version must produce identical output. New engine versions may produce different output. Existing deliverables must be retrievable without regeneration. No indefinite backward execution guarantee is established.

Parallel execution must not introduce nondeterminism. Technical design must address deterministic random streams, stable record processing/order, and independence from execution scheduling.

Specific RNG, seed derivation, component stream partitioning, runtime fingerprint, snapshot serialization, and compatibility strategy remain unresolved.

## 8. Preflight and failure isolation

### 8.1 Preflight ownership
The Generation Coordinator owns preflight before execution. It evaluates:
- Configuration approval, availability, and version.
- Request completeness and compatibility.
- Intelligence context structure, provenance, and approval.
- Dependency closure and cycle readiness.
- Scenario, temporal, distributional, and business-rule readiness.
- Required capability support.
- Consequential ambiguity and conflicts.

The Coordinator cannot silently edit inputs to make preflight pass. Affected execution is blocked until clarification or an approved input change. Safe independent work may proceed only when it is meaningful and does not depend on unresolved requirements.

### 8.2 Generation-time failures
A blocker pauses the affected component/table and dependent tasks. Independent safe work may continue. The engine reports blocked, completed, active, and pending work and must not bypass constraints or present incomplete work as a completed dataset.

This boundary is distinct from validation repair and retry. Detailed defect handling belongs to the Validation, Repair & Quality specification.

## 9. Candidate output and validation handoff

The Generation Engine produces a candidate dataset plus execution metadata and hands both to the independent Check-All Validation Engine.

The validator independently inspects structural integrity, PK/FK integrity, cardinality, business rules, cross-table consistency, and record counts. The generator cannot self-certify its output. Only output meeting required validation criteria can be considered a completed, deliverable generation.

The handoff payload, storage/transfer protocol, and validation request/result interfaces remain unspecified here. Session 013 defines the approved conceptual Check-All responsibility, defect taxonomy, severity, coverage, repair paths, bounded retry direction, revalidation, and acceptance behavior; detailed technical contracts and numeric thresholds remain open. See [Session 013 — Validation, Repair & Quality](../../00_architecting_sessions/013-validation-repair-and-quality.md).

## 10. Data-model scope

The initial architecture is relational-first: tables, fields, data types, PK/FK, relationships, dependencies, cardinality, relational rules, and multi-table/temporal generation.

Preserve extension points so future document, graph, or other structured data models are not architecturally foreclosed. These are future possibilities, not MVP commitments. Avoid premature generalized abstractions or assumptions about non-relational execution.

## 11. Non-functional considerations and constraints

- Deterministic generation must remain programmatic; LLM output is not the primary per-record generation mechanism.
- Logical components may share runtime infrastructure; no microservice topology is implied.
- Parallelism must preserve deterministic replay.
- Engine must support cycle-aware and dependency-aware planning.
- Engine must preserve customer authority and approved configuration semantics.
- Generation-time failures must be isolated without bypassing constraints.
- Execution records must preserve the exact inputs and versions needed for replay and audit.
- Session 003's working MVP target of approximately 10,000–100,000 total records per request remains an inherited planning target unless revised; Session 012 did not set new performance guarantees.

Detailed throughput, memory, concurrency, latency, retention, and availability targets remain unresolved.

## 12. Interfaces and algorithms still to be specified

1. Configuration normalization and generation-ready representation.
2. Dependency graph, cycle detection, strongly connected groups, and scheduling.
3. PK allocation, deferred FK assignment, cardinality, and relationship reconciliation.
4. Scenario probability normalization, conditional probabilities, exclusivity, and hierarchical sampling.
5. Statistical distribution contracts, correlations, conditional models, and target reconciliation.
6. UTC timeline, granularities, event ordering, dependency-window representation, and timestamp sampling.
7. Deterministic RNG, seed derivation, random stream partitioning, stable ordering, and parallel scheduling.
8. Intelligence snapshot schema and provenance references.
9. Preflight result and blocker taxonomy.
10. Component contracts, coordinator state model, cancellation, timeouts, cleanup, and progress events.
11. Candidate dataset handoff and validation request/result contracts.
12. Runtime data staging, persistence, memory, and performance strategy.
13. Extension contract for future non-relational models.

## 13. Related sessions and planning work

- Session 003 — deterministic relationship-first generation and independent Check-All Validation.
- Session 008 — configuration model, Generation Request, scenarios, temporal behavior, evidence provenance, and selected-table dependency awareness.
- Session 009 — Library evidence and knowledge governance.
- Session 010 — dave's intelligence role and structured context.
- Session 011 — Library contribution governance and privacy.
- Session 012 — current Generation Engine architecture.
- Session 013 — approved conceptual Check-All Validation, repair, revalidation, and acceptance behavior.
- Session 016 — Generation Program & Execution Orchestration.

**Design rule:** Where this specification does not settle an algorithm, interface, data representation, runtime, or technology, preserve it as unresolved. Do not infer implementation decisions from conceptual approval.


## 14. Generation Program orchestration contract (Session 016)

The Generation Program surrounds the Generation Engine with the approved customer-approval and execution lifecycle. This section records the conceptual boundary; it does not define storage schemas, APIs, queue technology, or implementation contracts.

### 14.1 Resolved request and approval

The Program computes selected-table dependency closure, required prerequisites, and cycle-related scope before customer approval. Automatically included dependencies and material scope implications are disclosed on Review & Generate. The customer approves the resolved request. Coordinator preflight against the approved configuration, resolved request, and exact intelligence-context snapshot occurs before that approval. A Ready configuration alone does not authorize a generation.

An approved Generation Request is immutable. A consequential change requires a revised request, recorded reason/origin, and explicit customer approval before affected work resumes. A clarification that does not change execution meaning or parameters does not automatically require a revision.

### 14.2 Event lifecycle and audit history

The approved Generation Event states are Preparing, Preflight, Awaiting Approval, Queued, Running, Paused, Validating, Repairing, Completed, Failed, and Cancelled. Every state transition is represented in append-only execution history. The Program also maintains current state for coordination and customer progress. Meaningful events retain timestamp/type, Generation ID and request revision, affected scope, actor/system component, and outcome/reason where applicable.

### 14.3 Scheduling, pause, cancellation, and recovery

The Coordinator schedules tasks when prerequisites are satisfied. Independent tasks may execute concurrently only when deterministic output and data integrity are preserved. Cycles use staged generation and deferred relationship assignment. Affected dependency chains pause or fail in isolation; safe independent work may continue.

Clarification pauses remain open until customer response or explicit cancellation. The system may remind the customer but does not expire the pause automatically or resume on an unapproved assumption. Customers may cancel active generation; new scheduling stops, in-flight work stops when safe or reaches a safe stopping point, and partial work/history is preserved. Partial output remains incomplete and non-deliverable.

Transient technical failures may receive bounded automatic retries within the same Generation Event, with each attempt and recovery outcome recorded. Retry exhaustion fails the event. A customer-requested restart after failure creates a new linked Generation Event. These technical attempts do not change the approved request or bypass Check-All. Session 013's validation repair/retry authority remains independent and authoritative for those operations.

### 14.4 Completion and lineage

Only successful Check-All acceptance of all required output permits the event to become Completed and deliverable. If any required portion remains unsuccessful, the overall event is Failed even if independent table work succeeded; partial work is retained but is not represented as a complete dataset.

Generation History conceptually links the immutable configuration version, Generation Event, approved request revisions, execution attempts, Check-All validation/repair/revalidation, deliverable, and related events such as restarts or replications. Original events and outputs are never overwritten. Session 017 is expected to define persistence, retention, and delivery mechanics.

### 14.5 Customer/internal visibility

Customer progress presents overall status, meaningful milestones, useful table-level progress, required customer actions, concise recovery updates, and understandable failure/completion explanations. Detailed attempt activity, component operations, technical errors, recovery actions, validation findings, and diagnostics remain in the internal event record and support workflows. Customer-facing explanations must not imply incomplete output is deliverable.

### 14.6 Unresolved technical contracts

Still open: event/request/revision/approval/attempt/task schemas; legal state transitions and guards; preflight-blocker representation before approval; consequential-change classification; invalidation/re-execution of tasks after revisions; event idempotency and ordering; scheduler/graph algorithm; concurrency limits; safe cancellation propagation; technical retryable error classes, counts, backoff and timeouts; interaction with Check-All repair retries; diagnostics access/redaction; and physical persistence/retention. Preserve these as design work rather than inferring implementation choices.
