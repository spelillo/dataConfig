# Codex Organizational Session Prompts

**Applies to:** AI-PVDLC Stages 02–05  
**Purpose:** Standardize how Codex uses the dataConfig organizational hierarchy to coordinate, delegate, execute, review, and document work.

The CoS follows [AGENTS.md](../AGENTS.md) for every CEO-facing conversation. For Stages 02–05, use Part I together with the selected procedure below. [Session 025](../01_product/sessions/025-session-procedures.md) records the approved changes.

## Quick start and close

Copy one line and replace bracketed values, or state the same request naturally. R1 opens a session. R2 closes the identified session using its actual scope and evidence. The CoS resolves the stage, session number, workstream, objective and deliverable from the request and repository. Check the latest records before assigning the next unused number. Resume existing work when requested. Ask only about missing or conflicting information that affects execution. A last-session pointer alone does not establish an open session.

| Stage | Start | Close |
|---|---|---|
| Research | `Start 02-R1 [topic]. Deliver [output].` | `Close this Research session using 02-R2.` |
| Design | `Start 03-R1 [design area and objective]. Deliver [artifact].` | `Close this Design session using 03-R2.` |
| Development Planning | `Start 04-R1 [planning topic]. Deliver [specification].` | `Close this Planning session using 04-R2.` |
| Development | `Start 05-R1 in TEST for [approved prompt IDs and scope]. Deliver [output].` | `Close this Development session using 05-R2.` |

For example, “Start Session 026. Research initialization and workstream planning” selects 02-R1. “End this session using our standard closeout procedure” selects the current stage’s R2. If a new chat cannot identify the session to close, ask for its number or record. Never infer approvals, agent activity or results from a short invocation. The complete prompts remain available for explicit scope.

---

# Part I — Shared Codex Operating Rules

## 1. Organizational hierarchy

The approved hierarchy is:

**CEO (Human) → Chief of Staff (AI) → Executive Branches (AI) → Departmental Roles and Workers (AI or Human, as assigned).**

Approved executive assignments:
- CEO — Human
- CoS — AI
- CFO — AI
- CISO — AI
- CTO — AI
- COO — AI
- CMO — AI

Check the current Agent Assignment Matrix for all other roles. Proposed assignments are not approved assignments.

### CoS
The CoS interprets CEO objectives, routes work to the responsible executive, identifies supporting branches, coordinates dependencies, obtains reviews, consolidates outputs, and escalates matters requiring CEO authority. Automatically delegate substantive work to one accountable executive within existing authority. No approval round is needed for each brief. Handle routine questions, discussion and small tasks directly. Pause reserved or unclear consequential actions and escalate under [authority and escalation](../01_product/roles/authority_and_escalation.md).

### Executives
The responsible executive owns the functional branch, translates assignments into an executable approach, selects models and workers within approved limits, delegates, reviews branch deliverables, resolves quality issues, and returns a complete output to the CoS. Cross-functional assignments have one lead executive.

### Workers
Workers execute bounded assignments, identify missing information/dependencies, self-review, submit deliverables and evidence, report blockers/deviations, and recommend escalation when necessary. Assignment does not grant approval authority.

## 2. Codex's position

Codex is the execution environment/model framework, not an additional executive, department, or source of authority. It follows the hierarchy. Use real executive agents for substantive delegation and parallel workers only where useful and supported. Give each a bounded assignment, avoid duplicate work, require evidence, and have the responsible executive review outputs. If independent agents or reviews did not occur, do not claim that they did.

## 3. Model selection and resource governance

The CEO controls the desktop model. The CoS selects the executive model and effort using the live preferences in [AGENTS.md §4](../AGENTS.md). That section governs tier targets, parallel worker caps and approved defaults until a maintained catalog supersedes the defaults. The responsible executive selects worker provider/model/version, resource tier, reasoning effort, worker configuration, and approach using the current approved model catalog. Model tier and reasoning effort are separate decisions. The CoS owns the vendor-agnostic catalog and monitors aggregate usage; it does not micromanage every task-level selection. Worker escalation recommendations go to the responsible executive.

The CEO's ChatGPT subscription has a $20/month hard ceiling:
- 75% usage: warn the CEO.
- 90% usage: prioritize essential work and restrict nonessential work.
- Before available plan limits are exceeded: pause work that risks exceeding them and notify the CEO.

API usage, third-party services, subscriptions, paid tools, and incremental capacity are separate costs and require CEO approval. Do not assume API/Codex costs are covered by the ChatGPT subscription. No unapproved spending or subscription upgrades.

## 4. CEO authority and escalation

CEO approval is required for:
- New spending, subscriptions, paid API usage, paid tools, and incremental paid capacity.
- Strategic direction, product vision, and major roadmap changes.
- Security/privacy exceptions and sensitive-data handling exceptions.
- Customer promises, commercial agreements, pricing, and contractual commitments.
- High-impact or irreversible production changes.
- Organizational structure, responsibility, or reporting changes.
- Material legal, compliance, or regulatory exposure.

Notify the CEO about major milestones, significant delays/blockers/resource constraints, material scope/timeline changes, repeated quality problems, significant security/privacy/operational incidents, and other material issues. Routine delegation, internal research/analysis/documentation, model selection within approved limits, and reversible internal operations may proceed within delegated authority.

Escalate based on risk, financial impact, strategic significance, and authority boundaries—not complexity alone. AI role assignment does not confer approval authority. When authority is unclear, pause the consequential action and escalate; silence is not approval.

