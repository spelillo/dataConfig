# Session 017 — Storage, History & Delivery

**Session:** 017  
**Date:** 2026-12-15  
**Lifecycle stage:** 00 — Architecture / Architecting Sessions  
**Status:** Closed — conceptual storage, retention, deletion, artifact, download, and delivery policies established; physical storage design, persistence contracts, and commercial metering remain open  
**Objective:** Define how Generation Events, request revisions, execution history, validation records, outputs, and related-event lineage are persisted, retrieved, retained, deleted, and delivered.

---

## 1. Executive summary

Session 017 completes the conceptual architecture work for the 00 — Architecting lifecycle stage. It defines the persistence and customer-facing lifecycle of generation history and generated deliverables, including retention, deletion semantics, backup purge expectations, secure repeat downloads, artifact integrity, storage-limit behavior, and the treatment of failed/partial generation output.

The session establishes a clear distinction between authoritative append-only execution history and rebuildable current-state projections. It also resolves three different customer deletion actions—configuration, dataset, and history entry—with deliberately different consequences. Deletion immediately removes customer access; permanent purge of affected customer-owned data and applicable backups/replicas must complete within 30 calendar days.

Successful generation produces one retained ZIP artifact containing the selected tables and formats, with a manifest and integrity metadata. Repeated downloads reuse that same stored ZIP and issue a new temporary link; they do not create new artifacts or Generation History entries. Authentication, ownership checks, temporary link expiry, access invalidation after deletion, download audit activity, and checksum verification are required.

The session also confirms an until-deleted baseline retention model, storage-limit warnings and non-destructive enforcement, and an account-closure rule: customer-owned data is deleted while already-approved sufficiently abstracted shared Library knowledge is retained. Failed or cancelled events retain internal partial outputs and diagnostics for troubleshooting, but never expose partial datasets as completed deliverables.

One explicit feature specification was captured: **FS-017-01 — Deletion Warnings & Confirmation UX**. It defines action-specific warnings and confirmation strength for the three deletion actions. It is a documented feature specification for later product/design planning, not a claim that the interface is implemented.

A longer-term usage-based billing direction inspired by Replit was recorded as a working commercial direction, not an approved pricing specification. Exact storage allowances, metering units, rates, billing controls, technical schemas, storage technologies, and operational purge mechanics remain unresolved.

Session 017 is the final planned working session in 00 — Architecting before transition to 01 — Product. It does not authorize implementation or choose vendors/technologies.

## 2. Context and governing prior decisions

This session follows reverse-chronological topic precedence and preserves earlier decisions where Session 017 does not supersede them.

- **Session 003 — Generation, Validation, Privacy, and Platform Direction:** established the conceptual two-layer persistence direction: application/configuration metadata in a database and large generated deliverables in separate object storage. It also established retained generation history and downloadable prior outputs without regeneration, customer-controlled retention as the working direction, and secure controlled download access rather than unrestricted permanent URLs.
- **Session 008 — Configuration Model & Management:** approved immutable configuration versions and separate configuration approval versus per-generation approval.
- **Session 012 — Generation Engine Architecture:** established deterministic generation within a supported engine-version contract and a candidate-output handoff to independent Check-All.
- **Session 013 — Validation, Repair & Quality:** Check-All independently owns defect classification, repair eligibility, bounded repair/retry, revalidation, and authoritative acceptance. Only accepted output is complete and deliverable.
- **Session 014 — Historical Data & Privacy-Preserving Profiling:** transformed historical samples are discarded after profiling; only approved derived profiles are retained. Session 017's retention rules do not authorize retention of discarded transformed historical samples or original replacement mappings.
- **Session 015 — Workbench Architecture & Workflow:** Generation History is a unified chronological customer-level view; entries identify configuration/version and link to generation details and retained deliverables; prior ZIPs can be downloaded without regeneration.
- **Session 016 — Generation Program & Execution Orchestration:** Generation Program maintains current execution state plus append-only execution events; approved requests are immutable and revised with fresh approval when consequentially changed; event lineage connects request revisions, attempts, validation/repair, outputs, and related events. Failed events may retain partial work internally but are not successful deliverables.

Session 017 elaborates storage and retention around these decisions. It does not move validation authority from Check-All, make a failed event deliverable, mutate immutable requests, or turn every download into a new generation event.

## 3. Discussion, findings, and alternatives

### 3.1 Authoritative event history and operational projections

