# Session 018 — Business Model & Problem Definition

**Session:** 018  
**Date:** 2026-12-15  
**Lifecycle stage:** 01 — Product (25,000 ft)  
**Status:** Closed — foundational problem and initial business model established; pricing, metering economics, and commercial/legal details remain proposed or unresolved  
**Objective:** Define the fundamental problem dataConfig solves, the initial business model, value proposition, and preliminary commercial direction at Product-stage altitude. This is not market validation, detailed pricing research, UI design, or implementation planning.

---

## 1. Executive summary

Session 018 begins the Product lifecycle stage after completion of 00 — Architecting through Session 017. It establishes the problem dataConfig intends to solve: businesses can use AI tools, Python scripts, and internal development to generate synthetic data in isolated ways, but lack accessible, scalable infrastructure for producing realistic, customized data quickly and reliably, in the quantities they need, without extensive manual development, ongoing maintenance, or repeated remediation.

The initial business model is customer-led guided self-service. Customers buy access to dataConfig's synthetic data generation infrastructure and use it to define requirements, configure datasets, generate data, validate and refine outputs, and retrieve or reuse configurations and datasets. The value is not merely a downloadable dataset; it is access to a repeatable generation capability.

The agreed value proposition centers on saving businesses the time, development effort, and maintenance burden of building their own synthetic data generation systems, while providing the scale, speed, and reliability needed for repeated use.

The commercial direction evolved during the session. The current working model is a **unified monthly platform-usage allowance**, rather than separate independent row and infrastructure allowances. A customer's included capacity is consumed by a combination of activities: AI assistance, data generation, validation, remediation, storage, packaging/download delivery, API activity, and other backend demand. Different workloads can consume the allowance differently. A customer may spend much of the allowance interacting with dave, or use it primarily to generate multiple datasets. A complex dataset can consume more resources than a simpler dataset with the same row count.

For the free tier, the user proposed a 5,000-row output allowance irrespective of the number of datasets, plus a small allowance for AI and other platform usage. The exact free allowance and whether/how it renews remain unresolved. For paid tiers, the user favored proposed monthly subscription prices of **$12, $20, and $27** (Base, Growth, Scale). These prices are hypotheses, not approved prices. The amount of included platform capacity at each price, internal metering, credit valuation, provider costs, and margins remain unresolved.

Overages are intended to be automatic in $20 increments. The customer can see usage and approach to overage, configure notification thresholds (for example, $5), and receive an alert when a threshold is reached. A notification threshold does not itself trigger a charge or stop usage. Each accumulated $20 of overage is charged when reached; any remaining overage balance below $20 is charged on the last calendar day of the month. The recurring subscription and included allowances renew on the customer's subscription anniversary. The default spending limit is off; the session did not define a hard customer-configurable stop limit.

Two future opportunities were preserved outside initial launch scope:
1. End-to-end synthetic business environments, including connected business-system databases that can support large-scale simulations.
2. A potential dataset intellectual-property and licensing business in which dataConfig identifies, curates, improves, and commercially licenses highly repeatable/popular industry datasets generated through the platform. This is a proposal only and depends on legal rights, customer permissions, privacy/confidentiality safeguards, and an explicit governance model. A possible downstream team/role for monitoring and commercializing outputs should be considered in Session 021 — Roles.

No explicit FEATURE SPEC designation was made during this session. The future opportunities are therefore captured as proposals, not implementation-ready feature specifications.

---

## 2. Governing context and prior decisions

Session 018 operates at the Product lifecycle altitude established by the user's AI-PVDLC clarification:

- 00 — Architecting: 35,000 ft; initial vision and conceptual architecture.
- 01 — Product: 25,000 ft; refine the product and business definition.
- 02 — Research: 15,000 ft; research and validate market, customer, competitor, technical, and cost assumptions.
- Later stages progressively move into design, development planning, development, quality, delivery, and growth.

Accordingly, this session defines what the business/product is intended to be, not whether the market has validated demand, what exact vendors or technology should be used, or how detailed billing and metering will be implemented.

Relevant upstream direction remains in force:

- **Sessions 001 and 004:** dataConfig is a configurable synthetic data generation platform intended to serve multiple industries through an industry-independent engine and specialized dataset/industry branches. Quality, quantity, and quickness are central objectives. Personal Finance is an initial domain, not the product boundary.
- **Session 003:** AI assistance and deterministic generation/validation have distinct responsibilities; application metadata and generated artifacts are conceptually separate; platform direction is broader than a one-off dataset marketplace.
- **Session 007:** customer-led guided self-service is the intended operating model, not a staff-operated managed configuration service. Customers define their data requirements and remain authoritative. The product supports software development/testing, AI/ML training/evaluation, analytics/reporting, and product development/demonstrations. Downloadable datasets are the primary launch delivery path; API generation/retrieval is an additional important path.
- **Session 008:** configurations are reusable artifacts describing Structure, Relationships, Data Rules, Distributions & Behavior, and Generation Preferences. Customer-defined requirements remain authoritative.
- **Sessions 015–017:** the Workbench, Generation Program, independent Check-All validation, execution history, retained ZIP artifacts, secure repeat downloads, storage limits, and deletion/retention policies provide the operational context for the business model. Session 017 records usage-based billing only as a working commercial direction and leaves exact units, rates, and controls open.

Session 018 develops the commercial direction without superseding those product and architecture decisions.

---

## 3. Fundamental problem definition

### 3.1 Discussion and alternatives

The session considered four perspectives:

- **Data availability:** businesses struggle to obtain realistic datasets suitable for development, testing, analytics, and AI/ML.
- **Data customization:** available sample and synthetic data often fail to reflect a company's schemas, relationships, business rules, and operating conditions.
- **Data-generation infrastructure:** businesses lack an efficient way to generate realistic data on demand without building and maintaining their own systems.
- **Combined infrastructure problem:** all three contribute to a broader gap in accessible, scalable infrastructure for generating realistic, customized synthetic data.

The user selected the combined position and sharpened its distinction: AI tools and Python scripts can independently accomplish parts of the task, but doing so at scale, quickly, and with little remediation is substantially harder. dataConfig's opportunity is to address that gap.

### 3.2 Agreed problem definition

> Businesses lack accessible, scalable infrastructure for generating realistic, customized synthetic data quickly and reliably, in the quantities they need, without extensive manual development, ongoing maintenance, or repeated remediation.

This is the foundational problem statement for Product-stage work.

### 3.3 Important distinction

dataConfig is not claiming that businesses cannot generate synthetic data without it. Existing AI tools, scripts, and internal teams can produce data and solve individual parts of the workflow. The problem is the effort and difficulty of making the overall process scalable, repeatable, reliable, and low-remediation.

The session does not establish that dataConfig has already proven superior performance. Scale, speed, reliability, and reduced remediation are intended outcomes that Research and later product validation must test.

---

## 4. Initial business model and value proposition

### 4.1 Agreed business model

**Customers buy access to dataConfig's synthetic data generation infrastructure.**

Customers use the self-service platform to:

1. Define business context and data requirements.
2. Configure datasets, structures, relationships, rules, and behavior.
3. Generate customized synthetic datasets.
4. Validate and, where necessary, refine generated outputs.
5. Retrieve, retain, reuse, and replicate configurations and datasets within established product rules.

The platform and repeatable generation capability are the primary offering. Generated datasets are outputs of that platform, not the sole product being sold.

This is consistent with Session 007's customer-led guided self-service model. The session does not shift dataConfig toward a managed service in which staff configure every customer's datasets.

### 4.2 Value proposition

**Agreed direction:**

> dataConfig saves businesses the time, development effort, and maintenance burden of building their own synthetic data generation infrastructure, while providing the scale, speed, and reliability needed to generate useful data repeatedly.

The distinction from using Python, AI tools, or internal developers is not that those tools are incapable of generating data. It is that dataConfig aims to make the end-to-end process more efficient and repeatable, with less manual development, ongoing maintenance, and remediation.

This proposition reinforces the existing Quality, Quantity, and Quickness (3Q) objectives. It is an intended outcome that requires validation, not a proven performance claim.

