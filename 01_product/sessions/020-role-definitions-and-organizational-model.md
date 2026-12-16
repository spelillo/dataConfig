# Session 020 — Role Definitions & Organizational Model

**Session:** 020  
**Date:** 2026-12-16  
**Lifecycle stage:** 01 — Product (25,000 ft)  
**Status:** Closed — the approved organizational structure has been populated with concise role definitions for all 22 roles; current human/AI assignments and detailed operating procedures remain separate follow-on work.  
**Objective:** Define each established role in the dataConfig organizational model, clarify its purpose, responsibilities, reporting relationship, authority, and functional boundaries, and preserve the definitions in the repository so future company work can be delegated consistently.

---

## 1. Executive summary

Session 020 completed the role-definition pass for the organizational structure established in the preceding organizational-model work. The user requested that all roles be defined in full, while keeping each definition concise—approximately a few sentences rather than lengthy job descriptions. The definitions were added to the appropriate role and department documents in `01_product/roles/`.

The resulting model contains **22 defined roles** across four organizational levels:

- **CEO:** 1 role.
- **Chief of Staff and executive leadership:** 6 roles (CoS, CFO, CISO, CTO, COO, CMO).
- **Middle management:** 6 roles (VP – Finance; SVP – Security & Testing; SVP – Data & AI; VP – Software Engineering; SVP – Product & Customer; VP – Sales).
- **Operating departments:** 9 roles (Finance & Administration; Security & Infrastructure; Quality Assurance; AI Research & Intelligence; Data & Generation; Engineering; Product; Customer Success; Commercial).

The definitions describe why each role exists, what work it owns, where it reports, and the boundaries that prevent overlapping authority or self-approval. They preserve the organizational principle that a role exists independently of its current assignment: positions may be unstaffed, human-performed, AI-performed, or shared. This session defined roles; it did not assign agents or people to them.

No new product feature was proposed or marked FEATURE SPEC in this session. No change was made to the established reporting hierarchy. The organizational chart remains the approved structural reference; the individual role documents now supply the responsibility-level definitions.

---

## 2. Governing context and prior decisions

Session 020 builds on the organizational model documented in:

- `01_product/roles/overview.txt` — purpose, hierarchy, organizational principles, and shared governance documents.
- `01_product/roles/organizational_chart.md` — reporting hierarchy, executive responsibilities, management levels, and functional boundaries.
- Executive branch `overview.txt` files — branch-level responsibilities, authority, and interfaces.
- `01_product/roles/authority_and_escalation.md` — authority levels and default escalation principle.
- `01_product/roles/agent_assignment_matrix.md` — separation between roles and current assignments.
- `01_product/roles/role_definition_template.md` — shared structure for expanding role specifications.

The organizational model has four levels: CEO; CoS and executive branches; VP/SVP middle management; and operating departments. The CoS is the central intake and coordination point directly beneath the CEO. The CoS coordinates work across executive branches but does not replace functional accountability or assume their specialized authority. The CEO retains final organizational authority.

The CISO folder designation remains as established in the organizational chart and is titled Chief Security Officer in role documentation. This session does not change that naming decision.

---

## 3. Work completed

### 3.1 Role definition approach

The user requested complete definitions for all roles, but explicitly preferred a few sentences per role. The repository definitions therefore use concise role-level descriptions rather than extensive job descriptions or implementation prompts.

Definitions were organized according to the existing repository structure:

- The CEO definition is in `01_product/roles/CEO/README.md`.
- The CoS definition remains in `01_product/roles/CoS/overview.txt`.
- The five executive branch definitions remain in their respective `overview.txt` files.
- Middle-management definitions are in each role's `README.md` under the executive branch's `roles/` directory.
- Operating-department definitions are in each department's `README.md`.

Each definition establishes the reporting relationship and functional remit, and includes authority/boundary language where appropriate. The department-level definitions also identify the critical handoffs to neighboring functions.

### 3.2 Defined role inventory

