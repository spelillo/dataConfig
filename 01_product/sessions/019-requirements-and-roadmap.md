# Session 019 — Requirements & Roadmap

**Session:** 019  
**Date:** 2026-12-16  
**Lifecycle stage:** 01 — Product (25,000 ft)  
**Status:** Closed — core product requirements, beta direction, validation principles, and roadmap structure established; commercial model comparison and several quantitative limits remain open.  
**Objective:** Translate the established dataConfig product proposition and architecture into product-level requirements, measurable outcomes, launch/beta scope, commercial direction, and a sequenced roadmap without moving into UI design or implementation planning.

---

## 1. Executive summary

Session 019 converted the Product-stage problem and business model established in Session 018 into a clearer set of requirements and release direction.

The product's core outcome remains **Quality, Quantity, and Quickness**, with reduced customer effort as a related benefit. All four previously established use cases are supported at launch: AI/ML training and evaluation; product development and demonstrations; software development and testing; and analytics and reporting. Intended use is an optional, editable, multi-select configuration question that informs dave and recommendations but does not restrict generation.

The initial product is a website-first Workbench with downloadable dataset delivery. A customer-facing API remains a future enhancement and must not delay the first release. The product should be designed so an API can be added later.

Generation quality is a hard acceptance gate, not a reported error percentage that permits invalid data to be delivered. The approved product direction is a three-stage validation model: validate configuration and a representative pilot before full generation; enforce constraints and validate batches during generation; and independently run Check-All against the complete dataset before delivery. Generation rules should prevent type, key, reference, required-field, and relationship errors by construction wherever possible. Incremental checks supplement but do not replace final full-dataset validation.

The preferred scale ambition is more than one million total records per generation request. Approximately 100,000 total records is an acceptable fallback if scaling materially beyond that is too expensive. The million-record target is an ambition subject to cost/performance research, not a guaranteed launch SLA.

The first public release will be an **open, free beta**. Anyone may register; invitation or manual approval is not required. Beta customers receive up to $15 of tracked generation usage at no charge. On transition to the normal production version, beta accounts roll over automatically into production free-tier accounts and receive the existing free-tier allowance of up to 5,000 output rows. The beta's $15 allowance is exclusive to beta and does not carry into production or become a recurring free-tier allowance.

The release model includes a dedicated `/test` environment for ongoing development and verification, with the first launch promoted to the normal production URL once ready. Continued feature development occurs in `/test`; validated changes should be straightforward to promote to production without disrupting customer data or service.

Free production accounts retain the Session 018 free-tier proposal, including the 5,000-row output allowance. Session 019 does not redefine its renewal mechanics. The paid commercial model remains unresolved: retain the proposed $12 / $20 / $27 subscription tiers as one candidate and evaluate a pure usage-based model with no subscription fee as an alternative. The latter was raised for comparison, not approved as a replacement.

Free accounts have a 90-day inactivity retention window. At day 60 of inactivity, dataConfig sends an email warning that account data is scheduled for deletion in 30 days. Meaningful account activity resets the inactivity clock. Paid-account retention remains governed separately by existing policy.

One explicit FEATURE SPEC was created: **Generation Interruption, Configuration Autosave & Resume**. It distinguishes an interrupted generation (stopped; not resumed) from an unfinished configuration (autosaved and resumable from the dashboard).

---

## 2. Governing context and prior decisions

Session 019 follows Session 018 — Business Model & Problem Definition and the upstream Architecting work, especially:

- Session 003: generation validation, platform direction, quality and scale foundations.
- Session 007: four customer use cases, customer-led self-service, downloadable outputs as the initial delivery path, and API as an additional path.
- Session 008: reusable configuration model and customer authority.
- Session 013: independent Check-All validation and accepted-output boundary.
- Session 015: Workbench flow, review/approval, progress, results, and history.
- Session 016: Generation Program lifecycle, cancellation, retries, execution history, and failure semantics.
- Session 017: storage, history, ZIP delivery, retention, and deletion.
- Session 018: problem definition, business model, free tier, and proposed $12/$20/$27 subscriptions.

The newest session controls only the topics it substantively addresses. Session 019 does not erase unrelated approved architecture decisions.

---

## 3. Product outcomes and use cases

### 3.1 Core outcomes

**Approved product direction:** Quality, Quantity, and Quickness remain the three central outcome dimensions. Reduced customer effort is an additional measurable benefit.

