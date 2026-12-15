# Session 016 — Generation Program & Execution Orchestration

**Session:** 016  
**Date:** 2026-12-15  
**Lifecycle stage:** 00 — Architecture / Architecting Sessions  
**Status:** Closed — Generation Program orchestration, approvals, request resolution, execution lifecycle, failure handling, and history lineage conceptually established; technical contracts and persistence design remain open  
**Objective:** Define generation approvals, request resolution, dependency-aware selection, execution events, and history.

---

## 1. Executive summary

Session 016 defines how the Generation Program turns a customer-selected generation scope into an explicitly approved, preflight-cleared, dependency-resolved Generation Request and coordinates its execution through validation, recovery, completion, failure, or cancellation.

The session preserves the architecture established in Sessions 008, 012, 013, and 015:

- Configuration approval and generation approval remain separate. A Ready configuration never authorizes a run.
- The customer chooses requested tables and run parameters. The Generation Program resolves defaults, required dependencies, prerequisites, and cycles before approval.
- The Generation Coordinator completes preflight before the customer authorizes execution. The customer approves the resolved request displayed on Review & Generate.
- An approved Generation Request is immutable. A consequential execution change requires a revised request and fresh explicit approval; the original request and its history remain intact.
- The Generation Program maintains current execution state alongside an append-only event history.
- Execution is dependency-aware and failure-isolated. Independent safe work may continue when another task is blocked or fails.
- Customers can cancel an active generation. Cancellation is distinct from failure, clarification pause, and successful completion.
- Bounded technical retries remain attempts within the same Generation Event. A customer-requested restart after failure is a new, linked Generation Event.
- Clarification pauses remain open until customer response or explicit cancellation; they do not expire automatically.
- The Generation Event lifecycle has eleven active/intermediate/terminal states: Preparing, Preflight, Awaiting Approval, Queued, Running, Paused, Validating, Repairing, Completed, Failed, and Cancelled.
- Partial work is retained within the event, but an event with any unsuccessful required portion is Failed and its partial output is not a completed deliverable.
- Customer-facing progress is intentionally concise; detailed diagnostics and attempt-level activity remain in the internal event record.
- Generation History preserves lineage across configuration version, Generation Event, request revisions, attempts, validation/repair, output, and related events.

Twelve decisions were approved. No explicit FEATURE SPEC designation was made during this session; therefore no new feature specification is claimed. The outcomes are conceptual architecture and product-behavior decisions, not implementation completion.

## 2. Context and governing decisions

This session applies reverse-chronological topic precedence and builds on the following repository decisions:

- **Session 002:** The Workbench is the configuration workspace; the Generation Program executes approved generation requests. Explicit customer approval is required before generation.
- **Session 003:** Generation History preserves request parameters, seeds, engine version, validation/repair outcomes, and associated deliverables. A prior result can be downloaded without regeneration. Replication/restarts create new work rather than mutate the original. Storage and retention details remain subject to later design.
- **Session 008:** Configuration has five components; approved configuration versions are immutable; configuration approval is separate from per-run approval. Reusable Generation Preferences belong to the configuration, while actual run parameters and table selection belong to each Generation Request. Required dependencies must be included and disclosed.
- **Session 010:** dave coordinates intelligence and clarifies consequential ambiguity; customer-defined requirements remain authoritative. Generation-time clarification pauses affected work while safe independent work may continue.
- **Session 012:** Generation Coordinator owns preflight and central generation coordination. The Generation Engine consumes an approved versioned configuration, a fully resolved Generation Request, and an exact structured intelligence-context snapshot with provenance. Generation is staged, dependency-aware, cycle-aware, and deterministic within the supported engine-version contract.
- **Session 013:** Check-All is independent and owns defect classification, repair eligibility/path selection, bounded retry limits for validation repair, revalidation, and authoritative acceptance. Generation Program coordinates; it does not override Check-All. Only accepted output is complete and deliverable.
- **Session 015:** Review & Generate is the customer-facing approval point. Generation Progress and Completion & Results are dedicated Workbench pages. History is unified chronological secondary navigation and retained deliverables can be downloaded without regeneration.