| Organizational level | Role | Repository document |
|---|---|---|
| CEO | President & Chief Executive Officer | `01_product/roles/CEO/README.md` |
| Executive | Chief of Staff | `01_product/roles/CoS/overview.txt` |
| Executive | Chief Financial Officer | `01_product/roles/CFO/overview.txt` |
| Executive | Chief Security Officer (CISO) | `01_product/roles/CISO/overview.txt` |
| Executive | Chief Technology Officer | `01_product/roles/CTO/overview.txt` |
| Executive | Chief Operating Officer | `01_product/roles/COO/overview.txt` |
| Executive | Chief Marketing Officer | `01_product/roles/CMO/overview.txt` |
| Middle management | VP – Finance | `01_product/roles/CFO/roles/VP_Finance/README.md` |
| Middle management | SVP – Security & Testing | `01_product/roles/CISO/roles/SVP_Security_and_Testing/README.md` |
| Middle management | SVP – Data & AI | `01_product/roles/CTO/roles/SVP_Data_and_AI/README.md` |
| Middle management | VP – Software Engineering | `01_product/roles/CTO/roles/VP_Software_Engineering/README.md` |
| Middle management | SVP – Product & Customer | `01_product/roles/COO/roles/SVP_Product_and_Customer/README.md` |
| Middle management | VP – Sales | `01_product/roles/CMO/roles/VP_Sales/README.md` |
| Operating department | Finance & Administration | `01_product/roles/CFO/roles/Finance_Administration/README.md` |
| Operating department | Security & Infrastructure | `01_product/roles/CISO/roles/Security_and_Infrastructure/README.md` |
| Operating department | Quality Assurance | `01_product/roles/CISO/roles/Quality_Assurance/README.md` |
| Operating department | AI Research & Intelligence | `01_product/roles/CTO/roles/AI_Research_and_Intelligence/README.md` |
| Operating department | Data & Generation | `01_product/roles/CTO/roles/Data_and_Generation/README.md` |
| Operating department | Engineering | `01_product/roles/CTO/roles/Engineering/README.md` |
| Operating department | Product | `01_product/roles/COO/roles/Product/README.md` |
| Operating department | Customer Success | `01_product/roles/COO/roles/Customer_Success/README.md` |
| Operating department | Commercial | `01_product/roles/CMO/roles/Commercial/README.md` |

### 3.3 Executive and management scope

The executive roles retain the previously established branch responsibilities:

- **CEO:** Company vision, strategy, governance, leadership accountability, major commitments, and final organizational authority.
- **CoS:** Central intake, interpretation, delegation, cross-branch coordination, review, documentation, executive reporting, and escalation.
- **CFO:** Financial health, planning, accounting, financial controls, and administration.
- **CISO:** Security, privacy, infrastructure protection, reliability, and oversight of independent quality assurance.
- **CTO:** Technical direction, application engineering, data infrastructure, generation systems, and AI capabilities.
- **COO:** Product strategy, product management, customer affairs, and customer operations.
- **CMO:** Marketing, sales, business development, partnerships, market development, and commercial growth.

Middle management translates those executive responsibilities into functional direction and operating coordination:

- **VP – Finance** directs finance and administrative execution.
- **SVP – Security & Testing** coordinates Security & Infrastructure and Quality Assurance.
- **SVP – Data & AI** coordinates AI Research & Intelligence and Data & Generation.
- **VP – Software Engineering** directs application engineering and the software development lifecycle.
- **SVP – Product & Customer** coordinates Product and Customer Success.
- **VP – Sales** directs Commercial execution.

### 3.4 Operating department scope

The department definitions make the execution boundaries explicit:

- **Finance & Administration** maintains financial records, bookkeeping, expense and cash tracking, invoice administration, and routine company administration under finance controls.
- **Security & Infrastructure** protects systems, infrastructure, information, and customer data through security, privacy, access, monitoring, backup, recovery, and incident-response safeguards.
- **Quality Assurance** independently verifies software, workflows, and generated datasets against requirements, records defects, and supplies release-readiness evidence.
- **AI Research & Intelligence** researches and evaluates AI models, agents, tools, and applied intelligence, including dave's configuration-intelligence capabilities.
- **Data & Generation** owns data structures, schemas, keys, relationships, deterministic generation, orchestration, and data-side quality controls.
- **Engineering** builds and maintains the application and supporting software, translating approved product requirements and technical designs into maintainable systems.
- **Product** owns customer problem definition, discovery, requirements, acceptance expectations, prioritization, and roadmap management.
- **Customer Success** supports onboarding, education, issue triage, customer feedback, adoption, and retention.
- **Commercial** develops market demand and revenue through positioning execution, lead generation, qualification, sales, proposals, business development, and partnerships.

---

## 4. Decisions and rationale

| Decision | Status | Rationale |
|---|---|---|
| Define all established roles in the repository, keeping each definition concise but complete. | **Approved / completed** | The user explicitly requested full definitions for every role and preferred a few sentences each. |
| Retain the established four-level hierarchy and reporting lines. | **Approved / unchanged** | This session defined responsibilities; it did not reopen or change the previously approved organization chart. |
| Define roles independently of the person or AI agent assigned to perform them. | **Approved / reaffirmed** | Organizational accountability must remain stable even when staffing or agent implementation changes. |
| Preserve the CoS as coordinator rather than a replacement for functional executives. | **Approved / reaffirmed** | Central coordination should not erase executive ownership or authority. |
| Preserve independent QA oversight of Engineering and Data & Generation. | **Approved / reaffirmed** | A delivery function must not be the sole validator of its own output. |
| Keep dave within AI Research & Intelligence under the CTO branch, as a product intelligence capability. | **Approved / reaffirmed** | dave supports configuration intelligence and does not become a separate executive or replace deterministic generation. |
| Treat the organizational structure as a scalable target model, not evidence that all positions are staffed. | **Approved / reaffirmed** | Defined roles and current assignments are separate concepts. |

No reporting-line changes were made. No role was assigned to a named person or AI agent by this session.

---

## 5. Functional boundaries and cross-branch controls

The following boundaries are important operating constraints, not merely descriptions:

1. **CEO and CoS:** The CEO retains final organizational authority. The CoS coordinates, delegates, reviews, and escalates; branch executives retain functional accountability.
2. **Product and Engineering:** Product determines customer problems, requirements, priorities, and product acceptance expectations. Engineering determines and performs software implementation within approved architecture and controls.
3. **Data & Generation and QA:** Data & Generation builds generation systems and applies generation-side controls. QA independently validates outputs and must not be treated as part of the delivery team it assesses.
4. **AI intelligence and generation authority:** AI Research & Intelligence develops and evaluates AI capabilities. dave helps interpret and coordinate customer configuration but cannot silently override customer-approved requirements or replace deterministic generation.
5. **Security and delivery:** Security & Infrastructure owns security and privacy safeguards. Engineering and Data & Generation must work within those controls; security exceptions and material risk acceptance require appropriate escalation.
6. **Customer-contributed Library knowledge:** Customer contributions remain subject to privacy assurance and mandatory human verification before shared Library publication. Neither AI research nor Data & Generation may bypass that process.
7. **Commercial claims and commitments:** Commercial must represent verified product capabilities and approved terms. Pricing exceptions, contracts, strategic partnerships, and commitments affecting product, security, privacy, or delivery require the relevant approvals.
8. **Finance and spending:** Operating branches execute within approved budgets and delegated limits. Material commitments and exceptions require finance and executive approval as applicable.

---

## 6. New or changed project requirements and standards

### 6.1 Role documentation completeness

**Approved:** Every role shown in the organizational structure must have a repository definition describing its purpose, reporting relationship, core responsibilities, and relevant authority or boundaries.

**Completed in this session:** All 22 roles in the current chart have a corresponding role document or branch overview.

### 6.2 Role and assignment separation

**Approved / reaffirmed:** Role definitions are stable organizational knowledge. Assignment records identify which human, AI agent, or shared team currently performs a role. Changes to assignments must not silently change the role's purpose or authority.

### 6.3 Concise role specification standard

