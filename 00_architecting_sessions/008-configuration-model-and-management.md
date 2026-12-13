# Session 008 — Configuration Model & Management

**Date:** December 13, 2026  
**Lifecycle:** 00 — Architecting Sessions  
**Status:** Closed  
**Objective:** Establish the high-level configuration model and management behavior for dataConfig, including how customers express business and data requirements, how those inputs become a validated reusable configuration, how configurations evolve and remain explainable, and how approved configurations inform individual generation requests.

## Executive summary

Session 008 defined the conceptual configuration model that connects the customer-led Workbench experience to the Generation Program. The session deliberately stayed at the product and architecture-definition level. It did not select implementation technologies, prescribe a serialized schema, design screens, or specify algorithms.

The central outcome is a configuration system that captures both **what the data is** and **how the data behaves**, while helping customers express business intent without requiring them to be database or synthetic-data experts. The customer remains authoritative. dave interprets, asks questions, recommends, and explains; the Library contributes eligible industry knowledge; the Workbench presents and validates the resulting configuration; and the Generation Program enforces the customer-approved configuration during execution.

The configuration definition is organized into five components:

1. **Structure** — tables, fields, data types, descriptions, and primary keys.
2. **Relationships** — foreign keys, dependencies, cardinality, and connections.
3. **Data Rules** — constraints, valid values, required fields, uniqueness, and business logic.
4. **Distributions & Behavior** — value distributions, record proportions, realistic patterns, behavioral relationships, scenarios, and time-dependent behavior.
5. **Generation Preferences** — reusable generation defaults and preferences.

Configuration management metadata (owner, name, description, version, lifecycle state, and contribution preference) is separate from these five data-definition components.

The session also approved a three-state configuration lifecycle (**Draft → Ready → Archived**), immutable approved versions, separate configuration and per-generation approvals, a robust customer-input interpretation layer, staged validation, recommendation review, dependency-aware change analysis, dynamic completeness, decision provenance, iterative sample testing, ongoing health monitoring, and a detailed change log.

Business behavior can be represented through field-, table-, and cross-table rules. Configurations can also describe independent and combined business scenarios, scenario probabilities/frequencies, and time-based patterns. Optional historical data can calibrate these definitions. The system must distinguish observed, industry-informed, estimated, and customer-defined evidence, and may combine those sources while preserving provenance and honoring customer-defined priority.

Generation preferences are reusable configuration defaults. Actual parameters for a run—such as record counts, selected tables, selected scenarios, and a seed override—belong to the individual Generation Request / Generation Event. Table selection must be dependency-aware so partial generation does not silently produce invalid relational datasets.

**Closeout conclusion:** The high-level configuration and management model is sufficiently established to proceed to Session 009, Library Architecture & Knowledge Acquisition. Detailed data representation, algorithms, UI, validation implementation, privacy controls, and execution mechanics remain intentionally open for their appropriate later sessions.

## 1. Review basis and scope

This session builds on the following records, applying the project's reverse-chronological precedence rule by topic: when multiple sessions address the same topic, the latest approved statement governs while earlier records remain historical evidence.

- [Session 002 — The Library, Workbench, and Generation Program](./002-the-library-workbench-and-generation-program.md): foundational definition of a configuration as both data structure and data behavior; field-level control; the three configuration entry paths; customer authority; Workbench and Generation Program roles; optional historical/sample data.
- [Session 003 — Generation, Validation, Privacy, and Platform Direction](./003-generation-validation-privacy-and-platform-direction.md): multi-table generation, relationship-first generation, validation, generation history, reproducibility, privacy separation, and optional historical profiling.
- [Session 004 — Product & Architecture Baseline](./004-product-and-architecture-baseline.md): product and lifecycle baseline.
- [Session 007 — Gap Analysis](./007-gap-analysis.md): customer-led guided self-service, industry-first onboarding, customer authority, private dashboards and shared Sites, and Copy versus Replicate boundaries.

Session 008 refines the configuration model without changing Session 007's customer experience and Site collaboration decisions. It also does not change Session 002/003's core principle that customer-defined rules remain authoritative and approved rules are enforced by programmatic generation logic.

### Scope boundary

This is a conceptual product/architecture record. It does not define:
- A final JSON/database schema or complete configuration object model.
- A specific AI model, prompting strategy, agent topology, or deterministic interpretation algorithm.
- A rule-engine language, dependency-resolution algorithm, scenario-combination algorithm, or statistical calibration method.
- Detailed Workbench layouts, interaction designs, or accessibility behavior.
- Technical validation, repair, security, privacy, storage, retention, or execution implementation.
- Product-market prioritization, pricing, or release sequencing.