- **Quality:** Output satisfies schemas, types, keys, relationships, required fields, configured constraints, and business logic.
- **Quantity:** The platform can generate large volumes of coherent, interconnected records, not merely many isolated rows.
- **Quickness:** Customers can configure and generate useful datasets efficiently, with clear progress for longer jobs.
- **Effort reduction:** Reduce manual scripting, development, maintenance, and remediation customers would otherwise perform.

Suggested positioning retained from discussion:

> dataConfig enables customers to quickly generate large quantities of high-quality synthetic data across complex, interconnected datasets, while preserving the structural relationships, dependencies, and constraints that make the data usable.

This is an intended value proposition, not a proven performance claim.

### 3.2 Supported use cases

All four use cases are supported at launch:

1. AI/ML training and evaluation.
2. Product development and demonstrations.
3. Software development and testing.
4. Analytics and reporting.

The intended-use question is optional and multi-select. Customers may change selections during configuration. It provides context to dave and informs recommendations; it does not restrict generation or create separate onboarding workflows.

### 3.3 Launch delivery boundary

- Initial launch is website Workbench plus downloadable dataset delivery.
- Customer-facing API generation/retrieval is a future enhancement.
- Product architecture should remain API-ready, but API delivery must not delay the website-first release.
- Autonomous business simulations and complete synthetic business environments remain future opportunities, not launch requirements.

---

## 4. Generation scale and performance expectations

### 4.1 Record-volume direction

The user prefers generation above one million records. If the additional cost of scaling materially beyond 100,000 records is too high, 100,000 total records is acceptable.

- **Preferred ambition:** More than 1,000,000 total records per generation request across the complete dataset.
- **Acceptable fallback:** Approximately 100,000 total records per request.
- Counts refer to the total across all tables, not a per-table promise.
- These are product-scale targets for evaluation, not a launch guarantee or fixed SLA.
- Research and technical planning must compare the incremental cost and performance implications of 100K versus 1M+.

The product should communicate meaningful progress for large jobs. Exact completion-time commitments remain undefined pending measurement.

### 4.2 Speed and progress

The product should begin approved generation promptly and show meaningful progress, including generated, validated, failed, and remaining work where available. Estimated completion may be shown when there is a defensible estimate. No numeric SLA was approved.

---

## 5. Quality and validation requirements

### 5.1 Quality is an acceptance gate

**Approved:** dataConfig must deliver valid datasets, not datasets accepted merely because an error percentage is displayed.

A dataset is successful only after required validation passes. The platform must not silently reduce requested counts, relax customer rules, or expose failed/partial output as a successful deliverable.

### 5.2 Three-stage validation model

**Approved product direction: validate before, validate during, validate after.**

1. **Before full generation**
   - Validate configuration, schema, column types, required fields, primary/foreign keys, dependency definitions, cardinality, and compatibility of configured rules.
   - Generate a representative pilot across relevant tables in dependency-aware order.
   - Check pilot records for type correctness, valid keys/references, required values, relationships, and business rules.
   - If the pilot fails, correct the configuration or generation instructions before proceeding.
   - Pilot success approves the generation approach; it does not prove the full dataset is valid.

2. **During generation**
   - Enforce generation constraints by construction wherever possible.
   - Generate in controlled, dependency-aware batches.
   - Use actual parent keys when generating child records; do not rely on unconstrained invented foreign-key values.
   - Validate completed batches and isolate failures for bounded repair or regeneration.
   - Show meaningful progress and distinguish generated, validated, failed, and remaining records.

3. **After generation**
   - Run independent Check-All against the complete dataset.
   - Verify requested record counts and all required integrity, schema, relationship, and business-rule constraints.
   - Only fully accepted output can be marked successful and delivered.

The generator and validator should not rely on exactly the same logic for critical checks; independent validation reduces the risk that a shared flawed rule allows invalid data to pass. Incremental checks do not replace final full-dataset validation.

### 5.3 Error prevention principles

Product requirements should make the following errors difficult to create:

- Wrong data type: typed column definitions and constrained value generation.
- Invalid foreign key: child records reference actual generated parent keys.
- Duplicate primary key: controlled key allocation and uniqueness enforcement.
- Missing required data: required-field rules enforced during generation.
- Invalid relationships: dependency-aware generation and cardinality rules.
- Incomplete output: explicit count targets and final completeness checks.
- Invalid business logic: rules applied during generation and independently checked afterward.