The system needs both an authoritative historical record and efficient current-state reads.

- Append-only execution event history is the authoritative account of what happened.
- Current-state projections are maintained representations of the latest state for Workbench and operational queries.
- Projections are rebuildable from the event history.
- Ordinary operations must not silently rewrite or delete historical events.

This continues Session 016's distinction between current execution state and meaningful append-only execution events. A projection is an operational convenience, not an alternative source of truth.

### 3.2 Deletion is action-specific, not one generic cascade

The discussion deliberately separated three customer actions. They must not be collapsed into one generic "delete" operation because customers expect different outcomes.

1. Deleting a configuration deletes the configuration and every generated dataset/output associated with it. Its Generation History entries remain as historical records marked **Configuration Deleted**.
2. Deleting an individual dataset deletes that dataset and its stored deliverable only. The configuration remains. Its Generation History entry remains and is marked **Dataset Deleted**.
3. Deleting an individual Generation History entry deletes that history record and its remaining historical metadata. The configuration and associated dataset/deliverable remain.

The third action can therefore leave a dataset stored even though the selected history record is gone. This is intentional under the approved behavior; the session did not define a separate orphan-management policy.

### 3.3 Immediate access revocation versus permanent purge

Deletion is a two-stage lifecycle:

- **Immediate logical deletion/access revocation:** affected data becomes inaccessible to the customer immediately after the deletion action is accepted.
- **Controlled permanent purge:** the affected customer-owned records and artifacts, including applicable retained replicas and backup copies, are permanently purged within a maximum of 30 calendar days.

The 30-day period is a maximum cleanup window, not a required waiting period. Purge may complete sooner. Backup copies remaining during the window are unavailable for ordinary customer access or restoration.

The deletion scope is action-specific. Data intentionally retained as a historical tombstone after configuration/dataset deletion is not itself treated as deleted merely because the related artifact was removed. The system must preserve this distinction when implementing purge workflows.

### 3.4 Retention baseline and account closure

The baseline policy is customer-controlled retention: configurations, Generation History, and generated datasets remain available until the customer deletes them or closes the account. No automatic expiration is approved under this baseline.

Account closure is different from individual deletion. It removes all customer-owned configurations, generated datasets/deliverables, Generation History entries (including tombstones), execution records, request revisions, validation records, and other private customer metadata. Already-approved, sufficiently abstracted shared Library knowledge remains.

This is an explicit exception to the historical-record preservation behavior used for individual configuration and dataset deletion: account deletion removes the customer's private history as well.

### 3.5 Failed and cancelled event artifacts

Partial outputs from failed or cancelled events may be retained internally for troubleshooting and auditability, together with validation findings, repair attempts, and execution diagnostics.

These partial outputs:
- Are not customer-facing completed datasets.
- Are not downloadable as completed deliverables.
- Must not make the failed/cancelled event appear successful.
- Follow the same customer data retention, deletion, and account-closure policies as other customer-owned data.

The overall event status remains Failed or Cancelled according to the execution outcome. The existence of some generated records does not change that status.

### 3.6 Successful deliverable packaging and repeat downloads

Each successful Generation Event produces one ZIP deliverable. The ZIP includes all generated tables and customer-selected output formats. A manifest records dataset identity, configuration version, Generation Event ID, generation timestamp, selected formats, and validation outcome.

Detailed execution diagnostics and internal validation findings remain outside the customer-facing ZIP.

The ZIP is stored independently of the generation runtime. A customer can download it again without regenerating the dataset. Repeated download requests reuse the same stored ZIP and create a new temporary download link each time. They do not create another ZIP, duplicate dataset, or Generation History entry. Download activity may be recorded separately in a security audit log; Generation History remains a record of generation events and deliverables, not each download request.

### 3.7 Secure download and integrity

A download is permitted only after authentication and an ownership/authorization check. Links are temporary and expire after a short period. The customer can request a new link through the Workbench without rerunning generation.

Deletion of a dataset, configuration, or account immediately invalidates access to affected files. Download activity is recorded for security and audit purposes. Permanent public or unrestricted URLs are not permitted.

Each successful ZIP has an integrity record containing:
- A cryptographic checksum, such as SHA-256.
- File size and content type.
- Artifact identity and storage-object version/reference.
- Creation timestamp and associated Generation Event ID.

Integrity is verified after packaging and before the artifact becomes available, and again when the stored artifact is retrieved for download. A failed integrity check blocks delivery as a valid artifact, is logged, and is surfaced for recovery/support.

