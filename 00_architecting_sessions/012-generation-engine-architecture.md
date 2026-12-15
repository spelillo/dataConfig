# Session 012 — Generation Engine Architecture

**Project:** dataConfig  
**Session:** 012  
**Date:** 2026-12-15  
**Lifecycle stage:** 00 — Architecting Sessions  
**Status:** Closed — foundational architecture decisions approved; detailed technical design remains in Development Planning  
**Objective:** Establish the conceptual and foundational technical architecture of the deterministic Generation Engine, including its responsibilities, components, inputs, execution model, behavioral and temporal capabilities, reproducibility, validation handoff, failure boundaries, and extensibility.

---

## Executive summary

Session 012 established the foundational architecture for dataConfig's Generation Engine. The approved direction is a **modular, centrally coordinated, deterministic, relational-first, cycle-aware engine** that generates realistic, interconnected synthetic datasets from three controlled inputs: an approved, versioned configuration; a resolved per-run Generation Request; and a preserved, structured intelligence-context snapshot prepared through dave.

The engine is not a one-way record factory. It uses a dependency-aware execution plan and a staged, iterative generation process. It must support circular dependencies through staged record creation and deferred relationship assignment, selected-table generation with dependency closure, temporal and scenario-aware behavior, conditional statistical modeling, and exact enforcement of structural and hard business constraints. Statistical targets are approximated rather than treated as quotas.

The architecture contains six logical components coordinated by a central Generation Coordinator: Configuration Interpreter, Generation Planner, Behavior & Rules Processor, Record Generation Engine, Relationship Resolver, and Generation Coordinator. The independent Check-All Validation Engine remains outside the Generation Engine and evaluates candidate output before it can be considered complete or deliverable.

The session approved 28 decisions (012-01 through 012-28). No feature was marked **FEATURE SPEC** during this session. The approved decisions are architectural direction, not implementation or technology selections. Detailed algorithms, data contracts, execution orchestration, validation/repair, and runtime design remain future technical work.

## 1. Scope and boundaries

### In scope
- Generation Engine responsibilities and architectural composition.
- Relationship-first, cycle-aware, staged generation.
- Selected-table dependency closure.
- Reproducibility contract and execution provenance.
- Scenario, temporal, distributional, and conditional behavior.
- Behavioral evidence sources and conflict handling.
- Engine inputs and intelligence-context preservation.
- Candidate dataset output and independent validation handoff.
- Generation preflight, failure isolation, and data-model extensibility.

### Out of scope
- Implementation code, technology/framework selection, deployment topology, service boundaries, and infrastructure sizing.
- Detailed schemas, API payload formats, database models, and component interface contracts.
- Detailed dependency/cycle algorithms and distribution/statistical algorithms.
- Validation algorithms, repair strategies, retry policies, and acceptance thresholds beyond the architectural boundary. These belong to Session 013 and associated planning.
- Full execution orchestration, scheduling, progress-event protocols, and runtime lifecycle mechanics beyond the approved generation model. These should be detailed in the relevant subsequent development-planning work.
- Export packaging, delivery implementation, retention policy, and API delivery mechanics.
- Non-relational generation as an initial product commitment.

## 2. Prior project context and governing decisions

This session extends, rather than replaces, prior approved work:

- **Session 003 — Generation, Validation, Privacy & Platform Direction:** established relationship-first generation, deterministic/programmatic record generation rather than LLM-generated individual records, independent Check-All Validation Engine, customer authority, privacy boundaries, reproducibility direction, and an initial MVP volume working target.
- **Session 008 — Configuration Model & Management:** established the five-part configuration model, immutable approved configuration versions, separate Generation Request/Event, per-run resolved parameters, scenario and time-based behavior, evidence provenance, customer authority, and dependency-aware selected-table generation.
- **Session 010 — dave & Intelligence Architecture:** established dave as the intelligence coordinator, not the deterministic generator or validator; structured configuration state is authoritative; consequential ambiguity is clarified; customer authority and provenance are preserved.
- **Session 011 — Library Contribution Governance & Privacy:** establishes Library contribution and privacy governance. Session 012 does not alter those controls.

