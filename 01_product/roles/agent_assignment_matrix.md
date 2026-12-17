# Agent Assignment Matrix

Track which organizational roles are performed or supported by humans, AI agents, or shared capabilities. This matrix connects the organizational model to agent implementation without making this folder the technical source of truth for agent configuration.

**Status distinction:** Approved means the user explicitly confirmed the assignment. Proposed means a recommended capability pattern only; it is not an approved staffing decision, agent deployment, or permission grant. TBD means no specific assignment has been selected.

| Department | Role | Assignment type | Assigned person / agent | Authority level | Human oversight | Status |
|---|---|---|---|---|---|---|
| Executive leadership | President & Chief Executive Officer | Human | User / Human CEO | Final company authority | Not applicable | **Approved** |
| Executive leadership | Chief of Staff | AI | AI CoS workflow/agent | Coordination and delegated authority; no automatic functional approval authority | Reports to Human CEO; escalates consequential decisions | **Approved** |
| Executive leadership | Chief Financial Officer | AI | AI CFO role workflow/capability; no dedicated always-on agent assumed | Functional finance recommendations and delegated work within approved policy | CEO approval for material financial commitments and new spending | **Approved (Session 023)** |
| Executive leadership | Chief Security Officer (CISO) | AI | AI CISO role workflow/capability; no dedicated always-on agent assumed | Security/privacy review within approved policy | CEO approval for security/privacy exceptions; human verification where required | **Approved (Session 023)** |
| Executive leadership | Chief Technology Officer | AI | AI CTO role workflow/capability; no dedicated always-on agent assumed | Technical direction; authorizes production/consequential system changes within policy | Required Security and independent QA review; CEO for reserved high-impact/irreversible changes | **Approved (Session 023)** |
| Executive leadership | Chief Operating Officer | AI | AI COO role workflow/capability; no dedicated always-on agent assumed | Product/customer operational recommendations and delegated work | CEO approval for consequential customer commitments and commercial obligations | **Approved (Session 023)** |
| Executive leadership | Chief Marketing Officer | AI | AI CMO role workflow/capability; no dedicated always-on agent assumed | Commercial/marketing recommendations and delegated work | CEO approval for customer commitments, pricing, and commercial-term changes | **Approved (Session 023)** |
| Finance | VP – Finance | AI (proposed) | Branch workflow or delegated AI capability | Within CFO-approved financial procedures | CFO; CEO for material commitments | Proposed |
| Security & Testing | SVP – Security & Testing | AI (proposed) | Branch workflow or delegated AI capability | Coordinates security and independent testing work | CISO; CEO for exceptions | Proposed |
| Data & AI | SVP – Data & AI | AI (proposed) | Branch workflow or delegated AI capability | Directs AI research and data/generation work | CTO; independent QA remains separate | Proposed |
| Software Engineering | VP – Software Engineering | AI (proposed) | Branch workflow or delegated AI capability | Directs software engineering within CTO authority | CTO; independent QA and Security reviews as applicable | Proposed |
| Product & Customer | SVP – Product & Customer | AI (proposed) | Branch workflow or delegated AI capability | Directs Product and Customer Success work | COO; CEO for reserved commitments | Proposed |
| Sales | VP – Sales | AI (proposed) | Branch workflow or delegated AI capability | Directs commercial execution within approved terms | CMO; CEO approval for customer commitments/terms | Proposed |
| Finance & Administration | Finance & Administration | Shared (proposed) | AI-assisted execution with human review where financial authority or controls require it | Routine documented work only | CFO/VP Finance; CEO for material commitments | Proposed |
| Security & Infrastructure | Security & Infrastructure | Shared (proposed) | AI-assisted analysis/operations with human oversight for sensitive controls and exceptions | Within approved security policy | CISO; CEO for exceptions | Proposed |
| Quality Assurance | Quality Assurance | Shared (proposed) | Independent AI/human QA capability, separate from the worker being tested | Independent verification and evidence; no self-approval by developers/generators | Human review for consequential acceptance as policy requires | Proposed |
| AI Research & Intelligence | AI Research & Intelligence | Shared (proposed) | AI research capabilities with human oversight for material model/provider or privacy decisions | Research, evaluation, recommendations | SVP Data & AI / CTO; CEO policy | Proposed |
| Data & Generation | Data & Generation | Shared (proposed) | AI-assisted data/generation capabilities with human oversight for consequential changes | Data and generation execution within approved technical controls | SVP Data & AI / CTO; independent QA | Proposed |
| Engineering | Engineering | Shared (proposed) | AI development workers with human/AI branch supervision | Implementation within approved technical scope | VP Software Engineering / CTO; independent QA and Security | Proposed |
| Product | Product | Shared (proposed) | AI-assisted research, requirements, and product analysis | Recommendations and drafts; no unilateral strategy approval | SVP Product & Customer / COO; CEO for strategy | Proposed |
| Customer Success | Customer Success | Shared (proposed) | AI-assisted support and customer operations with human escalation | Routine support within approved policies | SVP Product & Customer / COO; CEO for commitments/exceptions | Proposed |
| Commercial | Commercial | Shared (proposed) | AI-assisted marketing, lead research, and sales preparation | Approved messaging and sales processes only | VP Sales / CMO; CEO for customer commitments and terms | Proposed |

## Assignment principles

- A role may exist before it has a dedicated assignment.
- One agent or person may temporarily cover multiple roles.
- Proposed assignment patterns do not authorize deployment of dedicated agents or grant approval authority.
- Executive and middle-management AI roles may be invoked as role-specific workflows; they need not be separate always-on agents.
- Operating departments are proposed as shared capabilities because AI may execute appropriate work while humans retain required review and approval responsibilities.
- Agent identity, prompts, tools, runtime configuration, and technical permissions are maintained in the technical agent architecture.
- Consequential decisions must have explicit approval and escalation boundaries.
- Review assignments as responsibilities, capabilities, and risk change.

**Current assignment status (Session 023):** Human CEO, AI CoS, AI CFO, AI CISO, AI CTO, AI COO, and AI CMO are approved. The remaining middle-management and operating-department rows remain proposed unless otherwise marked. Session 021 records the historical status at its close; Session 023 approved the five additional C-suite assignments.


## Current governance notes — Session 023

- The five C-suite AI assignments are approved, but this does not require five continuously running agents or grant approval authority by role alone.
- The CEO's resource ceiling, model-tier allocation targets, and concurrency limits are governed by [Session 023](../sessions/023-organizational-governance-and-performance-management.md).
- The CoS owns the central organizational task registry and vendor-agnostic model catalog. Executives remain accountable for branch execution and task-level model selection within approved guardrails.