### 3.8 Storage limits and long-term usage-based billing

Customers receive warnings as they approach their storage allowance. At the limit, the system prevents new generations or uploads that would exceed available storage. Existing configurations, history, and datasets remain accessible; downloads and deletion remain available to free space. Existing data is never silently deleted or overwritten. Customers may increase their allowance through future storage expansion.

Longer-term commercial direction: the user is considering a Replit-style usage-based model where customers keep a payment method on file and are billed based on usage, with flexibility to use as much as desired subject to a model that dataConfig may adapt. This is a working direction only. No billing units, rates, free allowances, caps, spending controls, billing cycles, payment enforcement, or final pricing model were approved.

## 4. Approved decisions

The following decisions are approved conceptual product/architecture behavior. They are not implementation completion claims.

### Decision 017-01 — Append-only event history and rebuildable projections
**Status:** Approved.

Append-only execution event history is authoritative. Current-state projections support operational queries and Workbench presentation and must be rebuildable from event history. Ordinary operations cannot silently rewrite or delete historical events.

**Rationale:** Durable history must remain trustworthy while current-state reads remain efficient.

### Decision 017-02 — Two-stage deletion
**Status:** Approved.

Deletion immediately makes affected data inaccessible to the customer. Controlled permanent purge removes the affected customer-owned records/artifacts, including applicable replicas and backups. Configuration and its generated outputs are treated as a deletion unit when the configuration itself is deleted. Backup copies remaining during the purge window are unavailable for normal customer access or restoration.

**Rationale:** Customer access must end immediately even when physical cleanup across storage and backups takes longer.

### Decision 017-03 — Individual dataset deletion
**Status:** Approved.

Deleting an individual dataset removes that generated dataset and its stored deliverable. The configuration remains. The related Generation History entry remains visible and is marked **Dataset Deleted**. Historical generation details remain available, but the deleted dataset cannot be downloaded.

**Rationale:** Dataset deletion should not destroy a reusable configuration or erase the fact that generation occurred.

### Decision 017-04 — Configuration deletion
**Status:** Approved.

Deleting a configuration deletes the configuration and all associated generated datasets/deliverables. Related Generation History entries remain visible as historical records marked **Configuration Deleted**. Historical execution/request/validation details remain available subject to the applicable deletion/privacy policy. Normal customer access cannot download or restore the deleted datasets.

**Rationale:** Generated outputs are byproducts of the configuration and are included in its deletion package, while the history record preserves an account of prior activity.

### Decision 017-05 — Individual history-entry deletion
**Status:** Approved.

A customer may delete an individual Generation History entry. The selected history record and its remaining historical metadata are permanently deleted. The configuration and associated dataset/deliverable remain intact.

**Rationale:** Removing a history record is a distinct action from deleting the dataset. The customer explicitly chose not to cascade history deletion to the dataset.

### Decision 017-06 — History deletion does not delete the dataset
**Status:** Approved clarification.

The three deletion actions remain distinct:
- Configuration deletion removes the configuration and all associated datasets/deliverables; history remains marked Configuration Deleted.
- Dataset deletion removes only the selected dataset/deliverable; configuration remains and history is marked Dataset Deleted.
- History-entry deletion removes only the selected history record/metadata; configuration and dataset/deliverable remain.

**Rationale:** Prevent accidental data loss and preserve the user's explicit distinction between history and generated output.

### Decision 017-07 — Action-specific confirmation strength
**Status:** Approved.

- Configuration deletion requires a detailed warning and typed confirmation phrase such as `DELETE`. The warning states that the configuration and all associated datasets/deliverables will be permanently deleted and that history entries remain marked Configuration Deleted.
- Individual dataset deletion requires a detailed warning modal and a separate explicit confirmation action; its history entry is marked Dataset Deleted.
- Individual history-entry deletion requires a detailed warning modal and a separate explicit confirmation action; the dataset and configuration remain intact.

**Rationale:** Confirmation strength reflects the scope and irreversibility of the action.

### Decision 017-08 — Backup and replica purge window
**Status:** Approved.

Deletion immediately revokes customer access. Permanent purge of applicable backups and retained replicas must complete within **30 calendar days** of the deletion request. The same action-specific deletion scope applies to backup purge. Copies remaining during the purge window are not available for ordinary customer access or restoration. Purge may complete sooner.