Session precedence remains topic-specific: Session 012 defines the current technical architecture where it makes a decision; earlier sessions remain authoritative for subjects Session 012 does not address.

## 3. Approved architectural model

### 3.1 Overall architecture

The Generation Engine receives:
1. **Approved Configuration** — the authoritative, versioned dataset blueprint: structure, fields, relationships, rules, distributions, scenarios, temporal behavior, and reusable preferences.
2. **Generation Request** — the per-run instructions and resolved parameters, such as requested record counts, selected tables, scenarios, seed, timeline, granularity, and other run-specific settings.
3. **Intelligence Context** — structured, approved context prepared through dave, including accepted interpretations, resolved clarifications, and applicable approved recommendations.

The Generation Coordinator performs preflight, plans and coordinates the generation process, maintains execution and reproducibility context, and coordinates the six logical components. The engine produces a candidate dataset with execution metadata. That candidate is handed to the independent Check-All Validation Engine. A dataset is not a completed, deliverable generation until required validation criteria are satisfied.

### 3.2 Six logical components

| Component | Responsibility |
|---|---|
| **Generation Coordinator** | Central coordinator; receives the approved inputs, runs preflight, determines and coordinates workflow, manages staged/iterative execution, maintains seed/version context, coordinates handoffs, and produces the candidate dataset for independent validation. |
| **Configuration Interpreter** | Reads the approved configuration and translates it into generation-ready instructions. |
| **Generation Planner** | Evaluates dependencies, cycles, selected tables, execution stages, prerequisites, and generation order. |
| **Behavior & Rules Processor** | Manages distributions, conditional behavior, scenarios, temporal rules, constraints, and coordinated behavioral targets. |
| **Record Generation Engine** | Creates records and assigns values using deterministic generation logic. |
| **Relationship Resolver** | Assigns and reconciles primary keys, foreign keys, cardinality, and circular relationships, including deferred relationship assignment. |

These are **logical component boundaries**, not a requirement for separate processes, servers, microservices, or deployment units. The Generation Coordinator is the central coordinator, not a subordinate peer to another coordinator. The independent Check-All Validation Engine is outside this six-component group.

### 3.3 Staged, iterative execution

The approved stages are:
1. Establish dataset structure — requested tables, fields, and types.
2. Allocate primary keys.
3. Generate foundational attributes that do not depend on unresolved relationships.
4. Resolve relationships, including foreign keys and cycles through staged/deferred assignment.
5. Resolve dependent behavior and values that rely on relationships.
6. Validate and reconcile.

This is a dependency-aware framework, not a rigid one-way pipeline. The planner and coordinator may revisit stages as dependencies become satisfiable. Iteration must preserve integrity and approved rules. The final independent validation remains a separate engine boundary; the generation-stage phrase “validate and reconcile” does not transfer authority from Check-All Validation to the generator.

### 3.4 Cycle-aware relationship generation

Circular dependencies are a supported core capability, not automatically invalid input. The engine must:
- Detect cycles across tables and configured relationships.
- Identify groups of mutually dependent records.
- Support staged record creation and deferred relationship assignment.
- Preserve primary-key/foreign-key integrity.
- Enforce cardinality and cross-table rules.
- Independently validate completed relationships.

A cycle may still be impossible where its constraints contradict one another or are mathematically unsatisfiable. Such conditions must be identified and escalated rather than silently weakened.

### 3.5 Selected-table dependency closure

When a customer selects a subset of configured tables:
- Required dependencies must be included to preserve referential integrity and configured business behavior.
- Optional dependencies may be omitted when the approved configuration permits it.
- Customer-selected tables must be distinguishable from automatically included dependencies.
- Auto-included tables must be disclosed before generation.
- If the requested scope cannot be generated independently, the customer must receive an explanation.
- An override cannot silently bypass a required dependency or create invalid output. A valid alternative is possible only where the approved configuration supports it.

This refines Session 008 Decision C8-32 and Session 003's earlier open dependency-closure questions.

