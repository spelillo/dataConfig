# Session 022 — Agentic Orchestration

**Session:** 022  
**Date:** 2026-12-16  
**Lifecycle stage:** 01 — Product  
**Status:** Closed — product-side agentic scope, workflow accountability, and dave's operating procedure established; support-chatbot details and technical implementation remain open  
**Objective:** Define how dataConfig's organizational and customer-facing agentic systems relate, establish dave's product workflow scope and accountability boundaries, and document dave's operating procedure without duplicating or contradicting the existing architecture.

---

## 1. Executive summary

Session 022 defines the product-stage operating model for dataConfig's agentic architecture. It builds on the organizational operating model from Session 021 and the customer-facing intelligence and generation architecture from Sessions 010, 012, 013, 015, and 016.

The architecture contains two coordinated but distinct systems:

1. **Organizational Agent System** — supports internal company operations. The organizational Chief of Staff (CoS) receives company work, coordinates the executive branches, and reports to the CEO.
2. **Product System** — supports the customer-facing synthetic data product. dave coordinates the customer's synthetic data generation experience and the product capabilities required to complete that process.

The CoS and dave are parallel orchestration/management centers for separate operating domains. They are not successive levels in one generic agent hierarchy. The CoS manages the company; dave manages the customer-facing synthetic data generation process. Their domains, execution contexts, data access, and decision authority remain separate under shared governance.

A central scope clarification was made: **dave is not a general-purpose assistant placed throughout the website.** dave is the brain for the synthetic data generation process. A general product-help chatbot may exist as a separate support capability, grounded in documented product behavior, but it is not dave and does not orchestrate generation. Ordinary website pages such as onboarding, account management, and billing do not need an AI conversational interface.

The session grouped dave's existing responsibilities into six product workflows: Customer Intake & Interpretation; Knowledge & Library Coordination; Configuration Development; Configuration Review & Readiness; Generation Coordination; and Validation & Results. These are workflow responsibilities within dave's established intelligence architecture, not six new agents or services.

The accountability model distinguishes dave's responsibility for the overall customer generation experience from the independent responsibilities of the Library, customer, Generation Program, Generation Engine, Check-All, donny, and human verifier. dave coordinates; he does not take over the authority or execution responsibilities of those components.

The session also defined dave's operating procedure from request interpretation through context assessment, selective capability coordination, configuration refinement, customer approval, generation coordination, and communication of authoritative validation results. The procedure is request-sensitive: dave invokes only the capabilities and reassessments relevant to the current request.

No explicit FEATURE SPEC designation was made in this session.

## 2. Governing context and prior decisions

This session applies reverse-chronological topic precedence and preserves prior decisions where Session 022 does not change them.

### 2.1 Organizational operating model — Session 021

Session 021 established the 22-role organizational hierarchy, approved the Human CEO and AI CoS assignments, and defined the CoS's intake, delegation, review, and escalation workflow.

The organizational chart remains unchanged:

- CEO → CoS → five executive branches.
- dave remains a product intelligence capability within the CTO's AI Research & Intelligence branch.
- dave is not a separate company executive, an additional reporting level, or a replacement for the organizational CoS.
- The CoS retains company-wide coordination and CEO reporting responsibilities.
- The COO branch retains product and customer operations, including Customer Success.

Session 022 defines dave's product-side orchestration responsibilities. It does not change dave's organizational placement or transfer the CoS's company responsibilities to dave.

### 2.2 dave and intelligence architecture — Session 010

Session 010 remains authoritative for dave's underlying intelligence responsibilities and boundaries:

- One dave coordinates multiple capabilities; the six capability areas are not six independent agents, models, services, or processes.
- dave interprets customer inputs and requirements, coordinates Library retrieval, supports configuration development and recommendations, assesses readiness, and coordinates generation-period intelligence and clarification.
- dave's authoritative working context is structured configuration state; conversation history is supporting context.
- New or changed inputs trigger selective, dependency-aware reassessment. Unaffected customer answers are preserved.
- Customer-defined requirements remain authoritative. dave must not silently overwrite customer intent.
- Consequential ambiguity during generation is surfaced to the customer through the waiting/progress experience; affected work pauses while safe independent work may continue.
- dave does not own the Library, replace deterministic generation, or replace independent validation authority.

Session 022 organizes these existing responsibilities into product workflows and defines how dave coordinates them.

