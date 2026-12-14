# Product Architecting Session 003: Generation, Validation, Privacy, and Platform Direction

**Date:** December 10, 2026  
**Status:** Session closed; major product and architectural directions established; implementation details intentionally deferred  
**Purpose:** Continue the 14 follow-up questions established in Session 001, resolve the generation-scale portion of Question 7, and work through Questions 8–14.

This is a historical architecting record, not an implementation specification. It captures the reasoning and direction established during the discussion. It distinguishes decisions from working models, future possibilities, and unresolved technical questions. It does not authorize implementation.

**Scope note:** This session is about the configurable synthetic data platform and its near- to medium-term foundations. Ideas that are substantially beyond that scope are deliberately kept out of the active product direction. In particular, autonomous business simulation is a distant possibility only; it is not a current roadmap item and should not prompt future development agents to design or implement it.

---

## 1. Session scope and progress through the 14 questions

Session 003 completes the discussion sequence begun in Session 001.

| # | Question | Session 003 outcome |
|---|---|---|
| 7 | Generation modes, formats, volume, and performance | Direction established: single/multi-table, selected/full dataset, MVP volume target, progress visibility |
| 8 | Referential integrity and validation | Relationship-first generation followed by independent Check-All validation |
| 9 | Reproducibility and random seeds | Configuration and generation history should retain settings, seeds, engine version, and downloadable outputs; replication replaces duplication |
| 10 | Privacy, retention, and security | Customer-private data separated from shared Library knowledge; opt-in contribution workflow; two storage layers; foundational security requirements |
| 11 | Historical profiling and sanitization | Optional hybrid profiling pipeline; approved derived profiles inform generation without overriding customer rules |
| 12 | Dashboard, API, and MCP sequencing | Platform foundations and service boundaries first; website is the first customer-facing experience; API-ready architecture; MCP remains exploratory |
| 13 | Future business environment add-on | Complete interconnected business datasets remain a long-term extension; no detailed architecture now |
| 14 | Measurable benchmarks | Intentionally deferred until product scope and implementation approach are more mature |

The first six questions and their outcomes remain recorded in Sessions 001 and 002. Those records should not be silently rewritten.

## 2. Question 7 — Generation scope, volume, and performance

### 2.1 Single-table and multi-table generation

**Agreed direction:** dataConfig should support both single-table and multi-table generation.

For a configuration containing multiple related tables, the Customer should be able to:

- Generate the complete configured dataset.
- Generate only selected tables.
- Generate a single table where that is useful and technically valid.

The platform should not force a full-database generation when the Customer only needs a subset. At the same time, selected-table generation must account for dependencies. If a selected table depends on records in another table, the Generation Program must handle the required parent data or clearly communicate the dependency. The exact behavior for dependency closure, partial datasets, and optional parent-table inclusion remains technical design work.

The Customer's configuration should remain detailed and expressive. Advanced configuration control is important to achieving useful output; the platform should not reduce the product to a small set of simplistic generation presets.

### 2.2 Volume targets

**MVP working target:** approximately **10,000–100,000 total records** per generation request, counted across the requested dataset rather than per table.

**Future scale ambition:** support growth toward **1 million or more records**. This is a longer-term performance and architecture target, not an MVP guarantee.

The architecture should avoid unnecessary choices that make larger volumes impossible, but should not over-engineer the first version around an unproven maximum scale.

### 2.3 Performance and progress visibility

Small generation requests should complete with minimal delay. Larger requests should provide useful status information while work is underway.

The user initially considered a loading modal with a minimum display duration, then explicitly rejected an artificial three-second minimum. The preferred experience is a dynamic, informative progress display: the Customer can see which table is being generated, what has completed, and how the request is progressing.

The progress experience should:

- Identify the active generation stage and, where relevant, the active table.
- Show completed, active, and pending tables.
- Show a percentage only when it is based on meaningful execution progress.
- Keep the Customer informed during generation, validation, repair, packaging, and delivery.
- Avoid arbitrary percentage jumps or false precision.
- Use a restrained animated waiting state or stage messaging when exact progress cannot be measured.