## 4. Behavioral, scenario, and temporal architecture

### 4.1 Scenario execution and sampling

The engine supports hybrid scenario application:
- A scenario may apply to an entire dataset or to selected records/groups.
- Multiple compatible scenarios may operate across dataset, group, and record scopes.
- Time-dependent behavior may operate alongside scenarios.
- Explicit selection of an individual scenario remains supported.

Configured scenario percentages are **probabilities**, not exact quotas. The engine randomly samples scenario assignment according to configured probabilities; actual proportions vary naturally. For example, a configured 70/15/10/5 percentage split across 100,000 records is an expected distribution, not a guarantee of exact counts. Do not reinterpret this decision as exact allocation or a hybrid quota model.

Customer-defined scenario compatibility rules take priority. The engine evaluates combinations against configured business rules, identifies potentially incompatible or unrealistic combinations, and explains material conflicts. It must not silently select a priority or resolve conflicts without an approved rule. Customer clarification is required when ambiguity is consequential. Compatibility may depend on temporal behavior.

Probability normalization, conditional probability semantics, mutually exclusive scenario rules, and exact probability application at dataset/group/record scopes remain unresolved.

### 4.2 Timeline-based temporal generation

Generation supports timelines across a defined period, not only point-in-time snapshots. Records and behavior may reflect:
- Trends and gradual changes.
- Seasonality and recurring patterns.
- Events and time-dependent scenarios.
- Relationships and business rules that evolve over time.

Different tables or behaviors may use different granularities (for example, hourly, daily, weekly, or monthly). The engine coordinates records across these granularities, including finer-grained records related to coarser-grained records. Chosen granularity is resolved in the Generation Request and preserved in execution history.

UTC is the standard time basis. Temporal intervals and timestamps are interpreted in UTC. Local timezone conversions, regional holidays, local operating hours, and regional business calendars are not part of this generation model as approved here.

Records may carry UTC timestamps and participate in ordered business-event sequences. Temporal dependencies must preserve business-process order (for example, order before payment, shipment, and delivery). Timestamps alone do not establish business-process validity.

Customer-defined temporal dependency windows specify minimum and/or maximum delays between dependent events. The engine enforces ordering and those windows. Conflicting or impossible windows are identified, not silently relaxed. Timestamp assignment within valid windows uses seeded random selection, preserving event order and reproducibility. This decision does not approve separate behavioral time distributions; it establishes bounded, seeded timestamp assignment.

Exact timeline granularity limits, calendar representation, event ordering mechanics, window representation, and temporal algorithm design remain technical work.

### 4.3 Conditional behavioral modeling

The engine supports:
- Independent distributions.
- Correlated distributions.
- Conditional behavioral relationships.

Conditions may depend on other fields, business conditions, scenarios, or related records. For example, customer type may influence purchase frequency, order volume, inventory demand, and fulfillment behavior. No specific statistical algorithm or model family was selected.

### 4.4 Multi-source behavioral intelligence and provenance

Behavior may derive from:
- Customer-defined relationships.
- Optional historical-data calibration.
- Eligible Library or industry-informed relationships.

The engine preserves evidence provenance using the categories established in Session 008: **Observed, Industry-informed, Estimated, and Customer-defined**. Customer-defined behavior has priority. Historical source data remains private and separate from the shared Library, consistent with earlier privacy decisions.

### 4.5 Constraint reconciliation and statistical approximation

The engine evaluates approved behavioral relationships and constraints collectively. It identifies conflicts among distributions, correlations, conditional relationships, scenarios, and business rules. It may attempt reconciliation, but it must not silently weaken customer-defined requirements. If reconciliation is impossible, it explains the conflict and requests clarification.

Distinguish:
- A mathematically impossible or contradictory configuration.
- A requirement the current engine cannot technically support.

Configured distributions, correlations, conditional relationships, and statistical targets are **statistical targets**, not exact quotas. The engine should approximate them as closely as practical; natural variation is expected, especially in small datasets. Structural constraints and hard business rules remain exact. The system must not describe statistical approximation as exact compliance.

