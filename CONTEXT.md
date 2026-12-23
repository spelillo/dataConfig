# dataConfig — Project Brain

This is the starting point for anyone—human or AI—working on dataConfig. It explains where authoritative context lives and how to preserve continuity across product architecting and development.

## Start here

1. Read this file.
2. Read [README.md](./README.md) for the repository introduction.
3. Read the [Product Architecting Sessions archive](./00_architecting_sessions/README.md) for the historical reasoning behind product direction and decisions.
4. Read relevant current-state context files before changing product, architecture, or implementation documents.

## Product architecting history

The 00_architecting_sessions directory is the durable archive of product and architecture discussions.

- Session 001 — [Birth](./00_architecting_sessions/001-birth.md) records the initial product vision and reasoning established December 10, 2026.
- Session 002 — [The Library, Workbench, and Generation Program](./00_architecting_sessions/002-the-library-workbench-and-generation-program.md) records the central knowledge architecture, Customer workflow, configuration setup, contribution review, Generation Program, and export-format direction established December 10, 2026.
- Session 007 — [Gap Analysis](./00_architecting_sessions/007-gap-analysis.md) records the customer-led self-service model, industry-first onboarding, all-industry product direction, use-case/value/delivery priorities, private dashboards and shared Sites, Site permissions and lifecycle, and Copy versus Replicate. It also contains feature specifications FS-005 and FS-006.
- Session 008 — [Configuration Model & Management](./00_architecting_sessions/008-configuration-model-and-management.md) establishes the five-component configuration model, customer input/interpretation responsibilities, validation, lifecycle/versioning and approvals, provenance, scenarios, historical calibration, and generation-request boundaries.
- Session 009 — [Library Architecture & Knowledge Acquisition](./00_architecting_sessions/009-library-architecture-and-knowledge-acquisition.md) establishes the hybrid knowledge-acquisition strategy, modular evidence-backed Library records, agent autonomy and publication governance, public-dataset safeguards, contextual knowledge application, automated maintenance, Acquisition Backlog, and FS-007.
- Session 010 — [dave & Intelligence Architecture](./00_architecting_sessions/010-dave-and-intelligence-architecture.md) establishes dave as the end-to-end configuration intelligence coordinator, bounded dynamic orchestration, structured context, dependency-aware reassessment, customer authority boundaries, generation-period clarification, and internal-only provenance presentation. It documents the Context-Aware Configuration Refinement & Intelligent Field Assistance feature specification and the FS-004 clarification addendum.
- Session 014 — [Historical Data & Privacy-Preserving Profiling](./00_architecting_sessions/014-historical-data-and-privacy-preserving-profiling.md) establishes file-based historical ingestion, local sensitive field/row replacement, versioned derived profiles, temporal and multi-file calibration, evidence priority, freshness/recalibration, and the UX constraint that profiling serves dataset quality rather than becoming a separate product. It also captures proposed feature specification FS-014-01 for customer-defined industries beyond the 25 defaults.
- Session 015 — [Workbench Architecture & Workflow](./00_architecting_sessions/015-workbench-architecture-and-workflow.md) establishes the customer-facing Workbench journey: Configurations landing page, flexible five-step configuration workspace, automatic preview behavior, Review & Generate page, dedicated Generation Progress and Completion & Results pages, and unified Generation History through secondary side navigation. It captures FS-015-01 and FS-015-02.
- Session 016 — [Generation Program & Execution Orchestration](./00_architecting_sessions/016-generation-program-and-execution-orchestration.md) establishes dependency closure and preflight before approval, immutable approved request revisions, append-only execution events, Generation Event lifecycle states, cancellation, bounded retries, clarification pauses, failure isolation, dependency-aware scheduling, concise customer progress, and connected history lineage.
- Session 017 — [Storage, History & Delivery](./00_architecting_sessions/017-storage-history-and-delivery.md) establishes authoritative append-only event history with rebuildable projections; action-specific configuration/dataset/history deletion; immediate access revocation and 30-day maximum backup/replica purge; until-deleted baseline retention; account-closure deletion scope; internal-only failed/partial outputs; ZIP packaging, manifests, artifact integrity, authenticated temporary downloads, repeat-download behavior, and non-destructive storage-limit enforcement. It captures FS-017-01 for deletion warnings/confirmation and records usage-based billing as a working commercial direction only.
- Session records are historical and preserve what was discussed at that point in time.
- Do not treat every idea in a session as an approved requirement. Respect the status labels inside each record.
- When a later session changes an earlier decision, preserve the earlier session and document the change in the newer session.