Session 016 adds execution orchestration rules. It does not move Check-All into the Generation Program/Engine, authorize silent changes to customer-approved inputs, or redefine the customer-facing Workbench pages.

## 3. Generation request resolution and approval

### 3.1 Dependency closure before approval — Decision 016-01

**Approved.**

The Generation Program resolves the full table scope before the customer authorizes generation.

Workflow:

1. The customer selects requested tables and run parameters.
2. The Program resolves applicable configuration defaults and required run inputs.
3. The Program computes dependency closure, prerequisites, and cycle-related requirements.
4. Required dependencies are included in the resolved table selection.
5. Automatically included tables and material scope implications are disclosed.
6. The resolved request is shown on Review & Generate.
7. The customer selects **Generate Data**, approving that resolved request.

Approval applies to the full resolved request, not merely the customer's initial table selection. There is no additional approval checkpoint after the customer has reviewed and approved that resolved scope.

Required dependencies cannot be silently omitted. Optional dependencies may be excluded only where the configuration permits. If the requested scope cannot be generated independently, the Program must explain why rather than bypassing the dependency.

**Rationale:** This applies Sessions 008 and 012 dependency rules before the approval boundary. The customer approves what the system will actually attempt, with automatically included scope visible in advance.

### 3.2 Immutable approved requests and revisions — Decision 016-02

**Approved.**

A Generation Request becomes immutable once approved.

Any consequential change to execution parameters requires:

- A revised request with a new revision identifier.
- Preservation of the original approved request.
- A recorded reason and origin for the change.
- Presentation of the change to the customer.
- Explicit customer approval before affected execution resumes.
- A traceable relationship between the original request, revised request, approvals, and execution history.

The affected work resumes using the newly approved request. Independent work may continue only when it is not dependent on the unresolved change and remains valid under the existing approved request.

A clarification that merely explains an already-approved requirement, without changing its meaning or execution parameters, does not automatically require a new request revision.

**Rationale:** Approval must authorize a stable execution contract. The system cannot quietly reinterpret a request during execution and claim that the customer approved the changed behavior.

### 3.3 Preflight before customer approval — Decision 016-03

**Approved.**

The Generation Coordinator completes preflight before the customer authorizes execution.

The approved sequence is:

1. Customer chooses run selections and parameters.
2. Generation Program resolves defaults, dependencies, and required parameters.
3. Generation Coordinator performs preflight against the approved configuration, resolved request, and exact intelligence-context snapshot.
4. The customer reviews the resolved request and material warnings.
5. Blocking issues are resolved.
6. **Generate Data** authorizes the preflight-cleared request.
7. Execution begins.

The Coordinator must not silently modify inputs to make preflight pass. Clarification or an approved configuration/request change is required for consequential blockers. Runtime checks remain necessary because conditions can change after preflight; consequential runtime changes are governed by Decision 016-02.

**Rationale:** Customer approval should apply to a request that is already known to be structurally and contextually ready, rather than authorizing an unresolved plan.

## 4. Execution state and event history

### 4.1 Append-only execution history — Decision 016-04

**Approved.**

The Generation Program maintains both:

- A current execution state for operational coordination and customer progress.
- An append-only record of meaningful execution events.

An event record captures, where applicable:

- Timestamp and event type.
- Generation ID and request revision.
- Affected table, component, or scope.
- Initiating actor or system component.
- Outcome, reason, and relevant details.

The customer-facing Progress page may present a simplified milestone timeline. The full event record supports auditability, troubleshooting, and reproducibility.

Events are not silently overwritten or deleted to make history appear cleaner. Current status is derived from or reconciled with the event lifecycle; a mutable status field does not replace the underlying history.

**Rationale:** The system needs a durable account of what happened, not merely the latest status.

### 4.2 Generation Event lifecycle — Decision 016-08

**Approved.**

The Generation Event uses these lifecycle states:

1. **Preparing**
2. **Preflight**
3. **Awaiting Approval**
4. **Queued**
5. **Running**
6. **Paused**
7. **Validating**
8. **Repairing**
9. **Completed**
10. **Failed**
11. **Cancelled**

Pause reasons, table-level statuses, and retry attempts are details within the event rather than additional top-level lifecycle states.

Every state transition is recorded in append-only execution history.

