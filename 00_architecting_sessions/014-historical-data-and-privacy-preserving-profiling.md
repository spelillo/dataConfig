# Session 014 — Historical Data & Privacy-Preserving Profiling

**Session:** 014  
**Date:** 2026-12-15  
**Lifecycle stage:** 00 — Architecting Sessions  
**Status:** Closed — product behavior and architectural direction established; technical methods and implementation remain open  
**Objective:** Define historical-data ingestion, calibration, evidence provenance, temporal profiling, and privacy-safe derived profiles while keeping the customer experience focused on fast, high-quality synthetic dataset generation.

---

## 1. Executive summary

Session 014 defines how optional customer historical data can improve the realism of generated datasets without turning dataConfig into a data-governance or profiling product.

The approved direction is a **file-based, customer-side preprocessing workflow** followed by automated historical profiling. Customers may identify sensitive fields and sensitive rows manually, through rules, or using both methods. Sensitive values are replaced locally before any transformed sample is submitted. Replacement is consistent across the dataset and related tables so that primary/foreign-key relationships and joinability remain intact. Original values and replacement mappings remain on the customer side.

The profiling process should preserve useful statistical and temporal characteristics—such as distributions, ranges, frequencies, seasonality, trends, and meaningful changes over time—where doing so is compatible with privacy and business-confidentiality requirements. Related files may be profiled together so cross-table relationships and dependencies can inform calibration. The transformed sample is discarded after profiling; the retained artifact is a separate, versioned derived profile.

Historical profiles are optional, reviewed and approved by the customer, and used to improve statistical realism. They do not override customer-defined rules or explicit configuration requirements. The evidence priority is: **customer-defined requirements first; reliable customer-specific historical behavior next; industry-informed Library knowledge to fill gaps; estimates where stronger evidence is unavailable.** Conflicts and evidence quality are evaluated internally. Customers see only material limitations or decisions that genuinely require their attention.

The session also establishes automated profile freshness monitoring, recalibration suggestions when worthwhile, and a new profile version for extension or replacement of historical evidence. Existing approved profiles are never silently overwritten.

A distinct **FEATURE SPEC** was captured for customer-defined industries and custom industry profiles beyond the 25 default industry areas. It is a future feature specification, not an implementation authorization or a newly approved release commitment.

The most important product constraint reinforced during this session is that **historical profiling exists to improve synthetic dataset quality; it is not a product of its own**. Privacy, provenance, profiling methodology, and evidence reconciliation are backend responsibilities. The ordinary customer workflow should remain simple, fast, and focused on obtaining useful datasets.

No specific statistical algorithm, anonymization technique, privacy threshold, storage schema, file-size limit, or implementation technology was selected.

## 2. Context and governing prior decisions

This session builds on the following existing repository direction:

- **Session 002 — The Library, Workbench, and Generation Program:** customer-side preprocessing and Synthetic Replacement workflow; schema-only behavior when Synthetic Replacement is OFF; local replacement before transformed data is submitted.
- **Session 003 — Generation, Validation, Privacy, and Platform Direction:** optional hybrid historical profiling; derived statistical profiles inform generation; customer approval; historical evidence does not override customer-defined requirements; transformed samples are not retained as customer historical data; customer-owned data remains separate from shared Library knowledge.
- **Session 008 — Configuration Model & Management:** historical calibration belongs in Distributions & Behavior; configuration versions and approvals are controlled; evidence categories distinguish Observed, Industry-informed, Estimated, and Customer-defined behavior; customer-defined requirements remain authoritative.
- **Session 009 — Library Architecture & Knowledge Acquisition:** 25 default industry areas are a broad starting foundation, not a boundary on the product; flexible specialty depth; industry-independent architecture; customer-defined requirements remain authoritative.
- **Session 010 — dave & Intelligence Architecture:** internal provenance and confidence traceability; detailed provenance/confidence is not routinely exposed in the customer experience.
- **Session 011 — Library Contribution Governance & Privacy:** Synthetic Replacement ON is the single configuration-level opt-in for sample evaluation and potential Library contribution; privacy assurance and human publication governance remain separate controls.
- **Session 012 — Generation Engine Architecture:** generation consumes an approved configuration, Generation Request, and preserved intelligence-context snapshot; historical calibration is an optional behavioral evidence source.
- **Session 013 — Validation, Repair & Quality:** prevention and robust configuration are preferred over downstream remediation; validation and provenance remain independent quality responsibilities.