A possible sequence of visible stages is: preparing structure; establishing relationships; generating records; validating the dataset; repairing and revalidating where necessary; packaging selected formats; preparing delivery.

This behavior is captured in **FS-004 — Dynamic Generation Progress** below.

## 3. Question 8 — Relationship-first generation and independent validation

The Customer's approved configuration is the authority for what the Generation Program must produce. The generation process should establish a coherent structure and its relationships before attempting to fill it with records.

### 3.1 Relationship-First Generation Engine

The working architectural name for the first conceptual engine is the **Relationship-First Generation Engine**.

Its responsibility is to interpret the approved schema and configuration, establish the dataset structure, and prepare a dependency-aware generation plan.

The user-defined sequence is:

1. **Table creation:** establish the tables, field names, and data types.
2. **Primary key assignment:** establish primary key strategy and values.
3. **Dependency matching and foreign key assignment:** identify parent/dependent relationships and assign the corresponding foreign keys.
4. **Cardinality relationships:** establish and enforce the configured one-to-one, one-to-many, many-to-one, or other supported cardinality behavior.

The Generation Program should analyze dependencies and create an execution plan so parent records are available before dependent records are generated. The exact dependency-resolution algorithm and handling of cycles remain open technical work.

After the proposed structure and relationships have been assembled, the Customer should be shown a proposed structure and representative sample dataset for review. The Customer can confirm or refine it before full generation proceeds. The precise approval interface and whether every request requires this review remain to be designed.

### 3.2 Customer authority and Library guidance

The Library and its associated intelligence can provide known schemas, relationship patterns, business rules, recommendations, and warnings. It should help identify unusual or potentially contradictory configurations.

However, **the Customer remains the authority on the Customer's own configuration and business rules**. Library knowledge is guidance, not an automatic override. A rule does not have to exist in the Library to be valid. If a Customer-defined rule is technically coherent, the platform should be able to support it.

When the system detects an unusual or conflicting configuration, it should explain the concern and ask for direction rather than silently replacing the Customer's intent.

### 3.3 Check-All Validation Engine

A separate conceptual component, the **Check-All Validation Engine**, should inspect the completed dataset against the rules and requirements approved by the Customer.

It should not simply trust that the generation engine did everything correctly. It should independently inspect the actual output.

The intended validation scope includes:

- Every generated row, not just a sample.
- Required fields and data types.
- Primary key uniqueness.
- Foreign key validity and orphan detection.
- Configured relationship and cardinality rules.
- Field-level constraints and allowed values.
- Cross-field consistency and business rules.
- Cross-table and whole-dataset consistency.
- Requested record counts and generation requirements.

For a request of 100,000 records, the direction is to inspect all 100,000 generated records. Validation should continue across the dataset and identify failures rather than halting at the first invalid row. The detailed approach to parallelism, performance, and validation reporting remains technical work.

### 3.4 Repair and retry behavior

The user proposed a repair process in which a script or AI-assisted agent examines failures, identifies similar valid records, and uses compatible values to correct invalid records.

The working recommendation is a layered process:

1. Attempt deterministic repair using the approved configuration and explicit rules.
2. Revalidate the repaired record and any affected relationships.
3. If deterministic repair cannot resolve the failure, regenerate the record and retry validation.
4. Repeat only up to a defined retry limit.
5. If the record still fails, report it as unresolved rather than silently weakening the Customer's rules or treating it as valid.

Similarity to another valid record can be a useful clue, but does not itself prove that a replacement value is valid for the record being repaired. Every repair must satisfy the relevant field, relationship, and business rules.

Repairs should retain an audit trail containing the original invalid value, replacement value, reason, and validation outcome. AI may assist with diagnosis or proposing a repair, but deterministic checks must establish whether the proposed result is valid.

Three validation outcomes are useful working labels:

- **Passed:** record satisfies the approved rules.
- **Repaired:** an issue was corrected and the record subsequently passed.
- **Unresolved:** the record could not be made valid within the retry policy.