Those topics remain for later Product, Research, Design, and Development Planning sessions.

## 2. Configuration definition and component model

### Decision C8-01 — Five-component configuration model (Approved)

A reusable configuration contains five data-definition components:

| Component | Responsibility | Representative content |
|---|---|---|
| Structure | Defines the data entities and their shape | Tables, fields, data types, descriptions, primary keys |
| Relationships | Defines how entities connect | Foreign keys, dependencies, cardinality, connections |
| Data Rules | Defines constraints and business logic | Required values, allowed values, uniqueness, field/table/cross-table rules |
| Distributions & Behavior | Defines realistic value patterns and operating behavior | Distributions, proportions, correlations, scenarios, time patterns, trends |
| Generation Preferences | Defines reusable generation defaults | Preferred formats and reusable generation behavior/settings |

This preserves Session 002's foundational distinction: a configuration describes both **what the data is** and **how it behaves**. The five-component model makes that distinction more operational without reducing a configuration to a list of columns.

Configuration metadata is separate from the five components. It includes at least ownership, name, description, version, lifecycle state, and the per-configuration Library contribution preference.

**Rationale:** Separating structure, relationships, rules, behavior, and reusable preferences makes the configuration understandable and extensible while keeping management metadata distinct from the data definition.

### Decision C8-02 — Field-level definition (Approved)

A field supports more context than its name and data type. The standard field-level model can include:

- Name and description.
- Data type.
- Required/optional status.
- Uniqueness requirements.
- Allowed values or ranges.
- Relationships to other fields.
- Business meaning.
- Generation behavior.

Not every field requires every property. Field detail is optional where applicable; the Workbench should support progressive detail rather than forcing customers to complete an unnecessarily large form.

**Rationale:** A field's business meaning and constraints affect realistic generation. At the same time, simple configurations should remain simple.

The exact allocation of field-specific generation behavior versus broader distributions and behavioral rules remains a modeling question for later technical architecture.

### Decision C8-03 — Business logic levels (Approved)

The Data Rules component supports business logic at three levels:

1. **Field-level:** Rules governing individual values or fields.
2. **Table-level:** Rules governing records or conditions within one table.
3. **Cross-table:** Rules governing relationships, dependencies, or behavior across multiple tables.

dave helps translate customer language into structured rules and explains them. The Generation Program enforces the approved rules.

### Decision C8-04 — Conflict detection and resolution (Approved)

The system must identify contradictory or incompatible requirements and explain which rules conflict. When a conflict materially affects the configuration or generated output, customer clarification is required. Valid exceptions and scenario-specific rules may coexist when they represent distinct conditions.

The system must not silently discard, rewrite, or deprioritize an explicit customer requirement to resolve a conflict. A customer decision is required where the intended behavior is genuinely ambiguous.

## 3. Customer inputs, interpretation, and configuration creation

### Decision C8-05 — Shared hybrid input model (Approved)

All three established configuration creation paths use the same underlying configuration structure and validation framework:

- Industry Template.
- Import Existing Schema/Data.
- Build from Scratch with dave.

The paths may begin differently, but they converge on the same configuration model.

The standard input experience combines:

- **Structured inputs:** Controlled fields, selections, numeric inputs, tables, and other structured controls where consistency matters.
- **Natural-language inputs:** Customer descriptions of their business, data needs, constraints, and desired behavior.
- **Contextual follow-ups:** Questions informed by previous answers and the information still needed.
- **Configuration preview:** A view of how customer intent translates into tables, fields, relationships, rules, and behavior.

This extends Session 007's customer-led guided self-service direction. The interface should be comprehensive enough to capture customer intent without requiring the customer to understand the platform's internal data model.

### Decision C8-06 — Input interpretation responsibility model (Approved)

The responsibilities are distinct:

- **Customer:** Defines business requirements, desired outcomes, constraints, and authoritative rules.
- **dave:** Interprets customer responses, asks clarifying questions, recommends rules, identifies gaps/conflicts, and explains its reasoning.
- **The Library:** Supplies eligible industry knowledge, examples, standards, and suggested defaults.
- **The Workbench:** Presents the resulting configuration, review states, validation, and approval workflow.
- **Generation Program:** Executes and enforces the approved configuration.