The repository's reverse-chronological topic precedence applies. Session 014 adds detail to historical profiling and its UX constraints; it does not replace unrelated prior decisions.

## 3. Discussion, findings, and alternatives

### 3.1 Ingestion method

**Approved:** historical data enters through file-based ingestion.

Connected-source ingestion was not selected for this session. The customer selects one file or a group of related files and works through the established local preprocessing boundary. Supported file types, size/volume limits, and upload implementation remain technical/product design questions.

### 3.2 Sensitive fields and rows

The established workflow allows customers to identify sensitive fields. Session 014 extends the row-identification behavior:

- Customers can manually select individual rows in a data preview.
- Customers can define conditions/rules to identify rows at scale.
- Both methods may be combined before Synthetic Replacement.
- Identification and replacement occur on the customer side before submission.

The customer should not have to manually inspect and select every row in large files when a rule can identify the relevant records.

### 3.3 Consistent replacement across related data

**Approved:** replacement is consistent across the dataset, including related tables.

- Identical original values map to identical synthetic replacements wherever consistency is required.
- Primary/foreign-key relationships and joinability are preserved.
- Distinct original values remain distinct where uniqueness requires it.
- Replacement mappings remain local and are never submitted to dataConfig.

The exact replacement algorithm, mapping technology, collision handling, and support for different semantic value types remain unresolved technical design.

### 3.4 Preserve statistical utility while sanitizing

**Approved:** sanitized historical data may still inform useful statistical profiling.

The preprocessing/profiling design should preserve safe characteristics such as distributions, ranges, frequencies, uniqueness patterns, seasonality, and relevant relationships. Sensitive values are replaced locally; data types, formats, and necessary relational properties should remain useful where possible.

However, replacing individual values does not by itself establish that every derived pattern is safe. Privacy and business-confidentiality assessment remains mandatory. Utility does not override privacy. Characteristics or fields that create unacceptable risk must be excluded or generalized.

### 3.5 Profile artifact and versioning

**Approved:** retain an approved derived historical profile as a versioned configuration artifact.

- The transformed sample is discarded after profiling and is not retained as historical customer data.
- The derived profile is stored separately from the source/transformed sample.
- Each profile version is associated with the relevant customer configuration version.
- A material profile change or recalibration creates a new profile version.
- Customer review and approval are required before a profile informs generation.
- Prior approved profile versions are preserved for traceability and reproducibility.

The exact profile schema, storage location, retention policy, and deletion mechanics remain open. The profile is a derived statistical artifact, not a copy of the source dataset.

### 3.6 Profile provenance

**Approved:** preserve internal provenance sufficient to understand the evidence and reproduce the profile's role in generation.

Internal profile provenance should include, as appropriate:

- Evidence source category (Observed behavior).
- Tables and fields covered.
- Historical date range and amount/coverage of data analyzed.
- Processing history, including fields replaced, generalized, or excluded.
- Profiling operations and methodology/version.
- Derived statistical characteristics and confidence/quality at the individual-finding level.
- Profile version and associated configuration version.
- Approval, modification, and rejection history.

Do not retain original records, sensitive values, replacement mappings, or unnecessary identifying file details as part of this provenance. Detailed provenance is internal; it is not a routine customer-facing dashboard.

### 3.7 Temporal profiling

**Approved:** preserve meaningful behavior across time rather than flattening multi-period history into one average.

The profile may capture seasonality, trends, recurring patterns, and meaningful changes between periods. This is important when behavior differs by season, business cycle, or time period. Temporal profiling should be automated; customers should not need to manually define and manage periods unless they choose to provide guidance.

This decision aligns with Session 012's timeline-based temporal generation. Exact temporal models, granularity, and minimum evidence requirements remain open.

### 3.8 Incomplete or unreliable history