**Completed** means the required output has passed independent Check-All acceptance and is deliverable. Generation stopping, record production finishing, or packaging alone does not establish completion.

The conceptual state list is approved; exact transition guards, event schemas, and treatment of preflight blockers that occur before approval remain technical design questions.

## 5. Cancellation, clarification, retries, and recovery

### 5.1 Customer cancellation — Decision 016-05

**Approved.**

A customer can explicitly cancel an active generation.

On cancellation:

- The Program stops scheduling new work.
- In-flight operations are stopped when safe, or allowed to reach a safe stopping point.
- Completed work and execution history are preserved under applicable retention rules.
- Any partial output is marked incomplete and non-deliverable.
- Cancellation is recorded as an execution event.
- A new Generation Event is required to start again; the original event is not silently resumed.

Cancellation is distinct from technical failure, a clarification pause, and successful completion.

**Rationale:** Customers need control over active work, while execution integrity and truthful output status must be preserved.

### 5.2 Technical retries and recovery — Decision 016-06

**Approved.**

Transient technical failures may be retried automatically within bounded system limits.

- Automatic retries are attempts within the original Generation Event.
- Each attempt records its start, failure/reason, recovery action, and outcome.
- Retry exhaustion stops execution and reports failure; retry loops are never indefinite.
- A customer-requested restart after failure creates a new Generation Event linked to the failed event.
- Retries cannot change the approved request or bypass validation.
- Repairs and regenerated output remain subject to Check-All revalidation.

The retry policy for Check-All repair remains governed by Session 013. Session 016 adds the event/attempt and restart boundaries; it does not set numeric retry counts, backoff, timeout, or error-classification rules.

**Rationale:** Recoverable infrastructure faults should not force a new customer event for every internal attempt, but exhausted attempts and customer-directed restarts must remain visible and traceable.

### 5.3 Clarification pauses — Decision 016-07

**Approved.**

A clarification pause remains open until the customer responds or explicitly cancels.

- The system may send reminders.
- The system does not automatically expire the request.
- Execution cannot resume using an unapproved assumption.
- Customer cancellation is recorded as cancellation.
- A later attempt after cancellation requires a new Generation Event linked to the original.

This preserves Session 010's customer-authority rule. A pause does not grant dave or the Generation Program authority to resolve a consequential ambiguity without the customer.

**Rationale:** A timer-based expiration could discard a valid customer workflow or imply that silence authorizes a decision. No such authority is granted.

## 6. Partial completion and failure isolation

### 6.1 Partial execution outcomes — Decision 016-09

**Approved.**

Independent, safe table work may continue when other work is blocked or fails, consistent with Sessions 012 and 013.

- Successful work is preserved within the Generation Event.
- Table-level outcomes and reasons are recorded.
- If any required portion remains unsuccessful, the overall event is **Failed**, not Completed.
- Partial output is not presented as a completed dataset or normal deliverable.
- A customer-requested restart creates a new linked Generation Event.

Failure isolation must respect dependency chains. Work that depends on a blocked/failed prerequisite cannot proceed as if that prerequisite succeeded. Independent work may continue only where doing so remains meaningful, safe, deterministic, and consistent with the approved request.

**Rationale:** Isolating failures can preserve useful work and reduce unnecessary re-execution, but the overall result must not overstate completeness.

### 6.2 Customer-facing and internal detail — Decision 016-10

**Approved.**

The customer-facing view is deliberately concise and should show:

- Overall generation status.
- Meaningful milestones.
- Useful table-level progress where it helps understanding.
- Required customer actions.
- Concise recovery updates.
- Understandable failure and completion explanations.

The internal event record retains full append-only event history, individual attempts, component activity, technical errors, recovery actions, validation findings, and diagnostics.

Customer explanations must remain accurate. The interface must not conceal a failure or imply that incomplete output is deliverable. Detailed technical information remains available for support and troubleshooting without overwhelming ordinary customers.

**Rationale:** Progress should make the work understandable and actionable without exposing customers to implementation-level noise.

## 7. Dependency-aware execution scheduling

### 7.1 Scheduling behavior — Decision 016-11

**Approved.**

The Generation Coordinator schedules work according to dependency readiness:

- Tasks begin when required prerequisites are satisfied.
- Independent tasks may execute concurrently when deterministic output and data integrity are preserved.
- Tasks awaiting prerequisites remain pending or blocked.
- Circular dependencies use staged generation and deferred relationship assignment.
- Failures remain isolated to affected dependency chains where possible.

This extends Sessions 008 and 012 at the orchestration level. It does not select a specific scheduling algorithm, graph representation, worker model, queue technology, or concurrency limit.

**Rationale:** The Program must coordinate real prerequisite relationships rather than treating selected tables as an arbitrary flat list. Concurrency is subordinate to deterministic replay and relational integrity.

## 8. Generation History and event lineage

### 8.1 Connected lineage — Decision 016-12

**Approved.**

Generation History preserves a connected, traceable lineage comprising:

1. **Configuration version:** the exact approved blueprint used.
2. **Generation Event:** one customer-authorized execution.
3. **Request revisions:** approved changes to execution parameters.
4. **Execution attempts:** automatic retries and recovery activity.
5. **Validation record:** Check-All results, repairs, and revalidation.
6. **Output:** the resulting validated deliverable, if successful.
7. **Related events:** restarts, replications, and other generations linked to their originating event where applicable.

Each Generation Event retains its own identity and history. Related records never overwrite the original event or its output.

This lineage extends Session 003's reproducibility/history requirements and Session 015's customer-facing unified chronological History. It is a conceptual relationship model; exact storage schema, retention, output object lifecycle, and access-control mechanics are not decided here.

**Rationale:** A customer and support team must be able to trace an output back through the exact configuration, approved request, execution activity, and independent validation that produced it.

## 9. Approved decisions register

All twelve decisions are **approved**.

| Decision | Approved outcome | Status |
|---|---|---|
| 016-01 — Dependency Resolution Before Approval | Compute dependency closure and present the fully resolved scope before the customer approves. | Approved |
| 016-02 — Immutable Approved Request | Consequential execution changes require a new request revision and explicit approval; preserve original and revised records. | Approved |
| 016-03 — Preflight Before Approval | Coordinator preflight occurs before Generate Data authorizes execution. | Approved |
| 016-04 — Append-Only Execution Events | Maintain current state plus append-only meaningful execution history. | Approved |
| 016-05 — Customer Cancellation | Permit cancellation; stop safely, preserve history, mark partial output non-deliverable, and require a new event to restart. | Approved |
| 016-06 — Technical Retry and Recovery | Bounded automatic attempts remain within one event; customer restart after failure creates a linked new event. | Approved |
| 016-07 — Clarification Pause | Pause remains open until response or explicit cancellation; no automatic expiration or assumption-based resume. | Approved |
| 016-08 — Generation Lifecycle States | Use the eleven listed lifecycle states; transitions are recorded. | Approved |
| 016-09 — Partial Completion and Failure Isolation | Continue independent safe work; any unsuccessful required portion prevents overall completion. | Approved |
| 016-10 — Customer/Internal Detail | Keep customer progress concise and internal diagnostics comprehensive. | Approved |
| 016-11 — Dependency-Aware Scheduling | Schedule by prerequisite readiness, preserve cycle support, and allow only deterministic safe concurrency. | Approved |
| 016-12 — History and Event Lineage | Preserve connected lineage across configuration, event, revisions, attempts, validation, output, and related events. | Approved |

No proposals were promoted to approved decisions beyond the twelve outcomes above. No explicit FEATURE SPEC callout occurred in this session.

## 10. Requirements, principles, and constraints added or clarified

The following are current approved conceptual requirements resulting from this session:

1. Dependency closure and request resolution precede customer generation approval.
2. The customer approves the fully resolved request shown on Review & Generate.
3. Preflight precedes approval; runtime checks remain necessary.
4. Approved request content is immutable; consequential changes require a new approved revision.
5. Execution state and append-only event history are both maintained.
6. Customer cancellation is supported and is not conflated with failure or pause.
7. Automatic technical retries are bounded attempts inside an event; customer restarts create linked events.
8. Clarification pauses do not expire automatically and cannot resume on an unapproved assumption.
9. The Generation Event lifecycle uses the eleven approved states.
10. Overall completion requires successful validation of all required portions.
11. Partial output is retained as incomplete work but is not a completed deliverable.
12. Safe independent work may continue under dependency-aware failure isolation.
13. Customer progress is concise; internal event history preserves diagnostic detail.
14. Scheduling must respect prerequisites, cycles, deterministic replay, and data integrity.
15. History preserves connected lineage and never overwrites an original event or output.