Detailed algorithms and implementation belong in Development Planning.

---

## 6. Beta, registration, and release strategy

### 6.1 Open beta

**Approved:**
- First public release is a beta.
- Anyone can register.
- Registration is not invitation-only and does not require manual approval.
- Beta usage is free.
- Each beta customer receives up to $15 of tracked generation usage.
- The $15 allowance is a beta-only cap, not a recurring free-tier allowance.
- Once the beta allowance is exhausted, additional generation is unavailable under the free beta allowance.
- Usage is tracked internally to understand cost, demand, and capacity.

No decision was made that a payment card is required during free beta registration.

### 6.2 Beta-to-production rollover

**Approved:**
- Existing beta accounts automatically roll over to the normal production version.
- They become production free-tier accounts by default.
- The existing free-tier allowance of up to 5,000 output rows applies to these accounts.
- The beta $15 allowance does not carry over and does not become recurring production credit.
- Beta accounts are not automatically enrolled in a paid subscription or paid usage arrangement.

The 5,000-row free allowance is retained from Session 018; Session 019 does not establish new renewal or reset mechanics.

### 6.3 Test and production environments

**Approved product/release direction:**
- A dedicated dataConfig `/test` environment is used during development to build, test, and evaluate the product.
- When the first version is considered ready for launch, it is deployed to the normal production URL.
- Ongoing feature enhancements continue in `/test`.
- Changes should be straightforward to promote from test to the live version after verification.
- Production promotion must not disrupt the live customer experience or lose customer accounts, configurations, datasets, or history.

The exact hosting topology, whether `/test` is implemented as a path or separate deployment target, promotion workflow, data migration, and rollback mechanics are not decided here.

---

## 7. Free tier, inactivity, and retention

### 7.1 Free-tier allowance

The existing Session 018 free-tier proposal remains in place:
- Free access to the platform.
- Up to 5,000 output rows under the existing free-tier allowance.
- The 5,000-row allowance is separate from the $15 beta-only usage allowance.
- The Session 018 free-tier definition is retained; Session 019 does not decide whether or how the allowance renews.

### 7.2 Inactive free-account policy

**Approved:**
- Free-account data is retained for 90 days after the account becomes inactive.
- At day 60 of inactivity, send an email warning that account data is scheduled for deletion in 30 days.
- If the account remains inactive through day 90, its account data is deleted.
- Meaningful customer activity resets the inactivity clock.

Meaningful activity includes logging in and actively using dataConfig, such as creating/editing configurations, generating datasets, or managing datasets. Automated system activity and email delivery do not reset inactivity.

### 7.3 Scope and interaction with existing retention policy

This 90-day inactivity policy is a specific rule for free accounts. Paid-account retention remains governed separately by the existing Session 017 policy unless a later decision changes it.

The exact deletion scope, grace handling for bounced email, legal holds, and treatment of data needed for security, accounting, or legal obligations remain to be defined in later policy and technical work. The customer-facing promise must be reconciled with applicable legal and compliance requirements before launch.

---

## 8. Commercial model: retain subscription tiers and evaluate usage-only alternative

### 8.1 Existing subscription option remains a candidate

Session 018 proposed the following monthly subscription tiers:

| Tier | Proposed monthly price | Status |
|---|---:|---|
| Base | $12 | Proposal |
| Growth | $20 | Proposal |
| Scale | $27 | Proposal |

The existing unified platform-usage allowance concept, overage direction, and related billing mechanics remain documented as the subscription candidate. Prices and commercial mechanics are not approved final pricing.

### 8.2 New alternative for comparison

The user wants to consider a **usage-based-only model with no subscription fee** and compare it against the $12 / $20 / $27 subscription tiers.

The usage-only model is an alternative under evaluation, not an approved replacement. Session 019 did not establish final metering units, rates, minimum charges, payment timing, spending controls, or usage limits for this alternative.

An earlier Session 019 discussion suggested a card on file, welcome usage, month-end billing, customer-set limits, monthly cost visibility, and immediate settlement on account deletion. These were exploratory elements of the usage-only idea; they are not all finalized requirements. In particular, the welcome amount is distinct from the beta's $15 allowance and has no approved amount or eligibility rule.

### 8.3 Required comparison

Research should compare both options using:
- Customer comprehension and predictability.
- Willingness to pay and conversion.
- Revenue predictability.
- Variable cost coverage and gross margin.
- Fairness across simple and complex workloads.
- Billing transparency and spending controls.
- Payment processing and collection risk.
- Operational complexity and customer support burden.
- Fit with the retained free tier.