Statistical targets may exist at multiple levels: dataset, table, field, scenario, segment, group, and conditional subset. Overlapping targets are evaluated together. More specific conditions refine broader behavior rather than automatically replacing it. Conditional targets must remain consistent with parent conditions. Conflicts require clarification; there are no silent overrides.

### 4.6 Extensible distribution framework

The architecture supports:
- Standard statistical distributions.
- Empirical distributions, including historical/customer frequency tables.
- Custom-defined distributions.

The distribution framework should allow new distribution types to be introduced without redesigning the overall architecture. Distribution types must work with business rules, conditional relationships, and statistical targets while preserving provenance. No specific library, algorithm, or statistical package was selected.

## 5. Reproducibility and execution record

### 5.1 Version-scoped deterministic contract

Reproducibility is guaranteed within a defined supported engine version, not across every future version indefinitely.

The reproducibility contract is based on:
- Exact approved configuration version.
- Fully resolved Generation Request parameters.
- Random seed.
- Engine version and relevant logic-version identifiers.
- Runtime/dependency information needed to preserve determinism.
- The structured intelligence-context snapshot used for the run.

Identical inputs under the same supported engine version must produce identical output. A new engine version may produce different output. History must preserve the relevant version and execution details. Existing generated deliverables must remain independently retrievable; a customer should not need to regenerate simply to download an earlier result. The architecture leaves room for future compatibility mechanisms but does not promise indefinite backward execution.

Parallel execution must not introduce nondeterminism. Technical design must provide reproducible random streams and record processing whose results do not depend on execution scheduling.

### 5.2 Intelligence-context snapshot and provenance

The execution record preserves both:
1. The exact structured intelligence context used for generation, including accepted interpretations, resolved clarifications, and approved recommendations.
2. References and provenance identifying where that context originated, such as customer inputs, configuration information, Library knowledge, or other approved sources.

A later reproduction executes against the preserved context. It must not silently reconstruct or refresh the intelligence context from dave or the Library. The context snapshot is an input to the reproducibility record, not permission for dave to introduce unapproved requirements.

## 6. Preflight, failure isolation, and output boundary

### 6.1 Generation preflight

The Generation Coordinator owns a formal preflight assessment before execution. It checks:
1. Configuration readiness — approved, accessible, versioned configuration.
2. Request completeness — valid parameters compatible with the configuration.
3. Intelligence context — structured, traceable, and approved interpretations/recommendations.
4. Dependency readiness — selected-table dependencies, cycles, and execution prerequisites assessed.
5. Behavioral readiness — scenario compatibility, temporal requirements, distributions, and business constraints sufficiently defined.
6. Capability readiness — required generation capabilities supported.
7. Ambiguity/conflicts — consequential unresolved questions or contradictory requirements identified.

A failed preflight blocks affected execution. Independent work may proceed only if safe, meaningful, and independent of unresolved requirements. The Coordinator must not silently modify inputs to make preflight pass; clarification or an approved configuration/request change is required.

### 6.2 Generation-time failure isolation

A blocking issue pauses the affected component, table, or dependent tasks. Independent work may continue when it does not depend on the blocked work and can proceed without compromising integrity. Dependent tasks remain blocked until prerequisites are resolved.

The engine records and reports blocked, completed, active, and pending work. It must not bypass required relationships, constraints, or customer-defined rules. If the request cannot produce a valid candidate dataset, it reports unresolved blockers rather than presenting partial output as a completed generation.

This is generation-time failure isolation. It is not automatic repair of invalid generated output. Validation repair, retries, and revalidation are Session 013 responsibilities.

### 6.3 Candidate dataset and independent validation handoff

The Generation Engine produces a **candidate dataset** and transfers it with execution metadata to the independent Check-All Validation Engine.

The Validation Engine independently inspects structural integrity, primary/foreign keys, cardinality, business rules, cross-table consistency, and record counts. The Generation Engine cannot declare its own output valid. A dataset is not considered a completed, deliverable generation until it satisfies required validation criteria.

