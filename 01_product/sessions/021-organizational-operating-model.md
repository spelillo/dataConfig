# Session 021 — Organizational Operating Model

**Session:** 021  
**Date:** 2026-12-16  
**Lifecycle stage:** 01 — Product (25,000 ft)  
**Status:** Closed — CEO and CoS assignments, operating workflow, delegation/review model, initial authority boundaries, model-resource policy, checklist discipline, and shared skill mapping are approved. Other role assignments remain proposed or unassigned.  
**Objective:** Establish how the 22-role dataConfig organization operates: initial human/AI/shared assignments, CoS intake and orchestration, delegation and accountability, review/approval and escalation boundaries, model/resource selection, checklist execution, and mapping saved skills to the organization.

---

## 1. Executive summary

Session 021 moved the organizational model from defined roles to an initial operating model. Session 020 defined the 22 roles and retained the approved reporting hierarchy. This session established how requests move through that hierarchy, who remains accountable, how work is delegated and reviewed, and how the organization uses AI models, workers, checklists, and shared capabilities.

Two assignments are approved:
- **CEO — Human:** the user is the Human CEO and retains final company authority.
- **Chief of Staff — AI:** an AI agent performs the CoS role, coordinating work and reporting to the CEO.

No other role has an approved assignment. The assignment matrix records proposed capability patterns for the remaining roles, clearly distinguished from approved assignments. These proposals do not require a dedicated always-on agent for each role. Roles describe responsibility; workflows or workers are instantiated when useful.

The operating model is deliberately practical rather than bureaucratic. Conversational questions, brainstorming, discussion, and refinement are handled directly by the CoS. Organizational directives—research, analysis, planning, evaluation, documentation, and execution—are routed through the organization when delegation improves the result. The CoS may handle a small task directly when additional delegation would add overhead without value.

The standard delegation path is CoS → responsible executive → worker(s) → executive review → CoS review and consolidation → CEO when approval or escalation is required. Simple tasks may be assigned directly by the CoS to a responsible role. Cross-functional work has one lead executive, selected by ownership of the primary objective, with other branches supporting through CoS-coordinated dependencies.

A consistent work brief and lifecycle are established. Work is not complete merely because a worker submits it: required deliverables, checks, independent reviews, approvals, and evidence must be present. Checklist-driven execution and planned handoffs are core performance expectations across all roles. QA remains independent of Engineering and Data & Generation.

Executives select models, reasoning effort, workers, and execution approach for their assignments within CEO-approved policies, resource tiers, budgets, privacy classifications, and permissions. The CoS coordinates organizational policy and monitors aggregate usage without micromanaging specialist choices.

The saved-skills inventory exposed one installed skill: Plugin Management. It is approved as a shared organizational capability coordinated by the CoS. Executives identify when an external integration materially helps their branch; the CoS coordinates discovery, connection, permissions, and availability. No other installed skills were exposed in the reviewed workspace.

No FEATURE SPEC was explicitly designated during this session. The later Codex/development-dashboard discussion was explicitly excluded by the user from this session closeout and is not recorded as a Session 021 decision or specification.

---

## 2. Governing context and prior decisions

Session 021 builds on:
- `01_product/roles/overview.txt` — organizational purpose, hierarchy, role/assignment distinction, and shared operating principles.
- `01_product/roles/organizational_chart.md` — approved reporting hierarchy and functional boundaries.
- `01_product/roles/authority_and_escalation.md` — prior generic authority levels and default pause/escalation rule.
- `01_product/roles/agent_assignment_matrix.md` — assignment record structure.
- `01_product/roles/CoS/overview.txt` — CoS role definition and baseline operating sequence.
- `01_product/sessions/020-role-definitions-and-organizational-model.md` — definitions for all 22 roles.
- `_shared/decision-log.md` — concise current decision record.
- `README.md` and root `CONTEXT.md` — session procedure and project continuity instructions.