The free tier should remain as defined in Session 018, including the 5,000-row allowance, while the paid commercial options are compared. No decision was made to replace the free tier with the usage-only proposal.

---

## 9. FEATURE SPEC — Generation Interruption, Configuration Autosave & Resume

**Designation:** Explicitly requested as FEATURE SPEC by the user.  
**Status:** Captured as a product feature specification for later design and development; not implemented.

### 9.1 Purpose

Prevent customers from accidentally losing configuration progress or unknowingly interrupting an active generation. Configuration work must be automatically saved and resumable. Active generation must stop if the customer closes the browser/tab or logs out; it must not continue in the background.

### 9.2 Active generation interruption

When a customer attempts to close the tab/browser while dataset generation is actively running:
- Request the browser's native leave-page confirmation.
- The warning must communicate that closing the browser will stop the active generation.
- If the customer confirms leaving, generation stops.
- If the customer cancels leaving, the browser remains open and generation continues.
- The warning appears only while generation is actively running.

The browser controls the exact wording and appearance of native tab-close warnings. dataConfig can request the native confirmation but cannot guarantee custom text.

When a customer attempts to log out during active generation:
- Display a dataConfig-controlled confirmation popup.
- Warn that logging out will stop the active generation.
- Allow the customer to cancel logout and return to generation.
- If the customer confirms, stop generation and complete logout.
- Do not display this warning when generation is not actively running.

### 9.3 Configuration autosave

During Workbench configuration:
- Automatically save configuration progress as the customer works.
- Preserve completed steps, entered values, selections, and applicable settings.
- Autosave throughout the process, not only when moving between steps.
- No manual save action should be required.
- Closing the tab/browser or logging out during configuration must not lose saved progress.
- No interruption warning should appear merely because a customer leaves during configuration.

### 9.4 Resume from dashboard

When a customer returns after leaving during configuration:
- The dashboard displays an identifiable resume-progress option for the unfinished configuration.
- Selecting it reopens the Workbench at the appropriate saved progress.
- Previously completed steps and entered information are restored.
- The customer can continue editing from where they left off.

### 9.5 Interrupted generation outcome

If generation stops because the customer closes the browser or confirms logout:
- Mark the generation as interrupted or cancelled, not completed.
- Do not present incomplete output as a successful downloadable dataset.
- Preserve accurate generation status and execution history.
- The customer initiates a new generation attempt; the interrupted job is not assumed to resume.

This preserves Session 016's cancellation/event semantics and Session 017's rule that only accepted complete output is deliverable.

### 9.6 Acceptance criteria

1. Closing a tab during active generation triggers a native browser confirmation.
2. Confirming departure stops active generation.
3. Cancelling departure allows generation to continue.
4. Logging out during active generation triggers a dataConfig confirmation popup.
5. Confirming logout stops generation before logout completes.
6. No interruption warning appears during ordinary configuration or dashboard activity.
7. Configuration changes are automatically saved throughout the Workbench process.
8. Leaving during configuration preserves saved progress.
9. Returning to the dashboard exposes a resume-progress option for unfinished configurations.
10. Resuming restores saved configuration and appropriate workflow position.
11. Interrupted generation is never represented as a successful completed deliverable.

### 9.7 Boundaries and unresolved questions

- This specification defines product behavior, not implementation.
- Technical approach for browser lifecycle handling, session state, autosave frequency, conflict resolution, and generation cancellation remains open.
- The feature must align with Generation Program cancellation and append-only history in Session 016.
- The feature must align with Workbench flow in Session 015 and storage/delivery rules in Session 017.
- No background generation after tab/browser close or logout is permitted under this direction.

---

## 10. Roadmap structure

The user confirmed the three-part roadmap structure:

### A. Initial beta / first usable release
The first release should provide the complete core customer journey through the website:
- Open registration and account creation.
- Free beta access with tracked $15 generation allowance per customer.
- Workbench configuration and the four supported use cases.
- Dataset generation with schema/relationship rules.
- Pre-generation pilot validation, incremental batch validation, and independent final Check-All.
- Progress visibility and cancellation/interruption behavior.
- Downloadable accepted datasets.
- Configuration autosave and resume behavior.
- Customer dashboard and generation history.
- Test-to-production release process.

This is a product-level scope grouping. Exact launch gates, prioritization, and feature-by-feature release acceptance must be elaborated before beta readiness.