### 2.3 Workbench, generation, and validation — Sessions 012, 013, 015, and 016

- **Session 012:** The Generation Engine is a deterministic, modular generation capability. The Generation Coordinator owns engine-level preflight and generation coordination. dave's structured intelligence context is an input; dave does not become the generation executor.
- **Session 013:** Check-All is independent of the Generation Engine and Generation Program. It owns defect classification, repair eligibility/path, bounded validation-repair retries, revalidation, and authoritative acceptance.
- **Session 015:** The customer journey includes the Configurations landing page, five-component Workbench, Review & Generate, Generation Progress, Completion & Results, and unified Generation History.
- **Session 016:** The Generation Program resolves the request, performs preflight, obtains customer approval, coordinates execution state and event history, handles cancellation and bounded technical retries, and coordinates the Check-All handoff. Approved requests are immutable; consequential changes require renewed approval.

Session 022 does not merge these components or alter their established authority.

### 2.4 Customer support and feedback — organizational documentation

The organizational chart and COO role documentation already place onboarding, education, support, retention, customer feedback, and customer affairs within the COO's Product & Customer branch.

The existing feedback route remains:

**Customer → Feedback page → COO area → CoS → CEO**

The COO area monitors and organizes incoming feedback, routes it to the CoS, and the CoS notifies the CEO. The CEO reviews it and decides whether company direction, prioritization, or action is required. This is an organizational feedback route, not a dave escalation path.

## 3. Unified agentic architecture

### Decision 022-01 — Two coordinated operating systems

**Status: Approved.**

dataConfig has one overarching agentic architecture with two coordinated but distinct operating systems:

| System | Primary purpose | Orchestration center |
|---|---|---|
| Organizational Agent System | Internal company operations, branch coordination, delegated work, organizational review, and CEO reporting | Organizational CoS |
| Product System | Customer-facing synthetic data generation experience and the product workflows needed to fulfill generation requests | dave |

The systems share governance principles such as accountability, permissions, traceability, resource management, and human oversight. They do not share unrestricted authority or unrestricted access to each other's data.

**Rationale:** Internal company management and customer-facing product execution are different operating domains. Treating them as one hierarchy would blur authority and data boundaries.

### Decision 022-02 — CoS and dave are parallel orchestration centers

**Status: Approved.**

- The organizational CoS manages internal business areas and coordinates work through the established company hierarchy.
- dave coordinates the customer-facing synthetic data generation process and the product capabilities needed to fulfill customer requests.
- Neither is subordinate to the other as part of a generic agent hierarchy.
- The CoS does not manage customer configuration or generation interactions.
- dave does not manage the company, executive branches, staffing, or company-wide priorities.
- Neither receives unrestricted authority over the other's domain.
- The organizational reporting chart remains unchanged. dave remains within the CTO's AI Research & Intelligence branch as established in Session 021.

**Rationale:** The two orchestration centers have different objectives and accountability. Their coordination must not create a second corporate reporting hierarchy or dilute the established executive structure.

## 4. dave's scope and product workflows

### Decision 022-03 — dave is focused on the synthetic data generation process

**Status: Approved.**

dave is the brain behind the customer's synthetic data generation process. His responsibility spans the customer-facing generation lifecycle, not merely a chat panel or a single Workbench screen.

dave's scope includes the intelligence and coordination required to interpret a customer request, build and refine a configuration, use relevant Library knowledge, assess readiness, coordinate generation, handle generation-period clarification, and communicate validation and results.

dave is not a general website assistant. He is not expected to appear conversationally on every page or handle every account, billing, onboarding, or general support question.

### 4.1 Six core product workflows

These workflows group dave's existing Session 010 responsibilities. They are not separate agents, departments, or independently deployed services.

#### Workflow 1 — Customer Intake & Interpretation

- Understand the customer's objective, inputs, questions, and requested changes.
- Translate business language into structured requirements where applicable.
- Identify whether a request concerns configuration, Library knowledge, generation, an existing generation event, or results.
- Maintain relevant customer context in the structured product state.
- Ask for clarification only when missing information materially affects the outcome.

#### Workflow 2 — Knowledge & Library Coordination

- Retrieve relevant industry, sub-industry, specialty, field, relationship, rule, distribution, and reference knowledge.
- Interpret and apply relevant Library material to the customer's context.
- Preserve source and provenance traceability internally.
- Respect the Library as an independent knowledge authority.
- Keep customer-defined requirements authoritative over Library recommendations.