The retry count, repair algorithms, user-facing handling of unresolved records, and final-delivery policy when unresolved records remain are not yet decided. The system must not silently include invalid records or silently reduce the requested record count.

## 4. Question 9 — Reproducibility, generation history, and replication

### 4.1 Seed-based reproducibility

A random seed is a value used to initialize a pseudo-random generation process. With the same approved configuration, generation parameters, seed, and generation logic, the platform should be able to reproduce the same output.

A different seed should produce a different dataset while retaining the same configured rules and structure.

A seed alone is not enough to guarantee reproducibility across future software changes. To support meaningful reproduction, a generation record should preserve at least:

- The approved configuration and its version.
- Request-specific generation parameters and record counts.
- The random seed.
- The generation engine version and relevant logic/version identifiers.
- Selected output formats.
- Validation and repair outcomes.
- The resulting deliverable.

The exact technical versioning and deterministic execution strategy remain open.

### 4.2 Generation History and retained deliverables

The user clarified that Customers should not have to reproduce a dataset simply to download it again. The platform should retain the generated output associated with each generation history entry.

The intended Customer experience is:

- A reusable Configuration Library containing saved configurations.
- A Generation History containing each generation request and its associated settings/results.
- A downloadable ZIP deliverable associated with each generation, containing the selected output formats.

The Customer should be able to return to a prior generation and download its retained deliverable, subject to the platform's eventual storage policy.

### 4.3 Replication, not duplication

The user explicitly preferred **replication** over duplication.

Replication means starting from an existing configuration or generation, making adjustments, and creating a new generation. Adjustments may include volume, distributions, relationships, or other configuration parameters.

Replication must not modify or overwrite the original configuration, history entry, or downloadable output. The new generation becomes its own history entry and deliverable, with traceability to the source configuration or generation.

This updates **FS-001 — Curated Configuration Management**.

### 4.4 Retention direction

The working retention direction is that configurations, generation history, and generated ZIP deliverables remain available until the Customer deletes them or closes the account. Account closure should remove Customer-owned configurations, generated datasets, and history.

Storage costs and product economics are unresolved. The platform should not promise unlimited storage until the cost model is understood. Future options may include storage allowances, usage visibility, warnings, and paid expansion. Customers should not have files silently deleted merely because a storage allowance is exceeded.

## 5. Question 10 — Privacy, retention, storage, and security

### 5.1 Separate Customer data from shared Library knowledge

Customer configurations, business rules, and generated datasets are private to the Customer by default. They should not become shared Library knowledge unless the Customer has explicitly opted into the relevant contribution workflow.

The Library is a shared knowledge system; Customer-owned configuration and generation history are private account data. These must remain separate in both product behavior and system design.

### 5.2 Synthetic Replacement and potential Library contribution

The Synthetic Replacement workflow established in Session 002 remains the intended privacy path:

- **ON:** selected sensitive values are replaced locally on the Customer's device before submission. The Customer previews and approves the transformed sample. This opt-in also permits the sample to be evaluated for useful, generalized knowledge that could improve the Library.
- **OFF:** schema and approved column names only; no row data is submitted.

The ON state is the explicit opt-in for sample-data evaluation and possible derived contribution. A second permission toggle should not be introduced for the same purpose.

This does **not** mean that sample records are copied into the shared Library. Only abstracted, sanitized knowledge may be considered for contribution, after the established contribution process involving donationCenter, donny, and final human verification. Customer-specific information and sensitive details must be removed. The human verifier retains final approval.

Customer-facing wording should be calm and clear. Avoid alarming or misleading phrases such as “donate your data” or claims that Synthetic Replacement guarantees anonymity. The workflow must be described accurately: selected values are replaced locally; transformed samples may be evaluated; only generalized knowledge that passes review can enter the shared Library.

### 5.3 Retention and deletion

Working direction:

- Customers can delete their configurations, generated outputs, and history.
- Closing an account removes Customer-owned configurations, datasets, and history.
- Any already-approved, abstracted Library knowledge may remain because it is no longer retained as the Customer's private source dataset.
- Backup deletion and expiration behavior must be defined in the technical retention policy.