**Approved:** assess evidence quality at the level of individual findings rather than treating the entire profile as either reliable or unusable.

- Use findings supported by adequate evidence.
- Treat sparse, incomplete, or weak evidence cautiously.
- Fill gaps with customer-defined behavior, eligible Library knowledge, or estimates, with internal source and uncertainty preserved.
- Continue profiling and generation where safe.
- Interrupt the customer only for material quality/correctness issues or a decision that cannot safely be made automatically.

This avoids discarding useful evidence merely because some fields or periods are incomplete.

### 3.9 Multi-file calibration

**Approved:** one calibration may use a single file or a group of related files.

Where appropriate, related files (for example, customers, orders, order items, and products) should be profiled together to understand cross-table relationships, dependencies, and behavior that single-file profiling would miss. Relationship inference should be automatic where possible. Ask the customer only when ambiguity materially affects profiling quality.

This complements the relationship-first generation architecture in Session 012.

### 3.10 Customer profile review

**Approved:** profile review is concise and supports approval of the profile as a whole.

The customer experience should provide:
- A concise summary of meaningful patterns discovered.
- Whole-profile approval.
- Optional modification or exclusion of individual findings.
- Attention to material conflicts, limitations, or decisions requiring customer input.
- Detailed statistical breakdowns only as optional/advanced information.

Customers should not be required to approve hundreds of individual distributions, correlations, or statistical findings.

### 3.11 Freshness and recalibration

**Approved:** dataConfig monitors profile age and historical coverage internally.

When newer historical data becomes available, the system assesses whether recalibration is likely to materially improve relevance or accuracy. It may suggest recalibration when worthwhile but should not interrupt unnecessarily. Recalibration creates a new profile version and follows the same review/approval process. An approved profile is never silently overwritten; prior versions remain available for traceability and reproducibility.

### 3.12 Extending versus replacing historical evidence

**Approved:** support both extension and replacement of an existing profile.

- **Extend:** incorporate newly uploaded historical periods while retaining relevant earlier temporal patterns.
- **Replace:** create a fresh profile from newly supplied historical data when the customer wants to start over.
- **Default behavior:** infer the appropriate action from upload contents and context; ask only when the distinction materially affects the result and cannot be reliably inferred.
- Either operation creates a new profile version. The existing approved profile remains unchanged until the new profile is reviewed and approved.

**Technical caveat:** because transformed samples are discarded after profiling, extension cannot assume that old raw rows remain available for literal append-and-reprocess. A later technical design must determine how an extension combines newly uploaded evidence with the preserved approved profile summary, or whether the customer must provide a broader historical file. The fidelity and limitations of profile-to-profile combination require research; no implementation method was selected.

### 3.13 Evidence priority and reconciliation

**Approved:** use this hierarchy when historical and industry-informed evidence differ:

1. **Customer-defined requirements:** explicit rules and constraints have highest authority.
2. **Reliable customer-specific historical behavior:** preferred evidence for representing the customer's actual behavior.
3. **Industry-informed Library knowledge:** fills gaps where customer-specific evidence is missing or weak.
4. **Estimates:** used where stronger evidence is unavailable.

The Library is guidance, not an override. Historical evidence informs statistical realism only where compatible with explicit customer requirements. Material conflicts should be surfaced only when they affect quality or contradict an explicit requirement. Evidence category, quality, confidence, and source remain distinct internal attributes, consistent with Session 008.

### 3.14 Product scope and UX constraint

The user explicitly cautioned that the profiling discussion was becoming too elaborate and risked deviating from the product's primary purpose. This is an approved session-level design constraint:

**Build only historical-data capabilities that materially improve the quality, realism, or usefulness of generated datasets. Do not add complexity merely because it is technically possible.**

The customer cares about high-quality datasets quickly and at scale, not backend complexity. Privacy, provenance, statistical analysis, evidence reconciliation, and profile lifecycle management should remain backend responsibilities. The ordinary customer experience should stay focused on:
1. Uploading historical files.
2. Identifying sensitive information and approving a sanitized preview.
3. Allowing dataConfig to analyze useful patterns automatically.
4. Reviewing a concise summary and approving the profile.
5. Generating the dataset.