The donationCenter/donny contribution-screening workflow is separate. Customer contribution processing is not a mandatory step in ordinary configuration or generation.

#### Workflow 3 — Configuration Development

- Coordinate intelligence needed to assemble and refine the five configuration components: Structure, Relationships, Data Rules, Distributions & Behavior, and Generation Preferences.
- Support customer inputs from templates, schema import, and dave-guided creation.
- Identify dependencies and assess downstream effects of changes.
- Provide customer-invoked field assistance and editable recommendations.
- Preserve unaffected customer answers when reassessing changed inputs.

#### Workflow 4 — Configuration Review & Readiness

- Identify missing requirements, contradictions, dependencies, and unresolved material uncertainty.
- Coordinate input, configuration, and generation-readiness assessment without conflating their distinct purposes.
- Help prepare the customer review experience and explain blockers or warnings.
- Support customer review, refinement, testing, and configuration approval.
- Preserve the distinction between approving a reusable configuration and approving a particular generation request.

#### Workflow 5 — Generation Coordination

- Prepare and provide the structured intelligence context required by the Generation Program.
- Coordinate customer-facing handoffs to the Generation Program.
- Respond to clarification requests arising during generation.
- Communicate meaningful progress and waiting states through the Workbench.
- Respect request immutability, customer approval, cancellation, and event-state authority owned by the Generation Program.

#### Workflow 6 — Validation & Results

- Coordinate the customer-facing handoff to independent Check-All validation.
- Interpret and communicate the authoritative validation outcome.
- Explain completion, failure, warnings, or required customer action.
- Guide the customer through Completion & Results and relevant Generation History.
- Never independently declare a candidate accepted or present unaccepted/partial output as a completed deliverable.

### 4.2 Supporting product systems remain distinct

| System or actor | Responsibility retained |
|---|---|
| The Library | Independent, persistent knowledge authority; dave retrieves and applies relevant knowledge. |
| donationCenter / donny | Receives and screens customer contributions; donny recommends disposition and routing but does not publish to the Library. |
| Human verifier | Makes the required final approval decision for shared Library publication. |
| Customer | Supplies requirements, resolves consequential ambiguity, controls configuration decisions, and explicitly approves generation. |
| Generation Program | Resolves Generation Requests, performs orchestration/preflight, maintains execution state and event history, and coordinates execution lifecycle. |
| Generation Engine | Deterministically creates candidate datasets according to approved configuration and Generation Request. |
| Check-All | Independently validates candidate output and owns final acceptance authority. |
| General product-help capability | Answers general product questions from documented product knowledge; does not manage the generation lifecycle. |

## 5. Product support is separate from dave

### Decision 022-04 — No universal AI presence across the website

**Status: Approved boundary; optional support-chatbot concept not fully specified.**

The customer-facing website does not need AI interaction on every page.

A general Help Chatbot may be provided as a separate support capability. If provided, it should be grounded in documented product logic, functionality, workflows, policies, and support guidance. It is not dave and does not take over configuration intelligence, generation coordination, or Check-All authority.

Ordinary website functions—including onboarding, account management, billing, and other informational or transactional pages—should work through their normal product interfaces. They do not need an AI conversation interface by default.

The COO's Customer Success function remains responsible for customer onboarding, education, support, issue triage, feedback collection, adoption, and retention under its existing organizational definition. A help chatbot may assist with general questions but does not replace that function or its accountability.

**Rationale:** dave's value and architecture are tied to synthetic data generation. Extending him into a universal site assistant would blur product boundaries, create unnecessary AI interactions, and confuse product orchestration with customer support.

### 5.1 Feedback and escalation boundary

Customer feedback submitted through the Feedback page follows the existing organizational route:

1. The COO area monitors and organizes incoming customer feedback.
2. The COO routes relevant feedback to the CoS.
3. The CoS notifies the CEO.
4. The CEO reviews the feedback and determines whether direction, prioritization, or action is needed.

No direct dave-to-CoS escalation workflow is created for ordinary feedback. Product generation issues remain handled through their established product and support processes; company-level feedback is handled through the COO/CoS route.

## 6. Product workflow accountability

### Decision 022-05 — Overall experience accountability and component authority

**Status: Approved.**