Session 012 establishes this handoff boundary only. Validation policy, defect classification, repair, retries, and acceptance details remain outside this session.

## 7. Data-model scope and extensibility

The foundational engine is **relational-first**. Its initial architecture focuses on tables, fields, data types, primary/foreign keys, relationships, dependencies, cardinality, relational business rules, and multi-table/temporal generation.

The architecture should avoid unnecessarily coupling the coordinator, planner, behavior processor, and record-generation capabilities to relational-only assumptions. Future support may include document-oriented, graph-based, and other structured data models. These are extension opportunities, not MVP commitments or approved delivery scope.

## 8. Decisions register

All 28 decisions below were explicitly approved during Session 012.

| Decision | Topic | Approved outcome |
|---|---|---|
| 012-01 | Cycle-aware generation | Cycles are a core capability; detect cycles and mutually dependent groups; support staged creation and deferred relationship assignment while preserving keys, cardinality, and cross-table rules. Cycles are not inherently invalid; contradictions/unsatisfiable rules are escalated. |
| 012-02 | Staged, iterative generation | Use the six-stage framework: structure, PK allocation, foundational attributes, relationship resolution, dependent behavior, validation/reconciliation. The planner may revisit stages; it is not a rigid pipeline. |
| 012-03 | Selected-table dependency closure | Include required dependencies; omit optional ones only when configuration permits; disclose auto-included tables; explain impossible independent scope; no invalid silent override. |
| 012-04 | Reproducibility | Version-scoped guarantee using approved configuration version, resolved request, seed, engine/logic versions, and runtime details needed for determinism. Preserve outputs and history; no indefinite backward-execution promise. |
| 012-05 | Scenario execution | Hybrid dataset-level and record/group-level scenarios, compatible combinations, time-dependent behavior, and explicit individual scenario selection. |
| 012-06 | Scenario sampling | Probabilistic random sampling, not exact proportions/quotas; observed percentages vary around configured probabilities. |
| 012-07 | Scenario compatibility | Customer-defined compatibility rules take priority; evaluate against business rules; explain conflicts; no silent priority selection; clarify material ambiguity. |
| 012-08 | Temporal model | Timeline-based generation over a defined period, with trends, seasonality, recurring patterns, events, and time-dependent rules/scenarios. |
| 012-09 | Temporal granularity | Flexible coordinated granularity across tables/behaviors (hourly, daily, weekly, monthly, etc.); resolved granularity captured in request. |
| 012-10 | Time standard | UTC timestamps and UTC interpretation only; no local timezone conversion or regional calendar semantics in this model. |
| 012-11 | Event sequence | Timestamped records can participate in ordered business-event sequences; enforce temporal dependencies and cross-table consistency. |
| 012-12 | Dependency windows | Customer-defined minimum/maximum delays between dependent events; enforce order/windows; escalate impossible conflicts. |
| 012-13 | Timestamp assignment | Seeded random timestamp selection within configured temporal windows, preserving ordering and reproducibility. Does not approve general behavioral time distributions. |
| 012-14 | Conditional behavior | Support independent, correlated, and conditional distributions/relationships conditioned on fields, business conditions, scenarios, or related records. |
| 012-15 | Behavioral intelligence sources | Combine customer-defined, optional historical calibration, and eligible Library/industry-informed behavior; preserve provenance; customer-defined has priority. |
| 012-16 | Constraint reconciliation | Evaluate behavior/constraints collectively; identify conflicts; do not silently weaken customer requirements; clarify impossible or unsupported requirements. |
| 012-17 | Statistical approximation | Behavioral targets are statistical approximations, not exact quotas; hard structural/business rules remain exact. |
| 012-18 | Multi-level targets | Statistical targets may apply at dataset, table, field, scenario, segment, group, and conditional-subset levels. |
| 012-19 | Conditional target composition | Evaluate overlapping targets together; specific conditions refine broader targets; conflicts require clarification; no silent override. |
| 012-20 | Distribution framework | Extensible support for standard, empirical, and custom distributions with provenance and compatibility with rules/targets. |
| 012-21 | Modular architecture | Six logical components under one central Generation Coordinator; logical modularity does not prescribe deployment topology. |
| 012-22 | Component boundaries | Approved Configuration Interpreter, Generation Planner, Behavior & Rules Processor, Record Generation Engine, Relationship Resolver, and central Generation Coordinator. Check-All Validation remains independent/outside. |
| 012-23 | Engine inputs | Approved Configuration + Generation Request + structured Intelligence Context. dave's context informs but cannot override approved requirements. |
| 012-24 | Intelligence snapshot | Preserve exact structured intelligence context and source references/provenance; reproduction uses the snapshot rather than refreshed AI/Library context. |
| 012-25 | Validation handoff | Engine emits candidate dataset + execution metadata to independent Check-All Validation; only validated output is complete/deliverable. |
| 012-26 | Failure isolation | Pause affected work and dependents; continue independent safe work; report blockers; never bypass constraints or present incomplete output as complete. |
| 012-27 | Preflight | Coordinator preflights configuration, request, intelligence context, dependencies, behavior, capabilities, and ambiguity before execution; no silent input modification. |
| 012-28 | Data-model scope | Relational-first architecture with future extension points for other structured data models; no MVP commitment to non-relational generation. |

