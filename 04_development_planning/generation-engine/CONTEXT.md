# Generation Engine — Purpose

Translate the architected generation model into a technical design for the deterministic synthetic data engine. Define generation strategies, dependency planning, relationship handling, distributions, constraints, reproducibility, execution behavior, and performance considerations.

This folder contains technical specifications and scaffolding plans. Actual engine implementation belongs in Development.

## Current architectural baseline

Session 012 (2026-12-15) established the approved foundational architecture. The current technical direction is a modular, centrally coordinated, deterministic, relational-first, cycle-aware engine.

The engine receives three inputs:
1. An approved, versioned Configuration.
2. A resolved per-run Generation Request.
3. A structured Intelligence Context prepared through dave and preserved as an exact snapshot with source provenance.

Six logical components are coordinated by the Generation Coordinator:
- Configuration Interpreter.
- Generation Planner.
- Behavior & Rules Processor.
- Record Generation Engine.
- Relationship Resolver.
- Generation Coordinator.

The independent Check-All Validation Engine is outside the Generation Engine component group. The Generation Engine produces candidate output and execution metadata; independent validation is required before output is complete/deliverable.

Generation uses staged, iterative, dependency-aware execution; cycles are supported through staged creation/deferred relationship assignment. Selected-table generation includes required dependencies and discloses auto-included tables. Scenario probabilities are stochastic rather than exact quotas. Temporal behavior is timeline-based, coordinated across granularities, UTC-only, event-sequence-aware, and supports customer-defined dependency windows with seeded timestamp selection. Behavioral targets are statistical approximations while hard structural/business constraints remain exact.

The reproducibility contract is scoped to a supported engine version and includes the approved configuration version, resolved request, seed, engine/logic/runtime identifiers, and exact intelligence-context snapshot/provenance. Preflight and generation-time failure isolation are owned by the Generation Coordinator.

Session 016 further establishes the Generation Program orchestration contract around the engine: dependency closure and preflight before customer approval; immutable approved request revisions; append-only execution events and an eleven-state Generation Event lifecycle; bounded technical retries; explicit cancellation and clarification pauses; dependency-aware failure isolation; and a connected event/history lineage. The Program coordinates these behaviors but cannot override Check-All acceptance. See [Session 016](../../00_architecting_sessions/016-generation-program-and-execution-orchestration.md).

See `specification.md` for the current architecture specification and unresolved technical design register. See `00_architecting_sessions/012-generation-engine-architecture.md` for full decision rationale and approved outcomes.

## Planning boundaries

This folder defines technical specifications and scaffolding plans only. It does not implement the engine, select a deployment topology, or imply separate services/microservices for logical components. Algorithms, component contracts, data representations, RNG mechanics, runtime strategy, performance targets, and validation handoff protocols remain to be designed. Validation/repair policy is owned by the separate Validation, Repair & Quality workstream.