The customer remains the final authority. Neither dave nor the Library may silently introduce or override a customer requirement.

### Decision C8-07 — Clarification versus suggested default (Approved)

The input system distinguishes two cases:

- **Clarification required:** An ambiguous, missing, or conflicting answer could materially affect structure, relationships, rules, distributions, behavior, or generated output. dave must ask the customer rather than silently guessing.
- **Suggested default:** A lower-impact detail can be filled with a reasonable proposed value, clearly disclosed and available for customer review.

This distinction allows the system to be helpful without making consequential business decisions on the customer's behalf.

### Decision C8-08 — Three validation levels (Approved)

Validation occurs at three distinct stages:

1. **Input validation:** Determine whether customer responses are understandable, sufficiently complete for the current step, and correctly formatted.
2. **Configuration validation:** Check whether the assembled tables, fields, relationships, constraints, rules, and behavioral definitions are logically consistent.
3. **Generation-readiness validation:** Determine whether the configuration can be executed by the Generation Program without unresolved blocking issues.

Warnings do not automatically prevent approval. Critical errors and unresolved clarification-required items that materially affect correctness block a configuration from becoming Ready.

The precise validation rules, severity taxonomy, and implementation remain open.

### Decision C8-09 — Import interpretation and assessment (Approved)

Importing an existing schema or database triggers an automated assessment that:

1. Identifies tables, fields, data types, and apparent primary keys.
2. Detects potential relationships and foreign keys.
3. Examines permitted data samples for patterns and distributions when sample data is supplied and its use is authorized.
4. Identifies missing descriptions, ambiguous fields, and potential inconsistencies.
5. Presents findings, recommendations, and confidence indicators for customer review.
6. Uses dave to ask questions about findings the system cannot reliably interpret.

An import always creates a **Draft** configuration. It is never automatically approved as Ready. Inferred relationships and business rules remain recommendations until the customer accepts them.

This supplements, rather than replaces, Session 002/003's import and privacy direction. The existing Synthetic Replacement / schema-only import privacy boundary remains in force and must be respected by any later import implementation.

### Decision C8-10 — Finding-level confidence (Approved)

Confidence is attached to individual findings and recommendations rather than only to the overall import or configuration. For example, a detected integer type may have high confidence, while the business meaning of an ambiguous field may have low confidence.

The system distinguishes:
- **Confidence:** How certain the system is about a finding.
- **Approval:** Whether the customer accepted the finding.
- **Source:** Whether it came from the customer, dave's interpretation, or Library knowledge.

Confidence does not equal customer approval and does not authorize the system to apply a recommendation silently.

### Decision C8-11 — Recommendation review states (Approved)

Every inferred or recommended configuration item has an individual review state:

- **Proposed**
- **Accepted**
- **Rejected**
- **Needs clarification**

The Workbench tracks these states. Accepted recommendations may become part of the customer-approved configuration. Rejected recommendations must not silently reappear as though never rejected; reconsideration may be appropriate only when new information provides a reason.

### Decision C8-12 — Dependency-aware change analysis (Approved)

When a customer changes a meaningful configuration item, the system evaluates downstream effects. For example, changing a field's type may affect relationships, constraints, business rules, distributions, generation preferences, and the ability to reproduce earlier outputs.

The system identifies affected elements, conflicts, and recommended adjustments. It does not silently change dependent items; customer review and acceptance are required for consequential adjustments.

### Decision C8-13 — Dynamic, purpose-based completeness (Approved)

The Workbench evaluates completeness against the customer's intended dataset and use rather than a rigid checklist that requires every possible property.

It distinguishes:
- Completed requirements.
- Outstanding requirements.
- Optional enhancements.
- Blocking issues.

A simple single-table configuration should not be held to the same completeness expectations as a complex multi-table configuration. The exact completeness criteria and thresholds remain to be defined.

### Decision C8-14 — Explainability and decision provenance (Approved)

Customers must be able to inspect why meaningful configuration decisions were made. For each meaningful item, the Workbench should expose, as applicable:

- What was defined.
- Why it was defined that way.
- The information source.
- Whether it was customer-provided, inferred by dave, or recommended by the Library.
- Its confidence and review/approval state.
- Other configuration elements that depend on it.

The goal is to avoid a black-box configuration and preserve the distinction between explicit customer intent and system-generated interpretation.

## 4. Configuration lifecycle, versions, and approvals