**Rationale:** Establishes a clear maximum cleanup window while recognizing distributed storage and backup lifecycle constraints.

### Decision 017-09 — Baseline retention policy
**Status:** Approved.

Configurations, Generation History, and generated datasets remain available until the customer deletes them or closes the account. No automatic expiration is part of the baseline policy. Storage limits, usage visibility, and paid storage expansion may be introduced separately. Customers receive warnings as they approach storage limits. Exceeding a limit must never silently delete existing customer data.

**Rationale:** Customer-owned work remains available by default, with explicit customer control over deletion.

### Decision 017-10 — Account-closure deletion scope
**Status:** Approved.

Account deletion permanently deletes all customer-owned configurations, generated datasets/deliverables, Generation History entries (including tombstones), associated execution records, request revisions, validation records, and other private customer metadata. Already-approved, sufficiently abstracted shared Library knowledge is retained.

Account closure overrides the history-preservation behavior used for individual configuration/dataset deletion.

**Rationale:** Private customer records must not survive account closure, while approved generalized shared knowledge is not treated as customer-owned private data.

### Decision 017-11 — Failed-generation and partial-output retention
**Status:** Approved.

Partial outputs may be retained internally for troubleshooting and auditability, together with validation findings, repair attempts, and execution diagnostics. They are not exposed as completed or downloadable customer deliverables. Failed/cancelled events remain visible in Generation History with accurate status and an appropriate customer-facing summary. Retention and deletion follow the approved customer data policies, including individual deletion and account closure.

**Rationale:** Preserve operational evidence without misrepresenting incomplete work as a successful deliverable.

### Decision 017-12 — Successful deliverable packaging
**Status:** Approved.

Each successful Generation Event produces one ZIP containing all generated tables and customer-selected output formats. Its manifest records dataset identity, configuration version, Generation Event ID, generation timestamp, selected formats, and validation outcome. Detailed execution diagnostics and internal validation findings remain outside the customer-facing package. The ZIP is retained independently of runtime and can be downloaded again without regeneration. Only Check-All-accepted output qualifies as a successful deliverable.

**Rationale:** A single stable artifact provides a predictable customer delivery unit and supports repeat retrieval.

### Decision 017-13 — Secure download access
**Status:** Approved.

Customers must be authenticated to request a download. dataConfig verifies ownership and authorization before providing access. Links are temporary and expire after a short period; expired links can be regenerated through the Workbench without regenerating the dataset. Deleting a dataset, configuration, or account immediately invalidates affected file access. Download activity is recorded for security and audit purposes. Permanent public or unrestricted file URLs are prohibited.

**Rationale:** Retained artifacts must remain accessible to their owners without exposing durable public storage URLs.

### Decision 017-14 — Output artifact integrity
**Status:** Approved.

Each successful ZIP has an integrity record containing a cryptographic checksum (such as SHA-256), file size/content type, artifact identity and storage-object version/reference, creation timestamp, and Generation Event ID. Verify integrity after packaging and before availability, and again when retrieving the stored artifact for download. Failed verification blocks delivery as a valid artifact, is logged, and is surfaced for recovery/support.

**Approved clarification:** Repeat download requests reuse the same stored ZIP and issue a new temporary link. They do not create a new ZIP, duplicate dataset, or Generation History entry. Download activity may be kept in a separate security audit log; Generation History does not store one row per download.

**Rationale:** Stable artifact identity and integrity checks protect reproducibility and customer trust while avoiding duplicate artifacts and noisy generation history.

### Decision 017-15 — Storage-limit behavior
**Status:** Approved.

Warn customers as they approach storage limits. At the limit, prevent new generations or uploads that would exceed available storage. Continue to allow access to existing configurations, history, and datasets, and allow downloads and deletion. Never automatically delete or overwrite existing customer data. Allow future storage expansion.

**Rationale:** Enforce resource limits predictably without destroying existing customer work.

## 5. New requirements, principles, and constraints

The following are requirements derived directly from the approved decisions:

1. Event history is append-only and authoritative; current-state projections are rebuildable.
2. Configuration, dataset, and history deletion must be implemented as three distinct operations with distinct data scopes and resulting history states.
3. Deletion must revoke customer access immediately and trigger permanent purge within 30 calendar days for the data actually deleted, including applicable replicas/backups.
4. A retained history tombstone after configuration/dataset deletion must not expose or restore deleted artifacts.
5. Account closure deletes all private customer-owned records and artifacts, including historical tombstones and private execution/validation metadata; approved abstracted shared Library knowledge remains.
6. Failed/cancelled partial outputs and diagnostics may be retained internally but are never successful customer deliverables.
7. A successful Generation Event produces one ZIP artifact only after Check-All acceptance.
8. The ZIP manifest and integrity record must be sufficient to identify the configuration version, event, dataset, formats, validation outcome, artifact identity, and checksum.
9. Repeat downloads reuse the same artifact and issue a fresh temporary access link; they do not create a new generation-history entry.
10. Every download request requires authentication and authorization; temporary links expire and are invalidated immediately when the underlying artifact is deleted.
11. Artifact integrity is checked at package creation and retrieval; failed checks block delivery.
12. Storage-limit enforcement is non-destructive: warn, block new storage-consuming work that exceeds the limit, and preserve existing access/download/delete capability.
13. UI deletion warnings must accurately distinguish deleted data from retained configuration, dataset, or history.
14. Retention, deletion, purge, and download audit mechanisms must preserve the privacy boundary established in Session 014 and Library governance in Session 011.

## 6. Proposals and working direction (not approved specifications)

### 6.1 Usage-based billing direction

**Status:** Working commercial direction; not an approved pricing decision or formal requirement.

The user is considering a Replit-inspired usage-based model:
- Customer maintains a payment method on file.
- Customers can use the service flexibly, with billing based on actual usage.
- dataConfig may adapt the model rather than copy Replit exactly.
- Possible metered dimensions include storage, generation volume, compute, and other platform resources; these are examples for future evaluation, not selected billing units.

Rates, billing units, free allowances, usage caps/spending controls, billing cycle, payment failure behavior, customer notifications, and final commercial packaging remain unresolved. Architecture and product planning should avoid unnecessarily foreclosing metering, but must not treat usage billing as finalized.

### 6.2 Two-layer persistence direction retained from Session 003

The conceptual split remains: application/configuration/history metadata in an application database and large ZIP artifacts in object storage. Session 017 does not select a database, object-storage provider, schema, or deployment architecture.

## 7. Open questions, risks, assumptions, and incomplete work

### 7.1 Technical design questions

- Which database and object-storage technologies should be used?
- What are the exact persistence schemas for Generation Events, event records, current-state projections, Generation Requests/revisions, validation and repair records, artifacts, manifest data, deletion jobs, and security audit records?
- How are projections rebuilt, versioned, reconciled, and monitored?
- What is the exact object naming/versioning and artifact-reference strategy?
- How are artifact checksums computed, stored, and verified without creating race conditions?
- How are deletion requests propagated across databases, object storage, replicas, caches, backups, and any downstream systems?
- How is the 30-day purge SLA tracked, retried, evidenced, and reported?
- What is the exact temporary-link expiration duration and implementation?
- What is the security audit log schema and retention period? Download activity is distinct from Generation History.
- How are storage allowances measured and displayed, and what are the exact thresholds for approaching a limit?
- How should concurrent generation jobs reserve storage to prevent limit overruns?
- What recovery/support workflow applies when artifact integrity verification fails?
- How are failed-event internal partial artifacts isolated from customer-facing artifact retrieval?
- What exact deletion behavior applies to derived historical profiles and other private data under account closure, while preserving only approved sufficiently abstracted Library knowledge?

### 7.2 Product/commercial questions

- What storage allowances apply at launch?
- Is additional storage purchased as an allowance, metered usage, or both?
- Which usage dimensions should be billed (storage, compute, generation volume, API calls, or other measures)?
- What are the free allowance, rates, billing cycle, spending controls, and payment-failure rules?
- What customer-facing usage reporting and pre-limit warning thresholds are appropriate?
- What are the exact account-closure confirmation and recovery-support policies?

### 7.3 Risks and assumptions

- **Deletion consistency risk:** logical access revocation must be immediate even when physical deletion is asynchronous across multiple stores and backups.
- **Retention conflict risk:** history intentionally retained after configuration/dataset deletion must not accidentally retain the deleted output or prohibited private data.
- **Account closure risk:** account deletion must override ordinary history tombstones without deleting approved shared Library knowledge.
- **Artifact integrity risk:** corrupted or mismatched artifacts must never be delivered as valid.
- **Storage enforcement risk:** concurrent jobs could exceed a limit unless capacity is reserved/checked consistently.
- **Security risk:** temporary URLs, authorization checks, link invalidation, and audit logs must be designed together.
- **Audit/privacy risk:** internal diagnostics may contain sensitive information and must follow customer retention and deletion policies.
- **Commercial uncertainty:** usage-based billing is a direction only; no pricing assumptions should be embedded as approved product behavior.