**Approved for this pass:** Definitions should be concise and useful for delegation, not inflated into long HR job descriptions. The shared template remains the standard for later expansion where a role requires more detailed skills, workflows, outputs, metrics, oversight, or handoff specifications.

### 6.4 No FEATURE SPEC items

No explicit FEATURE SPEC designation occurred in Session 020. No new product feature specification is created by this session.

---

## 7. Open questions, risks, assumptions, and incomplete work

### 7.1 Open work

- The agent assignment matrix remains unpopulated. It should be completed only after deciding which roles are performed by the CEO, CoS, other humans, AI agents, or shared arrangements.
- Role definitions are not detailed operating procedures. Department workflows, recurring deliverables, service levels, metrics, skills, tools, and approval thresholds may need to be documented as the company moves toward execution.
- The current authority-and-escalation document establishes general principles. More granular approval limits and accountable human approvers may be needed before high-impact operations are delegated to agents.
- The org chart PDF is present in the repository as `01_product/roles/dC org chart (1).pdf`; the Markdown organizational chart remains the editable textual source of truth. The PDF filename is not normalized in this session.

### 7.2 Risks and assumptions

- **Authority ambiguity:** Concise definitions do not replace explicit approval thresholds. Consequential actions must pause and escalate when authority is unclear.
- **QA independence:** Organizational reporting must preserve QA's ability to challenge Engineering and Data & Generation results without delivery-team interference.
- **Security and privacy overlap:** CISO, CTO, COO, and operating departments must coordinate controls and customer-facing obligations without transferring accountability ambiguously.
- **Unstaffed positions:** The model assumes roles may be unassigned or combined during early operations. This must not create an assumption that an agent can exercise every authority of a role without explicit assignment and permission.
- **Role expansion:** As actual workflows emerge, some definitions may need more detail. The concise definitions are a baseline, not a substitute for future procedure and control documentation.

---

## 8. Dependencies and implications for other lifecycle stages

### 8.1 Product

The organizational model now defines who owns product strategy, product requirements, customer feedback, commercial execution, and financial controls. These role definitions should guide future Product decisions and ensure requirements have a clear organizational owner.

### 8.2 Research

Research activities should be assigned through the CoS to the relevant branch. AI/model research belongs under CTO / SVP – Data & AI / AI Research & Intelligence. Market, competitor, customer, and pricing research should be coordinated with COO/Product and CMO/Commercial, with CFO providing cost and unit-economics analysis.

### 8.3 Design

Product owns customer problems, requirements, and product acceptance expectations. Design work should be commissioned through the appropriate product ownership and coordinated with Engineering and Customer Success. Security and privacy constraints must be incorporated where customer data or sensitive workflows are involved.

### 8.4 Development Planning

Technical architecture and implementation planning remain CTO responsibilities, with execution delegated to Data & AI or Software Engineering as appropriate. Security controls must be reviewed with CISO. QA requirements and independent acceptance evidence must be planned separately from implementation.

### 8.5 Development and Quality

Engineering and Data & Generation own delivery within their functions. QA retains independent verification. Customer-contributed Library knowledge must continue through the privacy gate and mandatory human verifier process before publication.

### 8.6 Organizational implementation

The next organizational task is not to create more titles. It is to decide assignments, permissions, operating procedures, deliverables, and review mechanisms for the roles that will actually be used.

---

## 9. Next steps and recommended next session

1. Populate the agent assignment matrix with proposed human, AI, or shared assignments, clearly distinguishing proposed assignments from approved ones.
2. Define the Chief of Staff's operating workflow in enough detail to route requests, delegate tasks, obtain branch outputs, coordinate reviews, and escalate decisions without inventing authority.
3. Establish role-specific authority and approval thresholds for consequential actions, particularly financial commitments, security/privacy exceptions, Library publication, production changes, and customer commitments.
4. Develop branch and department operating procedures only where needed to support actual work; do not expand every role into a long job description prematurely.

**Recommended next session:** Organizational Assignment & Operating Model. The next session should begin with the role definitions, organizational chart, authority-and-escalation principles, and assignment matrix, then decide which roles are active and how the CoS delegates and reviews work. It should not assume all 22 roles need separate agents.