### Decision C8-15 — Configuration lifecycle (Approved)

Configurations use three lifecycle states:

**Draft → Ready → Archived**

- **Draft:** Editable and automatically saved as the customer works.
- **Ready:** The customer has explicitly approved that specific configuration version for reuse.
- **Archived:** Inactive but fully preserved and restorable.

Editing a Ready configuration creates a new Draft version. The approved version is not modified in place and remains available while the new Draft is developed. The new version must be explicitly approved before it becomes Ready.

Archiving applies to the configuration as a whole and preserves versions, generation history, and outputs. Restoring an archived configuration returns it to active management without modifying versions or automatically approving a version.

### Decision C8-16 — Separate configuration and generation approvals (Approved)

Two approvals are distinct and neither substitutes for the other:

1. **Configuration approval:** The customer confirms that a particular configuration version is complete and Ready for reuse.
2. **Generation approval:** The customer explicitly approves each individual generation event.

A Ready configuration does not pre-authorize future generation. Every generation event still requires explicit approval.

### Decision C8-17 — Versioning, seeds, and reproducibility (Approved direction; technical guarantee unresolved)

A configuration version is an immutable reusable blueprint once approved. Each dataset creation is a distinct Generation Event with its own inputs and output.

The approved direction is:
- Each configuration version has a consistent default generation seed.
- Repeating a generation request with the same configuration version and identical generation settings should, in theory, reproduce the same data.
- A customer may intentionally choose a new seed to generate a different dataset without changing the configuration.
- Generation History preserves the configuration version, settings/parameters, seed, engine version, and associated output.

The product-level reproducibility expectation is approved, but the technical guarantee is not yet proven. Deterministic behavior across engine versions, runtime environments, libraries, parallel execution, and future changes must be specified and tested in later architecture and quality work.

### Decision C8-18 — Automatic Draft saving (Approved)

Draft configuration work is automatically saved as the customer proceeds. Incomplete configurations must be preserved if the customer navigates away, closes the browser, or ends a session, and the customer must be able to resume from the last saved point.

The interface should communicate saving, saved, and save-failure states. Autosave does not approve a configuration; it remains Draft until the customer explicitly approves it.

### Decision C8-19 — Configuration management, sharing, and templates (Approved; preserves prior boundaries)

The following existing and clarified rules remain authoritative:

- Personal configurations remain private to their owner.
- Sites are the exclusive MVP sharing mechanism; there is no direct individual sharing outside Sites.
- Copy to Site creates a new-ID, independent, immutable snapshot, preserving the configuration and associated generated output and Generation History. Copied history is marked imported/copied, not as a new execution. The personal original remains in the owner's dashboard. Copies do not synchronize with their source or each other.
- Replicate creates a new-ID editable configuration starting point; the source remains unchanged.
- An Industry Template creates an independent customer-owned configuration, not a live dependency. Customers may customize it freely; later template/Library updates do not automatically modify existing customer configurations.

These rules preserve Session 007's Copy/Replicate and Site model. This session does not reopen or change those decisions.

### Decision C8-20 — Library contribution preference (Approved; preserves privacy boundary)

The Library contribution preference is set per configuration during creation and can be changed later. Customers may include or exclude each configuration independently based on sensitivity.

Turning contribution off stops future contributions. It does not automatically withdraw anonymous knowledge already incorporated into the Library. Contribution does not make the original customer configuration public or accessible to other customers.

Only approved, eligible knowledge may inform shared Library knowledge. Raw customer datasets and identifiable business information do not become eligible merely because a contribution toggle is enabled. The two-layer separation and opt-in principles from Session 003 remain in force.

## 5. Testing, refinement, and configuration health

### Decision C8-21 — Pre-approval sample generation (Approved)

Customers can generate a sample from a Draft configuration to evaluate whether the structure, relationships, business rules, distributions, and behavior produce an acceptable result before approving the configuration version.

A sample is still a generation event. It therefore requires explicit generation approval and is recorded in Generation History with a clear test/sample designation. Sample generation does not itself approve the configuration.

### Decision C8-22 — Iterative test-and-refine workflow (Approved)

The Workbench supports an iterative process:

**Test → Review → Refine → Retest → Approve**

1. Generate an approved sample from the current Draft.
2. Review the output and identify problems.
3. Ask dave to explain issues or recommend adjustments.
4. Accept, reject, or modify recommendations.
5. Update the Draft and repeat testing as needed.
6. Explicitly approve the configuration version when satisfied.