The precise deletion schedule for backups, logs, and other derived operational records remains open.

### 5.4 Two storage layers

The user agreed with a two-layer storage model as a conceptual direction:

1. **Application/configuration database:** accounts, configurations, configuration versions, generation history, request metadata, validation results, and references to generated files.
2. **Generation/object storage:** the actual generated ZIP deliverables and other large output files.

The primary application database should not be used as the home for large generated ZIP files. The application stores metadata and secure references; the storage layer retains the actual files.

The Customer-facing history can display a download link for each generation. Selecting it should trigger an authorized request to the storage layer. A secure, temporary download URL or controlled streaming approach is preferred over a permanent unrestricted file URL.

Customers should not need to understand or manage the underlying storage provider. dataConfig manages storage and presents a straightforward download experience.

This is a conceptual separation, not a final choice of database, object-storage provider, hosting environment, or deployment topology.

### 5.5 Security requirements

The user wants security designed before development, even if implementation is staged as the platform matures.

Foundational requirements to account for in architecture include:

- Secure authentication and authorization.
- Strict Customer/account data isolation.
- TLS for data in transit and encryption at rest.
- Secure file upload and download flows.
- Secrets and credential management.
- Deletion controls and defined retention behavior.
- Audit logging for sensitive actions and access.
- Authorization checks for every Customer-owned object, including configurations, history entries, and generated files.
- Generation processing that receives only the data needed for an approved request, rather than unrestricted access to all Customer data or the shared Library.

Security must not depend on hidden interface elements or unguessable URLs. Every file and record request must be authorized against the authenticated Customer's permissions.

More advanced capabilities—such as MFA, granular organization/team permissions, SSO, audit exports, dedicated environments, and formal compliance assessments—can be evaluated as product needs and deployment requirements become clearer.

The threat model, security controls, deployment design, and verification process remain open. Foundational security is a design requirement now, not something to ignore until after launch.

## 6. Question 11 — Historical data profiling and sanitization

Historical data remains optional. Customers must be able to configure and generate useful synthetic data without providing historical records.

The user agreed with a six-stage conceptual pipeline:

1. **Ingestion:** receive an approved sample through the Synthetic Replacement workflow.
2. **Profiling:** analyze distributions, ranges, frequencies, missing values, correlations, and relationships.
3. **Sanitization:** remove or generalize information that could expose individual records or proprietary details.
4. **Profile construction:** convert useful findings into reusable statistical characteristics and generation parameters.
5. **Customer review:** present the derived profile so the Customer can approve or adjust it.
6. **Generation:** use the approved profile to inform synthetic output.

The transformed sample itself should not be retained after processing. The intended retained artifact is the derived statistical profile, subject to the eventual privacy and retention design.

### 6.1 Hybrid Historical Profiling

**Agreed direction: Option C — Hybrid Historical Profiling.**

- Historical profiling is optional.
- The derived statistical profile produces recommendations.
- The Customer reviews and approves the profile.
- The approved profile actively informs the Generation Program.
- The Generation Program uses the profile to shape realistic output while enforcing the Customer's configuration and business rules.
- The Check-All Validation Engine verifies the generated result.

The authority hierarchy is important:

1. The Customer's approved configuration defines permitted and required behavior.
2. The approved historical profile informs realistic statistical characteristics.
3. The Generation Program produces records that satisfy the configuration while using the profile where compatible.

If the historical profile conflicts with an explicit Customer rule, the platform should flag the conflict and ask for direction. It must not silently override the Customer's rules to imitate the historical sample.

The statistical methods, sanitization techniques, privacy verification, and profile representation remain technical research topics.

## 7. Question 12 — Website, API, and MCP sequencing

The user chose **website first**, while clarifying that the platform's underlying core should be designed with proper boundaries and scaffolding before the website experience is built out.

The intended sequence is:

- Establish the platform foundation: The Library, its knowledge structures, agents and roles, configuration model, Workbench responsibilities, Generation Program, validation, storage, and other core operations.
- Define clear responsibilities, inputs, outputs, and permissions between components.
- Build the website as the first Customer-facing experience on top of those capabilities.
- Once the website version has proven the core workflows, expose the appropriate operations through a public API.

The website should not become the place where essential business logic is trapped. It should communicate with the underlying platform capabilities. This will make a later API easier to expose without creating a second generation system.

### 7.1 API-ready architecture

The API is a future interface to the same core operations used by the website. It should not be prematurely built as a separate product before the workflows are proven.

Architecture should preserve clear service boundaries and stable operations so that later API endpoints can expose approved capabilities such as configuration retrieval, generation requests, status checks, and output retrieval.

Endpoint design, authentication, rate limits, versioning, usage controls, and release strategy remain open.

### 7.2 MCP remains exploratory

MCP was discussed as a possible way for compatible AI assistants and developer tools to discover and invoke authorized dataConfig capabilities.

It is not a separate generation engine. A compatible assistant could potentially request an approved operation—such as retrieving a configuration, starting a generation, checking status, or obtaining a download reference—while dataConfig performs the actual work.

The user wants to better understand how MCP would work with public chat interfaces and paid products before deciding whether it belongs in the product. No implementation, integration, or monetization decision was made.

The commercial model itself is not settled. Do not assume dataConfig will necessarily be a paid subscription product or that MCP access would be separately monetized.

## 8. Question 13 — Complete business environments as a distant extension

The longer-term product ambition may extend beyond generating individual datasets into generating complete, interconnected business databases. For example, a coherent retail environment could include customers, employees, products, suppliers, inventory, orders, shipments, sales, returns, payments, and related financial records.

This is consistent with the future business-environment concept already recorded in Session 001. It remains a long-term extension of the core synthetic data platform, not a reason to expand the MVP.

For now, the important architectural principle is simply to avoid unnecessarily limiting the core platform to isolated, unrelated tables. Strong support for schemas, relationships, business rules, and coordinated multi-table generation is valuable to the current product in its own right.

**Distant parking-lot note:** autonomous business simulation—where a business environment evolves over time through events and decisions—was briefly discussed as a possible future direction. It is not part of the current product scope, roadmap, requirements, or architecture work. Do not begin designing or implementing such a system based on this note. Revisit only if a future product strategy explicitly brings it back into scope.

## 9. Question 14 — Benchmarks intentionally deferred

The user considered it too early to define detailed numerical success benchmarks while the product is still at a high-level ideation stage.

**Decision: defer detailed benchmarks.**

The foundational objectives from Session 001 remain:

- **Quality:** realistic, coherent, valid data that satisfies Customer-defined rules.
- **Quantity:** useful generation volumes, with an MVP working target of 10,000–100,000 total records and a future ambition toward 1M+.
- **Quickness:** responsive generation and clear progress visibility.

Specific targets for generation speed, validation throughput, repair rates, relationship accuracy, reproducibility, reliability, and customer satisfaction should be established closer to implementation and testing, when the actual product boundaries and technical approach are clearer.

Do not invent benchmark commitments at this stage.

## 10. Future development workflow and Command Center direction

A separate discussion in this session explored how future development work could be organized. This is a long-term internal tooling direction, not part of the Customer-facing dataConfig product.

### 10.1 Command Center: evolve later

The user favored an **evolving Command Center** concept, beginning with a visual organizational map and potentially growing into a unified operational view of the platform's development systems.

The Brain/ICM would sit at the center, with connected systems, agents, responsibilities, and status visible around it. A future version could show work moving through development stages, which agents or systems are involved, what is complete or blocked, and where human review or approval is required.

**Explicit decision: do not build this now.** Continue developing and refining ICM and establish the underlying project structure first. Revisit the Command Center once those foundations are sufficiently established.

### 10.2 Possible seven-stage development lifecycle

A future Command Center could visualize a development lifecycle along these lines:

1. **Human direction:** the user defines the request, goal, and constraints.
2. **ICM context retrieval:** the Brain retrieves relevant project knowledge, decisions, files, and prior work.
3. **MicroManager planning:** research, task decomposition, planning, and delegation.
4. **Specialized execution:** appropriate agents or tools carry out focused work.
5. **Ponytail coding discipline:** changes are kept focused, reusable, and appropriately tested.
6. **gstack review and quality gates:** independent review, testing, debugging, verification, and human approval where required.
7. **mStack feedback and learning:** product feedback and lessons are captured and returned to ICM.

This is a working model for future refinement, not an approved implementation architecture.

### 10.3 Tailored use of development frameworks

The user is exploring gstack, mStack, Ponytail, and RooCode MicroManager. The intended approach is not to copy any framework wholesale. Future development practices should take useful principles from each and adapt them to dataConfig's needs.

The working division of purpose is:

- **ICM:** project context, decisions, knowledge, and continuity—the source of truth.
- **MicroManager:** orchestration, planning, research, task breakdown, and delegation.
- **Ponytail:** disciplined coding practices and focused changes.
- **gstack:** structured engineering review, testing, debugging, and quality gates.
- **mStack:** product feedback, positioning, launch learning, and continuous improvement.

The details of how these practices fit together should be evaluated in a future dedicated session. No tooling framework is being installed or mandated by this record.

## 11. Decisions and status summary

| Topic | Outcome | Status |
|---|---|---|
| Generation scope | Single-table and multi-table; full dataset or selected tables | Agreed direction |
| MVP volume | 10,000–100,000 total records | Working target |
| Future scale | 1M+ records | Long-term ambition |
| Progress experience | Actual dynamic progress and stage visibility; no artificial minimum loading time | Agreed direction; FS-004 |
| Generation architecture | Relationship-First Generation Engine | Working architecture |
| Validation architecture | Independent Check-All Validation Engine | Working architecture |
| Customer rules | Customer-approved rules take precedence over Library recommendations | Agreed principle |
| Repair | Deterministic repair first, bounded retries, unresolved failures reported | Working direction; details open |
| Reproducibility | Preserve seed, config/version, parameters, engine version, and output | Agreed requirement direction |
| Generation history | Retain generation metadata and downloadable ZIP deliverables | Agreed direction |
| Replication | Start from prior configuration/generation without modifying original | Agreed; update FS-001 |
| Privacy | Customer data private by default; Synthetic Replacement governs sample-data opt-in | Agreed direction |
| Library contribution | Only generalized, sanitized knowledge after review and human approval | Agreed direction |
| Storage | Application database plus separate object storage | Conceptual architecture agreed |
| Retention | Customer deletion/account closure removes Customer-owned data; storage economics open | Agreed direction |
| Security | Design foundational controls before development | Agreed principle |
| Historical profiling | Optional hybrid profiling; approved profile informs generation | Agreed direction |
| Website/API | Core platform boundaries first; website first; API-ready architecture | Agreed direction |
| MCP | Explore and learn; no implementation or commercial decision | Open |
| Business environment generation | Long-term extension; no MVP expansion | Future direction |
| Autonomous business simulation | Distant parking-lot idea only | Not in scope |
| Benchmarks | Defer numerical targets | Explicitly deferred |
| Command Center | Evolve later after ICM foundations mature | Future internal tooling direction |

## 12. Deferred questions and technical work

The following are intentionally unresolved. They should be handled in focused requirements or technical-design work when the product is ready—not guessed at or treated as implicit decisions.

### Generation and validation
- Exact schema representation and dependency planning.
- Handling cyclic dependencies and selected-table dependency closure.
- Supported cardinality models and edge cases.
- Validation implementation and performance at larger volumes.
- Retry limits and deterministic repair algorithms.
- Whether AI is used in repair assistance, and under what constraints.
- Final-delivery behavior when unresolved records remain.

### Reproducibility and history
- Seed strategy and deterministic execution guarantees.
- Configuration and engine versioning model.
- How long each generation engine version must remain executable.
- Exact generation-history interface and replication workflow.