## Product-stage session history

The Product lifecycle stage begins after Architecting closes with Session 017.

- Session 018 — [Business Model & Problem Definition](./01_product/sessions/018-business-model-and-problem-definition.md) establishes the foundational problem, initial customer-led infrastructure business model, value proposition, unified platform-usage commercial direction, proposed subscription/overage behavior, and future opportunities. Pricing, metering economics, and dataset commercialization remain proposals or open questions.
- Session 019 — [Requirements & Roadmap](./01_product/sessions/019-requirements-and-roadmap.md) establishes product requirements and roadmap direction.
- Session 020 — [Role Definitions & Organizational Model](./01_product/sessions/020-role-definitions-and-organizational-model.md) defines the 22 organizational roles.
- Session 021 — [Organizational Operating Model](./01_product/sessions/021-organizational-operating-model.md) establishes the initial assignment status, CoS workflow, delegation and review model, checklist discipline, authority boundaries, model-resource policy, and shared skill mapping. Session 022 — [Agentic Orchestration](./01_product/sessions/022-agentic-orchestration.md) establishes separate Organizational Agent and Product systems, the parallel but domain-separated CoS and dave orchestration centers, dave's six generation-process workflows and operating procedure, product-support separation, and workflow accountability. Session 023 — [Organizational Governance and Performance Management](./01_product/sessions/023-organizational-governance-and-performance-management.md) approves the five C-suite AI assignments, defines CEO oversight and resource controls, proposed CoS task tracking and approved on-demand performance reporting, model catalog governance, and the future Research-only Prompt Log/Codex workflow.
- [Session 024 — Delegation Verification](./01_product/sessions/024-delegation-verification.md) records the organizational setup checks, CoS Medium preference and disclosed fallback procedure.
- [Session 025 — Session Procedures](./01_product/sessions/025-session-procedures.md) establishes [short invocations and full procedures](./_shared/codex-session-prompts.md) for Stages 02–05. Use Part I §9 at startup and §10 at closeout. Check the latest handoff before resuming work.
- [Session 025.1](./01_product/sessions/025.1-commit-and-push.md) authorizes committing and pushing completed tasks by default unless the CEO directs otherwise.

Product session records are historical knowledge records. The living documents in 01_product/ carry forward the current product definition. Do not treat proposals, pricing hypotheses, or future opportunities as approved launch requirements.

## Current product direction