Only material limitations or decisions requiring customer input should interrupt this flow. Detailed security/provenance methods belong in dedicated documentation for customers who want to inspect them. Automated checks must protect data without creating a security/governance dashboard or unnecessary performance burden.

## 4. Approved decisions

The following decisions are approved at the conceptual/product-behavior level. Approval does not mean implementation is complete or that a specific algorithm/technology has been selected.

| ID | Decision | Status |
|---|---|---|
| D14-01 | Historical-data ingestion is file-based. | Approved |
| D14-02 | Sensitive rows may be identified manually, by customer-defined rules, or by combining both methods; preprocessing occurs locally. | Approved |
| D14-03 | Sensitive-value replacement is consistent across related files/tables and preserves necessary uniqueness and relational joinability; mappings remain local. | Approved |
| D14-04 | Safe statistical characteristics may be preserved for calibration after sanitization, subject to privacy and confidentiality assessment. | Approved |
| D14-05 | Approved derived profiles are retained as versioned artifacts associated with configuration versions; transformed samples are discarded after profiling. | Approved |
| D14-06 | Profile provenance records evidence coverage, processing, methodology, findings, and approval history internally without retaining source records or sensitive values. | Approved |
| D14-07 | Historical profiles preserve meaningful temporal patterns, including seasonality, trends, and changes over time. | Approved |
| D14-08 | Evidence quality is assessed per finding; weak evidence is treated cautiously and gaps may be filled from customer rules, Library knowledge, or estimates. | Approved |
| D14-09 | Calibration supports one file or related multi-file groups, with automatic relationship inference where reliable. | Approved |
| D14-10 | Customers review a concise profile summary, approve as a whole, and may optionally modify/exclude individual findings. | Approved |
| D14-11 | Profile freshness/coverage is monitored internally; worthwhile recalibration may be suggested, creates a new version, and requires review/approval. | Approved |
| D14-12 | New historical uploads support extension or replacement; infer the appropriate path and ask only when consequential ambiguity remains. | Approved |
| D14-13 | Evidence priority is customer-defined requirements, reliable customer history, industry knowledge, then estimates. | Approved |
| D14-14 | Historical profiling must remain subordinate to the primary product purpose and must not create unnecessary customer-facing complexity or performance burden. | Approved |

## 5. Requirements, principles, and constraints

### 5.1 Functional direction

- Historical data remains optional; dataConfig must generate useful datasets without it.
- The customer can ingest a single file or related file group.
- Sensitive row identification supports manual and rule-based selection.
- Replacement is local, consistent, and relationship-preserving.
- Historical profiling derives reusable statistical/temporal characteristics rather than retaining transformed source records.
- Profiles are versioned, configuration-associated, reviewable, and approved before use.
- Evidence quality and provenance are tracked internally.
- Recalibration does not silently overwrite an approved profile.
- Customer-specific historical evidence is preferred to generic industry evidence when reliable and compatible with customer requirements.

### 5.2 Privacy and data boundaries

- Original raw customer records and sensitive values must remain on the customer side under the established local preprocessing model.
- Replacement mappings remain local and are never submitted.
- Synthetic Replacement OFF continues to mean schema/approved column information only; no row data is submitted.
- Synthetic Replacement ON remains the single configuration-level opt-in established in Session 011 for transformed-sample evaluation and potential Library contribution. It does not bypass privacy assurance or human publication approval.
- Transformed samples are discarded after profiling and are not retained as historical customer datasets.
- Derived profiles remain customer-private configuration artifacts unless a separate, approved Library contribution process permits eligible generalized knowledge.
- A privacy/confidentiality gate remains mandatory; a useful statistical pattern is not automatically safe to retain or share.

### 5.3 Authority and precedence

- Customer-defined requirements remain authoritative.
- Historical profiles influence statistical realism, not explicit hard rules.
- Library knowledge fills gaps; it does not silently override customer configuration.
- Estimates are lower-evidence fallbacks and remain internally identifiable as estimates.
- Material conflicts should be raised only when necessary for quality or correctness.