### Storage and retention
- Database and object-storage technologies.
- Storage quotas, usage visibility, pricing, and expansion.
- Secure file delivery implementation.
- Backup expiration and deletion schedule.
- Retention policy for logs and operational metadata.

### Security and privacy
- Threat model and security architecture.
- Authentication, authorization, and account-isolation implementation.
- Upload/download security and secrets management.
- Privacy review of the Synthetic Replacement pipeline.
- Statistical disclosure and re-identification risk evaluation.
- Verification that transformed samples and derived profiles meet privacy requirements.

### Historical profiling
- Specific statistical profiling techniques.
- Sanitization and generalization methods.
- Derived profile schema and lifecycle.
- Customer review and approval experience.

### Interfaces and commercial direction
- Website requirements and experience.
- API endpoint design, versioning, authentication, and rate limits.
- MCP use cases, supported assistants, authorization, and viability.
- Product pricing and commercial model; no assumption that subscription or MCP monetization is settled.

### Measurement
- Numerical quality, quantity, and quickness benchmarks.
- Performance and reliability targets.
- Validation and repair acceptance criteria.

### Internal development workflow
- Whether and how to combine gstack, mStack, Ponytail, and MicroManager.
- ICM structure and operational maturity required before revisiting the Command Center.
- Command Center scope and visualization design.

## 13. Implications for future work

**Product**
- Keep the near-term focus on configurable synthetic data generation.
- Support single- and multi-table workflows, selected-table generation, and detailed Customer control.
- Preserve explicit Customer approval before full generation.
- Treat generation history and downloadable deliverables as part of the product experience.
- Keep historical profiling optional.
- Keep complete business environments as a long-term extension rather than an MVP requirement.
- Keep autonomous business simulation out of current planning.

**Architecture**
- Separate configuration development, relationship planning, generation, independent validation, repair, packaging, history, and delivery responsibilities.
- Preserve Customer authority over approved rules.
- Keep shared Library knowledge separate from Customer-private configurations and generated data.
- Separate application metadata from large generated files.
- Design clear platform operations and boundaries so the website can be followed by an API without duplicating core logic.
- Account for foundational security and privacy requirements before implementation.

**Development**
- No implementation was started or authorized by this session.
- Do not treat working architecture names as finalized class names, services, or deployment boundaries.
- Do not treat deferred topics as approved requirements.
- Convert agreed directions into formal requirements and technical designs before coding.
- Maintain traceability to Sessions 001–003 when creating implementation tasks.
- Revisit internal development orchestration and the Command Center only after ICM foundations mature.

## 14. Feature specifications

These feature specifications preserve explicit product requirements discussed during the architecting sessions. They are not complete technical designs and do not authorize implementation.

### FS-001 — Curated Configuration Management

**Purpose:** Give Customers a dedicated place to manage reusable configurations and return to prior generation results.

Existing requirements from Session 002 remain:

- Each Customer account has a dedicated section for curated configurations.
- Each configuration has a name and description.
- Configurations can be expanded to inspect full details.
- Customers can edit, duplicate, delete, and share configurations, subject to future permissions and sharing design.

**Session 003 updates:**

- Add a **Generation History** associated with the Customer's configurations.
- Retain each generation's configuration/version, request parameters, record counts, seed, engine/version information, selected output formats, validation/repair results, and associated deliverable reference.
- Retain the actual generated ZIP deliverable so Customers can download a prior result without regenerating it.
- Provide a download link for each retained generation.
- Allow Customers to delete configurations, outputs, and history.
- On account closure, remove Customer-owned configurations, generated datasets, and history.
- Replace the prior **duplicate** concept for starting a new generation from an existing result with **replicate**: use an existing configuration or generation as the starting point, allow adjustments, and create a new generation while leaving the original configuration, history, and output unchanged.

**Still open:** exact history interface, versioning model, permissions, storage allowances, retention economics, secure download implementation, and replication details.

### FS-002 — Guided Configuration Setup