- Synthetic data generation is the primary product.
- Reusable customer-managed configurations are the foundation.
- One industry-independent generation engine powers specialized dataset/industry branches.
- Quality, quantity, and quickness are the primary competitive objectives.
- AI assists with configuration and review; deterministic programmatic logic primarily generates and validates records.
- Historical data is optional and may inform generation quality. It is ingested through files; sensitive field/row replacement occurs locally, and only approved transformed material may be submitted under the existing privacy workflow. Derived profiles are versioned configuration artifacts; transformed samples are discarded after profiling. Customer-defined requirements outrank reliable customer history, which outranks industry knowledge and estimates. Profiling must remain lightweight in the customer experience and must materially improve dataset quality to justify its complexity.
- Complete business environment generation is a future expansion, not an initial requirement.
- The Library is the persistent, structured knowledge base of dataConfig and is independent of any particular AI model or agent.
- dave is the product-side intelligence and orchestration center for the customer synthetic data generation process. His six workflows cover intake/interpretation, Library coordination, configuration development, configuration review/readiness, generation coordination, and validation/results. He remains distinct from Library authority, the Generation Program, deterministic generation, and independent Check-All validation; he is not a general-purpose assistant across the website.
- dave's authoritative working context is structured and continuously updated; conversation history is supporting context. Every new or changed input triggers selective dependency-aware reassessment without overwriting unaffected customer answers.
- Customer-invoked field assistance may propose editable values; consequential recommendations require customer review. Consequential ambiguity during generation is clarified through the progress/waiting experience, pausing affected work while independent tasks continue where safe.
- Provenance remains internally traceable, while the ordinary customer interface remains output-focused and does not routinely expose detailed provenance or confidence indicators.
- dave also retains the foundational librarian/brain responsibility: interpreting Customer requests and retrieving relevant knowledge from The Library.
- donationCenter receives Customer knowledge contributions; donny reviews them and routes recommendations to a human verifier for final approval.
- The organizational CoS manages internal company operations; dave coordinates the customer-facing synthetic data generation process. A separate general product-help chatbot may be considered, but its scope is unresolved and ordinary website pages do not require AI interaction by default. Customer onboarding, education, support, feedback, adoption, and retention remain within the COO / Customer Success branch.
- The Workbench is the configuration workspace. The Generation Program executes approved generation requests as part of the Workbench workflow.
- The Workbench opens to a Configurations landing page showing saved configurations, descriptions, and Draft/Ready/Archived status. Selecting a configuration opens the flexible five-step workspace; Review & Generate holds the consolidated review, sample preview, customer-reviewed AI-assisted edits, and per-run settings. Generation Progress and Completion & Results are dedicated pages within the Workbench, with completion gated by Check-All acceptance. A unified chronological Generation History is available through a secondary side button, not one of the four primary navigation headers. See Session 015 for full workflow and open design questions.
- Configuration setup has three conceptual entry paths: industry templates, importing an existing schema/table, and building from scratch with dave.
- In the defined import flow, Synthetic Replacement ON means selected values are replaced locally before approved transformed data is submitted; OFF means schema-only upload and no row data.
- Customer approval is required before generation begins. Session 016 clarifies that dependency closure and Coordinator preflight occur before approval, and the customer approves the fully resolved request. Approved requests are immutable; consequential changes require a revised request and fresh approval.
- The Generation Program maintains current execution state and append-only event history. Its approved Generation Event lifecycle is Preparing, Preflight, Awaiting Approval, Queued, Running, Paused, Validating, Repairing, Completed, Failed, and Cancelled. Clarification pauses do not expire automatically; cancellation is explicit; bounded technical retries remain attempts within an event, while customer restarts create linked events.
- Execution is dependency-aware and failure-isolated. Independent safe work may continue, but any unsuccessful required portion makes the overall event Failed; partial output is not a completed deliverable. Check-All remains independently authoritative for acceptance. Generation History preserves connected lineage across configuration version, event, request revisions, attempts, validation/repair, output, and related events. See Session 016 for details.
- Storage and history follow Session 017: append-only event history is authoritative and current-state projections are rebuildable. Configurations, datasets, and history entries have distinct deletion scopes; deletion immediately revokes access and affected data/backups/replicas are purged within 30 calendar days. Baseline retention is until customer deletion or account closure, with no automatic expiration. Account closure removes all customer-owned private records and artifacts while approved sufficiently abstracted shared Library knowledge remains. Failed/cancelled partial output is internal only. Successful Check-All-accepted generation produces one retained ZIP with manifest and integrity metadata; repeat downloads reuse that ZIP under a new temporary link and do not create a new history row. Downloads require authentication/authorization, expiring links, and integrity verification. Storage limits warn and block new over-limit work without deleting existing data. See Session 017 for detailed rules and FS-017-01.
- The product is customer-led guided self-service; onboarding establishes industry/business context and the Configuration Engine captures specific dataset requirements.
- The finished product is intended for all industries through one industry-independent engine; Personal Finance is a starting domain, not the product boundary.
- Customer-defined configuration rules are authoritative generation inputs.
- Session 008 defines the current high-level configuration model: Structure, Relationships, Data Rules, Distributions & Behavior, and Generation Preferences; configuration metadata is separate.
- Configuration lifecycle is Draft → Ready → Archived; approved versions are immutable, editing creates a new Draft, and configuration approval is separate from explicit approval for each generation event.
- Customer inputs use a hybrid of structured and natural-language inputs across template, import, and dave-guided creation paths. dave clarifies consequential ambiguity, discloses lower-impact defaults, and preserves source, confidence, and customer review status.
- Validation is separated into input, configuration, and generation-readiness stages. Configuration completeness is purpose-based; meaningful changes are dependency-aware and traceable.
- Scenarios, time-based behavior, and optional historical-data calibration are represented in Distributions & Behavior. Historical evidence is categorized and source-traceable; customer-defined requirements take precedence.
- Reusable generation preferences belong to the configuration; actual parameters and table selection belong to each Generation Request. Table selection is dependency-aware.
- Library knowledge is acquired through external/industry sources, public datasets, internal research, and opt-in customer contributions. Acquisition agents may autonomously build Provisional knowledge and promote it when defined criteria are met; customer donations require human verification.
- Library evidence quality, verification status, and maintenance status are separate. Conflicting evidence is preserved and investigated rather than forced into a consensus.
- Public dataset use requires licensing/usage, privacy/sensitivity, and representativeness review. Raw datasets, derived findings, and reusable Library knowledge remain distinct.
- Library knowledge is applied contextually through Direct Application, Recommendation, or Reference Only. Customer-defined configuration requirements remain authoritative.
- The Acquisition Backlog coordinates knowledge gaps and research priorities. Compatible Library-informed configuration improvements may create new customer configuration versions automatically, but explicit customer-defined requirements cannot be silently overwritten.
- Session 009 captures FS-007: interactive preview is limited to configuration stages 4 and 5 and uses the Generation Program's underlying logic at smaller scale; it is not available in stages 1–3.
- Downloadable datasets are the primary launch delivery path; API generation/retrieval is an additional important path.
- Individual personal dashboards are private; collaboration occurs through shared Sites. Session 007 governs individual Sites. Session 029 adds organization-specific ownership, access and succession rules.