dave is accountable for the overall customer synthetic data generation experience. Supporting product systems remain accountable for their respective responsibilities, outputs, and authority.

This is coordination accountability, not a transfer of execution or approval authority.

| Responsibility | Accountable owner / authority |
|---|---|
| Overall customer generation experience and workflow coordination | dave |
| Customer request interpretation and configuration intelligence | dave |
| Library knowledge authority and knowledge records | The Library |
| Shared Library contribution screening | donny |
| Final shared Library publication verification | Human verifier |
| Customer configuration requirements and decisions | Customer |
| Configuration approval | Customer, supported by the established configuration workflow |
| Generation Request resolution, preflight, execution lifecycle, state, and event history | Generation Program |
| Candidate dataset production | Generation Engine |
| Independent validation, repair-path authority, revalidation, and final acceptance | Check-All |
| General product support and customer success operations | COO / Customer Success; a separate help chatbot may assist with documented product questions |

### 6.1 Boundary clarifications

1. **dave versus Check-All:** dave's validation intelligence identifies configuration gaps, contradictions, readiness issues, and relevant customer-facing implications. It does not replace Check-All's independent validation of generated output or its acceptance authority.
2. **dave versus Generation Program:** dave coordinates the customer experience and provides structured intelligence context. The Generation Program owns the generation execution lifecycle, current execution state, and append-only event history.
3. **dave versus Generation Engine:** dave does not generate the dataset. The Generation Engine performs deterministic dataset generation.
4. **dave versus Library:** dave retrieves and applies knowledge. The Library remains independent and authoritative for its knowledge records.
5. **dave versus customer:** dave recommends and coordinates; the customer retains authority over requirements, configuration decisions, consequential clarifications, and explicit generation approval.
6. **dave versus organizational CoS:** dave manages product generation workflows; the CoS manages internal company operations and reports to the CEO.
7. **dave versus Customer Success:** dave manages the generation experience; the COO's Customer Success function manages customer support and success operations.

## 7. dave's operating procedure

### Decision 022-06 — Request-sensitive product operating procedure

**Status: Approved.**

dave follows the operating sequence below, invoking only the capabilities and reassessments relevant to the current customer request. A narrow field question must not trigger an unnecessary full configuration review or generation workflow.

#### Step 1 — Receive and interpret the request

- Understand the customer's objective, input, question, or requested change.
- Translate business language into structured configuration requirements where applicable.
- Determine whether the request concerns configuration, Library knowledge, generation, an active generation event, or results.
- Identify whether the request is consequential or can be handled as ordinary assistance.

#### Step 2 — Assess current context and dependencies

- Review authoritative structured configuration state rather than relying only on conversation history.
- Identify relevant customer inputs, accepted decisions, dependencies, Library knowledge, and outstanding issues.
- Determine what information and capabilities are required.
- Reassess only affected downstream items when an input changes.
- Preserve unaffected answers and accepted customer decisions.

#### Step 3 — Coordinate relevant product capabilities

- Retrieve and interpret relevant Library knowledge.
- Coordinate configuration intelligence, recommendations, dependency analysis, and other specialized capabilities as required.
- Keep the relevant system boundaries and permissions intact.
- Do not invoke donationCenter/donny unless the customer is submitting knowledge for possible Library contribution.

#### Step 4 — Maintain configuration and resolve gaps

- Maintain structured configuration context.
- Identify missing information, contradictions, dependencies, and readiness issues.
- Provide field assistance when invoked.
- Ask targeted follow-up questions when needed.
- Present material recommendations for customer review.
- Do not silently change customer intent or overwrite later customer answers without a justified dependency-related reason.

#### Step 5 — Prepare review and establish readiness

- Coordinate review of the five configuration components.
- Identify outstanding blockers, warnings, and material uncertainty.
- Support the established Test → Review → Refine → Retest → Approve experience.
- Preserve the separate approval boundaries for a reusable configuration and an individual Generation Request.
- Do not treat configuration readiness as authorization to generate.

#### Step 6 — Coordinate generation

- Hand the required structured intelligence context and customer-approved request into the Generation Program workflow.
- Ensure the customer reviews and explicitly approves the fully resolved Generation Request after the Program's request resolution and preflight.
- Coordinate customer clarification when consequential ambiguity arises.
- Communicate meaningful progress and waiting states.
- Leave execution state, event history, scheduling, cancellation, and technical retry orchestration to the Generation Program.