**Status:** Approved. These decisions establish architecture direction. They do not imply implemented features, selected algorithms, or completed technical contracts.

## 9. Requirements, principles, and constraints established

The following requirements now govern the Generation Engine technical design:

- Generation is deterministic/programmatic; LLMs and dave interpret and prepare context but do not generate individual records as the primary generation mechanism.
- Customer-approved configuration and request are authoritative; intelligence context cannot silently override them.
- Generation must be relationship-first, cycle-aware, dependency-aware, staged, and iterative.
- Selected-table requests must preserve required dependencies and make automatic inclusions visible.
- Hard structural/business constraints are exact; statistical behavior is approximate and probabilistic where approved.
- Scenario percentages are probabilities, not exact allocation quotas.
- Temporal behavior uses UTC and supports coordinated granularities, ordered events, customer-defined dependency windows, and seeded timestamp selection.
- Behavioral evidence provenance is retained; customer-defined behavior has priority; historical data remains private.
- Reproducibility is version-scoped and includes the exact intelligence-context snapshot and provenance.
- Preflight must not silently modify inputs; generation blockers are isolated where safe.
- The Generation Engine does not self-certify output; independent validation is required before completion/delivery.
- Foundational architecture is relational-first but should not foreclose later data-model extensions.
- The six components are logical modules, not a mandated distributed deployment.

## 10. Open questions and incomplete technical work

These remain unresolved and must not be guessed in later sessions.

### Dependency and relationship mechanics
- Exact graph representation and cycle-detection algorithm.
- How strongly connected groups/record sets are represented and scheduled.
- Deferred foreign-key assignment and staged commit mechanics.
- Cardinality implementation and handling of optional/partial references.
- How dependency closure interacts with partial datasets, customer overrides, and omitted optional tables.
- How to identify mathematically unsatisfiable constraints versus unsupported capabilities.

### Scenario semantics
- Probability normalization and behavior when probabilities do not total 100%.
- Mutually exclusive, conditional, and dependent scenario probabilities.
- How probabilities are applied at dataset, group, and record levels.
- Exact compatibility model and conflict explanation format.
- Sampling algorithm and deterministic random-stream partitioning across scenario scopes.

### Temporal mechanics
- Supported timeline granularity bounds and interval representation.
- Calendar/time-window representation in UTC.
- Exact event dependency graph and ordering model.
- Window semantics for minimum-only, maximum-only, and bounded delays.
- How seeded timestamp sampling interacts with correlations, scenario behavior, and multiple granularities.
- Whether temporal behavior requires additional distribution models beyond bounded timestamp selection (not approved by Decision 012-13).