### 4.3 Launch boundary

The initial business remains a configurable synthetic data generation platform. The following are not part of the initial launch scope merely because they were discussed as future opportunities:

- Complete synthetic business environments.
- Connected end-to-end business-system databases for large-scale simulation.
- A commercial marketplace for datasets generated by customers or through the platform.
- A separate dataset curation/licensing operation.

These opportunities may inform future extensibility but must not expand initial requirements without a later decision.

---

## 5. Commercial model: unified platform usage

### 5.1 Evolution of the model

The discussion initially explored separate row allowances and platform/infrastructure allowances. The user clarified that these should not function as two independent paid allowances.

The intended model is one unified monthly usage capacity. The customer's combination of activity determines how much of that capacity is consumed.

A row count by itself is not a sufficient measure of resource demand. Two datasets with the same number of rows can differ materially in complexity, AI involvement, relationships, validation, remediation, storage, packaging, and delivery demand.

### 5.2 Working model

**A subscription provides an included monthly platform-usage allowance.** Multiple forms of platform activity draw from the same allowance.

Activities identified during the session include:

- AI assistance and dave interactions.
- Dataset generation and output complexity.
- Validation and quality checks.
- Remediation and repair processing.
- Dataset storage and retention.
- Packaging and download delivery/bandwidth.
- API requests and processing.
- Other backend/infrastructure demand.

A customer may use capacity primarily through AI conversations, or may know the requirements in advance and spend most of the allowance generating multiple datasets. Both patterns draw from the same unified usage capacity.

The user-facing model should not require customers to understand CPU, memory, token counts, storage I/O, or other low-level infrastructure measures. dataConfig must translate resource use into a comprehensible usage balance.

### 5.3 Terminology and measurement

The session used **Platform Usage** and **platform-usage allowance** as working terminology.

The assistant proposed **Platform Usage Credits (PUC)** as a possible name for the measurable balance. The user did not explicitly approve that exact label. It remains a naming proposal.

Internally, dataConfig will need resource metering and cost accounting. The customer-facing balance and internal cost model need not be identical. The platform may translate measured resource consumption into usage units or a monetary-equivalent balance, but the conversion, unit, and pricing mechanics are unresolved.

### 5.4 Output rows and customer expectations

For paid plans, row count is not intended to be an independent fixed monthly allowance that operates separately from platform usage. The number and complexity of rows a customer can produce depends on how the unified capacity is consumed by the workload.

Row output can still be used to explain typical plan capacity, monitor generation, and communicate practical expectations. Any published row examples must be framed carefully and validated against real workload data; they should not imply a guaranteed fixed row allowance unless later approved.

The free tier is a specific exception under consideration: it includes a proposed 5,000-row output allowance irrespective of the number of datasets, together with a small platform-usage allowance.

---

## 6. Free access and proposed subscription tiers

### 6.1 Free tier — proposed direction

The user proposed free access as a way for customers to experience the platform's capabilities before subscribing.

The free experience should include:
- Access to the platform.
- A combined output allowance capped at 5,000 rows, regardless of how many datasets are created within that allowance.
- A small amount of AI usage.
- A small amount of storage and other backend/platform usage.
- The ability to generate and download an initial package within the included limits.

The exact free allowance and whether it is one-time, recurring, or replenished on a schedule were not resolved. Abuse controls, account eligibility, and exact limits remain open.

### 6.2 Paid tiers — proposed prices

| Tier | Proposed monthly price | Status |
|---|---:|---|
| Base | $12 | Proposal |
| Growth | $20 | Proposal |
| Scale | $27 | Proposal |

The tiers should provide progressively greater included platform-usage capacity. The exact amount of capacity included in each plan is not established.

The tier names and prices are a starting pricing hypothesis, not approved launch pricing. The session did not establish row guarantees, storage quotas, AI quotas, or fixed resource limits for the paid tiers.

### 6.3 Pricing rationale and constraints

