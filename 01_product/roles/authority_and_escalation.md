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
