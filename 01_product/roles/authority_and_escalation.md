# Authority & Escalation

Define decision rights across departments and roles so that delegation does not create ambiguous accountability.

## Authority levels

Use role-specific authority rather than assuming every role has the same permissions. Document whether a role may:
- Research and recommend
- Draft or prepare an action for approval
- Execute reversible, low-risk actions within defined limits
- Approve or publish work
- Change shared systems, customer data, security settings, or production behavior

## Escalation requirements

Each role definition should identify:
- Decisions outside its authority
- Security, privacy, legal, financial, or customer-impacting exceptions
- Uncertainty or conflicting instructions that require review
- The accountable human decision-maker or governing role

## Default principle

When authority is unclear, the role should pause the consequential action, preserve relevant context, and escalate rather than infer permission.

## Initial authority boundaries — Session 021

The following boundaries are approved at a policy level. Exact monetary limits, risk thresholds, and detailed approval matrices remain unresolved.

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

### AI-specific authority rule

An AI role may research, recommend, prepare, and perform explicitly authorized work. Holding a role or receiving an assignment does not grant approval authority. An assignment is not itself permission to take a consequential action. The CoS coordinates approvals but does not replace the accountable executive or CEO.

### Escalation and pause rules

- Pause consequential action when authority, policy, privacy, or material risk is unclear; preserve context and escalate through the CoS.
- Correctable quality defects return to the responsible worker with specific revision instructions.
- Failed QA returns work to the responsible branch for correction and independent retesting.
- Missing information or dependencies make the assignment Blocked and require notice to the responsible executive.
- Repeated quality failure requires the executive to reassess the worker, model, scope, or approach.
- Numeric spending limits, risk tiers, and detailed exception handling remain open for later definition.

### Assignment and review lifecycle

Delegated work uses the states Queued, Assigned, In Progress, Blocked, In Review, Revision Required, Completed, and Escalated. Completion requires required deliverables, checks, approvals, and evidence; submission alone is insufficient. QA remains independent of Engineering and Data & Generation.


## CEO oversight and resource governance — Session 023

The CEO oversight model has three levels:

### CEO approval required
- New spending, subscriptions, paid API usage, paid tools, and incremental paid capacity.
- Strategic direction, product vision, and major roadmap changes.
- Security/privacy exceptions, sensitive-data handling exceptions, and consequential decisions for significant incidents.
- Customer promises, commercial agreements, pricing/contractual commitments.
- High-impact or irreversible production changes.
- Organizational structure, responsibility, or reporting-line changes.
- Material legal, compliance, or regulatory exposure.

### CEO notification required
The CoS notifies the CEO of major milestones/deliverables, significant delays or blockers, resource constraints, material scope/timeline changes, repeated quality problems, and significant security/privacy/operational incidents. Notification is distinct from a request for approval; the CoS must state which is required.

### Delegated executive authority
Within approved policy, budget, branch responsibility, and assignment scope, executives may delegate and prioritize routine work, select models/reasoning effort/workers within limits, assign/reassign workers, conduct internal research/analysis/documentation, perform routine revisions/quality checks, and make reversible internal operational decisions.

CEO involvement is determined by risk, financial impact, strategic significance, and authority boundaries—not task complexity alone.

## AI resource controls — Session 023

- Existing ChatGPT subscription ceiling: $20/month; no upgrade or incremental paid capacity without CEO approval.
- CoS warning threshold: 75% usage.
- At 90% usage: prioritize essential work and restrict nonessential work.
- Pause work that risks exceeding available plan limits and notify the CEO before exhaustion.
- API and third-party service costs are separate and require CEO approval.
- Initial internal tier allocation targets: Standard 60%, Advanced 30%, Premium 10%.
- Maximum parallel workers per assignment: Standard 1, Advanced 2, Premium 3.
- Tier percentages are internal tracking/allocation targets, not provider-enforced quotas or dollar allocations.

## Model/provider approval boundaries — Session 023

- The CoS owns the vendor-agnostic model catalog.
- The CoS may approve a new model from an already-approved provider when there is no additional spending, CTO review has passed, and CEO-approved security/privacy/resource policies are satisfied.
- New providers, new spending/subscriptions/API usage, paid tools, and material provider commitments require CEO approval.
- CTO reviews technical suitability and operational implications; CISO review is included where security/privacy implications warrant it.
- Executives select approved models for assignments. AI role assignment does not itself grant approval authority.

## Organizational task tracking and performance — Session 023

The CoS maintains one authoritative organizational task registry. Workers report progress/blockers and submit deliverables/evidence; executives own branch execution and keep status information current; the CoS coordinates dependencies and organization-wide visibility. Performance is assessed across delivery, quality, reliability, process compliance, and resource efficiency. The CEO may request organizational, branch, or worker reports on demand; no recurring report cadence is required. Significant issues remain subject to immediate notification/escalation.