### 5.4 UX and performance

- The ordinary interface should not expose complex provenance, privacy controls, confidence taxonomies, or profile maintenance mechanics by default.
- Whole-profile review is the default; detailed statistics are optional.
- Ask customers only for material ambiguity or decisions they must make.
- Keep preprocessing, profiling, provenance, and privacy checks automated and efficient.
- Do not let backend rigor become frontend burden or degrade dataset-generation speed and scale.

## 6. Feature Specifications

### FS-014-01 — Customer-Defined Industries & Custom Industry Profiles

**Status:** Proposed future feature specification captured at the user's explicit **FEATURE SPEC** instruction. Not implemented. Not approved as an initial-release commitment or detailed technical design.

**Purpose**

Allow customers to configure datasets for industries, sub-industries, specialties, business models, or operational contexts that are not adequately represented by dataConfig's 25 default industry areas.

The 25 default industries are a starting foundation, not a limit on what dataConfig can support. Customers should not have to wait for dataConfig to add a new default industry before generating useful data for their business.

**Expected behavior**

1. **Define a custom industry**
   - Customer can enter an industry/category not represented by the defaults.
   - Customer can define a sub-industry, niche, specialty, business model, or specialized business function.
   - Customer can describe business operations and the intended use of the dataset.

2. **Define custom data requirements**
   - Tables, fields, data types, and relationships.
   - Business rules, constraints, and required values.
   - Distributions, frequencies, behavior, scenarios, and temporal patterns.
   - Specialized requirements not represented in an existing template or Library profile.

3. **Guided configuration**
   - dave interprets the customer's description and translates it into the existing structured configuration model.
   - dave asks follow-up questions only when missing or ambiguous information materially affects correctness or quality.
   - The system may suggest relevant structures, rules, and patterns.
   - Customer-defined requirements must remain distinguishable from system recommendations and estimates.
   - Customer authority and the existing configuration approval model continue to apply.

4. **Reusable custom profiles**
   - Customer can save and reuse a custom industry profile.
   - Customer can refine it over time.
   - Profile changes should preserve version history and traceability under the existing configuration/versioning model.

5. **Compatibility with the existing platform**
   - Custom industry profiles use the same configuration model and Generation Program as default industry templates.
   - They use the same relationship handling, validation, generation, and quality requirements.
   - They do not create a separate generation engine or parallel product architecture.
   - Customer-defined requirements remain authoritative, subject to technical feasibility and applicable constraints.

**Workflow**

Customer identifies a missing industry/specialty → describes business context and dataset needs → dave helps translate the description into structured configuration → customer reviews/adjusts requirements → configuration follows the existing validation and approval process → Generation Program uses the approved configuration.

**Boundaries and governance**

- A customer-defined profile is customer configuration, not automatically shared Library knowledge.
- Any generalized knowledge considered for the shared Library remains subject to Session 011's privacy, eligibility, provenance, and Human Verifier Team governance.
- Existing customer privacy and tenant boundaries continue to apply.
- The customer should not need to understand internal Library hierarchy or generation architecture.

**Relationship to the 25 default industries**

- Default templates provide starting points and accelerate common use cases.
- Specialties and business functions can deepen the existing industry knowledge base.
- Custom profiles cover missing industries and unusual requirements.
- Repeated customer needs may later justify expanding default industry coverage.
- Session 009's flexible Library hierarchy (Catalog → Section → Shelf → Book → Pages) remains compatible with this direction; the feature does not mandate a rigid physical folder hierarchy.

**UX principles**

- No artificial restriction to the 25 defaults.
- Customers can use ordinary language alongside structured controls.
- Reuse applicable knowledge without forcing an unsuitable template.
- Advanced options are available but not mandatory.
- Prioritize a high-quality usable dataset with minimal friction.

**Future enhancements to evaluate**

- Custom sub-industries nested under default industries.
- Detection of recurring custom profiles that may justify expanding default coverage.
- Copy/export/share capabilities where appropriate.
- Governance for promoting generalized knowledge into the shared Library.

**Unresolved questions**