These requirements do not authorize implementation without the corresponding development-planning specifications and contracts.

## 11. Open questions, risks, assumptions, and incomplete work

### 11.1 Technical design questions

- What are the canonical Generation Event, Generation Request revision, approval, attempt, task, and execution-event schemas?
- Which lifecycle transitions are legal, and what guards/conditions apply to each?
- How are preflight blockers represented when the request has not yet reached customer approval? The approved lifecycle has no dedicated top-level Preflight Blocked state; whether this is represented as a recoverable Preparing/Preflight condition or another event detail is unresolved.
- What constitutes a consequential request change versus a clarification that does not alter execution semantics? The principle is approved; exact classification rules need specification.
- How are request revisions associated with already-completed independent tasks, and when must work be invalidated/re-executed?
- What task/dependency graph and scheduling algorithm should be used?
- What concurrency limits preserve determinism, resource bounds, and data integrity?
- How are safe stopping points and cancellation propagated to in-flight operations?
- What retryable error classes, attempt limits, backoff, timeouts, and escalation policies apply to technical execution?
- How do technical retries interact with Session 013's separate Check-All repair/regeneration retry policy?
- What event detail is retained, redacted, or exposed to customer/support roles?
- How are event history, partial work, output artifacts, and lineage stored and retained?

### 11.2 Product/design questions

- What exact milestone timeline and table-level progress indicators should the customer see?
- How should the customer review and approve a revised request during a paused generation?
- What reminders, frequency, and communication channels are appropriate for a long-lived clarification pause?
- What failure and partial-completion language best explains that useful work was retained but the dataset is not deliverable?

These questions should be answered in later design/planning without reopening approved boundaries.

### 11.3 Risks and constraints

- **Approval drift:** changing request semantics after approval without a new approval would violate customer authority.
- **False completion:** delivering partial or unvalidated output would contradict Check-All's acceptance authority.
- **Unbounded recovery:** infinite retries could consume resources and hide persistent faults; retries must remain bounded.
- **History loss:** mutable-only status or overwritten request/output records would undermine auditability and reproducibility.
- **Unsafe concurrency:** concurrent execution must not change deterministic results or violate relationship integrity.
- **Customer overload:** progress UX must not expose every internal attempt or diagnostic.
- **Ambiguous lifecycle:** the state list is approved but transition rules and preflight-blocker representation remain to be specified.

### 11.4 Assumptions carried forward

- Existing configuration lifecycle and version-approval semantics remain unchanged.
- The exact intelligence-context snapshot is frozen for the execution identity and replay.
- Check-All remains independent and authoritative for validation acceptance.
- Storage and retention policy are not settled in Session 016; Session 017 is the planned home for those decisions.

## 12. Dependencies and implications for other lifecycle stages

### Upstream architecture

- **Session 008:** configuration version, Generation Preferences, per-run request, table selection, and dependency disclosure.
- **Session 010:** customer authority, dave clarification, and bounded intelligence.
- **Session 012:** Coordinator preflight, staged generation, dependency/cycle-aware execution, deterministic generation.
- **Session 013:** Check-All validation, repair, retry/revalidation, and acceptance authority.
- **Session 015:** Review & Generate approval surface, Progress and Results pages, unified History navigation.

### Downstream work