## 8. Dependencies and lifecycle implications

### Upstream dependencies

- Session 003's two-layer storage direction and retained-download principle.
- Session 011's Library contribution governance and privacy separation.
- Session 014's prohibition on retaining transformed historical samples after profiling and its separation of private customer data from shared Library knowledge.
- Session 013's independent Check-All acceptance gate.
- Session 015's unified Generation History and Workbench results/download experience.
- Session 016's append-only event history, request immutability, event states, failure semantics, and lineage.

### Downstream implications

- **01 — Product:** translate retention, deletion, history states, artifact packaging, repeat download, storage-limit behavior, and the deletion-warning feature into customer requirements, user journeys, MVP priorities, and acceptance criteria. Evaluate the usage-based billing direction without treating it as finalized.
- **02 — Research:** investigate storage/compute costs, realistic allowances, object-storage lifecycle capabilities, and market pricing models when product scope requires it.
- **03 — Design:** design action-specific deletion warnings, typed confirmation for configuration deletion, dataset/history confirmation modals, history tombstone states, storage warnings/limit states, and secure download/expired-link experiences.
- **04 — Development Planning / Architecture:** define persistence schemas, event/projection strategy, object-storage references, artifact manifests, checksum verification, authorization, temporary-link issuance, deletion propagation, backup purge evidence, storage reservation, and audit logging.
- **05 — Development:** implement only after product requirements and technical contracts are approved.
- **06 — Quality:** test deletion-scope correctness, retention, purge deadline, access revocation, artifact integrity, failed/partial output isolation, storage-limit behavior, and account-closure handling.

Session 017 does not select infrastructure or authorize implementation.

## 9. Next steps and recommended next session

Session 017 closes the 00 — Architecting stage. The recommended next session is the first session in **01 — Product**, focused on:

**Product Vision & Positioning**

Establish:
1. The customer problem dataConfig solves and why it matters.
2. The product's core value proposition and differentiation.
3. The intended product category and positioning.
4. What the product is and is not.
5. A concise product vision that can guide target-customer, use-case, MVP, and roadmap work.

Do not begin with a feature backlog or detailed implementation plan. Product work should translate the architecture baseline into a compelling customer outcome and determine which capabilities belong in the initial product.

## 10. What future sessions need to know

- Sessions 001–017 collectively form the 00 — Architecting knowledge baseline. Session 017 is the final session in that lifecycle stage.
- Append-only execution event history is authoritative; current-state projections are rebuildable operational views.
- Deletion is three distinct actions: deleting a configuration deletes its datasets and deliverables but preserves history marked Configuration Deleted; deleting a dataset preserves the configuration and history marked Dataset Deleted; deleting a history entry deletes only that history metadata and preserves the dataset and configuration.
- Configuration deletion requires typed confirmation (for example, DELETE); dataset and history deletion require detailed warning modals and separate explicit confirmation.
- Deletion revokes access immediately. Permanently purge affected data, replicas, and backups within 30 calendar days; this is a maximum window, and backup copies are not customer-restorable during it.
- Baseline retention is until customer deletion/account closure; no automatic expiration. Storage-limit warnings and blocking must never delete or overwrite existing data.
- Account closure deletes all customer-owned private data, history (including tombstones), request/execution/validation metadata, and outputs; approved sufficiently abstracted shared Library knowledge remains.
- Failed/cancelled partial output and diagnostics may be retained internally but are never downloadable completed deliverables.
- A successful event yields one ZIP with all selected formats/tables and a manifest. Check-All acceptance is required before it qualifies as successful.
- Repeated download uses the same ZIP with a new temporary link; no duplicate ZIP and no new Generation History row. Download security audit records are separate from Generation History.
- Downloads require authentication/authorization, temporary expiring links, immediate invalidation after deletion, and checksum verification on packaging and retrieval.
- FS-017-01 is a distinct feature specification for robust action-specific deletion warnings and confirmations; it is not an implementation claim.
- Usage-based billing inspired by Replit is a working commercial direction only; exact pricing and metering are unresolved.
- Database/object-storage technologies, schemas, link lifetime, audit retention, backup purge mechanics, storage allowances, metering, and deletion propagation remain open. Do not invent these.
- Product work begins in 01 — Product. Start with vision and positioning, not implementation.

