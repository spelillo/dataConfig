# Session 009 — Library Architecture & Knowledge Acquisition

**Date:** December 14, 2026  
**Lifecycle:** 00 — Architecting Sessions  
**Status:** Closed  
**Objective:** Establish the conceptual architecture, knowledge standards, acquisition channels, governance model, maintenance lifecycle, population strategy, and product-application model for the dataConfig Library. Define how reliable, traceable knowledge is discovered, acquired, structured, verified, maintained, and used by the platform without making the Library dependent on a particular AI agent or model.

## Executive summary

Session 009 established the Library as an actively maintained, structured knowledge asset that informs dataConfig's customer experience, configurations, and synthetic-data generation. The Library is not merely a collection of industry articles or a static folder hierarchy. Its knowledge must be modular, traceable, reusable, evidence-aware, versioned, and connected to clear product purposes.

The approved acquisition strategy is hybrid. It combines authoritative and industry documentation, public datasets, academic research, internally developed research, and opt-in customer contributions. AI agents may autonomously discover sources, collect eligible material, extract information, analyze datasets, draft structured knowledge, run quality checks, publish qualifying records as Provisional, and promote Provisional records to Established when defined criteria are met. Customer donations remain subject to human verification before shared publication. Human oversight is available for exceptions and judgment-intensive cases without becoming a universal bottleneck.

The Library uses separate classifications for source quality, verification status, and maintenance status. Conflicting evidence is preserved and investigated rather than flattened into a false consensus. Public datasets must undergo licensing and usage review, privacy/sensitivity assessment, and quality/representativeness assessment. Raw datasets, derived findings, and reusable Library knowledge remain distinct and traceable.

The initial population plan establishes a broad foundation across all 25 industries, then develops greater depth in Personal Finance. Personal Finance is a starting and validation domain, not the product boundary. A centralized Acquisition Backlog coordinates gaps, opportunities, research priorities, and progress.

The Library must actively inform product behavior. Relevant knowledge is retrieved contextually during onboarding, configuration creation, refinement, review, and generation preparation. Each knowledge item has an intended application level: Direct Application, Recommendation, or Reference Only. Customers remain authoritative over their explicitly defined configuration requirements.

**Feature specification captured:** Revised FEATURE SPEC — Progressive Configuration Preview. Interactive dataset preview is available only during configuration stages 4 and 5 (Distributions & Behavior; Generation Preferences), uses the same underlying Generation Program as final generation at smaller scale, updates automatically after a short delay when relevant inputs change, and refreshes only affected dependencies. It is not available in stages 1–3. Preview approval and final generation approval remain separate. This is a documented feature specification for later evaluation and implementation, not an assertion that the feature exists.

This session defines conceptual product and architecture direction. It does not finalize a physical Library schema, database technology, agent topology, prompt strategy, source-monitoring cadence, detailed quality thresholds, or implementation algorithms.

## 1. Review basis and precedence

This session follows the repository's reverse-chronological topic-precedence rule: the newest applicable approved session establishes the current position; earlier records remain historical context where they have not been superseded.

Relevant records reviewed include:

- [Session 002 — The Library, Workbench, and Generation Program](./002-the-library-workbench-and-generation-program.md): Library metaphor, Catalog/Section/Shelf/Book/Page conceptual hierarchy, reusable cross-industry knowledge, dave, donationCenter/donny, customer contributions, and privacy boundaries.
- [Session 003 — Generation, Validation, Privacy, and Platform Direction](./003-generation-validation-privacy-and-platform-direction.md): customer authority, privacy separation, optional historical profiling, and platform boundaries.
- [Session 007 — Gap Analysis](./007-gap-analysis.md): all-industry product direction, Personal Finance as a starting domain, customer-led onboarding, use cases, and Site interaction.
- [Session 008 — Configuration Model & Management](./008-configuration-model-and-management.md): five-component configuration model, provenance, customer-defined priority, configuration versioning, approvals, and the role of Library knowledge.
- [Decision Log](../_shared/decision-log.md): current approved project decisions.

Session 009 refines the Library and knowledge-acquisition model. It does not change the industry-independent product direction or customer authority. It does supersede the Session 008 restriction that Library health monitoring must not silently modify approved customer configurations: compatible Library-informed improvements may now be applied automatically under the safeguards documented below. Explicit customer-defined requirements remain protected.

## 2. Library purpose, organization, and boundaries

### 2.1 Purpose