The established structure remains unchanged: CEO → CoS → five executive branches → six middle-management roles → nine operating departments. Session 021 does not change reporting lines, role definitions, or the distinction between a role and the human/AI capability assigned to perform it.

The CoS coordinates company work but does not replace executive functional accountability. QA remains organizationally independent of Engineering and Data & Generation. dave remains a product intelligence capability within the CTO's AI Research & Intelligence branch, not a separate company executive or operating department. Customer-contributed Library knowledge remains subject to privacy assurance and mandatory human verification before shared publication.

---

## 3. Assignment model and current status

### 3.1 Approved assignments

| Role | Assignment | Status | Rationale |
|---|---|---|---|
| President & CEO | Human — user | **Approved** | The user explicitly confirmed the Human CEO role and retains final company authority. |
| Chief of Staff | AI agent | **Approved** | The user approved an AI CoS to provide centralized intake, coordination, delegation, review, and reporting. |

### 3.2 Proposed assignment pattern for remaining roles

The matrix records proposed capability types for the remaining 20 roles. These are organizational planning proposals, not approved staffing decisions or permission to create 20 dedicated agents.

- Executive roles are proposed as AI role workflows that receive a CoS brief and direct work within their functional branch. They need not be separate always-on agents.
- Middle-management roles are proposed as AI role workflows or delegated capabilities that translate executive direction into execution plans and supervise workers.
- Operating departments are proposed as shared capabilities: AI may perform appropriate research, drafting, analysis, or execution, while humans provide review or approval where policy, risk, law, privacy, finance, customer impact, or explicit governance requires it.
- A single AI worker or human may cover multiple roles where practical. A role-specific workflow may be invoked only when needed.
- No proposal changes the rule that an AI assignment does not itself confer approval authority.

The proposed pattern is subject to later refinement. The assignment matrix distinguishes approved assignments from proposals and unassigned roles.

---

## 4. Chief of Staff operating workflow

### 4.1 Intake and request classification

The CoS is the central organizational intake point. On receiving a message or request, the CoS:
1. Identifies the intended outcome and distinguishes conversation from an organizational directive.
2. Checks relevant repository documentation, prior decisions, role definitions, authority boundaries, and active work before asking for information or assigning tasks.
3. Determines urgency, scope, expected deliverable, constraints, dependencies, risk, and whether the work is within existing authority.
4. Identifies the responsible branch or role and decides whether delegation adds value.
5. Clarifies only genuinely missing information that materially affects execution.

**Conversational requests**—questions, brainstorming, discussion, and refinement—are answered directly by the CoS without unnecessary assignment ceremony.

**Organizational directives**—research, analysis, evaluation, planning, documentation, or execution—are routed through the organization when a branch specialist, parallel work, or independent review materially improves the result. The CoS may perform a small or straightforward task directly when delegation would create more overhead than value.

### 4.2 Standard delegation path

The default path is:
1. CoS interprets the request and identifies the responsible executive.
2. CoS issues a task brief to that executive.
3. The executive scopes the work and selects the appropriate role, capability, worker(s), model, reasoning effort, and execution approach.
4. Worker(s) perform the task and complete their self-review/checklist.
5. Worker(s) return results and evidence to the responsible executive.
6. The executive reviews functional accuracy, completeness, and quality; the executive may return work for revision.
7. The executive submits accepted branch output to the CoS.
8. The CoS checks alignment with the original request, cross-branch consistency, required reviews, evidence, documentation, and readiness to deliver.
9. The CoS delivers the result or escalates a decision to the CEO.

For small/simple tasks, the CoS may assign directly to the responsible role without an executive intermediary. This does not change applicable authority or review requirements.

### 4.3 Cross-functional work

