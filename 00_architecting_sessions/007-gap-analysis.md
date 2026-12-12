# Session 007 — Gap Analysis

**Date:** December 11, 2026  
**Lifecycle:** 00 — Architecting Sessions  
**Status:** Closed  
**Objective:** Review the established dataConfig product direction, identify unresolved product-level gaps, clarify customer-facing behavior and collaboration boundaries, and preserve all explicitly designated feature specifications for later lifecycle work.

## Executive summary

Session 007 examined the product concept against Sessions 001–006 to distinguish genuine product-level gaps from questions already settled or deliberately assigned to later architecture, Product, and Research stages.

The central customer-experience direction is now explicit: **dataConfig is a customer-led, guided self-service platform.** Customers arrive knowing they need synthetic data or have a problem to solve. dataConfig supplies the interface, configuration tools, Library knowledge, guidance, and generation infrastructure. Customers define the output they want; structured inputs, questions, templates, and dave can help translate that intent into a workable configuration. This is not intended to be a managed service in which dataConfig personnel configure datasets for customers.

Onboarding is industry-first. It establishes the customer's industry and business context; the Configuration Engine then captures the particular dataset, structure, relationships, rules, constraints, and output requirements. Customer-defined rules are authoritative generation inputs.

The session reaffirmed that all four previously identified use cases remain close in importance, with a slight initial emphasis on AI/ML training and evaluation and product development/demonstrations. It reaffirmed the combined value proposition of **quality data created in large quantities quickly**. Downloadable datasets are the primary launch delivery experience; API-driven generation and retrieval are also important but do not make API usage mandatory for customers.

The finished product is intended to serve **all industries** through one industry-independent generation engine and an expandable Library. Personal Finance is a starting domain, not the product boundary.

The most substantial new product definition concerns user accounts and collaboration. Personal dashboards are private to their respective users. Collaboration takes place through shared Sites. Site ownership, membership, permissions, invitations, removal, deletion, configuration copying, and replication boundaries were clarified. Two previously designated **FEATURE SPEC** items are preserved at the bottom of this document as FS-005 and FS-006.

No new technical architecture was designed. Detailed configuration, Library, dave, generation, validation, privacy, Workbench, orchestration, storage, identity, infrastructure, and API implementation questions remain assigned to their planned sessions. Pricing, buyer segmentation, willingness to pay, and market validation remain Product/Research work.

**Closeout conclusion:** The major product-level gaps explored in this session have been resolved sufficiently to carry forward. Remaining work is appropriately deferred; it should not be forced into this session merely to produce more decisions.

## 1. Review basis and scope

This session builds on the historical records:

- [Session 001 — Birth](./001-birth.md): product identity, customer-managed configurations, industry-independent generation, Quality/Quantity/Quickness, AI's supporting role, optional historical data, and future business-environment generation.
- [Session 002 — The Library, Workbench, and Generation Program](./002-the-library-workbench-and-generation-program.md): Library and dave, configuration entry paths, Workbench, generation approval, contribution governance, and export direction.
- [Session 003 — Generation, Validation, Privacy, and Platform Direction](./003-generation-validation-privacy-and-platform-direction.md): generation scope and scale, validation, reproducibility, history, privacy, storage, security, and platform direction.
- [Session 004 — Product & Architecture Baseline](./004-product-and-architecture-baseline.md): product baseline, use cases, modularity, lifecycle, and architecture gap register.
- [Session 005 — AI-PVDLC Framework & Command Center Direction](./005-ai-pvdlc-framework-and-command-center-direction.md): framework separation, session operating rules, Command Center direction, and shifted roadmap.
- [Session 006 — AI-PVDLC Command Center Build](./006-ai-pvdlc-command-center-build.md): implemented repository navigation, map, publication, and maintenance workflow.

Newer session decisions clarify current direction but do not erase the historical reasoning in earlier records.

### Initial lifecycle boundary

The first eight AI-PVDLC stages are 00 Architecture, 01 Product, 02 Research, 03 Design, 04 Development Planning, 05 Development, 06 Quality, and 07 Delivery. The future complete business-environment generation capability is **not** part of these first eight stages. It remains a later expansion after the initial release (and may be revisited in the appropriate Growth/future-expansion work).