The tiers should be easy to understand and provide a natural progression from light to heavier business usage. Higher tiers should provide more included capacity and may offer a better effective value for larger commitments, but the exact progression must be supported by actual cost and usage evidence.

The earlier discussion of $10 / $20 / $25 was superseded by the user's $12 / $20 / $27 proposal. The current proposal is $12 / $20 / $27; neither set is approved pricing.

A rough early operating-cost illustration of approximately $40–$150 per month was discussed across application hosting, database, generation workers, storage/bandwidth, AI APIs, and miscellaneous expenses. This was an informal planning estimate, not a researched vendor quote, validated infrastructure design, complete cost model, or estimate of production-scale costs. It must not be used as a pricing decision.

Codex/development tools were identified as development overhead rather than direct per-dataset costs. The business cost model should distinguish fixed operating overhead from variable customer-driven usage.

---

## 7. Overage and billing behavior

### 7.1 Agreed billing direction

Customers may continue using the platform after their included monthly usage capacity is exhausted. Additional usage is billed automatically in **$20 overage increments**.

The customer should be able to see how close they are to exhausting included capacity and how much overage has accumulated.

### 7.2 Notification thresholds

Customers may configure custom overage notification thresholds, such as $5, $25, or $50.

These thresholds are notifications only:
- Reaching a threshold triggers a notification.
- Reaching a threshold does not itself trigger a charge.
- Reaching a threshold does not stop usage.
- A $5 threshold, for example, alerts the customer at $5; the customer is not charged $5 at that point.

The user clarified that the default spending limit is off. The session did not define a hard stop limit or authorize a default automatic usage block.

### 7.3 Overage charging events

The user established three charging events:

1. **Subscription billing anniversary:** Charge the recurring subscription fee.
2. **Each additional $20 of overage:** Charge each accumulated $20 increment when it is reached.
3. **Last calendar day of the month:** Charge any remaining overage balance below $20.

Example: If a customer accumulates $47.50 of overage during a month:
- Charge $20 when the first $20 increment is reached.
- Charge another $20 when the next $20 increment is reached.
- Charge the remaining $7.50 on the last calendar day of the month.

If the customer accumulates $12 of overage and never reaches $20, the $12 is charged on the last calendar day of the month.

This creates two distinct clocks:
- Subscription and included-allowance renewal follow the customer's subscription anniversary.
- Residual overage settlement follows the calendar month's last day.

Detailed payment processor behavior, failed-payment handling, tax treatment, refunds, proration, disputes, and invoice presentation were not defined.

### 7.4 Allowance reset

**Agreed decision:** Monthly included usage capacity resets on the customer's subscription anniversary, not on the first day of each calendar month.

The recurring subscription fee and included allowance therefore align to the customer's subscription cycle. This does not change the calendar-month settlement of residual overage under $20.

---

## 8. Future commercial and product opportunities

These are proposals outside initial launch scope. They are preserved because they may affect long-term product strategy and future organizational roles, but they are not approved launch requirements.

### 8.1 Future opportunity: end-to-end synthetic business environments

The user identified the possibility of generating complete business-system environments rather than individual datasets. This could include connected databases representing multiple business functions and enable large-scale simulations of business activity.

The user did not define a specific scope or workflow in this session.

**Status:** Future product opportunity; not initial launch scope.

**Implications:** Could eventually extend dataConfig from dataset generation infrastructure into synthetic business-environment generation and simulation. It may require broader configuration, relationship, temporal behavior, orchestration, and scale capabilities. No new architecture or implementation requirement is approved here.

### 8.2 Future opportunity: dataset IP, curation, and downstream licensing

The user proposed that dataConfig could establish ownership or commercialization rights over datasets generated through its platform, then identify and commercialize especially repeatable, popular, or valuable industry datasets.

The envisioned downstream operation could:
1. Monitor generated outputs for potentially reusable or commercially valuable dataset patterns.
2. Identify recurring/popular industry dataset needs.
3. Review and improve candidate datasets.
4. Curate approved datasets into a dataConfig-hosted catalog or marketplace.
5. License or sell those datasets to other customers.

The user described this as an addition beyond the initial launch scope.