The Library is a persistent, expandable knowledge system that provides structured industry and domain knowledge to dataConfig. It should help the platform understand what data represents, how entities relate, what rules commonly apply, what patterns are supported by evidence, and which assumptions may be useful when configuring and generating synthetic datasets.

The Library is independent of dave, donny, any individual agent, and any AI/model provider. Agents and product components are consumers and maintainers of Library knowledge; they do not own its authority. Deterministic retrieval and processing should remain possible alongside AI-assisted discovery and interpretation.

### 2.2 Conceptual organization

The previously established Library metaphor remains the working conceptual model:

- **Catalog:** master knowledge index.
- **Section:** industry.
- **Shelf:** sub-industry, specialty, or business function.
- **Book:** subject, domain, or operational area.
- **Pages:** definitions, fields, standards, rules, distributions, relationships, and other individual knowledge items.

This is a conceptual navigation and classification model, not an approved physical folder structure or database schema. Depth must be flexible: some knowledge may be organized industry → sub-industry → specialty; other knowledge may be industry → business function → specialty. The Library must not require every branch to have identical depth.

The 25 candidate industry areas established in Session 002 remain the intended broad coverage scope. The Library should support thousands of specialties without requiring thousands of rigid physical folders. Shared concepts—such as customers, employees, transactions, assets, and events—should be represented once where appropriate and cross-referenced across industries rather than duplicated.

### 2.3 Library knowledge and customer-specific knowledge

Shared Library knowledge, customer-private information, customer configurations, and Site interaction are distinct layers.

- Customer-specific knowledge remains private unless the customer explicitly opts to contribute eligible material.
- Customer-defined configuration requirements remain authoritative.
- The Library provides evidence, definitions, examples, defaults, and recommendations; it does not silently overrule customer intent.
- If a customer requirement conflicts with Library knowledge, the platform explains the conflict and allows the customer to decide, subject to technical coherence and applicable safety/legal constraints.
- Customer contributions must be sanitized and abstracted. Original customer rows, identifying business information, and private source material do not become shared Library knowledge.

## 3. Knowledge categories and source classes

### 3.1 Initial functional knowledge categories

The following functional categories describe the kinds of knowledge the Library may contain:

1. **Structure:** schemas, entities, tables, fields, data types, and definitions.
2. **Relationships:** dependencies, keys, cardinality, and connections between entities.
3. **Data Rules:** constraints, valid values, business rules, and operating requirements.
4. **Distributions:** statistical distributions, proportions, frequencies, correlations, and other quantitative patterns.
5. **Behavior:** scenarios, temporal patterns, behavioral relationships, and business-process behavior.
6. **Reference Knowledge:** terminology, definitions, standards, industry practices, and explanatory context.

Session 008 defines five configuration components, including Generation Preferences. Whether Generation Preferences should become a distinct shared Library knowledge category, or be represented through other knowledge types, remains unresolved. These categories are functional classifications, not an approved physical schema.

### 3.2 Acquisition source classes

The hybrid acquisition model uses five source classes:

1. **Authoritative documentation:** government agencies, regulators, official standards, and institutional publications.
2. **Public datasets:** government statistics and reputable open-data repositories.
3. **Industry documentation:** banking, payments, accounting, lending, investment, and other industry references.
4. **Academic research:** studies supporting statistical relationships, patterns, and behavioral findings.
5. **Existing public schemas:** open-source projects, database examples, and publicly documented data models.

Internally developed research is a formal acquisition channel as well. It may synthesize sources, analyze evidence, identify gaps, and develop structured interpretations, but it must retain methodology and provenance and must not be represented as an externally established fact merely because dataConfig developed it.

Customer donations are an ongoing expansion channel, not a substitute for the initial foundation.

## 4. Knowledge records and metadata

### 4.1 Modular record principle

Each Library knowledge item should represent one distinct, reusable piece of knowledge. It should be independently searchable, verifiable, versionable, and reusable while remaining connected to its broader subject, industry, specialty, related concepts, and other records.

Use a common minimum record standard with type-specific properties where necessary. The following conceptual metadata is approved as the baseline:

- Name and description.
- Knowledge content.
- Library classification: industry, specialty, business function, and subject associations.
- Configuration relevance: which of the five configuration components the item can inform.
- Application level: Direct Application, Recommendation, or Reference Only.
- Source references, including URLs and publication dates or versions where available.
- Source-quality classification.
- Verification status.
- Relationships to other knowledge items.
- Version history, including changes, dates, and reasons.