## 2. Discussion and findings

### 2.1 Customer experience and operating model

**Decision D7-01 — Approved product direction**

The product is customer-led guided self-service:

- Customers arrive with a known need for synthetic data or a problem that synthetic data can help solve.
- dataConfig provides an interface and tools for defining the desired output.
- Structured inputs, questions, forms, templates, and dave-assisted guidance may help customers express requirements and identify missing information.
- The customer drives the request and remains responsible for defining the desired result.
- dataConfig provides the knowledge, guidance, configuration environment, and generation infrastructure.
- The intended normal workflow does not require dataConfig staff to configure each customer's datasets as a managed service.

**Rationale:** dataConfig is a configurable product platform. Guidance should make powerful customization usable, not take control away from the customer.

**Implication:** Product and Design must balance a comprehensive input experience with clarity. dave may interpret, explain, recommend, and flag gaps; it must not silently replace customer intent with generic assumptions.

### 2.2 Core product capabilities

**Decision D7-02 — Approved and reaffirmed**

The core product for the first eight lifecycle stages consists of:

1. Define and configure datasets.
2. Generate synthetic data.
3. Validate and refine outputs.
4. Save, manage, replicate, and reuse configurations.
5. Access shared knowledge and guidance through The Library.

The larger complete-business-environment capability is not part of this initial core scope.

### 2.3 Initial use cases

**Decision D7-03 — Approved direction; slight emphasis, not an exclusive ranking**

The four use cases remain close in importance:

- AI/ML training and evaluation.
- Product development and demonstrations.
- Software development and testing.
- Analytics and reporting.

AI/ML training/evaluation and product development/demonstrations have a slight initial emphasis. This is not a strict ranking and does not authorize designing the platform exclusively around those two use cases.

### 2.4 Product differentiator

**Decision D7-04 — Approved**

The central value proposition is **quality data created in large quantities quickly**. This is the combined expression of the existing three pillars:

- **Quality:** realistic, reliable data reflecting meaningful structures, relationships, business rules, and behavior.
- **Quantity:** volumes that can be scaled to customer requirements.
- **Quickness:** efficient configuration and generation.

The three are jointly important. Volume or speed should not come at the expense of data quality.

### 2.5 Customer customization and authority

**Decision D7-05 — Approved and reaffirmed**

Customer customization is crucial. The input interface must be comprehensive enough to capture the customer's desired output. Customer-added rules, constraints, relationships, and behavioral requirements are important and authoritative generation inputs.

The platform may recommend Library knowledge, suggest defaults, translate requirements, and identify gaps or conflicts. It must not silently override explicit customer intent.

**Principle:** The customer defines what the data should be; dataConfig supplies the tools, guidance, and engine to produce it.

This is a clarification of earlier configuration-first decisions, not a new generation-engine design.

### 2.6 Dataset delivery

**Decision D7-06 — Approved product direction**

Downloadable datasets are the primary launch delivery experience. API-driven generation and retrieval are also important, but customers should not have to depend on an API to use the initial product.

The dashboard should support reviewing completed generation outputs and downloading the deliverables. The API is an additional programmatic path to the same underlying capabilities.

Existing export direction remains: CSV, SQL, Excel, and JSON, with multi-table relationships preserved through the established export approach. Generation History retains the actual deliverable for later download.

**Deferred:** API endpoints, authentication, versioning, rate limits, usage controls, and launch sequencing are technical planning topics, not settled here.

### 2.7 Industry coverage

**Decision D7-07 — Approved product direction**

The finished product is intended to support all industries. It uses one configurable, industry-independent generation engine, with specialized industry knowledge, templates, and Library branches where appropriate.

Personal Finance is a starting domain for initial knowledge population and development. It is not the limit of the finished product and does not make the underlying engine finance-specific.

This reaffirms Session 001's industry-independent engine and Session 002's expandable Library hierarchy. It does not mean every industry must have equally mature templates or knowledge coverage at the same time.

### 2.8 Onboarding

**Decision D7-08 — Approved product direction**

Onboarding is industry-first:

- Establish the customer's industry and relevant business context.
- Use that context to surface applicable Library knowledge and industry templates.
- Let the customer define the specific dataset and output requirements in the Configuration Engine.