**Status:** Commercial proposal / future opportunity only. No ownership or resale right is established by this session.

**Critical unresolved boundary:** The company cannot assume that it owns every dataset a customer creates merely because the customer uses the platform. Rights would need to be explicitly established through customer agreements and reviewed for customer-owned information, confidential/proprietary business logic, privacy, contractual restrictions, licensing, and applicable law. Customer permissions, opt-in/opt-out, exclusion rules, de-identification/abstraction standards, review authority, and takedown processes remain unresolved.

**Organizational implication:** Session 021 — Roles should consider whether a distinct dataset curation, quality review, licensing, or commercial intelligence function is needed. This is not a decision to create a team or role.

---

## 9. Decisions and status register

| ID | Decision / direction | Status | Rationale / boundary |
|---|---|---|---|
| S018-01 | The fundamental problem is lack of accessible, scalable infrastructure for realistic, customized synthetic data generation at speed, scale, and reliability with limited manual development, maintenance, and remediation. | Agreed | Distinguishes the platform opportunity from isolated scripts and AI tools. |
| S018-02 | The initial business sells access to synthetic data generation infrastructure, not merely individual datasets. | Agreed | Consistent with customer-led self-service and reusable configuration direction. |
| S018-03 | Customers use the platform to define requirements, configure, generate, validate/refine, and retrieve/reuse datasets and configurations. | Agreed direction | Extends existing Workbench and Generation Program direction at Product level. |
| S018-04 | The value proposition is saving time, development effort, and maintenance burden while improving speed, scale, and reliability. | Agreed direction | Builds on existing 3Q objectives; performance claims still require validation. |
| S018-05 | Paid usage is represented by one unified monthly platform-usage capacity consumed by combined platform activity, not separate independent row and infrastructure allowances. | Agreed commercial direction | Reflects variable workload costs and different customer usage patterns. |
| S018-06 | The free tier should include a 5,000-row output cap irrespective of dataset count, plus a small AI/storage/backend usage allowance. | Proposed | Exact limits and renewal behavior remain open. |
| S018-07 | Proposed paid tiers are Base $12/month, Growth $20/month, and Scale $27/month. | Proposed | Prices and included capacity require research and cost validation. |
| S018-08 | Overages are automatically charged in $20 increments when each increment is reached. | Agreed commercial direction | Remaining balance below $20 is settled at month-end. |
| S018-09 | Custom overage thresholds are notifications only; default spending limit is off. | Agreed direction | Customer visibility without a default hard usage block. |
| S018-10 | Subscription fee and included usage capacity renew on the customer's subscription anniversary. | Agreed | Aligns allowance period to the subscription cycle. |
| S018-11 | Remaining overage below $20 is charged on the last calendar day of the month. | Agreed | Separates residual settlement from subscription anniversary. |
| S018-12 | Complete synthetic business environments and large-scale simulation are future opportunities, not initial launch requirements. | Proposal / future opportunity | Preserves long-term direction without expanding MVP. |
| S018-13 | dataConfig may curate and license selected industry datasets generated through platform use. | Proposal / future opportunity | Requires legal rights, customer permissions, privacy safeguards, and governance; no ownership is assumed. |
| S018-14 | “Platform Usage Credits” is a possible customer-facing name for the unified allowance. | Proposal | Exact terminology was not approved. |

---

## 10. New or changed product requirements, principles, and constraints

This session establishes Product-level direction but does not create detailed technical implementation requirements.

### 10.1 Product-level requirements to carry forward

- The commercial model must support customer-led self-service access to the generation infrastructure.
- The product should make the end-to-end generation process more repeatable and reduce manual development, ongoing maintenance, and remediation burden.
- The usage model should account for multiple kinds of platform activity, not only output row count.
- The customer-facing usage experience should make included capacity, current consumption, and approaching overage understandable.
- The free-tier concept should allow a meaningful trial while bounding output and resource consumption.
- Paid tiers should bundle one unified usage allowance rather than independent paid row and infrastructure quotas.
- The product should support automatic $20 overage billing under the agreed direction, with custom notification thresholds and clear usage visibility.
- Subscription allowances should reset on the subscription anniversary; residual overage below $20 should settle at calendar month-end.