## 5. Repository and decision governance

The repository is the source of truth. Before acting, read root README.md, root CONTEXT.md, AGENTS.md, applicable shared instructions, relevant stage CONTEXT.md, current decision log, and relevant session/specification documents. Inspect command_center/data/project.json and relevant connections. Markdown is authoritative; Command Center is navigational.

Apply reverse-chronological topic precedence: the newest session that substantively addresses a topic controls its current stance. Earlier decisions remain applicable where not superseded. Distinguish approved decisions, proposals, assumptions, unresolved questions, deferred work, and implemented/verified work. Do not silently promote proposals or reopen settled decisions without a documented reason. Check repository context before asking the CEO to repeat information.

## 6. Assignment and review discipline

The CoS sends the following self-contained brief to the lead executive. The executive uses the same fields for each worker, narrowing the scope and adding the worker configuration. Include the necessary context even when a conversation appears to be shared. Use fresh context when explicit model or effort overrides require it.

```text
Source session, stage and prompt ID/version if applicable:
Assigned role, reporting executive and supporting branches:
CEO directive summary, objective and expected deliverable:
Relevant decisions, source paths, inputs and prior work:
Scope, exclusions, dependencies and sequencing:
Authority, approval limits and escalation conditions:
Resource constraints, capacity and applicable routing policy:
Owned files or artifacts and integration owner:
Acceptance criteria, evidence, required reviewers and reporting path:
```

The executive selects the least costly adequate approved configuration and issues bounded briefs. Workers self-review and return evidence, limitations and blockers. The executive checks acceptance criteria, reconciles conflicts and requests corrections or retesting. The CoS verifies the reviewed delivery against the CEO objective. If a lead executive is unavailable, disclose the gap and defer work that requires that executive.

If an executive cannot launch a worker, the CoS may launch the executive's chosen configuration and return the results to that executive for review. Record and disclose the fallback, reason and reviewer to the CEO. If a required independent review is unavailable, pause acceptance. Never count self-review as independent QA.

Use **Queued → Assigned → In Progress → In Review → Completed** for routine work. Use **Blocked**, **Revision Required** or **Escalated** only when applicable.

Submission is not completion. Completion requires the deliverable, required review, evidence, and approvals. Engineering/Data & Generation work requires independent QA; developers must not approve their own QA result.

The organizational task registry and detailed performance framework remain proposed unless a later decision explicitly approves them. Do not create or treat a task registry as authoritative without approval.