This is a conceptual record standard, not a finalized database schema. Whether every source type requires every common property, and whether one item may have multiple source references, remain design questions.

### 4.2 Evidence and provenance

The Library must preserve the distinction between:
- **Observed:** supported by data or direct observation.
- **Industry-informed:** supported by credible industry references or established practices.
- **Estimated:** inferred or estimated where direct evidence is incomplete.
- **Customer-defined:** explicitly specified by the customer.

These provenance types align with Session 008's configuration model. Multiple evidence types may contribute to a conclusion, but their origins and relative roles must remain visible. Customer-defined requirements retain priority in customer configurations.

## 5. Source quality, verification, and conflicting evidence

### 5.1 Source-quality classification

Every Library knowledge item must carry a documented source-quality classification. The five-level scale is:

1. **Tier 1 — Authoritative**
2. **Tier 2 — Strong**
3. **Tier 3 — Supporting**
4. **Tier 4 — Exploratory**
5. **Unverified**

This classification describes the quality of supporting evidence; it does not automatically prove that a knowledge item is correct. Relevance must be assessed against the specific claim. A source's general reputation does not make it equally authoritative for every subject.

### 5.2 Corroboration

Agents should attempt to locate at least two genuinely independent sources supporting an individual fact where possible. Independence must be assessed: two publications repeating the same original claim, citing one another, or using the same underlying dataset or study are not necessarily independent evidence.

- If only one credible source exists, the item may be retained with a clear single-source limitation.
- If sources disagree, preserve the disagreement and investigate it rather than presenting a forced consensus.
- If no reliable supporting source exists, mark the item Unverified.
- High-impact facts should seek stronger corroboration, ideally authoritative sources or primary evidence.

### 5.3 Conflicting evidence

Conflicting evidence is preserved and classified rather than collapsed into one answer. Agents should investigate whether differences arise from definitions, populations, geography, timeframe, sampling, methodology, or other context.

The Library should distinguish:
- **Resolved conflicts:** evidence has been reconciled with a documented explanation.
- **Context-dependent differences:** findings differ because the underlying populations, definitions, or conditions differ.
- **Unresolved disagreements:** credible evidence remains in conflict.

Retain the source, date, population, methodology, and relevant context for each finding. Do not represent an unresolved disagreement as settled. This allows dave and other components to explain uncertainty accurately.

## 6. Verification and publication lifecycle

### 6.1 Knowledge status

Knowledge status is separate from source quality and maintenance status. Four knowledge statuses are established:

- **Established:** reviewed and approved knowledge suitable for normal product use.
- **Provisional:** passed defined automated quality checks but has not completed human verification; may be used in limited, clearly disclosed ways.
- **Unverified:** newly collected, incomplete, or weakly supported knowledge retained for research and not treated as established.
- **Rejected:** unsuitable, inaccurate, or unsupported knowledge.

Provisional knowledge may inform customer configurations through clearly labeled recommendations before human verification. It must not silently become an authoritative rule or override customer-defined requirements. Customers control whether to accept recommendations.

### 6.2 Agent autonomy

Acquisition agents may autonomously:
- Discover sources and potential evidence.
- Collect material after eligibility checks.
- Extract facts, definitions, rules, relationships, and statistical information.
- Analyze public datasets.
- Draft and structure modular knowledge records.
- Run automated evidence, consistency, completeness, and quality checks.
- Publish qualifying records as Provisional.
- Promote Provisional knowledge to Established when defined evidence, corroboration, quality, and verification requirements are satisfied.
- Monitor and maintain records, subject to the safeguards in Section 10.

Human oversight remains available for exceptions, disputes, judgment-intensive matters, and review on demand. Universal human approval is not required for routine external-source acquisition or routine maintenance when defined criteria are satisfied.

**Customer-donation exception:** Customer contributions received through donationCenter and reviewed by donny require human verification before shared publication. This preserves Session 002's explicit contribution governance decision.

### 6.3 Automated promotion safeguards

Automatic promotion from Provisional to Established is approved in principle, but the exact promotion thresholds and evidence rules are unresolved. Promotion must:
- Satisfy defined evidence, corroboration, quality, and verification requirements.
- Preserve source and provenance traceability.
- Create a logged status/version change.
- Be reversible if later evidence invalidates the promotion.
- Preserve disagreement and uncertainty where the evidence does not justify a settled conclusion.

The existence of a five-tier source-quality scale does not, by itself, define the promotion threshold.

## 7. Acquisition workflow and channels