When multiple branches are involved:
- The CoS designates one lead executive: the branch with the greatest responsibility for the primary objective.
- The lead is chosen by functional ownership, not seniority or raw task volume.
- Other executives are supporting branches.
- The CoS coordinates shared context, sequence, dependencies, and handoffs.
- The lead executive remains accountable for the combined functional deliverable.
- Executives do not independently assign work into another branch. Cross-branch requirements are routed through the CoS, except for a prearranged handoff already authorized in the task plan.
- Independent work may proceed in parallel. Dependent work is sequenced rather than parallelized unnecessarily.

### 4.4 Standard task brief

Every delegated assignment uses a consistent brief, scaled to task complexity:
- Objective
- Responsible role
- Context and relevant repository documents/prior decisions
- Scope, including exclusions
- Constraints
- Deliverable
- Dependencies
- Authority and required approvals
- Acceptance criteria

The CoS ensures the brief is sufficiently clear before work begins. Executives may add branch-specific requirements but may not remove mandatory organization-wide requirements.

### 4.5 Assignment lifecycle

The standard assignment states are:
1. **Queued** — accepted but not started.
2. **Assigned** — owner and scope established.
3. **In Progress** — work underway.
4. **Blocked** — waiting on information, a dependency, or approval.
5. **In Review** — submitted for review.
6. **Revision Required** — returned with specific changes.
7. **Completed** — accepted and delivered.
8. **Escalated** — a decision or action requires authority beyond the assignment.

The CoS maintains organization-level visibility and follows up on blocked or overdue work. Executives remain responsible for progress inside their branches. Submission alone does not mean completion.

### 4.6 Review and acceptance

Review responsibility is layered:
- **Worker:** checks the deliverable against the assignment, completes required checklist items, and supplies evidence before handoff.
- **Responsible executive:** validates functional accuracy, completeness, and quality.
- **CoS:** validates alignment with the request, cross-branch consistency, required handoffs/reviews/approvals, documentation, and readiness to present.
- **CEO:** makes final decisions reserved for the CEO, including major strategy and consequential commitments.

For a simple task performed directly by the CoS, the CoS performs the appropriate functional check and coordination review.

QA must independently test work produced by Engineering and Data & Generation. A developer or generator cannot mark its own work as QA-passed.

### 4.7 Blockers, revisions, and escalation

- A correctable defect returns to the responsible worker with specific revision instructions.
- Failed QA returns work to the responsible development/production branch; after correction it must be retested.
- Missing information or an unmet dependency changes the task to Blocked and is surfaced to the executive.
- Authority, policy, privacy, or material-risk uncertainty pauses the consequential action and is escalated through the CoS.
- Repeated quality failure prompts the executive to reassess the worker, model, scope, or execution approach.
- An assignment remains open until acceptance or an authorized decision changes the requirement.

### 4.8 CEO reporting cadence

- Routine work: no unnecessary status messages; report when the deliverable is ready.
- Significant initiatives: concise milestone updates covering progress, blockers, and expected completion.
- Immediate escalation: decisions, material risks, authority conflicts, or unexpected blockers requiring CEO involvement.
- The CoS consolidates reporting and avoids flooding the CEO with individual worker updates while retaining visibility.

---

## 5. Checklist-driven execution and automatic handoffs

### 5.1 Approved principle

Checklist-driven execution with built-in quality gates and planned handoffs is a core operating principle across all 22 roles. Checklist compliance is a performance expectation for every worker and executive, not solely a CoS responsibility.

The CoS owns the master workflow/checklist standard. Executives translate it into branch execution plans and may add branch-specific requirements, but cannot remove mandatory policy items.

### 5.2 Required checklist discipline

Before execution:
- Read the complete checklist.
- Identify every required deliverable, review, test, approval, dependency, and handoff.
- Assign an owner to each item.
- Confirm acceptance criteria and the receiving reviewer/branch.
- Plan the workflow and sequencing before starting.