Each sample output remains associated with the exact configuration version and generation settings that produced it. Updating a Draft does not rewrite prior sample outputs or their history.

### Decision C8-23 — Ongoing configuration health monitoring (Approved)

Configuration health is monitored beyond initial creation and approval. The system may identify invalid relationships after changes, conflicts among rules, outdated recommendations or Library knowledge, recurring generation failures, and potential improvements.

Health monitoring may notify and recommend, but it must not silently modify an approved customer configuration. Library updates do not automatically change customer configurations.

### Decision C8-24 — Detailed configuration change log (Approved)

In addition to version history, each configuration has a readable change log that records, where applicable:

- What changed and which component changed.
- Who or what initiated the change.
- When it occurred.
- Why it changed, when known.
- Which recommendations or dependencies were affected.

This is intended to make configuration evolution understandable, including when multiple people contribute through a Site. Exact event granularity, retention, and implementation remain open.

## 6. Distributions, behavior, scenarios, and historical calibration

### Decision C8-25 — Scenario-based configuration (Approved)

A configuration can describe multiple operating scenarios without requiring customers to create an entirely separate configuration for every business condition.

Examples include normal operations, holiday demand, promotions, supply shortages, and broader disruptions. Scenarios may affect distributions, business rules, and behavioral patterns.

### Decision C8-26 — Independent and combined scenarios (Approved)

The model supports:
- **Independent scenarios:** Distinct operating environments represented separately.
- **Combined scenarios:** Multiple conditions that may coexist, such as holiday demand during a supply shortage.

The system should identify incompatible or unrealistic combinations and explain the issue. The exact compatibility model is unresolved technical work.

### Decision C8-27 — Scenario frequency and probability (Approved)

Customers can define scenario frequencies or probabilities. Generation may use those proportions to create a mixed dataset. Customers can also explicitly request an individual scenario rather than relying on its configured probability.

The precise semantics of probabilities, sampling, mutually exclusive scenarios, conditional probabilities, and normalization are not yet defined.

### Decision C8-28 — Time-based behavior (Approved)

Distributions & Behavior supports time-dependent patterns, including:
- Date ranges and time periods.
- Seasonality and recurring patterns.
- Trends and gradual changes.
- Relationships between events over time.
- Time-dependent business rules.

Time-based behavior works alongside scenarios; it does not replace them.

### Decision C8-29 — Optional historical-data calibration (Approved)

Customer-provided historical or sample data may be used to calibrate configuration behavior. It can inform transaction sizes, product popularity, purchasing frequency, seasonality, relationships between business measures, and other relevant patterns.

Historical data remains optional. The resulting distributions and behavioral recommendations are subject to customer review and may be accepted, modified, or rejected. Source data remains separate from shared Library knowledge, consistent with Session 003's privacy and storage boundaries.

### Decision C8-30 — Behavioral evidence categories and multi-source calibration (Approved)

The system distinguishes four evidence categories:

1. **Observed behavior:** Supported by customer-provided historical data.
2. **Industry-informed behavior:** Based on eligible Library knowledge.
3. **Estimated behavior:** Inferred from available information.
4. **Customer-defined behavior:** Explicitly specified by the customer.

The system may combine sources in one configuration. It must preserve the source and influence of meaningful assumptions, communicate when evidence is insufficient, and identify conflicts. Customer-defined requirements take precedence over Library recommendations and system estimates.

Evidence categories describe the basis for a behavioral assumption; they do not themselves indicate confidence or customer approval. Those remain separate concepts.

## 7. Generation request boundary and execution scope

### Decision C8-31 — Configuration defaults versus Generation Request parameters (Approved)

Reusable preferences belong to the configuration. Actual inputs for one execution belong to that individual Generation Request / Generation Event.

**Configuration defaults** may include preferred output format, default generation behavior, and other reusable preferences.

**Generation Request parameters** include the actual record counts, selected tables, selected scenarios, seed override, and other per-run settings.

A Generation Request may inherit defaults and override applicable values for that run without modifying the underlying configuration. The request and resolved parameters must be recorded in Generation History.

This preserves the distinction:
- Configuration version = reusable blueprint.
- Generation Request / Event = one execution and its inputs.
- Data Output = unique dataset produced.
- Seed = controls reproducibility or intentional variation.

### Decision C8-32 — Dependency-aware table selection (Approved)