### 7.1 Common workflow

All acquisition channels use a common five-stage conceptual workflow, with source-specific procedures as needed:

1. **Discovery:** identify knowledge gaps and locate potential sources.
2. **Collection:** retrieve eligible source material and preserve the original reference.
3. **Extraction:** identify facts, definitions, rules, relationships, and statistical information.
4. **Structuring:** convert findings into modular Library knowledge items with metadata.
5. **Verification & Publication:** evaluate evidence, resolve issues, and assign the appropriate knowledge status.

AI agents accelerate discovery, extraction, analysis, and structuring. They do not automatically make weak evidence authoritative. Publication status follows the governance rules in Section 6.

### 7.2 External sources and internal research

External sources establish terminology, standards, rules, practices, and evidence. Internal research may combine or reconcile sources, derive statistical relationships, develop industry-specific schemas, connect evidence, and identify gaps. Internally developed findings must retain methodology, supporting evidence, provenance, and verification status.

### 7.3 Public dataset acquisition

Public datasets are empirical inputs, not automatically Library knowledge. Maintain three distinct layers:

1. **Raw source dataset:** preserve the original dataset reference and, where legally and operationally permitted, the acquired source version.
2. **Derived findings:** separately record distributions, correlations, averages, frequencies, patterns, and analytical outputs.
3. **Library knowledge:** separately structure reusable conclusions or insights derived from evidence.

Derived findings must retain the dataset version, relevant variables, methodology, analysis date, and enough information to reproduce or audit the finding. Do not confuse a raw dataset with an established knowledge item.

#### Licensing and usage eligibility

A licensing and usage review is mandatory before a dataset enters the usable acquisition pipeline. Record:
- License and terms.
- Attribution requirements.
- Redistribution restrictions.
- Access conditions.
- Other usage limits.

If terms are unclear, flag the dataset for review rather than assuming unrestricted use. Public availability does not automatically mean unrestricted reuse. If restrictions are incompatible with dataConfig's intended use, do not use the dataset as-is; assess whether a compliant transformed or limited use is possible.

#### Privacy and sensitive information

The user's direction is to use public datasets as published unless the source explicitly identifies sensitive information or applicable usage restrictions. Where fields are explicitly identified as PII or sensitive and are not appropriate for dataConfig's use, scrub/remove those identifying fields while retaining useful remaining records and data where permitted.

The objective is to remove identifiers without unnecessarily discarding analytical value. Preserve traceability of what was removed, why, and from which dataset version. Applicable legal, contractual, licensing, and access restrictions still take precedence; public availability alone is not a privacy or licensing determination.

#### Dataset quality and representativeness

Assess and document, rather than automatically disqualify, dataset limitations:
- Missing values and incomplete records.
- Sampling and representation bias.
- Geographic, demographic, and industry coverage.
- Collection dates and outdated information.
- Unusual distributions, outliers, and inconsistencies.
- Other limitations that could materially affect derived findings.

Imperfect data may remain useful when limitations are explicit and are considered when interpreting findings.

### 7.4 Customer contributions

Customer contributions are opt-in and must be sanitized, abstracted, and separated from private customer data. The contribution workflow remains:
- donationCenter receives the contribution.
- donny reviews the material, researches similarities and overlaps in the Library, identifies gaps, and recommends placement or treatment.
- A human verifier makes the final shared-publication decision.

Frequency of a customer claim or contribution is not, by itself, proof of correctness. Customer contributions must not expose original raw customer rows or identifying business details in shared knowledge.

## 8. Library-to-product application model

Every Library knowledge item must have an identifiable purpose within dataConfig. Knowledge should be structured and actionable, not merely a body of prose.

### 8.1 Application levels

Three application levels are approved:

1. **Direct Application:** knowledge may populate or inform a structured configuration element, subject to applicable approval rules.
2. **Recommendation:** knowledge is presented as a suggested improvement, default, or alternative for customer review.
3. **Reference Only:** knowledge explains a concept, standard, or practice but should not automatically change a configuration.

The appropriate level depends on the type of knowledge, evidence, confidence, verification status, and customer context. Provisional knowledge may be surfaced as a clearly labeled recommendation, but must not silently become an authoritative rule.

### 8.2 Knowledge-to-Product application model

For each knowledge item or knowledge type, future design should specify:

1. **Trigger:** customer action, configuration state, or system event that makes the knowledge relevant.
2. **Retrieval:** how dataConfig identifies and retrieves applicable knowledge.
3. **Interpretation:** how dave or another component understands the item.
4. **Application:** what the platform can do with it—for example, suggest a field, create a relationship, recommend a rule, inform a distribution, explain a concept, or flag an issue.
5. **Customer control:** whether the behavior is background processing, a recommendation, or an action requiring approval.
6. **Provenance:** how the customer can understand the source and reliability.
7. **Outcome:** what happens after the customer accepts, modifies, or rejects the knowledge.

This is a high-level product behavior model, not a detailed UI or algorithm specification.

### 8.3 Site interaction

The Library actively informs customer interaction; customers should not need to browse the Library manually to benefit from it. Direct Library exploration may exist as an optional capability, but primary use is contextual retrieval and recommendations.

- **Onboarding:** establish industry, specialty, and business context.
- **Configuration creation:** use relevant knowledge for templates, entities, tables, fields, relationships, rules, and definitions.
- **Refinement:** dave uses knowledge to answer questions, identify gaps, explain alternatives, and suggest improvements.
- **Review and validation:** identify missing elements, unusual assumptions, conflicts, and opportunities to improve realism.
- **Generation preparation:** apply customer-approved configuration and eligible knowledge-informed settings.

Library knowledge, customer configuration, and Site interaction remain distinct layers. The customer's explicit configuration requirements remain authoritative.

## 9. Population strategy and Acquisition Backlog

### 9.1 Broad foundation and progressive depth

The Library should not be designed around Personal Finance alone. Establish an initial foundation across all 25 industries, then progressively deepen selected domains.

Minimum initial coverage for each industry:
1. Industry overview: purpose, terminology, and major functions.
2. Core entities: major things represented in datasets.
3. Common data structures: typical tables, fields, and types.
4. Key relationships.
5. Basic business rules.
6. Source references.

Personal Finance receives deeper initial development, including distributions, behavioral patterns, scenarios, and generation guidance. It is a validation domain and starting point, not a product boundary.

### 9.2 Acquisition Backlog

A centralized, continuously maintained **Acquisition Backlog** coordinates Library development. Agents identify gaps, evaluate opportunities, recommend priorities, and track research through completion.

Prioritization signals include:
- Foundational gaps.
- Weak, outdated, or conflicting knowledge.
- Customer demand and configuration activity.
- Frequency in prospective use cases.
- High-demand industries and specialties.
- Cross-industry reuse and usefulness.
- Availability and quality of reliable sources.
- New evidence that improves existing records.
- Estimated effort required.

The system recommends priorities automatically. A human can review and redirect priorities. The backlog is a coordination and prioritization mechanism; its data model and interface remain unresolved.

### 9.3 Open-first source discovery

Agents should discover sources openly rather than being restricted to a predefined source registry. Initial discovery may cover the broader internet, academic research, public datasets, industry publications, and other relevant sources. Agents then assess credibility, relevance, evidence, and suitability.

A trusted-source registry may emerge from repeated evaluation, but it must not constrain initial discovery. Discovery should be guided by priorities while allowing agents to flag useful findings outside current priorities.

Priority discovery areas include known knowledge gaps, all-industry foundations, Personal Finance depth, customer demand/configuration activity, and changes that may affect existing knowledge.

## 10. Ongoing maintenance and Library-informed configuration updates

### 10.1 Maintenance status

Maintenance status is separate from source quality and verification status. Four maintenance states are established:

1. **Current**
2. **Under Review**
3. **Superseded**
4. **Retired**

Review may be triggered by scheduled reassessment, source changes, newly discovered evidence, conflicting information, or customer feedback. Superseded and retired records remain traceable; they are not silently deleted.

### 10.2 Automated Library maintenance

Agents may continuously or periodically monitor registered sources, identify new information, source changes, corrections, and potentially outdated knowledge, assess affected records, update records and maintenance status as appropriate, and produce a logged change summary.

Humans can inspect current and previous versions, source references, and readable histories explaining what changed and why. Human oversight is available on demand; it is not mandatory for every routine maintenance update.

### 10.3 Automated improvements to customer configurations

**Approved change to Session 008:** Session 008 established that health monitoring should not silently modify approved customer configurations. Session 009 revises that position to permit compatible Library-informed improvements to be applied automatically, with safeguards.