- Whether custom profiles can be shared between accounts or organizations.
- Whether multiple profiles can exist for one custom industry.
- How recurring profiles are evaluated for promotion into default industry coverage or generalized Library knowledge.
- Exact editing, persistence, permissions, and ownership behavior.
- Whether the initial product experience needs a distinct custom-industry entry point or can handle this through existing configuration paths.

**Architectural implications and dependencies**

- Must converge on the existing five-component configuration model: Structure, Relationships, Data Rules, Distributions & Behavior, and Generation Preferences.
- Must remain compatible with all three configuration entry paths and the same validation/generation architecture.
- Depends on dave's interpretation and structured configuration capabilities, Library retrieval, configuration versioning, and existing customer approval boundaries.
- No implementation or separate generation subsystem is authorized by this specification.

## 7. Proposed approaches and unresolved technical work

The following are deliberately unresolved; the session did not select implementation methods.

| Area | Open work |
|---|---|
| File ingestion | Supported formats, file size, row/column limits, upload strategy, and malformed-file handling. |
| Local preprocessing | Replacement algorithms, deterministic mapping, collision handling, data-type/format preservation, and client-side processing constraints. |
| Statistical profiling | Statistical methods, minimum sample sizes, outlier treatment, correlation/relationship inference, and temporal modeling. |
| Privacy assurance | Privacy/confidentiality risk criteria, thresholds, re-identification testing, and operational enforcement. Session 011's Pass / Pass with review flag / Fail governance remains applicable. |
| Profile schema | Data model for findings, distributions, temporal summaries, evidence quality, provenance, and profile versioning. |
| Profile extension | Safe and accurate combination of a new upload with a stored profile summary when prior source rows have been discarded. |
| Profile retention | Retention, deletion, backup expiration, and account-deletion implications. |
| Performance | Efficient profiling for large multi-file datasets without delaying generation or making ingestion costly. |
| Customer review | Exact summary presentation and optional advanced statistical detail; avoid designing a complex dashboard. |
| Library boundary | How any eligible generalized statistical knowledge is extracted and reviewed under Session 011 without exposing customer identity or private configuration. |

## 8. Risks and assumptions

### Risks

- **Privacy leakage through derived statistics:** replacing individual values does not guarantee that all derived patterns are safe. Privacy assessment must consider the derived profile itself.
- **Relationship damage:** inconsistent replacement across files can break joins or referential integrity. Dataset-wide consistent mapping is therefore a product requirement.
- **Loss of temporal fidelity:** flattening multi-period history can produce unrealistic behavior. Temporal characteristics must be preserved where meaningful.
- **False confidence from sparse evidence:** incomplete history may produce misleading distributions or correlations. Evidence quality must be assessed per finding.
- **Profile extension fidelity:** combining profile summaries may not reproduce a full recalculation from original historical rows. Technical research is required.
- **Overengineering and UX burden:** exposing internal profiling/privacy complexity could distract from the core value proposition and slow customer workflows.
- **Performance overhead:** profiling and privacy checks must be proportionate to their quality benefit and must not unnecessarily delay high-volume dataset generation.

### Assumptions carried forward

- Historical data is optional.
- Local preprocessing is the privacy boundary; original raw rows and replacement mappings are not sent to dataConfig.
- Customer-approved derived profiles are sufficient to inform generation without retaining transformed samples.
- The existing configuration and generation architecture can consume historical profile findings through the established intelligence-context path.
- Privacy assurance, Library contribution, and profile approval are separate decisions and must not be conflated.

## 9. Dependencies and lifecycle implications

### Upstream dependencies

- Sessions 002 and 003: local preprocessing and historical profiling foundation.
- Session 008: configuration model, evidence categories, approval/versioning, and provenance.
- Session 009: industry coverage, Library knowledge structure, and customer-defined requirements.
- Session 010: dave's structured context, evidence handling, and customer-facing provenance boundaries.
- Session 011: privacy assurance and Library contribution governance.
- Session 012: Generation Program, temporal generation, and intelligence-context snapshot.
- Session 013: independent validation and quality requirements.

### Downstream implications