#### Step 7 — Coordinate validation and communicate results

- Coordinate the handoff to Check-All.
- Receive and communicate the authoritative validation outcome.
- Do not override Check-All or independently declare acceptance.
- Explain completion, failure, warnings, or required customer action.
- Guide the customer through Completion & Results and Generation History.
- Do not present partial or unaccepted output as a completed deliverable.

### 7.1 Operating principles

- **Selective orchestration:** invoke only the capabilities relevant to the current request.
- **Structured context first:** configuration state, not chat history, is authoritative.
- **Customer authority:** recommendations and consequential changes remain subject to customer review and approval.
- **Dependency awareness:** changes trigger selective downstream reassessment, not indiscriminate restart.
- **Separation of duties:** generation, validation, Library publication, and organizational decisions remain with their established authorities.
- **Traceability:** retain relevant provenance, decisions, handoffs, and outcomes through the existing product records and systems.
- **Honest communication:** customer-facing status must reflect actual workflow state and authoritative outcomes.

## 8. Decisions register

| Decision | Outcome | Status |
|---|---|---|
| 022-01 — Unified Agentic Architecture | One overarching architecture contains distinct Organizational Agent and Product systems with shared governance but separate domains and permissions. | Approved |
| 022-02 — Parallel CoS and dave | Organizational CoS manages internal company operations; dave coordinates customer-facing synthetic data generation. They are parallel orchestration centers, not one hierarchy. | Approved |
| 022-03 — dave's Product Scope | dave is the brain for the synthetic data generation process, not a universal website assistant. | Approved |
| 022-04 — Separate Product Support | General product help is separate from dave; a grounded help chatbot may exist, but its exact scope is not specified. Ordinary pages do not require AI interaction. | Approved boundary; chatbot details unresolved |
| 022-05 — Workflow Accountability | dave owns the overall generation experience; supporting systems and the customer retain their established output and approval authorities. | Approved |
| 022-06 — dave Operating Procedure | The seven-step, request-sensitive procedure in Section 7 governs dave's product orchestration at the Product-stage level. | Approved |
| 022-07 — Customer Feedback Route | Feedback follows Customer → Feedback page → COO → CoS → CEO; no ordinary dave-to-CoS feedback escalation is added. | Approved / existing organizational route reaffirmed |

No organizational reporting line, role assignment, or company-wide authority was changed. No explicit FEATURE SPEC item was designated.

## 9. Requirements, principles, and constraints

The session establishes or clarifies the following current product/operating requirements:

1. Maintain distinct Organizational Agent and Product operating systems.
2. Preserve separate domains, execution contexts, data-access permissions, and decision authority.
3. The organizational CoS remains the central coordinator of internal company work and reports to the CEO.
4. dave remains within the CTO's AI Research & Intelligence branch and coordinates the customer synthetic data generation process.
5. dave's six workflows are responsibilities of one coordinated intelligence capability, not six newly mandated agents.
6. dave is not a general-purpose website chatbot and does not need to appear on every page.
7. General product support may use a separate chatbot grounded in documented product logic; its implementation and exact support scope remain open.
8. The COO / Customer Success function retains accountability for onboarding, education, support, issue triage, feedback, adoption, and retention.
9. Customer feedback follows the established COO → CoS → CEO organizational route.
10. dave is accountable for the overall customer generation experience but does not absorb the responsibilities of the Library, Generation Program, Generation Engine, Check-All, customer, donny, or human verifier.
11. The Generation Program owns generation execution lifecycle, state, and event history.
12. Check-All remains independent and retains final dataset acceptance authority.
13. dave's operating procedure is request-sensitive and must avoid unnecessary full-workflow reassessment.
14. Structured configuration state remains authoritative; customer authority and dependency-aware selective reassessment from Session 010 remain in force.
15. No change to the existing customer-facing Workbench pages or Generation Event lifecycle was made.

## 10. Alternatives considered and rejected boundaries

### 10.1 Make dave the assistant for the entire website

Rejected. The user clarified that dave is built as the brain for synthetic data generation. Account, billing, onboarding, and informational pages do not need conversational AI. A separate general Help Chatbot may answer documented product questions.

### 10.2 Make dave a direct manager of the organizational CoS or vice versa

Rejected. The two are parallel orchestration centers in different operating systems. The corporate CoS does not report to dave, and dave does not manage company departments.