These are product/business requirements to refine in Session 019 and validate in Research. They do not specify the metering algorithm, provider APIs, billing implementation, database schema, or payment processor.

### 10.2 Constraints

- Do not treat row count as a sufficient proxy for generation cost.
- Do not represent proposed tier prices or row examples as guaranteed commercial commitments.
- Do not assume customer dataset ownership transfers to dataConfig.
- Do not bring future business simulations or dataset resale into initial launch scope without an explicit later decision.
- Preserve Session 017 storage, retention, deletion, and repeat-download rules; this session does not supersede them.
- Preserve Session 007 customer-led guided self-service and customer authority over requirements.

---

## 11. Open questions, assumptions, risks, and incomplete work

### 11.1 Metering and platform economics

- What is the actual unit or customer-facing representation of unified platform usage?
- Should the balance be displayed as credits, dollar-equivalent usage, or another abstraction?
- How should AI token/model costs, compute, memory, validation, repair, storage, packaging, bandwidth, and API requests translate into consumption?
- How should different generation complexities be priced fairly?
- Which operations should be included, free, or charged at different rates?
- What margin is required above direct infrastructure/provider costs?
- How should fixed operating costs, payment processing, support, development tools, and other overhead be allocated?
- How should failed jobs, cancelled jobs, retries, and remediation consume usage?
- Should usage be reserved/estimated before generation and reconciled to actual usage afterward?
- How should usage be reported when an operation spans a subscription renewal or calendar-month boundary?

### 11.2 Tier and free-plan design

- Are $12 / $20 / $27 sustainable and appropriate after customer and competitor research?
- How much unified usage capacity should each paid tier include?
- What is the free plan's small platform-usage allowance?
- Is the free allowance one-time, monthly, or otherwise replenished?
- Is the 5,000-row free cap cumulative across the account, per billing period, or another scope?
- What abuse prevention and account eligibility controls are appropriate?
- Should the tiers differ only by capacity or also by features, collaboration, support, API access, or retention?

### 11.3 Billing and customer controls

- What happens if an overage charge fails?
- What happens if a payment method is invalid or a customer disputes a charge?
- What tax, refund, proration, cancellation, and invoice rules apply?
- What is the precise notification schedule and channel?
- Does the product eventually offer a true hard spending cap, separate from notification thresholds?
- How are anniversary resets and calendar-month overage settlement presented on invoices?
- What happens to accumulated overage when a subscription is cancelled or downgraded?

### 11.4 Storage and retention

- How should retained dataset storage contribute to unified platform usage?
- Is storage metered continuously, at a snapshot, or by another method?
- How does the usage model interact with Session 017's until-deleted retention baseline and storage-limit enforcement?
- Are downloads and repeat downloads charged differently? Session 017 establishes repeat downloads reuse the retained ZIP; cost treatment remains open.

### 11.5 Dataset commercialization and rights

- What rights, if any, can dataConfig obtain over generated outputs?
- Can customers opt in to allow selected outputs or derived patterns to be reused?
- What customer data, proprietary logic, or identifying information must never be commercialized?
- What review, abstraction, validation, provenance, and takedown controls are required?
- Who owns improvements or derivatives?
- What is the relationship between customer-owned datasets and a shared catalog?
- Is there sufficient demand and a defensible value proposition for a dataset marketplace?

### 11.6 Assumptions and risks

- The platform can deliver meaningfully better speed, scale, reliability, and reduced remediation than ad hoc tools; this is a product hypothesis to validate.
- Unified usage can be measured and explained in a way customers consider fair and predictable.
- Low entry pricing can cover costs if allowances and overages are designed correctly.
- Complex AI-assisted workflows may create variable costs that are difficult to predict without metering and workload benchmarks.
- Automatic overages can create customer trust risk if usage visibility and notifications are unclear.
- Dataset commercialization creates significant contractual, privacy, confidentiality, and reputational risk if rights and safeguards are not explicit.

---