- **01_product:** translate approved historical profiling behavior into concise product requirements and customer workflow boundaries.
- **02_research:** research privacy-preserving profiling, statistical utility, multi-file profiling, temporal calibration, and profile-summary combination.
- **03_design:** design a minimal upload → local sensitive-data selection/replacement → preview → concise profile review → approval flow. Do not create a governance dashboard.
- **04_development_planning:** define profile artifact schema, local preprocessing, profiling service boundaries, versioning, provenance, and extension/replacement behavior after research.
- **05_development:** implement only after the relevant requirements and technical designs are approved.
- **06_quality:** verify privacy boundaries, replacement consistency, relational integrity, profile correctness, and generation behavior.
- **07_delivery:** monitor profile processing cost, latency, failure rates, and recalibration usefulness without exposing unnecessary operational detail to customers.

No implementation work is authorized by this session.

## 10. Next steps and recommended next session

Recommended immediate next session: **Session 015 — Workbench Architecture & Workflow**, consistent with the existing architecting roadmap.

Session 015 should define the end-to-end customer Workbench experience and how configuration, optional historical calibration, approval, Generation Requests, and generation progress fit together. It should use Session 014's UX guardrail to keep the historical-data workflow lightweight.

Historical profiling technical research should be scheduled when the project reaches the appropriate Research/Development Planning stage, rather than expanding the current architecting discussion into premature algorithm selection.

## 11. What future sessions need to know

1. Historical data is optional and file-based.
2. Sensitive field and row selection supports manual selection, rules, or both. Replacement occurs locally before submission.
3. Replacement must be consistent across related tables, preserve necessary uniqueness and relationships, and keep mappings local.
4. Safe statistical and temporal patterns may be retained in a derived profile, but transformed samples and original sensitive values are not retained by dataConfig.
5. Approved profiles are versioned configuration artifacts and require customer approval before use.
6. Profiles preserve meaningful time behavior; do not flatten seasonality/trends into a single average when that loses realism.
7. Profile quality is assessed per finding; weak evidence can be supplemented by customer-defined rules, Library knowledge, or estimates.
8. Multi-file profiling is supported and should infer relationships automatically when reliable.
9. New uploads can extend or replace an existing profile. Existing approved versions are never silently overwritten.
10. Evidence priority is customer-defined requirements → reliable customer history → industry-informed knowledge → estimates.
11. Provenance, privacy checks, and profile lifecycle are backend responsibilities. Customers see only concise, material information.
12. The purpose is better synthetic datasets quickly and at scale. Do not turn profiling into a separate product or a customer-facing governance dashboard.
13. FS-014-01 captures the user's requested future ability to define custom industries beyond the 25 defaults. It is a proposed feature specification, not an approved implementation commitment.
14. Profile extension has a genuine technical open question because transformed samples are discarded; do not assume old raw data remains available.
15. Session 011's Synthetic Replacement opt-in and privacy assurance/Human Verifier Team Library contribution controls remain in force.

## 12. Repository references

- [Session 002 — The Library, Workbench, and Generation Program](./002-the-library-workbench-and-generation-program.md)
- [Session 003 — Generation, Validation, Privacy, and Platform Direction](./003-generation-validation-privacy-and-platform-direction.md)
- [Session 008 — Configuration Model & Management](./008-configuration-model-and-management.md)
- [Session 009 — Library Architecture & Knowledge Acquisition](./009-library-architecture-and-knowledge-acquisition.md)
- [Session 010 — dave & Intelligence Architecture](./010-dave-and-intelligence-architecture.md)
- [Session 011 — Library Contribution Governance & Privacy](./011-library-contribution-governance-and-privacy.md)
- [Session 012 — Generation Engine Architecture](./012-generation-engine-architecture.md)
- [Session 013 — Validation, Repair & Quality](./013-validation-repair-and-quality.md)
- [Project Context](../CONTEXT.md)
- [Decision Log](../_shared/decision-log.md)
- [Architecting Sessions README](./README.md)
- [Command Center repository map](../command_center/data/project.json)

---

**Session 014 is closed.** This record captures the approved conceptual direction, proposed feature specification, and unresolved technical work. It does not authorize implementation or settle technical methods.