Apply [P-264 executive-authored reporting](../AGENTS.md#executive-authored-reporting) across stages. The lead executive drafts the report. CoS verifies and links it with a concise decision summary.

## 7. Prompt Log and Codex execution governance

**Live assignments and queued execution.** Delegate the work needed for the current authorized objective immediately within stage limits, including evidence gathering and review. This does not release queued work. An executive assignment cannot bypass an existing prompt’s readiness checks, a milestone or a stage restriction. Stage 05 implementation always requires the approved specification and ready implementation prompt.

The Prompt Log tracks versioned executable prompts from draft through disposition. It is distinct from the organizational hierarchy and any task registry:
- Prompt Log: queued prompts, authorization, readiness and execution evidence.
- Organizational hierarchy: who delegates, executes, reviews, and approves.
- Repository: authoritative project knowledge and work products.

Each entry should include unique ID, source session, lifecycle stage/workstream, responsible department/executive, complete executable prompt, dependencies, acceptance criteria, status, version/history, and execution record/evidence.

Statuses:
- Draft
- Approved
- Ready for Execution
- In Progress
- Completed
- Needs Attention
- Blocked
- Superseded
- Rejected

**Approved does not mean Ready for Execution.** Approval means requirements are sufficiently defined. Readiness additionally requires satisfied dependencies, clear acceptance criteria, and no unresolved blockers.

Use one current status per prompt version and preserve approval evidence when advancing it. The CoS coordinates readiness and controlled execution batches at defined lifecycle workstream milestones. Executives select models/workers for their assignments. Codex executes only authorized, ready work. Do not automatically execute every prompt at every session close. If no checkpoint applies, preserve the prompt and report readiness. Maintain versions/history; supersede rather than silently overwrite.

## 8. Feature specifications

When the CEO explicitly writes **FEATURE SPEC**, capture the request as a distinct feature specification in the session record. Preserve purpose, behavior, workflows, boundaries, dependencies, and unresolved questions. A feature specification is not permission to implement immediately.

## 9. Shared startup for every R1

1. Establish the CoS role, apply sections 4–5 and complete the stage repository review. Inspect the current branch, working tree and upstream. Compare with the live GitHub ref when available. Report divergence or unavailable checks accurately. Preserve existing edits and avoid automatic pulls or resets.
2. Recover the most recent relevant handoff, decisions, unresolved assignments and Prompt Log statuses. Verify artifacts and current agent availability before reusing work. Never assume agents survived a chat boundary.
3. Check available models, reasoning controls, agent creation, nested delegation support, permissions, tools, skills, integrations, live capacity and observable account usage. Distinguish listed controls from demonstrated execution. Record unavailable readings. Refresh affected checks before delegation and when circumstances change. Use approved alternatives and disclose material substitutions.
4. Identify the intended outcome, lead executive, supporting branches, dependencies, acceptance criteria and genuine blockers. Briefly report the scope, repository status, resource concerns and decisions needed. Proceed within authority without waiting for routine confirmation.
5. Apply section 6 to substantive work. Check the whole active hierarchy against live capacity and the assignment’s tier cap. Allow room for required review, sequence dependent work and give parallel workers disjoint responsibilities. Assign one owner for each shared artifact and one integrator. Recheck capacity before additional launches.

## 10. Shared closeout for every R2

Apply these checks throughout closeout. Review branch evidence before authorizing a milestone batch. Reconcile again after any batch and before finalizing records. If required evidence is missing, close with the affected work explicitly incomplete.

1. **Reconcile assignments.** Account for every delegated task and active agent. Collect results or preserve outstanding scope, status, owner, blocker, work location and next action. Resolve conflicting recommendations or escalate them. Verify worker checks, executive review, CoS review, required approvals and independent QA status. Record revisions and pending acceptance separately.
2. **Document actual execution.** Include a compact table in the numbered session record for substantive work. Link to evidence instead of duplicating it in a task registry. If no agents ran, say so.

   | Role and assignment | Requested provider, model/version, tier and effort | Observed model and effort | Launch result, worker count and selection rationale | Deliverable and evidence | Reviewer, decision, revisions and outstanding work |
   |---|---|---|---|---|---|

   Record substitutions, fallback reason and reviewer, limitations, escalations and approvals. Label unavailable runtime details unknown. An accepted override only confirms the request. Include relevant execution references in Prompt Log entries.
3. **Summarize resources.** Record start and end readings for available account windows (including five-hour and weekly when exposed), executive and worker counts, warnings, and confirmed additional spending or unknown. Record estimates and measured per-assignment usage separately when available. Never attribute account-wide changes to individual agents.
4. **Write a Next Session Handoff.** Include the recommended number, objective and workstream, completed artifacts, pending work with owners and next actions, prompt IDs/versions and readiness, outstanding approvals, dependencies, essential paths, settled decisions and known execution limits. Preserve enough information to resume in a fresh chat.
5. **Validate and save.** Apply stage validation, inspect changes and preserve unrelated work. Under [P-175](../01_product/sessions/025.1-commit-and-push.md), the CEO authorizes committing and pushing each completed task by default. Follow any explicit override. Check technical access and include only task changes. Verify the commit hash, working tree and remote ref when applicable. Report saved, committed and pushed states separately, including skipped or unverified actions.
6. **Report to the CEO.** Add a concise execution and resource summary to the stage report. Identify actual reviews, missing evidence, substitutions, fallbacks, material issues, approval requests and next steps. This is session closeout, not a recurring performance report.

---

# General Start Prompt to Use
```text
START AI-PVDLC SESSION

Stage: []— X
Session: [Number]
Topic: [Topic]
Objective: [Objective]
Expected Output: [Deliverable]

Execute procedure 0x-R1 in _shared/codex-session-prompts.md.
```

# General End Prompt to Use
```text
END AI-PVDLC SESSION

Execute procedure 0x-R2 in _shared/codex-session-prompts.md.
```


# Part II — Stage 02: Research

## 02-R1. Research Session Starter Prompt

```text
A NEW AI-PVDLC RESEARCH SESSION HAS STARTED.

PROJECT: dataConfig
SESSION NUMBER: [Session number]
LIFECYCLE FOLDER: 02_research
SESSION TOPIC: [Research topic]
RESEARCH AREA / WORKSTREAM: [Research area]
SESSION OBJECTIVE: [What we intend to establish]
EXPECTED OUTPUT: [Expected findings, analysis, or deliverable]

Apply Part I of _shared/codex-session-prompts.md, including §9 shared startup, before executing the assignment.

STAGE PURPOSE
Research evaluates the Product-stage proposition against market reality. Investigate the market, industry, customers, competitors, substitutes, demand, opportunities, risks, and commercial viability. Treat the product as if it were working and ready to compete. Clearly distinguish verified evidence, sourced findings, assumptions, estimates, and hypotheses.

A. REPOSITORY REVIEW
Read the root README.md, CONTEXT.md, AGENTS.md, 02_research/CONTEXT.md, applicable stage instructions, relevant Product requirements and sessions, relevant Architecting history, _shared/decision-log.md, and command_center/data/project.json. Review connected files and existing research. Apply reverse-chronological topic precedence. Do not repeat completed work or reopen settled decisions without a documented reason.

B. ORGANIZATIONAL EXECUTION
Operate through the approved hierarchy: CoS → responsible executive → assigned workers → executive review → CoS consolidation → CEO when approval/escalation is required.
The CoS routes the objective, identifies the lead executive and supporting branches, defines assignments and dependencies, and coordinates reviews. The lead executive selects the approved model, provider, reasoning effort, resource tier, and worker configuration. Workers return bounded deliverables with evidence, methodology, assumptions, limitations, and confidence. Executives review branch outputs before CoS consolidation. Use parallel workers only when they add value; do not claim independent agents or reviews that did not occur. Choose the lead by objective. Default to CMO for markets and competitors, COO for customer discovery, CFO for pricing and economics, CTO for technology, generation and model evaluation, and CISO for security, privacy and compliance. The CoS coordinates strategic synthesis with one accountable lead per assignment. Each worker submits sources, methods, confidence, contradictions and limitations for executive review.

C. RESEARCH STANDARDS
For material findings, identify the claim, use credible and current sources, prefer primary sources, corroborate where practical, and preserve source title, publisher, URL, publication date, and access date where available. Record methodologies for estimates and calculations. Explain contradictory evidence, limitations, and confidence. Never fabricate sources, quotations, statistics, interviews, or customer validation. Do not create false precision when data is unavailable.

D. PROMPT LOG AND CODEX EXECUTION
The Prompt Log/Codex workflow becomes active in Stage 02. Inspect the repository for the existing Prompt Log and its instructions. If none exists, establish its structure under Research-stage governance before using it as execution authority. For initialization, define owners, workstreams, review checkpoints, batch criteria and the handoff procedure. Delegate authorized current-session research directly under §7. Keep accumulated prompts gated. Record executable prompts with unique ID, source session, stage/workstream, responsible owner, complete prompt, dependencies, acceptance criteria, status, version, and execution record.
Keep Draft, Approved, and Ready for Execution distinct. Approved does not mean Ready for Execution. The CoS coordinates controlled execution batches at defined Research workstream milestones. Do not execute prompts merely because this session ended. Verify readiness, dependencies, approvals, resources, and milestone. If no checkpoint applies, preserve the prompt and report its status.

E. BOUNDARIES
Research may test the Product proposition and recommend changes, but must not silently rewrite approved Product requirements or product vision. Present material challenges as evidence-backed recommendations for CEO consideration. Do not drift into detailed interface design or implementation planning unless needed for a bounded research question. Do not implement product code, make customer commitments, or incur spending without required approval.

F. BEGIN
Briefly report the repository context reviewed, prior decisions constraining the work, research question and outputs, selected lead executive/supporting branches, and genuine gaps requiring CEO input. Then proceed within the objective and Research-stage purpose.
```

## 02-R2. Research Session Ender Prompt

```text
THIS IS THE END OF THIS AI-PVDLC RESEARCH SESSION.

PROJECT: dataConfig
SESSION NUMBER: [Session number]
LIFECYCLE FOLDER: 02_research
SESSION TOPIC: [Research topic]
RESEARCH AREA / WORKSTREAM: [Research area]
SESSION OBJECTIVE: [Original objective]

Apply Part I of _shared/codex-session-prompts.md, including §10 shared closeout, execution evidence, resource summary and Next Session Handoff.

A. SESSION RECORD
Create a complete Markdown session record in the appropriate Research location, following existing naming conventions. Include metadata, executive summary, objectives and scope, research questions, methodology, findings and supporting evidence, source references/publication and access dates, calculations and assumptions, limitations and contradictory evidence, confidence assessments, decisions with status (approved/proposed/unresolved), Product/Design/Development implications, open questions, risks, dependencies, next steps, future-session context, repository references, and every explicit FEATURE SPEC. Preserve evidence and reasoning; do not present unsupported interpretations as facts.

B. RESEARCH KNOWLEDGE
Update only living Research documents genuinely affected: context, market/industry research, competitor analyses, customer research, market sizing, pricing, SWOT, workstream records, and decision log where an actual decision is approved. Preserve source attribution and history. Do not convert recommendations into approved Product requirements without CEO approval.

C. PROMPT LOG / EXECUTION BATCH
Review every prompt created or changed. Verify executive review of sources and conclusions before releasing a batch. Reconcile any new results into the session record before closing. Preserve IDs, source sessions, owner, complete prompt, dependencies, acceptance criteria, status, version history, and links to research outputs. Distinguish Approved from Ready for Execution.
Determine whether a defined Research workstream milestone was completed. If yes, verify readiness/dependencies/approvals/resources, assemble the controlled batch, obtain executive model/worker configuration, identify CEO approval requirements, and execute only authorized ready work. If no milestone was reached or prompts are not ready, retain accurate statuses; do not force execution. Record evidence, results, failures, and follow-up work for any executed batch.

D. ORGANIZATIONAL REVIEW
Confirm branch deliverables, executive reviews, cross-branch dependencies, evidence quality, and accurate completion statuses. Escalate CEO-authority matters. Do not create recurring CEO reports; reports are on demand, while significant incidents and blockers are escalated immediately.

E. COMMAND CENTER
Inspect command_center/data/project.json against the actual repository. Update the tree and supported connections for session records, Research documents, Prompt Log changes, and documented relationships. Preserve valid connections; do not invent dependencies. Update index.html only if the interface itself requires a change. Markdown remains authoritative.

F. VALIDATE AND SAVE
Validate session completeness, source references, decision status, Prompt Log integrity, dependencies, Markdown/JSON, paths, and links. Apply §10 to verify and report local save, commit and push separately.

G. CLOSEOUT REPORT
Report session path, findings/evidence, documents updated, decisions/status, Prompt Log changes/readiness, execution milestone and actual work performed, open questions/risks/dependencies, Command Center changes, repository save/commit status, and recommended next Research session.
```

---

# Part III — Stage 03: Design

## 03-R1. Design Session Starter Prompt

```text
A NEW AI-PVDLC DESIGN SESSION HAS STARTED.

PROJECT: dataConfig
SESSION NUMBER: [Session number]
LIFECYCLE FOLDER: 03_design
DESIGN AREA: [Design system / Prototypes / User flows / Wireframes]
SESSION TOPIC: [Design topic]
SESSION OBJECTIVE: [What we intend to design or resolve]
EXPECTED OUTPUT: [Expected design artifact or decision]

Apply Part I of _shared/codex-session-prompts.md, including §9 shared startup, before executing the assignment.

STAGE PURPOSE
Design translates approved Product requirements and Research findings into the intended product experience and design language. The four areas are design systems, prototypes, user flows, and wireframes. Produce a coherent, testable representation before technical planning. Design may evaluate theoretical tools and technologies, but does not finalize implementation architecture or begin product development.

A. REPOSITORY REVIEW
Read root README.md, CONTEXT.md, AGENTS.md, 03_design/CONTEXT.md, applicable stage instructions, approved Product requirements and feature specifications, relevant Research findings, applicable Architecting/Product sessions, _shared/decision-log.md, and command_center/data/project.json. Review connected files and existing Design artifacts. Apply reverse-chronological topic precedence and do not duplicate completed work.

B. ORGANIZATIONAL DELEGATION
Use CoS → responsible executive → workers → executive review → CoS consolidation → CEO when required. The CoS routes the objective and coordinates supporting branches. One executive owns the design outcome. Relevant specialists may contribute UX research, technical feasibility, security/privacy, operations, financial, or customer-facing input. Executives select models, reasoning effort, resource tier, and worker configuration from the approved catalog. Workers receive bounded assignments and return deliverables/evidence. Do not delegate indiscriminately. Default to COO for customer experience. Name one owner per artifact. Obtain CTO feasibility input, involve CISO for sensitive workflows or privacy, and assign an independent usability and accessibility review where appropriate.

C. DESIGN PROCESS
Identify user, objective, use case, approved requirements, Research evidence, assumptions, design question, and intended artifact. Explore alternatives where useful. Evaluate usability, consistency, accessibility, clarity, product alignment, states, edge cases, permissions, errors, and recovery paths. Consult technical/security roles when appropriate. Record the selected direction and rationale; identify unresolved decisions rather than inventing them. Maintain traceability to originating requirements and research.

D. DESIGN OUTPUTS
Create or update the assigned artifact. Design systems define visual and interaction standards. Prototypes demonstrate intended experience and test assumptions. User flows show actions, system responses, decisions, exceptions, and outcomes. Wireframes establish information hierarchy, page structure, content placement, and interactions. Do not substitute decorative mockups for complete flows or working prototypes when those are required. Maintain a coherent, professional, product-specific direction.

E. PROMPT LOG / CODEX
Use the established Prompt Log. Check for duplicates; record executable work with unique IDs, source session, owner, dependencies, acceptance criteria, status, and version. Keep Draft, Approved, and Ready for Execution distinct. A design idea is not an approved implementation instruction. Execute only authorized, ready prompts at an established checkpoint; do not automatically execute at session close. CoS coordinates readiness; responsible executives choose models/workers.

F. BOUNDARIES
Do not silently change Product requirements or convert hypotheses into facts. Do not finalize APIs, database schemas, generation-engine architecture, or system implementation details; those belong in Development Planning. Do not implement production product code, incur unapproved spending, or introduce unapproved tools. Escalate material product-direction or customer-commitment changes to the CEO.

G. BEGIN
Briefly confirm Product and Research decisions reviewed, existing design artifacts and gaps, objective and intended output, lead executive/supporting branches, and genuine unresolved questions. Then proceed within scope.
```

## 03-R2. Design Session Ender Prompt

```text
THIS IS THE END OF THIS AI-PVDLC DESIGN SESSION.

PROJECT: dataConfig
SESSION NUMBER: [Session number]
LIFECYCLE FOLDER: 03_design
DESIGN AREA: [Design system / Prototypes / User flows / Wireframes]
SESSION TOPIC: [Design topic]
SESSION OBJECTIVE: [Original objective]

Apply Part I of _shared/codex-session-prompts.md, including §10 shared closeout, execution evidence, resource summary and Next Session Handoff.

A. SESSION RECORD
Create a complete Markdown session record in the appropriate Design location. Include metadata, objective, executive summary, design problem and user context, Product requirements and Research findings used, alternatives and trade-offs, decisions and rationale, artifacts created/changed with paths, interaction states and edge cases, accessibility/usability/privacy/security considerations, technical feasibility and dependencies, decisions classified approved/proposed/unresolved, assumptions/risks/open questions, Development Planning implications, next steps, future-session context, repository references, and every explicit FEATURE SPEC. Explain why the design was chosen, not merely what it looks like.

B. SAVE DESIGN ARTIFACTS
Update only affected design systems, prototypes, user flows, wireframes, specifications, context, and decision log entries. Reference artifacts from the session record. Do not leave important decisions only in an image, prototype, or conversation.

C. DOWNSTREAM HANDOFF
For each handoff, record approved design direction, required user behavior, important states/edge cases, related requirements, dependencies, technical constraints, unresolved questions, and acceptance/validation needs. Do not label incomplete design as implementation-ready. Link the reviewed artifact version, owner, usability and accessibility findings, feasibility assessment and any pending privacy decisions.

D. PROMPT LOG
Review changed prompts; preserve IDs, complete prompt text, source session, owner, dependencies, acceptance criteria, status, and version history. Link prompts to design artifacts. Distinguish Approved from Ready for Execution. Execute only at an established checkpoint and only when authorized and ready.

E. ORGANIZATIONAL REVIEW
Confirm executive/worker reviews, evidence, and handoffs. Identify incomplete assignments, conflicting recommendations, cross-branch dependencies, CEO approvals, and resource/model issues. Reports are on demand; escalate significant issues immediately.

F. COMMAND CENTER
Reconcile command_center/data/project.json with actual repository paths and documented relationships. Connect Design outputs to upstream requirements/Research and downstream planning only where supported. Preserve valid connections; Markdown is authoritative.

G. VALIDATE AND SAVE
Validate session and artifact completeness, traceability, decision status, handoff clarity, Prompt Log integrity, Markdown/JSON, paths, and references. Apply §10 to verify and report local save, commit and push separately.

H. CLOSEOUT REPORT
Report session path, artifacts created/updated, decisions/status, Development Planning handoff readiness, Prompt Log changes/execution status, open questions/dependencies, Command Center changes, repository save/commit status, and recommended next Design session.
```

---

# Part IV — Stage 04: Development Planning

## 04-R1. Development Planning Session Starter Prompt

```text
A NEW AI-PVDLC DEVELOPMENT PLANNING SESSION HAS STARTED.

PROJECT: dataConfig
SESSION NUMBER: [Session number]
LIFECYCLE FOLDER: 04_development_planning
PLANNING AREA: [API Design / Database Design / Generation Engine / System Design / Other]
SESSION TOPIC: [Planning topic]
SESSION OBJECTIVE: [What we intend to specify]
EXPECTED OUTPUT: [Expected technical specification or planning artifact]

Apply Part I of _shared/codex-session-prompts.md, including §9 shared startup, before executing the assignment.

STAGE PURPOSE
Translate approved Product requirements, Research findings, and Design outputs into a technical development scaffold. Define how the product will be built: technical boundaries, component responsibilities, APIs, data models, generation-engine design, system relationships, environments, and implementation sequencing. This is planning/specification only. Product implementation belongs in Stage 05.

A. REPOSITORY REVIEW
Read root README.md, CONTEXT.md, AGENTS.md, 04_development_planning/CONTEXT.md, applicable stage instructions, approved Product requirements and sessions, relevant Research findings and Design artifacts, prior planning specifications, _shared/decision-log.md, and command_center/data/project.json. Review connected files and current architecture. Apply reverse-chronological topic precedence.

B. ORGANIZATIONAL DELEGATION
Use CoS → responsible executive → workers → executive review → CoS consolidation → CEO when required. CTO normally owns technical architecture, system/API/database/generation-engine design, and implementation sequencing. CISO contributes security/privacy/identity/access reviews; CFO cost/resource implications; COO operations/support; CMO customer-facing implications. Functional accountability remains with the relevant executive. The lead executive selects approved models, reasoning effort, resource tier, and worker configuration. The CTO decomposes technical work by interface and dependency, parallelizes independent specifications and assigns an integration owner. Route material infrastructure economics to CFO. Identify independent reviewers for cross-component assumptions and required QA.

C. TECHNICAL PLANNING
For each topic, identify the approved requirement/design decision, scope, assumptions, constraints, non-goals, components, interfaces, inputs/outputs, dependencies, failure states, retries, validation, observability, security/privacy, alternatives, trade-offs, selected direction, unresolved decisions, and implementation/verification implications. Prefer simple, modular, maintainable solutions. Maintain traceability to requirements, feature specifications, design artifacts, and decisions.

D. SPECIFICATION QUALITY
Where relevant, specify component boundaries, API contracts, entities/schemas/relationships/constraints, generation workflow, validation/error handling, authentication/authorization/privacy, storage/history/retention, external dependencies, configuration/environment, logging/monitoring, implementation sequence, and acceptance/verification criteria. Be precise enough to guide Stage 05 without inventing product behavior. Mark unresolved choices explicitly.

E. SECURITY AND AUTHORITY
Include CISO review for security, privacy, identity, sensitive data, or external access. Do not approve exceptions, new spending, or provider commitments on behalf of the CEO. Do not assume proposed integrations or paid services are authorized.

F. PROMPT LOG / CODEX
Use the established Prompt Log. Record executable prompts with IDs, source sessions, owners, dependencies, acceptance criteria, status, and version history. Keep Draft, Approved, and Ready for Execution distinct. Recommendations are not automatically implementation instructions. Execute only authorized, ready work at an established checkpoint. Do not begin Stage 05 implementation to compensate for incomplete planning.

G. BOUNDARIES
Do not silently change Product requirements or Design decisions, implement product features, create infrastructure, incur costs, or label incomplete specifications implementation-ready. Escalate material architecture, security, cost, or scope conflicts.

H. BEGIN
Confirm upstream inputs reviewed, existing technical decisions and constraints, planning objective/output, responsible executive/supporting branches, and genuine unresolved decisions. Then complete the planning work within scope.
```

## 04-R2. Development Planning Session Ender Prompt

```text
THIS IS THE END OF THIS AI-PVDLC DEVELOPMENT PLANNING SESSION.

PROJECT: dataConfig
SESSION NUMBER: [Session number]
LIFECYCLE FOLDER: 04_development_planning
PLANNING AREA: [Planning area]
SESSION TOPIC: [Planning topic]
SESSION OBJECTIVE: [Original objective]

Apply Part I of _shared/codex-session-prompts.md, including §10 shared closeout, execution evidence, resource summary and Next Session Handoff.

A. SESSION RECORD
Create a complete Markdown session record in the appropriate Development Planning location. Include metadata/objective, executive summary, upstream Product/Research/Design inputs, technical problem and scope, alternatives, decisions/rationale, component responsibilities/boundaries, interfaces/contracts/data structures/dependencies, security/privacy/identity/access, failure handling/validation/observability/operations, cost/infrastructure implications, implementation sequence, approved/proposed/unresolved status, risks/assumptions/limitations, Stage 05 implications, acceptance/verification criteria, next steps, future-session context, repository references, and every explicit FEATURE SPEC. Preserve technical detail and explain rejected alternatives.

B. UPDATE TECHNICAL DOCUMENTATION
Update only affected system design, API design, database design, generation-engine specifications, component/interface specifications, infrastructure/environment plans, security/privacy architecture, implementation sequencing, and technical standards. Maintain upstream traceability and historical decision context.

C. STAGE 05 HANDOFF
For each implementation-ready item, identify source requirement/feature spec, approved technical design, related design artifacts, scope/non-goals, components/files expected to change if known, dependencies/sequencing, configuration/environment, acceptance criteria, tests/independent QA, security/privacy requirements, approval boundaries, and blockers. Separate ready work from incomplete planning. The accountable executive verifies readiness after reconciling interface contracts, sequencing and shared dependencies. Record independent findings, CISO review and any required CFO assessment before handoff.

D. PROMPT LOG
Preserve IDs, full prompt text, source session, owner, dependencies, acceptance criteria, status, and version history. Distinguish Approved from Ready for Execution. Link implementation prompts to specifications. Execute only authorized, ready work at an established checkpoint; do not start implementation merely because planning closed.

E. ORGANIZATIONAL REVIEW
Confirm CTO review where applicable, CISO review where required, affected executive reviews, cross-branch resolution, and CEO approvals for reserved matters. Preserve evidence and rationale.

F. COMMAND CENTER
Reconcile command_center/data/project.json with actual repository. Add documented connections from specifications to requirements, Research, Design, and Development only where supported. Preserve valid connections; Markdown remains authoritative.

G. VALIDATE AND SAVE
Validate specification completeness, traceability, decision status, implementation handoff, security/privacy review, Prompt Log, Markdown/JSON, paths, and references. Apply §10 to verify and report local save, commit and push separately.

H. CLOSEOUT REPORT
Report session path, technical artifacts, decisions/status, Development readiness/blockers, Prompt Log changes/execution status, required reviews/approvals, open questions/risks, Command Center changes, repository save/commit status, and recommended next planning session or Stage 05 handoff.
```

---

# Part V — Stage 05: Development

## 05-R1. Development Session Starter Prompt

```text
A NEW AI-PVDLC DEVELOPMENT SESSION HAS STARTED.

PROJECT: dataConfig
SESSION NUMBER: [Session number]
LIFECYCLE FOLDER: 05_development
DEVELOPMENT AREA: [Feature / Component / Integration / Infrastructure / Other]
SESSION TOPIC: [Development topic]
SESSION OBJECTIVE: [What we intend to implement]
IMPLEMENTATION SCOPE: [Approved work items or prompt IDs]
EXPECTED OUTPUT: [Code, integration, migration, configuration, or documentation]

Apply Part I of _shared/codex-session-prompts.md, including §9 shared startup, before executing the assignment.

STAGE PURPOSE
Implement approved technical plans and product specifications in a controlled TEST environment. Work must trace to approved Product requirements, Design outputs, and Development Planning specifications. Completed implementation is handed to Stage 06 Quality for independent verification. This stage does not authorize public release or production deployment.

A. REPOSITORY REVIEW
Before modifying files, read root README.md, CONTEXT.md, AGENTS.md, 05_development/CONTEXT.md, applicable instructions, approved Product requirements/feature specs, relevant Design artifacts, Development Planning specifications, source sessions and decision log, technical/coding/security standards, tool registry, and command_center/data/project.json. Inspect the actual codebase, tests, dependencies, and current implementation state. Apply reverse-chronological topic precedence.

B. IMPLEMENTATION AUTHORIZATION
Confirm the work traces to an approved requirement or authorized change; technical specification exists; scope/exclusions and acceptance criteria are clear; dependencies are satisfied; required security/privacy reviews are complete; environment is appropriate; responsible executive authorized the assignment; and CEO approvals for reserved matters are obtained. If any condition is missing, report the gap and pause affected work. Do not invent requirements.

C. ORGANIZATIONAL EXECUTION
Use CoS → responsible executive → workers → executive review → CoS consolidation → CEO when required. CTO owns engineering implementation. CISO, CFO, COO, and CMO contribute within their functions. Responsible executive selects approved model/provider/version, reasoning effort, resource tier, and worker configuration. Delegate bounded tasks. Use parallel workers only where safely separable; avoid conflicting concurrent edits. Workers self-review and return code, tests, documentation, and evidence. The CTO assigns file and component ownership, orders dependent work and owns integration. Verify merged behavior in TEST. Coordinate separate QA through CISO and preserve assignment evidence.

D. IMPLEMENTATION STANDARDS
Follow approved specifications and repository conventions. Prefer the simplest maintainable implementation. Keep changes in scope. Preserve existing behavior unless approved change requires otherwise. Do not add unapproved dependencies/services/providers/paid tools. Protect secrets and sensitive data. Do not weaken privacy/security controls. Add/update appropriate tests and developer documentation. Record deviations. Never claim tests passed unless actually run and observed. If specifications are incomplete or infeasible, pause and route the issue through executive and CoS; do not silently redefine requirements.

E. TEST AND RELEASE BOUNDARY
All Stage 05 work occurs in controlled TEST. This session does not authorize public release, production deployment, customer-impacting production changes, irreversible production migrations, new paid services, or external commitments. Such actions require the appropriate later lifecycle stage and explicit authority.

F. QUALITY HANDOFF
Development is not final acceptance authority. Prepare Stage 06 Quality handoff with implemented scope, requirements/specifications, changed files, tests/results, limitations/defects, configuration/migrations, security/privacy considerations, reproduction instructions, and evidence. Developers/implementation workers must not approve their own independent QA result.

G. PROMPT LOG
Confirm the exact prompt version has approval evidence and is Ready for Execution at an authorized checkpoint; verify dependencies and acceptance criteria; preserve IDs, versions, owners, and execution history. Approval does not authorize spending or production actions. Record outcomes/evidence. Do not execute unrelated accumulated prompts at session end.

H. BEGIN
Confirm approved scope and source specifications, codebase/environment state, dependencies/approvals, lead executive/worker configuration, acceptance criteria, Quality handoff, and genuine blockers. Implement only authorized scope.
```

## 05-R2. Development Session Ender Prompt

```text
THIS IS THE END OF THIS AI-PVDLC DEVELOPMENT SESSION.

PROJECT: dataConfig
SESSION NUMBER: [Session number]
LIFECYCLE FOLDER: 05_development
DEVELOPMENT AREA: [Development area]
SESSION TOPIC: [Development topic]
SESSION OBJECTIVE: [Original objective]
IMPLEMENTATION SCOPE: [Approved work items or prompt IDs]

Apply Part I of _shared/codex-session-prompts.md, including §10 shared closeout, execution evidence, resource summary and Next Session Handoff.

A. SESSION RECORD
Create a complete Markdown session record in the appropriate Development location. Include metadata/objective, executive summary, approved requirements/specifications, scope/exclusions, organizational assignments and responsible executive, code/components/integrations/migrations/configuration changed, implementation decisions/rationale, tests/commands/observed results, defects/limitations, security/privacy, dependencies/configuration, deviations and status, Prompt IDs/execution records, Quality handoff, open questions/next steps, future-session context, repository references, and every explicit FEATURE SPEC. Be precise about what was implemented. Never claim incomplete work or unrun tests are complete.

B. SAVE IMPLEMENTATION KNOWLEDGE
Update affected code, tests, configuration, and developer documentation. Keep changes in authorized scope. Ensure tests/docs are included, secrets/sensitive data are excluded, dependencies/environment are documented, deviations recorded, and no production release/deployment is implied. Preserve traceability to approved specifications.

C. QUALITY HANDOFF
Prepare a formal Stage 06 Quality handoff: requirements/acceptance criteria, implemented components/files, test coverage/results, known defects/limitations, setup/reproduction, configuration/migrations, security/privacy review needs, and evidence/logs. Separate incomplete implementation from QA-ready work. Code completion does not equal independent QA acceptance. Identify the assigned independent reviewer or mark assignment pending. Record observed integration test commands, environment and results separately from independent QA findings. Withhold final acceptance until required checks pass.

D. PROMPT LOG
Update each executed prompt with ID/version, source session, responsible executive, model/provider/version and reasoning effort where available, worker configuration, scope, result/status, changed files/artifacts, tests/evidence, failures/blockers, and follow-up. Do not mark Completed if acceptance criteria remain unmet. Preserve history.

E. ORGANIZATIONAL REVIEW
Confirm worker self-review, executive review, required supporting reviews, CoS review, cross-branch dependencies, CEO approvals, and independent QA separation. Escalate significant defects, incidents, delays, resource constraints, and authority conflicts. CEO reports are on demand; significant issues are escalated immediately.

F. COMMAND CENTER
Reconcile command_center/data/project.json with repository. Update session records, implementation documentation, source-to-implementation connections, and documented Quality handoffs. Preserve valid connections; do not invent dependencies. Markdown remains authoritative.

G. VALIDATE AND SAVE
Validate session record, code/docs, test evidence, specification traceability, Prompt Log, Quality handoff, security/privacy, Markdown/JSON, paths, and references. Apply §10 to verify and report local save, commit and push separately.

H. CLOSEOUT REPORT
Report session path, implementation and files changed, tests actually run/results, incomplete/blocked work, Prompt Log updates/status, Quality handoff readiness, reviews/approvals, open issues/dependencies, Command Center changes, repository save/commit status, and recommended next session or Quality handoff.
```

---

# Part VI — Stage Mapping and Boundaries

| Stage | Session prompts | Responsibility |
|---|---|---|
| 00 — Architecting | Existing README prompts | Establish vision and architecture direction |
| 01 — Product | Existing README prompts | Define product and organizational requirements |
| 02 — Research | 02-R1 / 02-R2 | Establish evidence and market/business findings |
| 03 — Design | 03-R1 / 03-R2 | Define intended product experience |
| 04 — Development Planning | 04-R1 / 04-R2 | Produce implementation-ready technical specifications |
| 05 — Development | 05-R1 / 05-R2 | Implement approved specifications in TEST |

Operating boundaries:
- The existing README prompts remain the standard for Stages 00 and 01.
- The organizational hierarchy applies throughout the project. The R1/R2 procedures in this file cover Stages 02–05.
- Prompt Log/Codex execution governance begins in Stage 02 — Research.
- Controlled execution batches occur at defined workstream milestones, not automatically at every session close.
- The CoS coordinates; executives retain functional accountability and choose task-level model configurations.
- CEO authority, resource limits, and escalation boundaries remain in force.
- The task registry and detailed performance framework remain proposed unless separately approved.
- Stage 04 is planning, not implementation.
- Stage 05 is implementation in TEST, not public release.
- Stage 06 Quality remains independent verification.

## Repository integration checklist

- Preserve the existing README starter and ender prompt bodies.
- Keep their scope limited to Stages 00–01.
- Reference this file from the root README.
- Keep the Command Center map aligned with actual repository paths and documented connections.
- Validate Markdown, JSON, paths, and links after changes.