### 10.3 Treat every dave workflow as a separate agent

Rejected. Session 010 established one dave coordinating multiple bounded capabilities. The six workflows organize responsibilities without creating six required agents or services.

### 10.4 Let dave directly own generation, validation, or Library publication

Rejected. The Generation Program, Generation Engine, Check-All, Library, donny, and human verifier retain their distinct authority and accountability.

### 10.5 Add an ordinary dave-to-CoS customer feedback escalation

Rejected. The existing organizational chart and COO role already establish the feedback route through COO → CoS → CEO. The session does not add a parallel feedback escalation mechanism.

## 11. Open questions, risks, and assumptions

### 11.1 Open questions

- If a general Help Chatbot is adopted, what exact product topics, account-support boundaries, and escalation paths should it cover?
- Which documented sources will be authoritative for the Help Chatbot, and how will answers remain aligned with current product behavior and policy?
- How should general support issues be routed from the Help Chatbot to Customer Success when human intervention is needed?
- What customer-visible handoff details should dave expose when the Generation Program or Check-All requires action? Existing Workbench and generation progress decisions constrain this, but detailed interaction design remains open.
- What exact product-level monitoring or reporting should expose dave workflow outcomes to the Product and AI Research teams? No new monitoring or analytics requirements were approved here.

### 11.2 Risks and constraints

- **Authority overlap:** if dave is treated as the owner of every product component, independent Library, generation, validation, and customer authority could be undermined.
- **Organizational/product leakage:** unrestricted sharing of customer-private data with internal organizational agents would violate the established privacy and permission boundaries.
- **Over-orchestration:** running all six workflows for every customer interaction would add latency, cost, and unnecessary complexity.
- **Support confusion:** treating dave as the Help Chatbot could create unclear responsibility for account issues, support commitments, and feedback.
- **False validation authority:** dave must not present its readiness intelligence as a substitute for Check-All's final acceptance.
- **Hierarchy confusion:** describing dave as a second corporate CoS could incorrectly imply a change to the Session 021 organizational chart.

### 11.3 Assumptions carried forward

- Session 010's one-dave/multiple-capabilities architecture remains active.
- Session 021's organizational structure and role assignments remain unchanged.
- Customer Success remains under the COO branch.
- The existing Library, Generation Program, Generation Engine, and Check-All boundaries remain authoritative.
- A general Help Chatbot is a possible separate support capability, not an approved detailed feature specification or implementation commitment.

## 12. Dependencies and implications for other lifecycle stages

### Upstream dependencies

- **Session 010:** dave's intelligence capabilities, structured context, customer authority, selective reassessment, and clarification behavior.
- **Session 012:** Generation Engine and Generation Coordinator boundaries.
- **Session 013:** Check-All independent validation and acceptance authority.
- **Session 015:** Workbench, Review & Generate, Progress, Results, and History customer experience.
- **Session 016:** Generation Program request approval, execution lifecycle, event history, cancellation, and recovery.
- **Session 020:** organizational role definitions and reporting hierarchy.
- **Session 021:** approved Human CEO and AI CoS assignments, CoS workflow, and authority boundaries.
- **Organizational chart and COO documentation:** Customer Success responsibilities and feedback route.

### Downstream implications

- **Product requirements:** translate dave's scope, workflow accountability, and customer-support separation into product requirements only where needed. Do not create requirements for a chatbot beyond the concept captured here without further product decisions.
- **Design:** design dave interactions within the Workbench and generation lifecycle. General support chatbot UI, if pursued, is a separate design decision. Do not add AI affordances to every page by default.
- **Development Planning:** later define agent/tool boundaries, context contracts, permissions, workflow state interfaces, auditability, and orchestration mechanics. This session does not select models, frameworks, runtime topology, APIs, or implementation patterns.
- **Security and privacy:** preserve separation between internal organizational context and customer-private product context, including access controls and approved support access.
- **Quality:** test that dave cannot bypass customer approval, Generation Program authority, Check-All acceptance, Library publication governance, or privacy boundaries.
- **Research:** if a general Help Chatbot is considered, validate support demand and expected customer value before committing to scope or investment.

No technical architecture or implementation was authorized by this Product-stage session.

## 13. Next steps and recommended next session

**Recommended next Product session:** continue the organizational/product operating model only where genuinely unresolved decisions remain, or move to the next priority in the Product roadmap. Session 022's three objectives—dave workflows, product workflow accountability, and dave operating procedures—are complete.