### B. Post-beta
- Continuous feature enhancements developed and evaluated in `/test`, then promoted to production.
- Refine the Workbench and generation experience using beta feedback.
- Refine scale, performance, and reliability based on observed usage and cost.
- Finalize commercial model after research: subscription tiers or usage-only.
- Activate paid availability only after billing model, metering, spending controls, and operational policies are established.

### C. Future
- Customer-facing API generation/retrieval.
- More advanced integrations and automation.
- End-to-end synthetic business environments and autonomous business simulations, subject to later scope decisions.
- Other longer-term opportunities retained in Session 018.

The roadmap is a sequencing framework, not a committed schedule. Dates and release durations were not set.

---

## 11. Decisions and status register

| ID | Decision / direction | Status |
|---|---|---|
| 019-01 | Initial launch is website Workbench and downloadable delivery; API is future, with API-ready direction. | Approved |
| 019-02 | All four established use cases are supported at launch; intended use is optional, editable, multi-select context only. | Approved |
| 019-03 | Quality, Quantity, Quickness and reduced effort are product outcomes. | Approved |
| 019-04 | Preferred scale ambition is above 1M total records; ~100K acceptable if higher scale is materially more expensive. | Approved direction; cost/performance validation open |
| 019-05 | Use validate-before, validate-during, validate-after; full independent Check-All remains mandatory. | Approved |
| 019-06 | Beta uses open registration and is free. | Approved |
| 019-07 | Beta allowance is $15 of tracked generation usage per customer; no charge during beta. | Approved |
| 019-08 | Beta accounts roll into production free accounts with existing 5K-row free allowance; beta $15 does not carry over. | Approved |
| 019-09 | Dedicated `/test` environment supports development; validated changes are promoted to normal production URL. | Approved product direction; topology open |
| 019-10 | Free-account data retention is 90 days after inactivity; email warning at day 60; meaningful activity resets clock. | Approved |
| 019-11 | Meaningful activity includes login and active feature use; automation/email do not reset inactivity. | Approved |
| 019-12 | Session 018 free tier remains; 5K-row allowance is retained and renewal mechanics are not redefined. | Approved |
| 019-13 | Compare usage-only/no-subscription against proposed $12/$20/$27 subscription tiers. | Approved research direction; model unresolved |
| 019-14 | FEATURE SPEC for generation interruption, configuration autosave, and resume is documented. | Proposed feature specification for later design/development |

---

## 12. Open questions, risks, and assumptions

### Commercial
- What usage-only metering unit and rates would be understandable and sustainable?
- Does a usage-only model include an initial welcome balance, and if so, how much and for whom?
- What is the payment timing and spending-limit behavior under usage-only billing?
- Which model performs better against customer willingness to pay, predictability, margin, and support complexity?
- What are the exact included capacities and overage rules if subscription tiers remain?

### Free tier and beta
- What precisely constitutes the 5,000-row package and does it renew? Session 018's existing terms remain in force until decided.
- Does beta registration require a payment method? Not decided.
- What happens when beta allowance is exhausted beyond blocking additional generation? Detailed UX not decided.
- How is beta-to-production account and artifact migration validated?

### Scale and validation
- What are realistic cost/performance differences between 100K and 1M+ records?
- What batch sizing and progress estimates are appropriate?
- What quantitative performance targets can be supported without compromising validation?
- How are independent validator rules maintained and tested?

### Retention and privacy
- Exact scope of “account data” deletion after 90 days needs definition.
- Email deliverability failures, legal holds, accounting records, and statutory retention obligations need policy review.
- The free-account inactivity policy must be reconciled with existing account deletion and data retention architecture.

### Release and feature specification
- Exact test environment topology and deployment promotion method remain open.
- Autosave frequency, conflict resolution, and browser close behavior require design/technical planning.
- Native browser warning text cannot be fully controlled.
- Generation interruption and cancellation must align with Session 016 execution semantics.

### Assumptions not to elevate into decisions
- No numeric generation-time SLA.
- No final paid pricing.
- No final usage-only metering unit/rate.
- No automatic paid enrollment on beta rollover.
- No recurring production free usage credit beyond the retained 5K-row allowance.
- No background generation after customer closes tab/browser or logs out.

---

## 13. Dependencies and implications for other lifecycle stages