- **Session 017 — Storage, History & Delivery:** define persistence and retention for Generation Events, immutable request revisions, append-only execution events, attempts, validation records, lineage, partial work, and deliverables. Session 017 must not change the conceptual lineage or completion boundary without an explicit later decision.
- **Session 018 — Security, Identity & Tenant Architecture:** define ownership, tenant isolation, authorization to view/cancel/restart, and access to internal diagnostics versus customer-facing history.
- **Session 019 — Platform Infrastructure & Integration:** define queues/workers, cancellation propagation, retries, timeouts, event delivery, concurrency, and runtime orchestration.
- **Product / Design:** translate the approved state model and customer/internal visibility split into progress, pause, cancellation, revised-approval, failure, and history experiences.
- **Development Planning:** specify request/event schemas, state transition contracts, dependency scheduler interfaces, idempotency, attempt policy, event contracts, and Check-All integration.
- **Quality:** test approval enforcement, request immutability, dependency closure, deterministic concurrency, cancellation safety, retry exhaustion, failure isolation, partial output non-delivery, and history integrity.

## 13. Next steps and recommended next session

**Recommended next session: 017 — Storage, History & Delivery.**

It should start from this session's approved lineage model and Session 003/015 history requirements, then define how generation events, request revisions, attempts, validation/repair records, outputs, and related-event links are persisted and retrieved.

Recommended source files for Session 017:

- `00_architecting_sessions/003-generation-validation-privacy-and-platform-direction.md`
- `00_architecting_sessions/008-configuration-model-and-management.md`
- `00_architecting_sessions/012-generation-engine-architecture.md`
- `00_architecting_sessions/013-validation-repair-and-quality.md`
- `00_architecting_sessions/015-workbench-architecture-and-workflow.md`
- This session: `00_architecting_sessions/016-generation-program-and-execution-orchestration.md`
- `04_development_planning/generation-engine/specification.md`
- `_shared/decision-log.md`

Session 017 should distinguish conceptual lineage from physical storage design, preserve immutable/append-only semantics, and explicitly resolve retention, deletion/expiry, output retrieval, partial artifact handling, and reproducibility support.

## 14. What future sessions need to know

1. The customer approves the resolved Generation Request, not merely their initial table selection. Dependency closure and preflight happen first.
2. A Ready configuration is not permission to generate. Every Generation Event has its own explicit approval.
3. An approved request is immutable. A consequential change requires a revised request and fresh customer approval.
4. The Generation Program owns coordination and execution state; Check-All remains independent and owns acceptance.
5. The event history is append-only. Current state is not a substitute for event history.
6. The event lifecycle states are Preparing, Preflight, Awaiting Approval, Queued, Running, Paused, Validating, Repairing, Completed, Failed, and Cancelled.
7. Clarification pauses remain open until customer response or cancellation; no automatic expiration or assumption-based resume.
8. Cancellation stops new scheduling, safely handles in-flight work, records cancellation, preserves completed work/history, and leaves partial output non-deliverable.
9. Automatic technical retries are bounded attempts within one event. A customer-requested restart after failure is a new linked event.
10. Independent safe work may continue, but any required unsuccessful portion makes the overall event Failed. Partial work is not a completed dataset.
11. Customer-facing progress is intentionally concise; detailed attempts and diagnostics are preserved internally.
12. Generation History links configuration version, Generation Event, approved request revisions, attempts, Check-All validation/repair, deliverable, and related events. Original records and outputs are never overwritten.
13. Exact scheduling, concurrency, event schemas, transition guards, retry thresholds, persistence, retention, and access rules remain unresolved technical work.
14. No explicit FEATURE SPEC item was designated in Session 016.

## 15. Relevant repository references

- [Session 002 — The Library, Workbench, and Generation Program](./002-the-library-workbench-and-generation-program.md)
- [Session 003 — Generation, Validation, Privacy, and Platform Direction](./003-generation-validation-privacy-and-platform-direction.md)
- [Session 008 — Configuration Model & Management](./008-configuration-model-and-management.md)
- [Session 010 — dave & Intelligence Architecture](./010-dave-and-intelligence-architecture.md)
- [Session 012 — Generation Engine Architecture](./012-generation-engine-architecture.md)
- [Session 013 — Validation, Repair & Quality](./013-validation-repair-and-quality.md)
- [Session 015 — Workbench Architecture & Workflow](./015-workbench-architecture-and-workflow.md)
- [Decision Log](../_shared/decision-log.md)
- [Generation Engine Context](../04_development_planning/generation-engine/CONTEXT.md)
- [Generation Engine Specification](../04_development_planning/generation-engine/specification.md)
- [Command Center repository map](../command_center/data/project.json)