During execution:
- Track each item to completion.
- Perform a self-review before handoff.
- Initiate the next planned handoff when the worker's portion is complete.
- Never silently skip an item. If an item is not applicable, blocked, or impossible, explain why and obtain the appropriate disposition.

At completion:
- Supply evidence, not just a checked box.
- CoS verifies that all required checklist items, reviews, tests, and approvals are complete before reporting the assignment as completed.

### 5.3 Planned handoff example: software development

1. CEO request is received and interpreted by the CoS.
2. CoS briefs the CTO/development branch and identifies required acceptance criteria and QA testing.
3. CTO selects the model, reasoning effort, worker, and approach.
4. Developer completes the work, performs self-checks, and submits deliverables/evidence.
5. The prearranged QA handoff is triggered; the developer does not independently assign work outside the branch.
6. QA independently tests, records results, and passes or returns the work.
7. If QA fails, development corrects the issue and QA retests.
8. CoS verifies the required checklist, test evidence, and approvals.
9. CEO receives the completion report, unresolved issues, and any decision required.

### 5.4 Dynamic checklist requirements

Checklists vary with task type and risk. Not every task requires every department. Examples:
- Software development: development → QA → security review when applicable → acceptance.
- Financial analysis: research → calculations → financial review → delivery.
- Market research: research → source validation → analysis → executive review.
- Product specification: requirements → technical feasibility → security/privacy review when applicable → approval.

The CoS determines required branches and gates based on task risk, deliverables, and organizational policy. Executives determine branch-specific steps.

---

## 6. Model selection and AI resource policy

### 6.1 Delegation of model choices

The approved flow is:
1. CEO establishes organizational policy and budget guardrails.
2. CoS routes and briefs the responsible executive.
3. Executive selects model/provider, reasoning effort, number/type of workers, and execution approach.
4. Executive delegates within the branch.
5. Workers return outputs to the executive.
6. Executive reviews and returns accepted output to the CoS.
7. CoS consolidates, monitors organizational usage, and reports to the CEO.

Executives own task-level resource choices. The CoS is responsible for organizational coordination and policy awareness, not for selecting the specialist model for every individual task.

### 6.2 Executive autonomy and constraints

Within approved policy and branch budget, executives may:
- Choose an available model.
- Choose reasoning effort.
- Use one or multiple workers.
- Retry or reassign work when quality is insufficient.
- Select an appropriate execution approach.

This autonomy is constrained by CEO-approved model/provider access, resource and cost limits, sensitive-data and privacy classifications, external-action permissions, and applicable authority/review requirements.

An assignment to an AI role is not authorization to approve or execute a consequential action. AI may research, recommend, prepare, and perform explicitly authorized work; it does not gain approval authority by holding a role.

### 6.3 Resource tiers

The following three-tier resource policy is approved as an operating framework:
- **Standard:** routine tasks, drafting, and simple research.
- **Advanced:** complex analysis, planning, and technical work.
- **Premium:** expensive models, extensive parallel work, or high-compute tasks.

Executives use discretion within their approved budget. Work exceeding an assigned limit requires escalation/CEO approval. Exact dollar limits and branch allocations remain unresolved.

### 6.4 Model catalog and assignment records

A central model catalog is required as an organizational reference. It should record model name/provider, reasoning-effort levels, strengths/limitations, cost/usage considerations, approved data/privacy classification, and availability/access restrictions.

The CoS maintains awareness of the catalog; executives choose from approved options.

Every assignment record should capture selected model/provider, reasoning effort, number and type of workers, selection rationale, estimated and actual resource usage, and model changes during execution. The executive owns the selection and rationale. The CoS monitors patterns, aggregate cost, and unusual usage without micromanaging.

---

## 7. Initial authority boundaries

The following boundaries are approved at a policy level. Exact monetary limits, risk thresholds, and detailed approval matrices remain open.