Customers may request:
- The complete configured dataset.
- Individual tables.
- Groups of related tables.

Before generation, the system evaluates table dependencies. If a selected table requires related tables for valid references or business behavior, the Generation Program identifies and includes the necessary dependencies or explains why the requested scope cannot be generated independently.

Automatically included dependencies must be visible to the customer. The exact rules for optional dependencies, partial references, dependency cycles, and customer overrides remain technical design questions.

This extends Session 003's relationship-first generation direction and selected-table support.

## 8. Alternatives and rationale

The session considered and rejected or refined the following alternatives:

- **Rigid required-field checklist vs. purpose-based completeness:** Chose dynamic completeness so simple configurations are not burdened with requirements that only apply to complex datasets.
- **Structured forms only vs. hybrid inputs:** Chose structured and natural-language inputs with contextual follow-ups and a configuration preview. This supports both precision and customer accessibility.
- **Silent inference vs. explicit clarification:** Chose clarification for consequential ambiguity and disclosed defaults for lower-impact details.
- **One confidence score vs. finding-level confidence:** Chose per-finding confidence, with confidence kept separate from source and customer approval.
- **AI/Library authority vs. customer authority:** Customer remains authoritative; system-generated interpretations and Library suggestions remain reviewable.
- **Mutating approved configuration vs. immutable versioning:** Editing creates a new Draft version so approved versions and their reproducibility context remain intact.
- **One approval vs. two approval gates:** Configuration approval and per-generation approval are separate because approval of a reusable blueprint does not authorize every future execution.
- **One configuration per scenario vs. scenarios within a configuration:** Chose scenarios within a configuration, including independent and combined conditions, to avoid unnecessary configuration duplication.
- **Configuration-level run parameters vs. per-run parameters:** Reusable defaults stay in the configuration; actual execution inputs stay with the Generation Request.
- **Unqualified table selection vs. dependency-aware selection:** Chose dependency analysis to preserve referential and business consistency in partial generation.

## 9. New and changed requirements, principles, and constraints

The following are approved conceptual requirements for downstream Product, Design, Architecture, and Quality work:

1. The configuration object must represent five distinct components and separate management metadata.
2. Field definitions must support optional contextual properties beyond name and type.
3. Business rules must be expressible at field, table, and cross-table levels.
4. All three configuration entry paths must converge on the same underlying model and validation framework.
5. The input layer must distinguish clarification-required ambiguity from suggested defaults.
6. The system must retain source, confidence, and review status for meaningful inferred/recommended items.
7. Input, configuration, and generation-readiness validation must remain distinct.
8. A configuration must not become Ready while material blocking errors or unresolved consequential ambiguities remain.
9. Configuration lifecycle, immutable approved versions, autosave, and the two approval gates must be preserved.
10. Configuration changes must be dependency-aware and auditable.
11. Completeness must be purpose-based, not a universal rigid checklist.
12. Customers must be able to inspect the rationale and provenance of meaningful configuration decisions.
13. Sample generation must use the generation approval gate and be retained as a test event.
14. Configuration health monitoring must not silently mutate customer configurations.
15. Scenarios, scenario combinations, probabilities/frequencies, and time-dependent behavior must be representable.
16. Historical calibration is optional and must respect privacy/storage separation.
17. Evidence provenance, confidence, and customer acceptance must remain distinct.
18. Generation Requests must capture actual per-run parameters and resolved defaults.
19. Selected-table generation must evaluate and disclose dependencies before execution.
20. Customer-defined requirements remain authoritative; dave and the Library assist rather than silently override.

No implementation is implied by these requirements.

## 10. Open questions, risks, assumptions, and incomplete work

### Open technical/modeling questions

- What is the canonical serialized configuration schema and how are the five components represented?
- How are field, table, and cross-table rules expressed, evaluated, versioned, and tested?
- How are field-level generation behaviors distinguished from distributions and broader behavioral relationships?
- How are dependencies, cardinality, cycles, and optional relationships represented?
- What are the formal semantics of scenario probability, frequency, exclusivity, conditional combinations, and normalization?
- How are time zones, calendar conventions, time granularity, event ordering, and long-range trends represented?
- How are confidence levels calibrated, explained, and translated into customer-facing indicators?
- What exactly constitutes a blocking validation error versus a warning?
- How is purpose-based completeness calculated and communicated?
- How does import assessment safely inspect sample rows while preserving Session 002/003 privacy rules?
- What is the technical deterministic seed contract, including engine/library versioning and execution environment?
- How are sample/test events distinguished in Generation History and output retention?
- What is the detailed model for change-log events, actor identity, and retention?
- How are automatically included table dependencies presented and how can a customer override them safely?
- How are Library contributions extracted, anonymized, screened, and approved without exposing customer data?