The Configuration Engine captures the customer's structures, fields, relationships, rules, constraints, generation requirements, and desired output. The distinction is intentional: onboarding identifies the business context; configuration defines what the customer wants generated.

The three established configuration entry paths remain valid: industry template, import an existing schema/database/table, or build from scratch with dave.

### 2.9 Personal dashboards and shared Sites

**Decision D7-09 — Approved product direction**

The product uses individual user accounts with private personal dashboards and shared Sites:

- Each user has a profile and personal dashboard.
- A user's personal dashboard is private; another user cannot see it.
- Users create independent Sites as shared workspaces.
- Collaboration occurs through Sites, not by sharing personal dashboards.
- A user can copy a configuration into a Site. The personal original remains in the user's dashboard.
- Site membership and permissions govern access to Site resources.

This is an individual-account-first collaboration model. It is not a conventional enterprise organization/tenant hierarchy at MVP. Detailed identity and tenant implementation remains for Session 018.

### 2.10 Site ownership, permissions, invitations, and deletion

**Decision D7-10 — Approved product direction**

- The user who creates a Site is its Site Owner.
- The Site Owner can read, edit, and delete Site configurations. Associated datasets follow the relevant configuration permissions and lifecycle.
- Edit permission includes the ability to replicate or delete a configuration and its attached dataset.
- The Site Owner can delete the Site.
- Only the Site Owner can change the permission level of existing members.
- Members with Edit permission can invite additional members.
- Editors may choose the permission level when creating an invitation link.
- Invitations are immediate through a link; they do not wait for separate Owner approval.
- Permission levels are Read, Edit, and Read + Edit.
- The Owner can revoke access at any time.

**Removal and deletion behavior:**

- Removing a member immediately revokes access to the Site, its configurations, Generation History, attached datasets, and previously generated files/downloads.
- Old download links must not continue to grant access after membership is removed.
- If the Site Owner account is deleted, the Sites owned by that account are deleted.
- Deleting a Site permanently deletes its Site configurations, generation sessions, and attached datasets. They do not return to personal dashboards.
- Personal originals remain separate and are not moved into the Site.

These are product-level access and lifecycle requirements. The technical enforcement model, authentication, authorization checks, download-link invalidation, backup behavior, and deletion implementation remain unresolved for later architecture.

### 2.11 Copy versus Replicate

**Decision D7-11 — Approved product direction**

The two operations have distinct purposes:

**Copy to Site**
- A configuration menu includes “Copy to Site.”
- A popup lets the user select a destination Site.
- The operation creates an independent configuration in the destination Site with a new database ID.
- It is an exact, immutable snapshot: configuration data and output data are preserved.
- Associated generated datasets/output data and Generation History are included.
- Copied history is marked as imported/copied history, not as a new generation execution.
- A configuration may be copied into multiple Sites. Each copy is independent, with no synchronization or dependency on the source or other copies.
- The original remains in the user's personal dashboard.
- The Site copy is governed by Site permissions and lifecycle.
- Even a Site Owner or Editor cannot edit the copied configuration in place.

**Replicate**
- Creates a new database ID and an editable configuration starting point.
- The user may change the configuration and generate new output.
- The source configuration, its history, and its output remain unchanged.
- A copied configuration can be replicated to create an editable version.

**Guiding distinction:** Copy preserves; Replicate evolves.

This supports provenance and collaboration: a shared snapshot does not silently change when the personal original changes, and users must deliberately create an editable successor.

## 3. Consolidated decision register