Session 003 does not change the core FS-002 behavior established in Session 002. Preserve the Synthetic Replacement privacy workflow:

- When ON, selected sensitive values are replaced locally before submission; the Customer previews and approves the transformed sample.
- When OFF, only approved schema/column information is submitted and no row data is uploaded.
- The ON state is the explicit opt-in for sample-data evaluation and potential contribution of generalized derived knowledge.
- Actual sample records are not placed in the shared Library. Only abstracted, sanitized knowledge may proceed through donationCenter, donny, and human verification.

**Still open:** local processing implementation, supported formats, privacy verification, and detailed contribution controls and wording.

### FS-003 — Selectable Dataset Export Formats

Session 003 does not change the export-format requirements established in Session 002:

- CSV: one file per table; multi-table output packaged as ZIP.
- SQL: table creation using `CREATE TABLE IF NOT EXISTS` and inserts using `INSERT INTO`.
- Excel: one workbook with one worksheet per table.
- JSON: one table-oriented JSON structure containing arrays of records for each table, with shared keys preserving relationships.
- All selected formats represent the same generated dataset and preserve configured relationships.

**Still open:** SQL dialects, exact JSON envelope, naming conventions, compression, and export limits.

### FS-004 — Dynamic Generation Progress

**Purpose:** Keep Customers informed during generation and delivery, especially for larger multi-table requests.

Requirements captured:

- Show meaningful generation status rather than an arbitrary loading delay.
- Identify the active table where applicable.
- Show completed, active, and pending tables.
- Display a percentage when it can be calculated from actual progress.
- Provide stage visibility across preparation, relationship setup, record generation, validation, repair/revalidation, packaging, and delivery.
- Use an animated waiting state or concise status message when exact progress is not available.
- Do not impose an artificial minimum loading duration.
- Do not display misleading progress values or claim work is complete before it is complete.

**Still open:** progress calculation, event model, UI behavior, cancellation/resume behavior, and technical reporting granularity.

#### Session 010 addendum — Generation-period clarification and dependency-aware waiting

Session 010 extends FS-004 with the following approved behavioral direction. This addendum preserves the original Session 003 requirements and records a later refinement; it does not imply that the feature has been implemented.

- dave monitors the generation lifecycle for consequential ambiguity or missing information that could materially affect intended output.
- Raise clarification requests through the existing generation progress/waiting experience.
- Pause only the affected task and dependent tasks that cannot safely proceed. Independent work may continue when safe.
- Clearly distinguish work that is continuing, waiting for customer input, or blocked by a dependency.
- Explain what is uncertain, why it matters, and the potential effect on the dataset.
- Do not silently guess consequential requirements or silently modify customer-approved configuration.
- Incorporate the customer's response into the structured configuration context, reassess affected dependencies, and coordinate the affected work.
- Preserve the clarification, customer response, any reviewed configuration change, and associated generation activity.

**Still open:** task dependency representation, safe-continuation rules, progress/event behavior while work is waiting, pause/resume and recovery mechanics, invalidation of already completed dependent work, and detailed UX/technical design. See [Session 010 — dave & Intelligence Architecture](./010-dave-and-intelligence-architecture.md) for the complete addendum specification and rationale.

---

## Closing note

**Session 003 — Generation, Validation, Privacy, and Platform Direction** completes the original 14-question architecting sequence begun in Session 001.

The discussion established a stronger generation workflow: build relationships deliberately, generate against the Customer-approved configuration, independently validate the resulting dataset, repair or retry failures within defined limits, and retain traceable outputs for later download and replication. It also clarified the separation between Customer-private data and shared Library knowledge, the two-layer storage concept, and the sequence for platform foundations, website, and a later API.

Several important details remain unresolved by design. They should be handled through future requirements and technical-design sessions when the platform is closer to implementation. The distant ideas recorded here—especially autonomous business simulation and the future Command Center—must not distract from the current product foundation.

**The next phase should translate the agreed direction from Sessions 001–003 into a coherent current-state product and architecture baseline, identify any remaining foundational gaps, and only then move into implementation planning.**