For nuance, rationale, proposals, and open questions, read the architecting session records rather than relying on this short summary.

## Current-state documents versus historical records

- 00_architecting_sessions/: historical records of architecting discussions.
- 01_product/: current product definition, requirements, customer/use-case understanding, business model, and roadmap.
- 02_research/: external research, customer discovery, competitor analysis, technical research, and cost analysis.
- 03_design/: user flows, wireframes, design system, and prototypes.
- 04_architecture/: current system design, data model, generation engine, API design, and architecture decisions.
- 05_development/: implementation specifications, tasks, and code organization.
- 06_quality/: testing, validation, and security practices.
- 07_delivery/: deployment, monitoring, releases, and operations.
- 08_growth/: pricing, feedback, analytics, and launch.
- _shared/: cross-project principles, standards, agent roles, tool registry, financial constraints, and decision log.

The session archive explains **why**. Current-state documents define **what is currently approved or planned**. Implementation specifications define **how a particular piece of work should be built**.

## Working rules

- Do not start coding based only on a broad vision discussion.
- Do not silently promote proposals or assumptions into requirements.
- Keep product decisions, technical decisions, and implementation details distinct.
- Prefer simple, maintainable, cost-conscious solutions unless requirements justify added complexity.
- Preserve traceability: product requirements and architecture decisions should reference the architecting session(s) that support them.
- Update current-state documents when decisions are approved; do not rely on session notes alone as the operational specification.
- When uncertain, identify the uncertainty and ask for clarification rather than inventing a decision.
- When the user explicitly writes **FEATURE SPEC**, capture the idea in a dedicated Feature Specifications section at the bottom of the current session record, assign a stable FS identifier, and preserve it for later implementation planning.