### Behavioral/statistical modeling
- Statistical algorithms and supported correlation structures.
- Conditional evaluation semantics and ordering.
- Target reconciliation/optimization strategy.
- Statistical goodness/acceptance measures and how approximation quality is reported.
- Distribution plugin/extension contract and supported parameter validation.
- Empirical distribution storage, calibration, sampling, and provenance representation.
- Conflict classification and customer clarification protocol.

### Reproducibility/runtime
- Exact version identifiers and runtime/dependency fingerprint contents.
- Random-number generator choice, stream derivation, and per-component/per-record random-stream allocation.
- Stable record ordering and parallel execution semantics.
- Snapshot serialization and retention format for intelligence context.
- How historical outputs are retained and retrieved independently from regeneration.
- Whether/how compatibility execution can be supported for old engine versions.

### Component and interface design
- Input/output contracts for each logical component.
- Whether Configuration Interpreter outputs an intermediate normalized representation.
- Generation Coordinator state model and component orchestration protocol.
- Data exchange and staging/persistence strategy for large datasets.
- Execution cancellation, timeouts, resource limits, and partial-work cleanup.
- Observability and progress reporting contracts.

### Output and validation
- Candidate dataset packaging/format representation and handoff protocol.
- Validation request/result contract, acceptance policy, and failure taxonomy.
- Repair, retry, and revalidation strategy (Session 013).
- Exact point at which candidate output becomes eligible for packaging/delivery.

### Scope and performance
- Whether MVP volume target from Session 003 (approximately 10,000–100,000 total records per request) remains the active target for initial technical sizing; Session 012 does not revise it.
- Performance and memory targets, concurrency, streaming, and scaling strategy.
- Non-relational model extension contracts and sequencing (future scope only).

## 11. Risks and assumptions

### Risks
- Cycle-aware staged generation can become complex where many tables, cardinalities, and business rules interact.
- Statistical targets at multiple overlapping levels may be contradictory or computationally expensive to reconcile.
- Scenario probabilities across hierarchical scopes can be ambiguous without precise semantics.
- Temporal dependencies across multiple granularities can create constraint conflicts or high planning cost.
- Reproducibility may be undermined by nondeterministic parallelism, unstable ordering, untracked runtime dependencies, or regenerated intelligence context.
- A central coordinator may become overly broad unless component responsibilities and contracts remain explicit.
- Extensibility can introduce abstraction overhead if non-relational models are generalized prematurely.
- Candidate generation and independent validation may create storage, transfer, and lifecycle costs at larger dataset sizes.

### Assumptions
- The existing five-component configuration model and Generation Request boundary from Session 008 remain authoritative.
- dave prepares structured context and clarifies ambiguity; dave does not become the deterministic generator or validator.
- Customer authority and privacy controls from earlier sessions remain in force.
- The independent Check-All Validation Engine remains a separate logical authority even if it shares runtime infrastructure.
- The MVP volume working target from Session 003 is carried forward unless a later decision changes it.
- No specific algorithm, language, library, database, or deployment pattern is selected in Session 012.

## 12. Dependencies and lifecycle implications

### Upstream dependencies
- Session 003: deterministic relationship-first generation, independent validation, privacy, reproducibility direction, initial volume target.
- Session 008: configuration model, immutable versions, Generation Request/Event, scenario/time behavior, evidence provenance, dependency-aware selection.
- Session 009: Library knowledge and evidence governance, eligible contextual knowledge, provenance.
- Session 010: dave's role, structured intelligence context, clarification, customer authority.
- Session 011: privacy and contribution governance; no changes made here.

### Downstream dependencies
- **Session 013 — Validation, Repair & Quality:** define Check-All Validation independently; defect taxonomy, validation criteria, repair/retry/revalidation, acceptance and audit behavior. Must honor Decision 012-25 and not collapse validator into generator.
- **Session 016 — Generation Program & Execution Orchestration:** define broader Generation Program workflow and orchestration around the engine, preserving component boundaries, preflight, failure isolation, and the validation handoff.
- **Development Planning / Generation Engine:** translate this architecture into component contracts, algorithms, data representations, random-stream strategy, dependency/cycle planning, temporal/scenario semantics, behavioral modeling, and performance plans.
- **Development Planning / System Design:** determine runtime/deployment topology, persistence, resource isolation, security, and observability. Do not infer microservices from logical components.
- **Development Planning / API Design:** define customer-facing request and output contracts, keeping configuration version and per-run Generation Request distinct.
- **Quality:** derive test strategy from deterministic replay, cycles, dependency closure, temporal order/windows, scenario probabilities, statistical approximation, and exact hard constraints.
- **Delivery:** define output retention and retrieval, but do not make generation success equivalent to delivery before validation.