## 12. Dependencies and lifecycle implications

### Upstream dependencies

- Session 007 customer-led self-service, use cases, 3Q value proposition, and delivery priorities.
- Session 008 configuration model and customer authority.
- Sessions 012–013 deterministic generation, validation, repair, and acceptance boundaries.
- Sessions 015–017 Workbench, orchestration, history, artifact delivery, storage, and retention.

### Downstream implications

- **Session 019 — Requirements & Roadmap:** translate the agreed business model into product requirements, scope boundaries, measurable outcomes, usage visibility needs, and roadmap sequencing. Do not finalize billing implementation or exact capacity economics.
- **Session 020 — Target Customers & Use Cases:** identify which customer types and use cases are most affected by the problem and how usage patterns differ.
- **Session 021 — Roles:** consider future dataset curation/quality/commercialization responsibilities as a proposal, not a committed team.
- **02 — Research:** validate customer pain, alternatives, willingness to pay, competitor positioning, pricing, hosting/database/compute/storage/bandwidth/AI costs, payment processing, and legal feasibility of dataset commercialization.
- **03 — Design:** eventually design clear usage visibility, tier comparison, notifications, and billing transparency after product requirements are established.
- **04 — Development Planning:** later define metering architecture, resource attribution, usage accounting, billing event handling, and payment integration after research and product requirements.
- **08 — Growth:** may eventually own pricing optimization, commercial packaging, customer usage analytics, and launch monetization; no pricing implementation is authorized by this session.

---

## 13. Next steps and recommended next session

**Recommended next session: 019 — Requirements & Roadmap (01 — Product).**

Recommended focus:
1. Translate the agreed problem and business model into product-level requirements.
2. Establish initial release boundaries and distinguish launch requirements from future opportunities.
3. Organize requirements around customer outcomes and the existing Workbench, Library, Generation Program, generation/validation, storage, and delivery foundations.
4. Identify dependencies, priorities, and roadmap sequencing at Product altitude.
5. Carry unified platform usage and billing as product requirements/hypotheses, without inventing exact metering rates or technical implementation.
6. Keep business environment simulation and dataset commercialization explicitly outside initial release scope unless a later decision changes that boundary.

Session 019 should reference this record, the Product problem and business model documents, Product context, relevant architecting sessions, and the existing requirements/roadmap placeholders.

---

## 14. What future sessions need to know

A future AI should carry forward the following without needing to reread this entire session:

1. **Problem:** Businesses can use AI and Python scripts to generate synthetic data in pieces, but doing it at scale, quickly, reliably, and with little remediation is difficult. dataConfig aims to provide accessible, scalable infrastructure for realistic customized synthetic data.
2. **Initial business model:** Customers buy access to the self-service synthetic data generation infrastructure. They define requirements, configure, generate, validate/refine, and retrieve/reuse data and configurations. This is not a staff-operated managed service.
3. **Value proposition:** Save time, development effort, and maintenance burden while improving speed, scale, and reliability. This is an intended outcome, not yet a validated performance claim.
4. **Unified usage:** Paid subscriptions include one monthly platform-usage allowance consumed by a combination of AI assistance, generation, validation, remediation, storage, delivery, API activity, and other backend demand. Rows are not a separate paid quota. Workload complexity matters.
5. **Free tier proposal:** 5,000 output rows across any number of datasets, plus a small amount of AI/storage/backend usage. Exact allowance and renewal are open.
6. **Paid tier proposal:** Base $12/month, Growth $20/month, Scale $27/month. Prices and included capacity are proposals, not approved pricing.
7. **Overages:** Additional usage is charged in $20 increments as each increment is reached. A remaining amount under $20 is charged on the last calendar day of the month.
8. **Notifications:** Customers can configure custom overage notification thresholds (e.g. $5); thresholds notify only and do not charge or stop usage. Default spending limit is off.
9. **Reset:** Subscription fee and included allowance renew on the customer's subscription anniversary. Residual overage under $20 settles on the calendar month's last day.
10. **Terminology:** “Platform Usage” is working language. “Platform Usage Credits” was suggested but not explicitly approved.
11. **Future business simulations:** Complete connected business-system databases and large-scale synthetic simulations are future opportunities, not initial launch scope.
12. **Future dataset commercialization:** The user is interested in dataConfig obtaining rights to selected outputs and curating/licensing popular industry datasets downstream. This is only a proposal; do not assume ownership of customer datasets. Legal, privacy, confidentiality, permission, and governance questions are unresolved.
13. **Roles implication:** Session 021 should consider whether a dataset monitoring, curation, quality, and licensing function is needed; no role/team has been approved.
14. **No explicit FEATURE SPEC callout** was made in Session 018. Future opportunities should not be represented as formal feature specifications based on this session.
15. **Next session:** Session 019 — Requirements & Roadmap. Maintain 25,000-ft Product altitude and do not jump into market validation, detailed pricing research, UI design, or technical implementation.