- The system identifies customer configurations that depend on changed Library knowledge.
- It evaluates whether the Library improvement is compatible with the configuration.
- Compatible improvements to system/Library-informed portions may be applied automatically.
- Explicit customer-defined requirements are protected and must not be silently overwritten.
- Conflicts with explicit customer-defined requirements are recorded and presented for customer review rather than automatically resolved against customer intent.
- Every automated change creates a new configuration version.
- The change record includes timestamp, reason, source, and change summary.
- Rollback to a prior version must be supported.
- Historical versions remain immutable and traceable.

This is an approved product/architecture direction. Dependency tracking, compatibility analysis, customer notification, rollback mechanics, and the exact boundary between Library-informed and customer-defined configuration content require later design.

## 11. Decisions and status register

The following are approved conceptual decisions unless explicitly marked otherwise:

| ID | Decision | Status |
|---|---|---|
| D-009-01 | Use a hybrid Library acquisition strategy combining external sources, public datasets, internal research, and customer donations. | Approved |
| D-009-02 | Keep the Library independent of dave, individual agents, and AI/model providers; agents are consumers and maintainers, not the Library's authority. | Approved; reaffirms Session 002 |
| D-009-03 | Use modular, independently searchable, verifiable, versionable knowledge records with common metadata and type-specific extensions. | Approved conceptual standard |
| D-009-04 | Classify supporting evidence using the five-tier source-quality scale; retain relevance and provenance at the claim level. | Approved |
| D-009-05 | Seek two independent sources where possible; preserve single-source limitations and conflicting evidence rather than forcing consensus. | Approved |
| D-009-06 | Separate source quality, verification status, and maintenance status. | Approved |
| D-009-07 | Use Established, Provisional, Unverified, and Rejected knowledge statuses. | Approved |
| D-009-08 | Permit autonomous acquisition agents to discover, collect eligible sources, extract, analyze, structure, and run quality checks. | Approved |
| D-009-09 | Permit qualifying records to be published as Provisional and automatically promoted to Established when defined criteria are satisfied. | Approved in principle; exact thresholds unresolved |
| D-009-10 | Preserve mandatory human verification before shared publication of customer donations. | Approved; reaffirms P-010 |
| D-009-11 | Use a common five-stage acquisition workflow: Discovery, Collection, Extraction, Structuring, Verification & Publication. | Approved |
| D-009-12 | Preserve raw public datasets, derived findings, and reusable Library knowledge as separate traceable layers. | Approved |
| D-009-13 | Require dataset licensing/usage assessment, privacy/sensitivity assessment, and quality/representativeness assessment before appropriate use. | Approved |
| D-009-14 | Scrub explicitly identified sensitive/PII fields when inappropriate for dataConfig use, retaining useful data where permitted and documenting the transformation. | Approved direction; exact policy/legal checks unresolved |
| D-009-15 | Establish broad foundational coverage across all 25 industries, with deeper initial development in Personal Finance. | Approved; reaffirms all-industry product direction |
| D-009-16 | Establish a centralized, continuously maintained Acquisition Backlog with automated prioritization recommendations and human redirection. | Approved |
| D-009-17 | Use open-first source discovery; a trusted-source registry may emerge but must not restrict initial discovery. | Approved |
| D-009-18 | Use Direct Application, Recommendation, and Reference Only as knowledge application levels. | Approved |
| D-009-19 | Use contextual Library retrieval across onboarding, configuration creation, refinement, review, and generation preparation; direct browsing remains optional. | Approved product direction |
| D-009-20 | Allow automated Library maintenance with traceable versions and on-demand human oversight. | Approved |
| D-009-21 | Permit compatible Library-informed improvements to update customer configurations automatically, creating new versions and preserving explicit customer-defined requirements. | Approved; supersedes Session 008 restriction |
| D-009-22 | Preserve conflicting findings as resolved, context-dependent, or unresolved rather than forcing a single answer. | Approved |
| D-009-23 | Use the seven-part Knowledge-to-Product application model to define how knowledge becomes useful product behavior. | Approved conceptual model |

### Proposals and unresolved matters

- The specific physical Library hierarchy, database schema, indexing strategy, and serialization format are unresolved.
- The initial functional knowledge categories are approved as classifications, but whether Generation Preferences becomes a separate shared Library category is unresolved.
- The common metadata is a conceptual minimum; mandatory fields by knowledge type and source-reference cardinality are unresolved.
- The exact automated quality gates, evidence thresholds, promotion criteria, and exceptional review triggers are unresolved.
- The exact acquisition-agent roles, topology, model choices, prompts, orchestration, and source-monitoring cadence are unresolved.
- The exact source registry design, backlog schema, ranking formula, and priority weights are unresolved.
- The precise legal/privacy interpretation and field-level scrubbing policy require later review; public availability is not blanket permission.
- The detailed process for compatibility analysis, dependency tracking, notification, and rollback of configuration updates is unresolved.
- The exact implementation of Library retrieval and its interface with dave, Workbench, Sites, and the Generation Program is deferred.
- The final population order and acceptance criteria for each industry foundation are not yet specified.