### Research (02)
- Compare subscription and usage-only commercial models.
- Validate willingness to pay and usage-metering comprehension.
- Measure actual generation/validation/storage/AI costs at different dataset sizes.
- Research free-tier conversion, beta usage patterns, and abuse exposure.
- Assess inactive-account notice/deletion requirements and applicable legal obligations.

### Design (03)
- Design intended-use optional multi-select.
- Design generation progress, interruption warnings, configuration resume, and dashboard resume state.
- Design free-tier allowance visibility and beta-to-production communication.
- Design inactivity warning email and account status/deletion messaging.
- Design test-versus-production release experience only if customer-facing; internal deployment workflow belongs later.

### Development Planning (04)
- Translate validation stages into contracts between configuration validation, generation, incremental validation, and Check-All.
- Define cancellation and browser/session lifecycle behavior.
- Define autosave persistence and resume contracts.
- Define account activity events and 60/90-day inactivity lifecycle.
- Define beta allowance metering and free-tier rollover.
- Define environment separation, promotion, migration, and rollback requirements.
- Define paid billing only after commercial research selects a model.

### Development / Quality / Delivery
- Ensure generated output cannot be marked complete until independent Check-All passes.
- Verify generation interruption, autosave/resume, account rollover, inactivity warnings, and deletion behavior.
- Validate production promotion without loss of customer data.
- Beta exit criteria and public launch approval remain for later release planning.

---

## 14. Recommended next steps

1. Conduct Research-stage comparison of subscription tiers and pure usage-based billing.
2. Validate free-tier and beta unit economics, including the $15 beta allowance and 5K-row production allowance.
3. Research 100K versus 1M+ generation cost and performance.
4. Translate Session 019 requirements and FEATURE SPEC into Design and later Development Planning artifacts.
5. Define beta readiness/exit criteria and release gates after research and design.

**Recommended next session:** Session 020 — Product Requirements Review & Research Handoff (or the next planned Product session if the project sequence assigns a different topic). The next session should first inspect Session 019, the living Requirements and Roadmap documents, Session 018's commercial model, Sessions 013/015/016/017, and the decision log.

---

## 15. What future sessions need to know

- Product's core promise is high-quality, large-quantity synthetic data quickly, with less customer development and maintenance effort.
- All four use cases are in initial launch scope; intended use is optional context, not a gate.
- Website Workbench and downloads come first; API is future.
- Quality is binary acceptance for delivery: pilot before generation, batch checks during generation, and independent full Check-All afterward.
- More than 1M total records is the ambition; ~100K is acceptable if the incremental cost is too high. Do not promise a performance SLA yet.
- Beta is open registration, free, with $15 tracked generation allowance per customer.
- Beta accounts roll into production free accounts with the retained 5K-row free allowance; the $15 beta amount does not carry over.
- Free accounts have a 90-day inactivity retention window and day-60 warning email; meaningful activity resets the clock. Paid retention is separate.
- Use a dedicated `/test` environment for development and promote validated changes to production.
- The $12/$20/$27 subscription tiers remain a proposal. Pure usage-based billing with no subscription is a competing model to research, not an approved replacement.
- The only explicit FEATURE SPEC in this session is Generation Interruption, Configuration Autosave & Resume. Configuration is autosaved and resumable; active generation stops on close/logout and is not resumed.
- Preserve prior architecture authority: Session 013 Check-All, Session 015 Workbench, Session 016 Generation Program, Session 017 storage/history/delivery.
- Do not silently convert proposals or research alternatives into approved requirements.

---

## 16. Repository references

- [Product Context](../CONTEXT.md)
- [Product Requirements](../requirements.md)
- [Product Roadmap](../roadmap.md)
- [Business Model](../business-model.md)
- [Problem Definition](../problem-definition.md)
- [Session 018 — Business Model & Problem Definition](./018-business-model-and-problem-definition.md)
- [Session 013 — Validation, Repair & Quality](../../00_architecting_sessions/013-validation-repair-and-quality.md)
- [Session 015 — Workbench Architecture & Workflow](../../00_architecting_sessions/015-workbench-architecture-and-workflow.md)
- [Session 016 — Generation Program & Execution Orchestration](../../00_architecting_sessions/016-generation-program-and-execution-orchestration.md)
- [Session 017 — Storage, History & Delivery](../../00_architecting_sessions/017-storage-history-and-delivery.md)
- [Shared Decision Log](../../_shared/decision-log.md)
- [Command Center Project Map](../../command_center/data/project.json)