| ID | Decision | Status |
|---|---|---|
| D7-01 | Customer-led guided self-service is the intended product operating model, not a managed configuration service. | Approved |
| D7-02 | Core product includes configuration, generation, validation/refinement, reusable configuration management, and Library guidance. | Approved |
| D7-03 | All four use cases remain close; AI/ML and product development have slight initial emphasis. | Approved direction |
| D7-04 | Quality, Quantity, and Quickness are joint value pillars. | Approved |
| D7-05 | Customer-defined configuration rules are authoritative generation inputs. | Approved |
| D7-06 | Downloadable datasets are the primary launch delivery path; API is an additional important path. | Approved direction |
| D7-07 | The finished product supports all industries through one industry-independent engine. | Approved |
| D7-08 | Onboarding is industry-first; dataset-specific needs are defined in the Configuration Engine. | Approved |
| D7-09 | Personal dashboards are private; collaboration occurs through Sites. | Approved |
| D7-10 | Site Owner, Editor, Read, Edit, Read + Edit, invitation, removal, revocation, and deletion boundaries are as documented above. | Approved product direction |
| D7-11 | Site copies are independent immutable snapshots; Replicate creates an editable configuration with a new ID. | Approved product direction |
| D7-12 | Complete business-environment generation remains outside stages 00–07. | Reaffirmed |

## 4. Requirements, principles, and constraints carried forward

### Requirements
- Provide a customer-led guided self-service configuration and generation journey.
- Establish industry/business context during onboarding before detailed dataset configuration.
- Provide sufficiently comprehensive customer inputs for structures, fields, relationships, rules, constraints, behavioral requirements, and output needs.
- Treat explicit customer-defined rules as authoritative generation inputs.
- Support all industries through one industry-independent engine and expandable domain knowledge.
- Make downloadable datasets the primary launch delivery experience while preserving API as an additional important path.
- Provide private personal dashboards and shared Site workspaces.
- Apply Site membership and permission changes to configurations, history, datasets, and previously generated downloads.
- Keep Copy to Site and Replicate as distinct operations with different mutability and provenance behavior.

### Principles
1. **Customer authority:** Explicit customer requirements take precedence over generic recommendations.
2. **Guided self-service:** dataConfig guides customers but does not require staff to configure datasets for them.
3. **Industry independence:** Knowledge and templates specialize by industry; the core engine remains shared.
4. **Private by default:** Personal dashboards are private; shared access is explicit through Sites.
5. **Copy preserves; Replicate evolves:** Copies are immutable snapshots; replication creates an editable successor.
6. **Revoke means revoke:** Removing Site access must also invalidate access to historic resources and downloads.
7. **Quality, Quantity, Quickness:** All three are central product outcomes.

### Explicit scope constraints
- Do not make Personal Finance the permanent industry boundary.
- Do not design exclusively for AI/ML or product-demo use cases.
- Do not make API usage mandatory for initial customers.
- Do not allow Library recommendations to override customer-defined rules.
- Do not expose personal dashboards through shared links or Site membership.
- Do not make copied configurations editable in place.
- Do not represent copied Generation History as a new execution.
- Do not include complete business-environment generation in lifecycle stages 00–07.

## 5. Open questions, risks, assumptions, and incomplete work

### Open questions
1. What warning, confirmation, and recovery UX should precede permanent Site deletion? The deletion outcome is established; the interaction is not.
2. What exact Site behavior should be shown to an Owner before account closure, given that owned Sites are deleted? The product direction is established; the account-deletion workflow is not.
3. How should copied/imported Generation History and deliverable provenance be presented in the UI?
4. What invitation-link mechanics are required (expiration, reuse, revocation, and link handling)? Permission selection and immediate invitation are established; link mechanics are not.
5. Should exported deliverables include a data dictionary, validation report, or other metadata package? This was not settled as a distinct requirement.
6. Which API capabilities are available at launch versus later? API is important, but endpoint-level scope is deferred.
7. How should pricing, quotas, and usage limits align with downloads and API usage? This belongs to Product/Research and technical planning.

### Risks
- **Access revocation:** Previously issued download links must not remain usable after Site access is revoked.
- **Permanent deletion:** Site or Owner deletion may permanently remove configurations, generation sessions, and datasets. The product must communicate consequences clearly; recovery and backup policy are not defined here.
- **Provenance:** Imported Generation History must not be mistaken for generation executed in the destination Site.
- **Self-service complexity:** Comprehensive customization can create a complex experience. Design must preserve control while making the journey understandable.
- **Industry breadth:** All-industry support is an approved finished-product direction, not a claim that all industry knowledge/templates will be equally complete at launch.
- **Commercial uncertainty:** Pricing, packaging, and willingness to pay remain unvalidated.