## 13. Next steps and recommended next session

1. Close Session 012 with this architecture recorded as the current approved Generation Engine direction.
2. Proceed to **Session 013 — Validation, Repair & Quality**, using Session 003 and Decisions 012-25/012-26 as governing context.
3. When the generation-engine technical specification is expanded, convert approved architecture into explicit component responsibilities, interfaces, data contracts, algorithms, and unresolved decisions without prematurely selecting implementation technologies.
4. Ensure Session 016 later defines orchestration across configuration, generation, validation, repair, packaging, and delivery without redefining the engine's responsibilities.

## 14. What future sessions need to know

- Session 012 approved 28 decisions. Treat them as current unless a later session explicitly changes a topic.
- The engine receives **three inputs**: approved versioned configuration, resolved Generation Request, and exact structured intelligence-context snapshot with provenance.
- dave is not the generator or validator. Intelligence context is frozen for reproducibility; no silent refresh or override.
- Architecture is modular with six logical components and one central Generation Coordinator. Check-All Validation is independent and outside the six.
- Generation is staged and iterative, not a fixed one-way pipeline.
- Cycles are supported through staged record creation and deferred relationship assignment; cycles alone are not invalid.
- Selected-table generation includes required dependencies and discloses auto-included tables.
- Scenario percentages mean stochastic probabilities, not exact quotas. Do not later reinterpret them as exact proportions.
- Temporal model is timeline-based, coordinated across granularities, UTC-only, event-sequence-aware, with customer-defined delay windows and seeded random timestamp assignment.
- Behavioral targets can be independent/correlated/conditional, multi-source, multi-level, and statistically approximate. Hard business/structural constraints remain exact.
- Customer-defined behavior takes priority; conflicts are surfaced, not silently resolved.
- Reproducibility is guaranteed only within a supported engine version and depends on the exact configuration, resolved request, seed, logic/runtime identifiers, and intelligence snapshot.
- Generation preflight is owned by the Coordinator. Generation-time failures are isolated; unrelated safe work may continue. Do not bypass constraints.
- The engine outputs a candidate dataset to the independent validator. Only validated output is complete/deliverable.
- Relational-first is the initial model; future document/graph models are extension possibilities, not MVP commitments.
- No algorithm, programming language, database, framework, deployment topology, or microservice boundary was approved.
- Session 013 owns validation/repair details; Session 016 owns broader Generation Program orchestration.

## 15. Feature specification register

**No item was explicitly designated FEATURE SPEC during Session 012.** This is a documentation closeout statement only; it does not imply that no future feature specifications will be raised.

## 16. Relevant repository references

- `00_architecting_sessions/003-generation-validation-privacy-and-platform-direction.md`
- `00_architecting_sessions/008-configuration-model-and-management.md`
- `00_architecting_sessions/009-library-architecture-and-knowledge-acquisition.md`
- `00_architecting_sessions/010-dave-and-intelligence-architecture.md`
- `00_architecting_sessions/011-library-contribution-governance-and-privacy.md`
- `00_architecting_sessions/CONTEXT.md`
- `04_development_planning/CONTEXT.md`
- `04_development_planning/generation-engine/CONTEXT.md`
- `04_development_planning/generation-engine/specification.md`
- `command_center/data/project.json`

---

**Closeout conclusion:** Session 012 establishes the approved conceptual architecture for the Generation Engine. The architecture is sufficiently defined to guide subsequent validation architecture and technical specification work, while deliberately leaving algorithms, contracts, runtime design, and implementation decisions open for the appropriate sessions and lifecycle stages.