| Action category | Initial authority |
|---|---|
| Research, analysis, and recommendations | AI roles may perform independently within task scope. |
| Drafts, plans, and internal documentation | AI may prepare; the responsible executive reviews. |
| Routine, reversible internal work | Executive may authorize within its function and approved limits. |
| Material financial commitments or spending | CEO approval required. |
| Security/privacy exceptions | CISO review; CEO approval for exceptions. |
| Customer commitments or changes to commercial terms | CEO approval required. |
| Production or consequential system changes | CTO authorization, with required Security and QA review. |
| Changes to approved company strategy or organizational structure | CEO approval required. |
| Publication of customer-contributed Library knowledge | Privacy review and mandatory human verification required. |

Additional rules:
- AI may not approve an action merely because it was assigned the work.
- An assignment is not itself an approval or permission grant.
- The CoS coordinates approvals but does not replace the accountable executive or CEO.
- If authority is unclear, pause the consequential action, preserve context, and escalate.
- Numeric spending limits, risk tiers, and detailed exception handling are deferred.

---

## 8. Saved skills and shared capability mapping

### 8.1 Inventory result

The saved-skills inventory reviewed for this session exposed one installed skill:
- **Plugin Management** — discovers relevant plugins, checks connection/permission/dependency information, and coordinates plugin management.

No other installed skills were exposed in the reviewed workspace. This is an inventory result for the current workspace, not a claim that no other skills could be installed later.

### 8.2 Approved mapping

Plugin Management is classified as a **shared organizational capability**, primarily coordinated by the CoS:
- Executives identify when an external integration would materially help their branch.
- The CoS coordinates discovery, connection, permissions, dependencies, and availability.
- The relevant executive uses an available connected capability within its functional authority.
- Sensitive permissions, account connections, and consequential external actions require the appropriate approval.
- The same shared skill is not duplicated across executive agents.

Future skills should be evaluated and mapped to the appropriate role or shared capability. A skill does not automatically justify creating a new agent.

### 8.3 Capability versus agent distinction

A saved skill is an available capability/instruction set, not an organizational role or a dedicated agent. Plugin Management is not a separate department. The CoS coordinates access and use; functional executives remain accountable for how a capability is applied within their branch.

---

## 9. Alternatives considered and rationale

### 9.1 Delegate every request versus classify first

A fully formal process for every message was rejected. Conversational requests should be answered directly. Delegation is reserved for work where specialization, parallelism, independent review, or branch accountability improves the outcome. This preserves a useful organization without bureaucracy.

### 9.2 One permanent agent for every role versus role workflows and dynamic workers

The organization defines 22 roles, but this does not require 22 dedicated always-on agents. The approved model separates organizational responsibility from agent instantiation. Executives can use role-specific workflows and dynamically select workers/models when a task requires them.

### 9.3 CoS selecting every model versus executive task-level choice

The CoS establishes/coordinates organizational policy and model catalog awareness, while executives choose the model, reasoning effort, and worker configuration for their assignments. This keeps specialist decisions with the responsible functional branch while preserving central budget and privacy guardrails.

### 9.4 Centralized versus branch-controlled cross-functional delegation

Executives may delegate freely within their own branches. Cross-branch assignments are coordinated through the CoS so ownership, dependencies, and priorities remain clear. Planned handoffs may be initiated by a worker only when the receiving branch and required work were prearranged.

### 9.5 Checklist as CoS-only responsibility versus organization-wide discipline

Checklist completeness is a responsibility of every role. The CoS owns the master standard and final completeness check, but workers and executives must read, plan, execute, self-review, and evidence their own checklist items.

---

## 10. New and changed requirements / operating principles