### Assumptions and incomplete work
- The Site model is individual-account-first at MVP; no full enterprise organization hierarchy is assumed.
- No technical implementation for Sites, permissions, copy, or replication was produced.
- No UX wireframes or user testing were produced.
- No market validation or pricing research was performed.
- No implementation tasks were created.
- The deliverable metadata question remains open and should be evaluated in Product/Design rather than guessed here.

## 6. Dependencies and implications for later lifecycle stages

| Stage / session | What this session contributes |
|---|---|
| 01 — Product | Core product capabilities, customer-led self-service, use-case emphasis, all-industry intent, onboarding, delivery, collaboration, and feature specifications. |
| 02 — Research | Validate customer segments, use-case demand, all-industry market assumptions, willingness to pay, and buyer roles. |
| 03 — Design | Design industry-first onboarding, Configuration Engine guidance, private dashboards, Site collaboration, invitations, Copy to Site, Replicate, deletion warnings, and download review. |
| 04 — Development Planning | Translate approved product behavior into technical specifications, data model, API, access control, provenance, and lifecycle behavior. |
| 05 — Development | Implement only against approved requirements and technical plans; no implementation is authorized by this session alone. |
| 06 — Quality | Verify customer-rule fidelity, output behavior, permissions, access revocation, copied-history provenance, and deletion lifecycle when implemented. |
| 06a — Remediation | Route discovered defects through the established remediation loop. |
| 07 — Delivery | Release only after applicable quality and delivery criteria are met. |
| 08 — Growth | Later expansion, customer feedback, pricing evolution, support patterns, and future complete-business-environment generation may be revisited here. |

### Planned architecture sessions

- **008 — Configuration Model & Management:** configuration ownership, versions, lifecycle, and how customer-defined rules are represented.
- **009 — Library Architecture & Knowledge Acquisition:** industry knowledge, templates, and guidance retrieval.
- **010 — dave & Intelligence Architecture:** how dave interprets customer intent and guides configuration without overriding it.
- **011 — Library Contribution & Governance:** contribution/review workflow and knowledge authority.
- **012 — Generation Engine Architecture:** deterministic relationship-first generation.
- **013 — Validation, Repair & Quality:** validation, repair, retries, and unresolved-record handling.
- **014 — Historical Data & Privacy-Preserving Profiling:** optional historical profiling and privacy.
- **015 — Workbench Architecture & Workflow:** customer-facing configuration and review experience.
- **016 — Generation Program & Execution Orchestration:** approved generation execution.
- **017 — Storage, History & Delivery:** retained outputs, downloads, history, and deliverable provenance.
- **018 — Security, Identity & Tenant Architecture:** user accounts, private dashboards, Sites, membership, permissions, access revocation, deletion, and download authorization.
- **019 — Platform Infrastructure & Integration:** infrastructure, integrations, and operational API considerations.

## 7. Recommended next steps

1. Treat this session record as the authoritative architecting closeout for the product-level decisions above.
2. Carry the approved product direction into Session 008 onward as requirements and constraints, without reopening settled product questions.
3. Ensure Session 018 explicitly uses D7-09 and D7-10 and feature specifications FS-005/FS-006 as inputs for identity, authorization, Site membership, resource lifecycle, and access revocation.
4. Ensure Session 017 considers copied output/history provenance and download access lifecycle.
5. Ensure Session 015 considers industry-first onboarding, private dashboards, Site collaboration, Copy to Site, and Replicate.
6. Move market/customer validation, buyer segmentation, and pricing questions into Product and Research rather than treating them as unresolved architecture.
7. Continue with **Session 008 — Configuration Model & Management**, following the planned sequence.

## 8. What future sessions need to know

A future AI or contributor should carry forward these points without needing to reconstruct this conversation:

- dataConfig is a customer-led, guided self-service synthetic data platform, not a staff-operated managed configuration service.
- Customers arrive with a need; onboarding first establishes industry/business context; the Configuration Engine then captures the exact dataset/output requirements.
- Customer-defined structures, relationships, rules, constraints, and behavioral requirements are authoritative generation inputs. dave and Library guidance must not silently override them.
- The finished product is for all industries, powered by one industry-independent engine. Personal Finance is an initial knowledge/development domain only.
- The four use cases remain close in importance; AI/ML training/evaluation and product development/demonstrations have only a slight initial emphasis.
- Quality, Quantity, and Quickness are joint product pillars.
- Downloads are the primary launch delivery experience; API generation/retrieval is also important but additional.
- Personal dashboards are private. Shared collaboration occurs through Sites.
- The Site creator is Owner. Editors may invite and select invite permissions; only Owner changes existing member permissions. Removing a member revokes all Site and historical-output access, including old downloads.
- Deleting a Site permanently deletes its Site configurations, generation sessions, and datasets. Deleting an Owner account deletes Sites owned by that account.
- Copy to Site makes a new-ID, independent, immutable snapshot including outputs and copied/imported history. It does not synchronize with the source.
- Replicate makes a new-ID editable starting point; source configuration, history, and outputs remain unchanged.
- FEATURE SPEC is a documentation convention, not a new AI-PVDLC method. FS-005 and FS-006 below are specifications for later development; their presence here does not mean implementation exists.
- Do not pull complete business-environment generation into stages 00–07.
- Do not re-ask settled product questions about industry independence, customer customization, use cases, delivery direction, private dashboards, or Copy versus Replicate.
- Technical decisions remain for Sessions 008–019; pricing, willingness to pay, customer segments, and market validation remain Product/Research work.

## 9. Relevant repository references

- `CONTEXT.md` — project brain and authoritative context navigation.
- `00_architecting_sessions/README.md` — session archive and planned sequence.
- `00_architecting_sessions/001-birth.md` — original product vision and industry-independent engine.
- `00_architecting_sessions/002-the-library-workbench-and-generation-program.md` — Library, dave, configuration entry paths, and generation workflow.
- `00_architecting_sessions/003-generation-validation-privacy-and-platform-direction.md` — generation, validation, privacy, history, and platform direction.
- `00_architecting_sessions/004-product-and-architecture-baseline.md` — product baseline and architecture gap register.
- `00_architecting_sessions/005-ai-pvdlc-framework-and-command-center-direction.md` — framework and session operating rules.
- `00_architecting_sessions/006-ai-pvdlc-command-center-build.md` — Command Center implementation and maintenance.
- `_shared/decision-log.md` — concise current decision register.
- `01_product/` — current product definition and requirements.
- `04_development_planning/` — future technical specifications.
- `command_center/data/project.json` — navigational repository map; Markdown remains authoritative.

---

# Feature Specifications

The following two feature specifications were explicitly designated during the session. They preserve the user's stated intent for later Product, Design, Architecture, and Development Planning work. They are not evidence of implementation. The specifications record approved product behavior where the session established it; implementation details and unresolved questions remain open.

## FS-005 — User Accounts, Private Dashboards, and Shared Sites

**Origin:** Session 007 discussion; explicitly designated FEATURE SPEC.  
**Status:** Approved product direction; technical implementation deferred.  
**Purpose:** Provide individual user accounts and private personal workspaces while enabling deliberate collaboration through shared Sites.

### Expected behavior

- Each individual user has a profile and personal dashboard.
- Personal dashboards are private. One user cannot see another user's personal dashboard.
- Users can create independent Sites that act as shared workspaces.
- Collaboration occurs through Sites, not through shared personal dashboards.
- Users can copy configurations from their personal dashboard into a Site.
- Copying does not move or remove the personal original; it remains in the user's dashboard.
- A Site contains resources shared with its members, subject to Site permissions.
- The MVP direction is individual accounts with Sites layered on top, not a conventional enterprise organization/tenant hierarchy.

### Ownership and permissions

- The creator of a Site is its Site Owner.
- Site permission levels are Read, Edit, and Read + Edit.
- The Site Owner can read, edit, and delete Site configurations and can delete the Site.
- Edit permission includes the ability to replicate or delete a configuration and its attached dataset.
- Members with Edit permission may invite other members and choose the permission level on the invitation link.
- Invitations take effect through the link without a separate Owner approval bottleneck.
- Only the Site Owner can change the permission level of existing members.
- The Owner may revoke a member's access at any time.

### Access revocation and deletion boundaries