## 12. Feature specifications

### FS-007 — Revised FEATURE SPEC: Progressive Configuration Preview

**Status:** Captured for future product/design/architecture evaluation. Not implemented by this session. The user explicitly designated this as FEATURE SPEC and requested that it be preserved in the Session 009 closeout.

**Purpose**

Allow customers to inspect an interactive sample dataset while refining the later, behavior-oriented parts of a configuration, without introducing premature preview complexity during foundational structure definition.

**Availability boundaries**

- Configuration stages 1–3 — Structure, Relationships, and Data Rules: no dataset preview.
- Configuration stage 4 — Distributions & Behavior: interactive dataset preview is available.
- Configuration stage 5 — Generation Preferences: interactive dataset preview is available.
- Do not offer an early preview or manual exception in stages 1–3.

**Expected behavior**

- Preview is interactive.
- Changes to relevant inputs automatically update the preview after a short delay (debounce); a manual refresh button is not the default interaction.
- Refresh is dependency-aware so unaffected portions are not regenerated unnecessarily.
- Preview uses the same underlying Generation Program and logic as final generation, executed at a smaller scale. It is not a separate AI-generated approximation.
- Preview should reflect the current configuration version and applicable generation settings.

**Approval and history boundaries**

- Preview/test output is a sample generation event and remains subject to explicit generation approval under the Session 008 model.
- Preview approval and final dataset generation approval are separate.
- A preview does not approve the configuration.
- Each preview output remains tied to the exact configuration version and settings used.
- Later edits do not rewrite historical preview outputs.

**Architectural implications and dependencies**

- Depends on the five-stage configuration model from Session 008.
- Depends on the Generation Program being callable for small-scale execution through the same generation logic as final output.
- Requires dependency-aware refresh and association of each sample output with configuration version/settings.
- Must preserve Session 008's separate configuration and generation approvals.

**Unresolved questions**

- Exact preview size, latency target, refresh debounce interval, and supported interaction types.
- Which changes invalidate which portions of a preview.
- How preview resource limits and failures are communicated.
- Whether preview output can be exported or only inspected in the Workbench.
- These details require later product/design/technical specification.

## 13. Risks, assumptions, and constraints

### Risks

- Open-web discovery can ingest low-quality, duplicated, outdated, or misleading claims; provenance and evidence checks are essential.
- Automated publication and promotion can amplify errors if quality gates are vague or too permissive.
- Source changes can invalidate dependent knowledge and customer configurations; dependency tracking and versioning are necessary.
- Conflicting evidence may be incorrectly flattened unless disagreement is represented explicitly.
- Public datasets may carry license, privacy, sensitivity, sampling, and representativeness limitations.
- Excessive human review could bottleneck acquisition; excessive autonomy could reduce trust. The tiered governance model balances these concerns.
- Automated configuration updates could violate customer intent if the system fails to distinguish Library-informed content from explicit customer-defined requirements.

### Assumptions

- Reliable public sources and datasets are available for meaningful coverage across the intended industries.
- Knowledge can be decomposed into modular records without losing necessary context.
- Automated agents can perform useful discovery and analysis, provided their outputs remain evidence-linked and status-labeled.
- The Library can support broad coverage without a rigid one-folder-per-specialty structure.

### Constraints

- The Library remains independent of specific AI providers and agents.
- Customer-defined configuration requirements remain authoritative.
- Customer donations require human verification before shared publication.
- Public dataset usage remains subject to licensing, access, and privacy restrictions.
- Unverified or Provisional knowledge must not be presented as Established.
- Historical knowledge and configuration versions remain traceable; updates do not silently erase history.
- The Library informs the industry-independent product and is not limited to Personal Finance.

## 14. Dependencies and implications for other lifecycle stages