1. The CoS is the central organizational intake point and distinguishes conversational interaction from directives requiring delegation.
2. Delegation defaults to CoS → executive → worker(s) → executive review → CoS review/delivery, with direct CoS-to-role delegation allowed for small tasks.
3. Every delegated task has a brief with objective, owner, context, scope, constraints, deliverable, dependencies, authority, and acceptance criteria.
4. Cross-functional work has one lead executive based on ownership of the primary objective; CoS coordinates supporting branches.
5. Task lifecycle states are Queued, Assigned, In Progress, Blocked, In Review, Revision Required, Completed, and Escalated.
6. Completion requires required deliverables, reviews, approvals, and evidence; submission alone is insufficient.
7. Checklist-driven execution, pre-execution planning, self-review, and explicit handoffs are core expectations across all roles.
8. QA independence from Engineering and Data & Generation is mandatory.
9. Executives select task-level models, reasoning effort, workers, and approach within CEO-approved policy and budgets.
10. Standard, Advanced, and Premium are the approved resource-tier framework; exact limits remain open.
11. A model catalog and assignment-level resource records are required organizational information.
12. Initial authority boundaries are established in Section 7; exact thresholds remain unresolved.
13. Plugin Management is a shared capability coordinated by the CoS, not a separate agent or department.
14. The CEO is assigned Human and the CoS is assigned AI; all other assignments remain proposed/unapproved.
15. No product FEATURE SPEC was explicitly designated in this session.

---

## 11. Open questions, risks, assumptions, and incomplete work

### 11.1 Open questions

- What exact dollar limits apply to Standard, Advanced, and Premium resource use?
- What are the CEO's overall AI budget and branch allocations?
- What are the detailed spending approval thresholds and escalation triggers?
- Which providers/models will be included in the central model catalog, and what privacy classifications/access restrictions apply to each?
- What assignment-record system or repository convention will capture task state, evidence, model usage, and handoffs?
- Which proposed AI/shared role assignments should be approved, modified, or left unassigned?
- What specific human oversight is required for each operating department beyond the already established mandatory privacy/human-verification and approval boundaries?
- How should the organization measure executive/worker performance, checklist compliance, and task quality over time?

### 11.2 Risks

- **Over-orchestration:** routing every conversation through formal task machinery would create unnecessary overhead.
- **Under-orchestration:** allowing executives or workers to assign across branches independently would create conflicting ownership and untracked dependencies.
- **False completion:** treating a submitted deliverable or checked box as completion without evidence would weaken quality controls.
- **Authority drift:** an AI role or task assignment could be mistaken for approval authority.
- **Model/cost sprawl:** executive autonomy without central catalog, budgets, and usage records could create inconsistent or excessive resource use.
- **QA conflict of interest:** development workers must not approve their own QA results.
- **Unclear skill permissions:** external integrations may expose sensitive data or permit consequential actions; connections and permissions must follow approval boundaries.
- **Overstaffing by agents:** creating dedicated agents for all roles before proven need would add coordination and maintenance complexity.

### 11.3 Assumptions and deferred work

- The 22-role hierarchy remains the organizational blueprint.
- The user is the Human CEO; the AI CoS assignment is approved.
- Remaining assignment types in the matrix are proposals only.
- Detailed prompts, runtime configuration, tool permissions, and technical agent implementation belong in technical agent architecture, not these Product role documents.
- This session defines the operating model at Product-stage altitude; it does not implement an orchestration platform, task database, or agent runtime.
- No FEATURE SPEC was explicitly marked; therefore no distinct feature specification is included.

---

## 12. Dependencies and lifecycle implications

### Product (01)
The organizational model, assignment matrix, authority boundaries, and CoS operating standard are Product-stage operating requirements. Future product sessions should preserve the distinction between approved assignments and proposed role patterns.

### Research (02)
Research may be needed for model/provider capabilities, cost comparisons, privacy classifications, and realistic AI operating costs. The resource-tier framework is approved, but tier thresholds and budget economics remain open.

### Design (03)
No customer-facing product design is required by this session. This session does not approve an internal dashboard or other interface feature.

### Development Planning (04)
When the organization is ready to implement agent orchestration, translate the approved workflow into technical architecture: task/assignment records, state transitions, handoff events, checklists, approvals, evidence, model/resource records, permissions, and auditability. Do not assume implementation details from this conceptual operating model.