- Removing a member immediately revokes access to the Site, configurations, Generation History, attached datasets, and previously generated files/downloads.
- Previously issued download links must not continue to grant access after membership is removed.
- Deleting a Site permanently deletes its Site configurations, generation sessions, and attached datasets; those resources do not return to personal dashboards.
- Deleting a Site Owner's account results in deletion of Sites owned by that account.
- Personal originals are separate from Site copies and are not moved into Sites.

### Architectural implications

Later architecture must define:
- User identity and account lifecycle.
- Site ownership and membership representation.
- Authorization checks for every Site resource, including Generation History and stored deliverables.
- Invitation-link creation, permission selection, and revocation.
- Immediate access revocation, including previously generated download links.
- Site and Owner deletion propagation across configurations, sessions, datasets, and stored files.
- Auditability and appropriate user-facing confirmation for destructive actions.

### Dependencies

- Session 015 — Workbench and customer workflow.
- Session 017 — Storage, history, and delivery.
- Session 018 — Security, identity, and tenant architecture.
- Product/Design work for dashboard, Site, member, invitation, and deletion experiences.

### Unresolved questions

- Invitation-link expiration, reuse, and revocation mechanics.
- Exact warning and confirmation experience for permanent Site deletion and Owner account deletion.
- Whether any recovery window or backup retention applies, subject to security, privacy, and operational policy.
- Exact behavior for a Site with active generation work at deletion time.
- Detailed account closure and ownership lifecycle UX.

## FS-006 — Copy Configuration to Another Site

**Origin:** Session 007 discussion; explicitly designated FEATURE SPEC.  
**Status:** Approved product behavior; technical implementation deferred.  
**Purpose:** Allow a user to share an exact configuration snapshot and its generated outputs with another Site without creating a live dependency or changing the personal original.

### User workflow

1. The user opens a configuration's menu.
2. The user selects **Copy to Site**.
3. A popup allows selection of the destination Site.
4. The system creates a new configuration record in that Site with a new database ID.
5. The destination receives an independent snapshot of the configuration and its associated output/history.

### Expected behavior

- The copy is exact and immutable: configuration data and output data are preserved.
- Associated generated datasets/output data and Generation History are included.
- Copied Generation History is marked as imported/copied history, not as a new generation execution.
- The original configuration remains in the user's personal dashboard and is not moved.
- The copied configuration is governed by the destination Site's permissions and lifecycle.
- A configuration may be copied into multiple Sites.
- Each copy is independent; there is no synchronization, shared dependency, or automatic propagation between the original and copies.
- A Site Owner or Editor cannot edit a copied configuration in place, even if they have Site Edit permission.

### Copy versus Replicate

Copy and Replicate are separate operations:

- **Copy to Site** preserves an immutable snapshot in another Site.
- **Replicate** creates a new database ID and editable configuration starting point. The user can change it and generate new output.
- Replicating a copy is the intended way to make an editable version of that copied configuration.
- Replication does not alter the source configuration, its history, or its output.

**Product rule:** Copy preserves; Replicate evolves.

### Architectural implications

Later architecture must define:
- Snapshot semantics and which configuration/output artifacts are included.
- New identity/database ID creation for each copy.
- Independent ownership and authorization after copying.
- Provenance markers for imported configuration, output data, and Generation History.
- How copied history is displayed so it cannot be mistaken for execution in the destination Site.
- Storage behavior for copied datasets and deliverables.
- Deletion behavior under destination Site lifecycle without damaging the personal original or other independent copies.
- Replication behavior from both personal and Site-owned configurations.

### Dependencies

- Session 008 — Configuration model and lifecycle.
- Session 015 — Workbench menus and Copy to Site / Replicate workflow.
- Session 017 — Storage, history, deliverables, and provenance.
- Session 018 — Site ownership and authorization boundaries.

### Unresolved questions

- Whether the copy operation should show size, record counts, or storage impact before confirmation.
- How to handle a copy if an included historical deliverable is no longer available in storage.
- Whether copied configuration metadata should preserve original creator details, source Site details, and source timestamps, subject to privacy rules.
- Exact user-facing confirmation and failure behavior for large copies.
- Technical strategy for snapshot consistency if source data changes while the copy is being prepared.