---

## 15. Repository references

### Current Product files
- [Product context](../CONTEXT.md)
- [Problem definition](../problem-definition.md)
- [Business model](../business-model.md)
- [Requirements](../requirements.md)
- [Roadmap](../roadmap.md)
- [Target customers](../target-customers.md)
- [Use cases](../use-cases.md)
- [Product vision](../vision.md)
- [Roles](../roles/)

### Upstream architecting records
- [Session 001 — Birth](../../00_architecting_sessions/001-birth.md)
- [Session 003 — Generation, Validation, Privacy & Platform Direction](../../00_architecting_sessions/003-generation-validation-privacy-and-platform-direction.md)
- [Session 004 — Product & Architecture Baseline](../../00_architecting_sessions/004-product-and-architecture-baseline.md)
- [Session 007 — Gap Analysis](../../00_architecting_sessions/007-gap-analysis.md)
- [Session 008 — Configuration Model & Management](../../00_architecting_sessions/008-configuration-model-and-management.md)
- [Session 015 — Workbench Architecture & Workflow](../../00_architecting_sessions/015-workbench-architecture-and-workflow.md)
- [Session 016 — Generation Program & Execution Orchestration](../../00_architecting_sessions/016-generation-program-and-execution-orchestration.md)
- [Session 017 — Storage, History & Delivery](../../00_architecting_sessions/017-storage-history-and-delivery.md)

### Shared project knowledge
- [Decision log](../../_shared/decision-log.md)
- [Project Brain](../../CONTEXT.md)
- [Command Center map](../../command_center/data/project.json)

---

## 16. Closeout

Session 018 closes with the foundational problem definition and initial business model established. The unified platform-usage commercial direction and billing behavior are sufficiently defined to inform Product requirements, while pricing, allowances, metering economics, legal terms, and future commercialization remain open.

The next planned work is Session 019 — Requirements & Roadmap. No implementation, vendor selection, market validation, or pricing finalization is authorized by this session.


---

## Session 019 amendment — Commercial model status (2026-12-16)

Session 019 revisited the commercial direction without making a final paid-pricing decision. The Session 018 subscription proposal is **not silently replaced**. The $12 / $20 / $27 monthly tiers remain one candidate model. Session 019 adds a competing alternative: pure usage-based billing with no subscription fee. The two options are to be compared during Research before selecting a paid model.

The free tier remains as documented in Session 018, including the 5,000-row output allowance. Session 019 confirms that beta customers roll into production free-tier accounts with that allowance. The separate $15 beta generation allowance is free, tracked, exclusive to beta, and does not carry over into production. Session 019 does not redefine free-tier renewal mechanics.

The exploratory usage-only concept raised in Session 019 included a card on file, a possible welcome usage amount, month-end billing, customer-set spending limits, monthly usage-cost visibility, and immediate settlement of an outstanding statement when an account is deleted. These details are **not approved commercial requirements**; no welcome amount, rates, metering unit, billing timing, or limit behavior was finalized. Any welcome balance would be separate from the beta $15 allowance.

Accordingly, the earlier subscription and overage mechanics in this session remain a documented candidate, subject to comparison with the usage-only alternative. Session 019's Research handoff is the controlling next step for paid commercial model selection.