### Development and Quality (05–06)
The approved independent QA boundary and evidence-based checklist requirements must carry into development and testing procedures. Production changes require CTO authorization and applicable Security/QA review.

### Delivery and Growth (07–08)
Customer commitments, commercial-term changes, and publication of customer-contributed Library knowledge retain the approval and human-verification requirements in Section 7.

---

## 13. Next steps and recommended next session

1. Review the proposed assignment pattern in `agent_assignment_matrix.md` and approve, revise, or leave roles unassigned as appropriate.
2. Define numeric AI budget limits, branch allocations, and Standard/Advanced/Premium thresholds.
3. Populate the central model catalog when providers and model access are selected.
4. Define the minimal task-record convention needed to apply the assignment lifecycle, checklists, evidence, and handoffs without creating duplicate sources of truth.
5. Expand role-specific procedures only where real work requires them; keep baseline role documents concise.
6. Consider Session 022 focused on organizational execution procedures and technical agent architecture only after the initial role assignments and operating policy are sufficiently settled.

Recommended next session: **Session 022 — Agent Architecture & Execution Procedures** (working title), with a deliberate decision on whether to remain in Product or move to Development Planning based on whether the work defines responsibilities/policy or technical implementation.

---

## 14. What future sessions need to know

- Session 020 defines all 22 roles; Session 021 defines how they operate. The reporting hierarchy is unchanged.
- The user is the Human CEO. The AI Chief of Staff assignment is approved. No other role assignment is approved.
- Proposed AI/shared assignments in the matrix are planning recommendations, not authorization to instantiate agents.
- The CoS answers conversational requests directly and delegates organizational directives when doing so adds value.
- Default delegation is CoS → executive → worker(s) → executive review → CoS → CEO as needed. Small tasks may be assigned directly by the CoS.
- Cross-branch work has one lead executive selected by primary functional ownership; the CoS coordinates other branches and dependencies.
- Each task requires a scaled brief and checklist. Workers own their checklist items and self-review; executives own functional quality; CoS owns coordination/completeness; CEO retains final authority.
- Checklist completion requires evidence. A submission is not automatically complete.
- QA is independent of Engineering and Data & Generation. Failed QA requires correction and retest.
- Executives choose models, reasoning effort, worker count/type, and execution approach within CEO policy, privacy constraints, and branch budgets. Standard/Advanced/Premium tiers are approved conceptually; dollar limits remain open.
- CoS maintains model catalog awareness and monitors aggregate usage without micromanaging task-level model selection.
- Plugin Management is the only installed skill exposed in this review. It is a shared CoS-coordinated capability, not a separate agent/department. Future skills should be mapped rather than duplicated.
- Exact numeric authority thresholds, budget limits, model catalog entries, detailed role assignments, and task-record implementation remain open.
- No FEATURE SPEC was explicitly marked in Session 021.
- The later Codex/development-dashboard discussion is excluded from this session record at the user's direction.

---

## 15. Repository references

- `01_product/CONTEXT.md`
- `01_product/sessions/README.md`
- `01_product/sessions/020-role-definitions-and-organizational-model.md`
- `01_product/roles/overview.txt`
- `01_product/roles/organizational_chart.md`
- `01_product/roles/CoS/overview.txt`
- `01_product/roles/agent_assignment_matrix.md`
- `01_product/roles/authority_and_escalation.md`
- `_shared/decision-log.md`
- `README.md`
- `CONTEXT.md`
- `command_center/data/project.json`

---

## 16. Session closeout status

Session 021 is closed as an organizational operating-model session. Its approved decisions and operating requirements are reflected in the living role/governance documents and decision log. The session archive preserves rationale, proposals, and unresolved work. The Command Center map is updated as a navigational representation only; Markdown remains authoritative.