---

## 10. What future sessions need to know

- The current dataConfig organizational model contains 22 defined roles: 1 CEO, 6 CoS/executive roles, 6 middle-management roles, and 9 operating departments.
- The CEO is the final authority. The CoS reports to the CEO and is the central intake/orchestration point; it does not replace executive functional authority.
- Five executive branches report through the CoS: CFO, CISO, CTO, COO, and CMO.
- CFO owns finance and administration; CISO owns security/privacy/infrastructure protection and oversees independent QA; CTO owns engineering, data/generation, and AI; COO owns product and customer functions; CMO owns commercial activity.
- Product defines what should be built and why; Engineering implements it.
- Data & Generation produces data and generation systems; QA independently validates software and datasets.
- dave is an AI configuration-intelligence capability under CTO's AI Research & Intelligence branch, not an executive or independent department, and it does not replace deterministic generation.
- Customer-contributed Library knowledge must pass privacy assurance and mandatory human verification before shared publication.
- Commercial cannot promise unsupported product capabilities or unapproved pricing, contract, security, privacy, or delivery terms.
- Roles and assignments are separate. The 22 roles are defined, but the assignment matrix is still a template and no current agent/person assignments were approved in this session.
- The role documents are concise baseline definitions. Detailed workflows, deliverables, skills, metrics, permissions, and approval thresholds can be added when actual operating needs justify them.
- No FEATURE SPEC was designated in this session.
- The organizational chart and role documentation are authoritative; the Command Center is only a navigational representation and must reflect the repository.

---

## 11. Repository references

### Organizational model
- [Organizational overview](../roles/overview.txt)
- [Organizational chart](../roles/organizational_chart.md)
- [Authority & Escalation](../roles/authority_and_escalation.md)
- [Agent Assignment Matrix](../roles/agent_assignment_matrix.md)
- [Role Definition Template](../roles/role_definition_template.md)

### Role definitions
- [CEO](../roles/CEO/README.md)
- [Chief of Staff](../roles/CoS/overview.txt)
- [CFO](../roles/CFO/overview.txt)
- [CISO](../roles/CISO/overview.txt)
- [CTO](../roles/CTO/overview.txt)
- [COO](../roles/COO/overview.txt)
- [CMO](../roles/CMO/overview.txt)
- [VP – Finance](../roles/CFO/roles/VP_Finance/README.md)
- [Finance & Administration](../roles/CFO/roles/Finance_Administration/README.md)
- [SVP – Security & Testing](../roles/CISO/roles/SVP_Security_and_Testing/README.md)
- [Security & Infrastructure](../roles/CISO/roles/Security_and_Infrastructure/README.md)
- [Quality Assurance](../roles/CISO/roles/Quality_Assurance/README.md)
- [SVP – Data & AI](../roles/CTO/roles/SVP_Data_and_AI/README.md)
- [AI Research & Intelligence](../roles/CTO/roles/AI_Research_and_Intelligence/README.md)
- [Data & Generation](../roles/CTO/roles/Data_and_Generation/README.md)
- [VP – Software Engineering](../roles/CTO/roles/VP_Software_Engineering/README.md)
- [Engineering](../roles/CTO/roles/Engineering/README.md)
- [SVP – Product & Customer](../roles/COO/roles/SVP_Product_and_Customer/README.md)
- [Product](../roles/COO/roles/Product/README.md)
- [Customer Success](../roles/COO/roles/Customer_Success/README.md)
- [VP – Sales](../roles/CMO/roles/VP_Sales/README.md)
- [Commercial](../roles/CMO/roles/Commercial/README.md)

### Product session archive and navigation
- [Session 018 — Business Model & Problem Definition](./018-business-model-and-problem-definition.md)
- [Session 019 — Requirements & Roadmap](./019-requirements-and-roadmap.md)
- [Product Context](../CONTEXT.md)
- [Command Center Project Map](../../command_center/data/project.json)
- [Shared Decision Log](../../_shared/decision-log.md)
