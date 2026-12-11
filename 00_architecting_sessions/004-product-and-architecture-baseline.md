# Product Architecting Session 004 — Product & Architecture Baseline

**Date:** December 11, 2026  
**Status:** Working baseline; architectural gaps remain open.

## Purpose

Consolidate the first three architecting sessions, establish the project-stage model, and identify the remaining product and platform architecture work. This stage defines the vision, baseline product definitions, principles, responsibilities, and intended capabilities. It is not business planning, market validation, UI design, technical implementation planning, or development.

## Authority of session records

Architecting sessions build on one another. A newer session supersedes an older session wherever it explicitly changes or updates a decision. Earlier records remain historical context and are not silently rewritten.

- Session 001 — Birth: original vision and foundational principles.
- Session 002 — The Library, Workbench, and Generation Program: knowledge architecture and customer workflow.
- Session 003 — Generation, Validation, Privacy, and Platform Direction: latest refinements and technical/product boundaries.
- Session 004 — Product & Architecture Baseline: repository lifecycle, modular architecture principle, and gap register.

## Product definition

dataConfig is a general-purpose synthetic data infrastructure platform. Companies and institutions use it to define, generate, validate, manage, and deliver realistic datasets tailored to their business, technical, and analytical requirements.

The central generation engine supports different industries, data types, and use cases through configurations, shared knowledge, rules, and generation capabilities.

## Current starting point

- Initial domain: Personal Finance, including bank statements, deposits, withdrawals, transfers, balances, loan and mortgage applications, repayment schedules, credit histories, investment accounts, holdings, trades, and personal financial profiles.
- Initial customer class: companies and institutions, rather than individual consumers.
- Intended use cases: software development/testing; AI/ML training and evaluation; analytics/reporting; product development and demonstrations.
- The Personal Finance Library collection is deferred to its own architecting session. No Library population work is authorized by this decision.

## Modular architecture principle

Each major platform component is defined as an independently understandable module with its own responsibilities, inputs, outputs, data ownership, and interfaces. Modules work together as one unified dataConfig platform.

This is a logical separation, not a requirement for separate servers, databases, deployments, or microservices. Physical deployment decisions belong in Development Planning.

## Established conceptual components

- The Library: persistent, structured shared knowledge independent of AI.
- dave: interprets requests and retrieves relevant Library knowledge.
- donationCenter and donny: controlled customer knowledge contribution, review, and recommendation workflow; human verifier retains final approval.
- Configuration: reusable artifact defining what data is and how it behaves.
- Workbench: customer workspace for configuration assembly, review, refinement, approval, and coordination.
- Generation Program: coordinates approved generation, validation, packaging, and delivery.
- Relationship-First Generation Engine: produces coherent related records.
- Check-All Validation Engine: independently validates results and coordinates deterministic repair.
- Historical profiling: optional path for approved derived profiles; not a prerequisite for synthetic generation.
- Customer data, configurations, generation history, and deliverables: private customer-owned information.
- Application database and object storage: conceptually separate persistence responsibilities.
- Website: first customer-facing surface; API-ready core; MCP remains exploratory.

## Architectural gap register

The following areas require focused design before implementation:
1. Configuration domain model and lifecycle.
2. Library architecture, knowledge acquisition, storage, provenance, licensing, and maintenance.
3. dave and intelligence boundaries.
4. Library contribution governance and human review.
5. Generation engine behavior, dependencies, distributions, and scale.
6. Validation, repair, retries, and unresolved outcomes.
7. Historical data profiling and privacy evaluation.
8. Workbench responsibilities and customer workflow.
9. Generation Program execution orchestration and progress.
10. Storage, history, packaging, and delivery.
11. Security, identity, authorization, and tenant isolation.
12. Platform infrastructure, component contracts, observability, and API boundaries.

Cross-cutting concerns include versioning, auditability, traceability, extensibility, cost management, testing, and failure recovery.

## Repository lifecycle

The repository is organized into sequential stages. Each stage has a distinct purpose and produces outputs that inform the next stage.

1. **Architecting Sessions** — establish the product vision, baseline definitions, parameters, principles, and conceptual platform architecture.
2. **Product** — define the business and product foundation derived from architecting: problem, value proposition, requirements, customer segments, business model, and product roadmap.
3. **Research** — evaluate the imagined working product in its market. Conduct market and customer research, competitor analysis, SWOT, industry analysis, opportunity/risk assessment, and evidence gathering. Research tests assumptions; it does not rewrite the architected vision without recording the resulting decision.
4. **Design** — translate product and research outcomes into design systems, prototypes, user flows, and wireframes. This stage may make theoretical decisions about design tools and technologies and how they relate to the four design areas.
5. **Development Planning** — formerly named Architecture. Connect theoretical design/tool choices with the software platform. Define API design, database design, generation-engine design, system design, development scaffolding, and the relationship between tools, code, and software components. The folder structure may evolve as understanding improves.
6. **Development** — implement the planned product in a controlled TEST environment. No public release occurs in this stage.
7. **Quality** — exhaustively test the developed system while it remains in TEST. Include pressure/load testing, red-team exercises, validation, security testing, regression, and gap-finding. Findings are tracked and resolved before release. A dedicated `06a_remediation` stage holds remediation work arising from Quality findings and is completed before Delivery approval.
8. **Delivery** — move toward a controlled public release. Continue final checks during a controlled rollout, then admit initial real users after release criteria are met.
9. **Growth** — post-release learning, customer feedback, product improvement, expansion, and scaling. Detailed planning is intentionally deferred.

## Stage boundaries

- Architecting describes the intended product and conceptual platform; it does not choose implementation technologies prematurely.
- Product defines the business and product foundation using the architected vision.
- Research investigates market reality and challenges assumptions with evidence.
- Design defines user experience and design-system artifacts.
- Development Planning turns design and architecture into a technical scaffold and actionable plan.
- Development creates the product in TEST.
- Quality attempts to find failures and weaknesses before any public release.
- Remediation resolves findings from Quality and returns changes for retesting.
- Delivery is controlled release, not an assumption that all testing ends.
- Growth begins after the product has users and operational feedback.

## Proposed next architecting work

The next architecting sessions should resolve the configuration model first, followed by Library architecture and acquisition, intelligence and contribution workflows, generation, validation, profiling, Workbench, orchestration, storage, security, and platform integration. Exact session grouping and numbering can evolve as sessions reveal dependencies.

## Exit principle

Architecting is sufficiently complete when the product's major components, responsibilities, data ownership, interfaces, dependencies, lifecycle, privacy boundaries, failure paths, and intended MVP scope are understood well enough to inform Product and subsequent stages without prematurely committing to implementation details.