Potential follow-on work, if prioritized:

1. Decide whether a separate general Help Chatbot is warranted and define its product scope at the Product stage.
2. Continue unresolved Session 021 organizational work: remaining role assignments, numeric AI budget/authority thresholds, model catalog, and minimal task-record conventions.
3. Reconcile product requirements and roadmap only if the newly clarified agentic boundaries materially affect their content.

Any future session should first review the relevant source records rather than reopening settled boundaries.

## 14. What future sessions need to know

1. There are two coordinated but distinct agentic operating systems: the Organizational Agent System and the customer-facing Product System.
2. The organizational CoS manages internal company work and reports to the CEO. dave coordinates the customer synthetic data generation process. They are parallel orchestration centers, not one hierarchy.
3. dave remains within the CTO's AI Research & Intelligence branch; Session 022 did not change the corporate org chart or staff a new executive role.
4. dave is not a universal website assistant. He is the brain for the synthetic data generation process.
5. dave's six workflows are Customer Intake & Interpretation; Knowledge & Library Coordination; Configuration Development; Configuration Review & Readiness; Generation Coordination; and Validation & Results.
6. These workflows organize one dave's responsibilities; they do not require six agents.
7. A separate general Help Chatbot may answer documented product questions. Its exact scope, sources, escalation behavior, and implementation are unresolved. Ordinary website pages do not require AI interaction by default.
8. COO / Customer Success remains responsible for onboarding, education, support, issue triage, feedback, adoption, and retention.
9. Customer feedback follows Customer → Feedback page → COO → CoS → CEO. Do not invent a direct dave-to-CoS feedback escalation.
10. dave is accountable for the overall customer generation experience, but the Library, Generation Program, Generation Engine, Check-All, customer, donny, and human verifier retain their distinct authorities.
11. Check-All independently determines final dataset acceptance. dave's readiness intelligence does not replace it.
12. The Generation Program owns the generation execution lifecycle, state, and event history. dave coordinates the customer-facing experience around it.
13. dave's operating procedure is request-sensitive: interpret, assess structured context/dependencies, coordinate relevant capabilities, maintain configuration/resolve gaps, prepare review/readiness, coordinate generation, and communicate authoritative validation/results.
14. Reassess only affected configuration dependencies; preserve unaffected customer inputs and accepted decisions.
15. No explicit FEATURE SPEC was designated in Session 022.
16. Technical agent topology, model selection, runtime, API, detailed permissions, Help Chatbot implementation, and monitoring remain deferred or unresolved.

## 15. Relevant repository references

### Product-stage records
- [Session 018 — Business Model & Problem Definition](./018-business-model-and-problem-definition.md)
- [Session 019 — Requirements & Roadmap](./019-requirements-and-roadmap.md)
- [Session 020 — Role Definitions & Organizational Model](./020-role-definitions-and-organizational-model.md)
- [Session 021 — Organizational Operating Model](./021-organizational-operating-model.md)

### Architecting records
- [Session 010 — dave & Intelligence Architecture](../../00_architecting_sessions/010-dave-and-intelligence-architecture.md)
- [Session 012 — Generation Engine Architecture](../../00_architecting_sessions/012-generation-engine-architecture.md)
- [Session 013 — Validation, Repair & Quality](../../00_architecting_sessions/013-validation-repair-and-quality.md)
- [Session 015 — Workbench Architecture & Workflow](../../00_architecting_sessions/015-workbench-architecture-and-workflow.md)
- [Session 016 — Generation Program & Execution Orchestration](../../00_architecting_sessions/016-generation-program-and-execution-orchestration.md)

### Living product and organizational documents
- [Product Context](../CONTEXT.md)
- [Organizational Chart](../roles/organizational_chart.md)
- [COO Overview](../roles/COO/overview.txt)
- [AI Research & Intelligence](../roles/CTO/roles/AI_Research_and_Intelligence/README.md)
- [Customer Success](../roles/COO/roles/Customer_Success/README.md)
- [Shared Decision Log](../../_shared/decision-log.md)
- [Command Center repository map](../../command_center/data/project.json)

---

## 16. Feature specifications

No item was explicitly designated **FEATURE SPEC** during Session 022. The optional general Help Chatbot concept is documented as a possible separate support capability, not as a formal feature specification or approved implementation requirement.