[Session 029 Product decisions](01_product/requirements.md#8-organization-accounts-and-sites) establish separate account types, organization-owned Sites, contributor attribution, Site Owner succession, automatic administrative read access and member Site creation. Pricing remains open.

## Design

[Session 030 Part A](03_design/user-flows/030-design-initialization.md) closed under 03-R2 with a proposed [Design sequence](03_design/roadmap.md) and [journey inventory](03_design/user-flows/inventory.md). P-184–202 cover registration, onboarding and the personal dashboard through quick actions. [Session 030 Part B](03_design/user-flows/030-personal-dashboard.md) records Recent Configurations (P-203) and Recent Datasets (P-204) as approved. P-205 approves the Phase 3.7 sidebar credit indicator. P-206 sets the 20% low-credit warning. P-207 and P-208 approve Usage metrics and aggregate lifetime counts after individual deletions. P-209 approves Sites navigation and workspace return paths. P-210 defines Read, Edit and Owner. P-211 approves the corrected Sites list. P-212 approves Site creation. P-213 approves Site Overview and internal navigation. P-214–216 approve 21-day invitations and a shared member directory with Owner-only management. P-217–219 approve Site settings and deletion. P-220–222 approve Copy to Site and Replicate. P-223–225 approve the Datasets list, filters and actions. P-226–228 approve Dataset Details. P-229–231 approve on-demand saved dataset previews. **Part B closed under 03-R2.** [Session 030 Part C](03_design/user-flows/030-dataset-management.md) closed under 03-R2 on December 21, 2026. P-232–234 approve individual dataset deletion, including imported Site results. P-235–237 approve Help access and routing. P-238–240 approve intake and confirmation, including signed-out account access. P-241–243 approve tracking and customer-controlled closure. P-244–246 approve feedback and restricted reporting. P-274–275 record delegated items 3–4. P-247–248 establish creator responsibility and immediate organization creation. P-249–251 approve organization invitations by email or copied link, admission and membership authority. P-252–255 approve organization switching, departure and ownership transfer with billing visibility. [Items 6–7](03_design/user-flows/030-workbench.md) are approved under P-256–259. [Items 8–9](03_design/user-flows/030-generation.md) approved under P-260–263. P-264 adopts executive-authored reporting. [Items 10–11](03_design/user-flows/030-lifecycle.md) cover lifecycle decisions. P-265 confirms resource deletion. P-266–267 confirm the revised account closure flow. P-268 confirms storage limits and warnings. P-269 confirms permanent free-account deletion after 90 inactive days. P-270 approves Library contributions and Synthetic Replacement. P-271–272 approve organization registration, discovery and creation. All 41 main paths now have approved or delegated direction. See [3.19 C cross-flow reconciliation](03_design/user-flows/030-reconciliation.md) for outstanding decisions and validation work. P-273 accepts the baseline for continued Design. [Session 031 handoff](03_design/user-flows/030-dataset-management.md#next-session-handoff) recommends first-delivery and repeat wireframes. Stage 04 remains pending.

## Desktop wireframes · Sessions 031–032

[Session 031](03_design/wireframes/031-desktop-wireframes.md) covers WF-005 through WF-030. The CEO accepted WF-030 and gave positive feedback through [WF-034](03_design/wireframes/WF-034.md), including repeat retrieval. Specialist validation remains open.

[Session 032 inventory and plan](03_design/wireframes/032-individual-wireframe-plan.md) maps the individual work remaining across the 41 flows. Finish individual wireframes first, then organization wireframes, then one shared static prototype. The CEO liked [WF-035](03_design/wireframes/WF-035.md). [WF-036](03_design/wireframes/WF-036.md) now opens Sites from linked titles and names the active Site in the sidebar. [WF-037](03_design/wireframes/WF-037.md) completes the individual desktop pass. [Session 032 closed under 03-R2](03_design/wireframes/032-individual-desktop.md). [Session 033 handoff](03_design/wireframes/032-individual-desktop.md#next-session-handoff) starts organization wireframes. Specialist validation and Stage 04 remain pending.

## Session 033 · Organization desktop planning

[Open session](03_design/wireframes/033-organization-desktop.md) · [Approved inventory and wireframe sequence](03_design/wireframes/033-organization-wireframe-plan.md). [WF-038 access and home](03_design/wireframes/WF-038.md) · [Desktop walkthrough](03_design/wireframes/WF-038.html) · [States](03_design/wireframes/WF-038.html#states). The CEO liked WF-038 and requested [WF-039 membership and authority](03_design/wireframes/WF-039.md) · [Desktop walkthrough](03_design/wireframes/WF-039.html) · [States](03_design/wireframes/WF-039.html#states). P-288 combines both remaining groups in [WF-040, the final desktop wireframe](03_design/wireframes/WF-040.md) · [Walkthrough](03_design/wireframes/WF-040.html) · [States](03_design/wireframes/WF-040.html#states). Screen review pending.