### Risks

- **Input ambiguity:** Poor interpretation could create a structurally valid but business-inaccurate configuration.
- **Over-complexity:** A very expressive model may overwhelm customers unless progressive disclosure and contextual guidance are designed carefully.
- **False confidence:** Confidence labels may create unjustified trust if they are not calibrated and explained.
- **Conflicting rules:** Complex exceptions and cross-table logic may be difficult to validate consistently.
- **Scenario explosion:** Combining multiple conditions can create an unmanageable number of combinations or unrealistic states.
- **Historical-data privacy:** Calibration must not turn customer source data or identifying business information into shared Library content.
- **Reproducibility expectations:** “Same settings, same output” is a product expectation that requires careful technical specification and testing.
- **Dependency handling:** Automatic inclusion of related tables must not surprise customers or produce unexpectedly large outputs.
- **Version and history complexity:** Immutable versions, test runs, generated outputs, Site copies, and change logs must remain traceable without conflating copied history with new execution.

### Assumptions

- Session 007's customer-led guided self-service model remains authoritative.
- The Library remains guidance and shared knowledge, while the customer remains authoritative over their own configuration.
- Existing Site and Copy/Replicate rules remain unchanged.
- Session 003's privacy separation and import safeguards remain in force.
- The Generation Program continues to enforce approved configuration rules using programmatic logic rather than relying on an AI model to generate and validate every record.

## 11. Dependencies and implications for other lifecycle stages

| Lifecycle / component | Implication |
|---|---|
| **01 Product** | Translate the approved model into customer-facing requirements, user stories, acceptance criteria, and MVP boundaries. Avoid treating every advanced behavior as an initial-release commitment without prioritization. |
| **02 Research** | Investigate user comprehension of configuration concepts, import expectations, calibration needs, and willingness to provide historical data. Research suitable statistical and synthetic-data approaches. |
| **03 Design** | Design the three entry paths, hybrid input experience, progressive field detail, recommendation review, confidence/provenance display, validation states, version management, sample review, scenario controls, and dependency-aware table selection. |
| **04 Development Planning** | Define the canonical configuration schema, rule representation, version model, Generation Request contract, import assessment, dependency analysis, and event/history model. |
| **05 Development** | Implement only against approved Product and technical specifications. Do not infer schemas or algorithms from this session alone. |
| **06 Quality** | Verify input/configuration/readiness validation, cross-field/table rules, relationship integrity, reproducibility, scenario compatibility, privacy boundaries, version immutability, and provenance. |
| **06a Remediation** | Feed validation and generation defects back through traceable fixes without rewriting approved configuration history. |
| **07 Delivery** | Ensure generated outputs, history, and sample/test artifacts are retained and delivered according to later approved retention and delivery rules. |
| **08 Growth** | Customer feedback can inform configuration usability and Library quality; per-configuration contribution consent remains separate from public sharing. |
| **The Library / dave** | Library knowledge and dave recommendations must preserve source, confidence, and review state. Customer requirements remain authoritative. |
| **Workbench** | Owns configuration assembly, review, validation presentation, approval, version management, test/refine workflow, and health visibility. |
| **Generation Program** | Receives a Ready configuration version plus an individually approved Generation Request; resolves dependencies and enforces approved rules. |

## 12. Next steps and recommended next session

### Recommended next session: Session 009 — Library Architecture & Knowledge Acquisition

Session 009 should define the Library's conceptual structure, knowledge types, industry/domain organization, knowledge acquisition, retrieval, and the boundaries between reusable Library knowledge and customer-owned configuration data.

It should use Session 008 as an input, particularly:
- The Library provides industry-informed recommendations and defaults.
- Recommendations require source and confidence provenance.
- Customer-defined behavior takes precedence.
- Historical customer data remains separate from shared Library knowledge.
- Only eligible, approved, privacy-safe knowledge may contribute to the Library.
- Existing per-configuration contribution consent remains in force.

### Subsequent sessions