- **Product (01):** define customer-visible Library value, contextual knowledge behavior, transparency of provisional evidence, and the product experience for recommendations and knowledge-informed updates.
- **Research (02):** identify actual source availability, licensing, coverage, and demand; validate Personal Finance and cross-industry research opportunities.
- **Design (03):** design knowledge provenance, evidence-quality disclosure, recommendation review, conflict communication, preview experience, and customer control.
- **Development Planning (04):** specify Library records, indexing/retrieval, source connectors, acquisition backlog, agent workflow, versioning, and dependency-aware updates.
- **Development (05):** implement acquisition pipelines, record management, source monitoring, Library retrieval, configuration dependency analysis, and preview execution only after approved specifications.
- **Quality (06):** test evidence traceability, source eligibility, PII handling, conflict preservation, promotion criteria, customer-authority boundaries, deterministic preview behavior, and version rollback.
- **Remediation (06a):** route defects in acquisition, evidence handling, generated previews, or automatic updates through documented findings and regression.
- **Delivery (07):** monitor source/knowledge updates and customer-facing behavior under operational controls.
- **Growth (08):** use customer demand, configuration activity, and feedback to improve Acquisition Backlog priorities.

The next architecting session should define **dave & Intelligence Architecture**, including how dave consumes the Library, how agent responsibilities are separated, and how knowledge retrieval and interpretation interact with the customer configuration workflow. The Library itself must remain provider- and agent-independent.

## 15. Next steps and recommended next session

1. Carry the approved conceptual Library and acquisition decisions into the current decision log and architecting context.
2. Keep this session as the authoritative record for Library architecture and acquisition direction.
3. In Session 010, define dave's role and intelligence boundaries, retrieval/interpretation responsibilities, agent coordination, and how it uses Library knowledge without owning or rewriting the Library's authority.
4. Defer physical schema, database, indexing, agent orchestration, and detailed quality thresholds to the appropriate design/planning sessions.
5. Carry FS-007 into later Product/Design/Development Planning evaluation; do not treat it as implemented.

## 16. What future sessions need to know

- The Library is a persistent, model-independent knowledge system. dave and acquisition agents use it; they do not own its authority.
- Use modular knowledge records with source references, evidence quality, verification status, maintenance status, application level, relationships, and version history.
- Keep source quality, knowledge verification, and maintenance state separate.
- The acquisition strategy is hybrid: authoritative/industry sources, public datasets, internal research, and opt-in customer donations.
- Agents may autonomously discover, collect eligible material, extract, analyze, structure, and quality-check. Qualifying items can be Provisional; automatic promotion to Established is allowed when defined criteria are met. Exact thresholds remain open.
- Customer donations still require human verification before shared publication.
- Seek independent corroboration where possible; preserve single-source limitations and disagreements. Never manufacture consensus.
- Public dataset handling requires licensing/usage, privacy/sensitivity, and representativeness review. Keep raw data, derived findings, and reusable knowledge distinct.
- Broad foundational coverage across all 25 industries is required; Personal Finance receives deeper initial development but is not the product boundary.
- The Acquisition Backlog is the central mechanism for coordinating Library research priorities.
- Library knowledge must be actionable and applied contextually through onboarding, configuration, refinement, review, and generation preparation. Direct browsing is optional.
- Application levels are Direct Application, Recommendation, and Reference Only. Customer-defined configuration requirements remain authoritative.
- Automated Library maintenance is allowed. Compatible Library-informed improvements may update customer configurations automatically, but every update creates a new version, is logged, and can be rolled back. Explicit customer requirements cannot be silently overwritten.
- Conflicts with customer-defined requirements must be surfaced for review.
- FS-007 is the progressive preview specification: preview only at stages 4 and 5; same Generation Program logic at smaller scale; automatic debounced and dependency-aware refresh; separate approvals; version-bound sample history. No preview in stages 1–3.
- Do not invent the Library's physical schema, source registry, agent topology, model selection, quality thresholds, or preview mechanics; these remain future design work.

## 17. Repository references

- [Session 002 — The Library, Workbench, and Generation Program](./002-the-library-workbench-and-generation-program.md)
- [Session 003 — Generation, Validation, Privacy, and Platform Direction](./003-generation-validation-privacy-and-platform-direction.md)
- [Session 007 — Gap Analysis](./007-gap-analysis.md)
- [Session 008 — Configuration Model & Management](./008-configuration-model-and-management.md)
- [Architecting Sessions Context](./CONTEXT.md)
- [Architecting Sessions Archive](./README.md)
- [Root Project Context](../CONTEXT.md)
- [Decision Log](../_shared/decision-log.md)
- [Command Center Repository Map](../command_center/data/project.json)
- [Command Center Interface](../command_center/index.html)

---