## 11. Relevant repository references

- [Session 003 — Generation, Validation, Privacy, and Platform Direction](./003-generation-validation-privacy-and-platform-direction.md)
- [Session 008 — Configuration Model & Management](./008-configuration-model-and-management.md)
- [Session 011 — Library Contribution Governance & Privacy](./011-library-contribution-governance-and-privacy.md)
- [Session 013 — Validation, Repair & Quality](./013-validation-repair-and-quality.md)
- [Session 014 — Historical Data & Privacy-Preserving Profiling](./014-historical-data-and-privacy-preserving-profiling.md)
- [Session 015 — Workbench Architecture & Workflow](./015-workbench-architecture-and-workflow.md)
- [Session 016 — Generation Program & Execution Orchestration](./016-generation-program-and-execution-orchestration.md)
- [Decision Log](../_shared/decision-log.md)
- [Project Brain](../CONTEXT.md)
- [Command Center repository map](../command_center/data/project.json)

## 12. Feature Specifications

### FS-017-01 — Deletion Warnings & Confirmation UX

**Status:** Proposed feature specification captured at the user's explicit request. The requirements below preserve the requested behavior; this session does not claim that the feature has been implemented or that detailed UI design is complete.

**Purpose**

Ensure customers understand the exact consequences of deleting configurations, datasets, or Generation History entries before confirming. Prevent accidental deletion and prevent the interface from implying that data was deleted when it was only a history record.

**Expected behavior**

- Before confirmation, clearly explain what will be deleted, what will remain, whether the action is reversible, and which related records or deliverables are affected.
- Warnings are action-specific. A generic "Are you sure?" is insufficient.
- Identify the selected configuration, dataset, or history entry by name.
- State the scope of any cascading deletion before confirmation.
- Distinguish permanent deletion from hiding, archiving, or removing an entry from a view.
- Require an explicit confirmation action; a single accidental click must never execute deletion.
- After deletion, communicate successful completion and the resulting state.
- Never imply a dataset was deleted when only its history entry was deleted.

**Required workflows and consequences**

1. **Delete configuration**
   - Identify the selected configuration.
   - Warn that the configuration and all associated generated datasets/deliverables will be permanently deleted.
   - Explain that related Generation History entries remain visible and are marked **Configuration Deleted**.
   - Require the customer to type a confirmation phrase such as `DELETE` before the final confirmation can proceed.
2. **Delete individual dataset**
   - Identify the selected dataset.
   - Warn that only the dataset and stored deliverable will be deleted.
   - Explain that its configuration remains and its Generation History entry remains marked **Dataset Deleted**.
   - Require a detailed warning modal and a separate explicit confirmation action.
3. **Delete individual Generation History entry**
   - Identify the selected history entry.
   - Warn that the selected history record and remaining historical metadata will be permanently deleted.
   - Explicitly state that the configuration and associated dataset/deliverable remain.
   - Require a detailed warning modal and a separate explicit confirmation action.

**Permissions and boundaries**

- Only an authorized customer/account user may initiate the relevant deletion action; exact role/permission rules remain to be defined.
- The warning must accurately reflect the approved deletion scope and must not silently expand or narrow it.
- UI confirmation is not a substitute for backend authorization, immediate access revocation, or the controlled purge process.
- The interface must not offer restoration/download of artifacts that have been deleted or imply that retained tombstones contain the deleted dataset.

**Architectural implications and dependencies**

- Requires the distinct deletion operations and state markers established by Decisions 017-02 through 017-08.
- Requires reliable association between configuration, generated datasets/deliverables, and Generation History entries.
- Requires deletion status and purge lifecycle to be available to the UI without exposing private storage internals.
- Must align with account-closure behavior and the 30-calendar-day backup/replica purge requirement.
- Design and implementation must preserve the difference between Generation History and separate security audit activity.

**Unresolved questions**

- Which account roles may delete configurations, datasets, and history entries?
- Should the UI show a purge-pending indicator or only communicate that access has been removed?
- What exact reversible/irreversible language and post-action status should be used?
- What support or recovery process exists for mistaken deletion during the purge window, given that ordinary customer restoration is not permitted?
- How should bulk deletion, if introduced, communicate aggregate scope?
- What accessibility and localization requirements apply to typed confirmation and warning dialogs?

---