- **Session 010 — dave & Intelligence Architecture:** Interpret inputs, clarify ambiguity, generate recommendations, explain decisions, and preserve provenance.
- **Session 011 — Library Contribution & Governance:** Govern eligible knowledge extraction, opt-in contribution, review, anonymization, and approval.
- **Session 012 — Generation Engine Architecture:** Consume the five-component configuration model, business rules, scenarios, time-based behavior, and per-run parameters.
- **Session 013 — Validation, Repair & Quality:** Formalize validation levels, conflict handling, readiness blockers, sample/test validation, and ongoing health signals.
- **Session 014 — Historical Data & Privacy-Preserving Profiling:** Define historical-data ingestion, calibration, evidence provenance, and privacy-safe derived profiles.
- **Session 015 — Workbench Architecture & Workflow:** Translate the customer-facing configuration lifecycle and review workflows into the Workbench architecture.
- **Session 016 — Generation Program & Execution Orchestration:** Define generation approvals, request resolution, dependency-aware selection, execution events, and history.
- **Session 017 — Storage, History & Delivery:** Define version/output retention, immutable snapshots, copied history, test artifacts, and deliverable lifecycle.

## 13. What future sessions need to know

- Session 008 is the current high-level source of truth for Configuration Model & Management.
- The configuration has five components: Structure, Relationships, Data Rules, Distributions & Behavior, and Generation Preferences. Management metadata is separate.
- A configuration must represent both what the data is and how it behaves.
- Field properties are extensible and optional as applicable; do not force every field to carry every property.
- Business logic exists at field, table, and cross-table levels.
- All three creation paths—Industry Template, Import, and Build from Scratch with dave—converge on the same underlying configuration structure.
- Use structured inputs and natural language together. dave asks questions for consequential ambiguity and proposes disclosed defaults for lower-impact details.
- Preserve the distinction between customer-provided facts, dave inferences, Library recommendations, confidence, and customer acceptance.
- The customer is authoritative. Neither dave nor the Library silently overrides customer intent.
- Validation has three levels: input, configuration, and generation readiness. Material blocking issues prevent Ready; warnings do not automatically block.
- Lifecycle is Draft → Ready → Archived. Editing Ready creates a new Draft version; approved versions are immutable.
- Configuration approval and approval of every individual generation event are separate.
- Draft autosave does not approve.
- Each configuration version has a default seed; reproducibility is an approved product expectation but not yet a technically proven guarantee.
- Samples are generation events: require generation approval, are recorded as test/sample events, and remain tied to the exact version and settings.
- The Workbench supports Test → Review → Refine → Retest → Approve.
- Configuration completeness is purpose-based. Change analysis, explainability, provenance, health monitoring, and detailed change history are core capabilities.
- Scenarios may be independent or combined, have configurable probabilities/frequencies, and interact with time-based behavior.
- Historical data is optional. Evidence is categorized as Observed, Industry-informed, Estimated, or Customer-defined; multiple sources may be combined with traceability and customer-defined priority.
- Reusable defaults belong to the configuration. Actual record counts, selected tables/scenarios, and seed overrides belong to each Generation Request.
- Table selection is dependency-aware; required dependencies must be surfaced before execution.
- Session 007 remains authoritative for Sites, private personal dashboards, Copy to Site, and Replicate. Do not reopen those decisions without new evidence or an explicit change.
- Session 003 remains authoritative for privacy separation and the import privacy boundary.
- This session establishes conceptual requirements, not implementation. Do not code or invent a final schema, algorithms, UI, or technical guarantees from this record alone.
- No item was explicitly designated **FEATURE SPEC** during Session 008. Therefore, no separate Feature Specifications section or FS identifier is created for this session.

## 14. Relevant repository references

- [Session 002 — The Library, Workbench, and Generation Program](./002-the-library-workbench-and-generation-program.md)
- [Session 003 — Generation, Validation, Privacy, and Platform Direction](./003-generation-validation-privacy-and-platform-direction.md)
- [Session 004 — Product & Architecture Baseline](./004-product-and-architecture-baseline.md)
- [Session 007 — Gap Analysis](./007-gap-analysis.md)
- [Architecting Sessions README](./README.md)
- [Architecting Sessions Context](./CONTEXT.md)
- [Project Context / Project Brain](../CONTEXT.md)
- [Shared Decision Log](../_shared/decision-log.md)
- [Command Center repository map](../command_center/data/project.json)

---

**Session 008 is closed.** The next planned session is **Session 009 — Library Architecture & Knowledge Acquisition**.
