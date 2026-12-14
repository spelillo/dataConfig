# Session 011 — Library Contribution Governance & Privacy

**Date:** December 14, 2026  
**Lifecycle:** 00 — Architecting Sessions  
**Status:** Closed — governance decisions established; detailed privacy criteria, technical enforcement, and implementation remain open  
**Objective:** Establish how customer-derived knowledge may be considered for the shared Library, how contribution permission and privacy assurance operate, who reviews and approves contributions, how customers are informed, and how approved knowledge is attributed, traced, maintained, and removed when necessary.

## Executive summary

Session 011 establishes the governance boundary for customer contributions to the shared dataConfig Library. The central principle is that **Synthetic Replacement is the single configuration-level opt-in for both sample-data evaluation and potential Library contribution**, while privacy assurance, knowledge eligibility, agent evaluation, and human publication approval remain separate controls.

The existing local privacy workflow is preserved. Original customer records and sensitive values are intended to be protected on the customer side before any transformed sample is submitted to dataConfig. Customers identify sensitive fields; Synthetic Replacement substitutes sensitive values with synthetic, non-sensitive equivalents locally; the customer previews and approves the transformed sample; and a mandatory privacy assurance gate evaluates whether the transformed material is safe to submit. If Synthetic Replacement is OFF, the existing schema-only path applies and no row data is submitted. This session does not redesign that established preprocessing workflow.

The privacy gate has three outcomes: **Pass**, **Pass with review flag**, and **Fail**. A failure blocks submission entirely and the material does not reach `donny`. A flagged pass may proceed, but the special indicator requires additional human scrutiny before Library inclusion. A normal pass proceeds through the contribution workflow. Passing the privacy gate is not itself approval to publish.

The contribution workflow remains: customer-side privacy assurance → `donationCenter` → `donny` evaluation/recommendation → Human Verifier Team decision → shared Library. The Human Verifier Team holds final publication authority. Its decision is all-or-nothing for the contribution: approve the entire contribution or reject the entire contribution. Reviewers may contact the customer for clarification when genuinely needed, but this should be uncommon. Customers do not receive routine approval/rejection notifications; their only ordinary interaction is the subtle Synthetic Replacement toggle, with further explanation available in the Privacy Policy.

Approved contributions are ordinarily added to the Library and retained as reusable knowledge. Every Library information item—not only customer-contributed items—must carry proper source attribution. Every published entry must also retain an internal reference to its originating contribution record, supporting traceability and targeted investigation without exposing customer identity or contribution records to ordinary Library consumers. If a privacy or confidentiality concern emerges after publication, affected knowledge may be reviewed and removed. This is an exception safeguard, not the expected lifecycle for the large majority of approved knowledge.

Session 011 also approves an initial set of knowledge eligibility categories and clarifies that eligible means eligible for review, not automatically eligible for extraction or publication. No item reaches the shared Library without the required governance and human approval.

No explicit **FEATURE SPEC** designation occurred in this session. No feature specification is therefore created. This session records approved conceptual governance decisions, not implementation or a finalized privacy algorithm.

## 1. Review basis and precedence

This session follows the repository's reverse-chronological topic-precedence rule: the newest applicable session establishes the current position where it explicitly changes an earlier decision; prior records remain historical context for all unaffected matters.

Relevant records:

- [Session 002 — The Library, Workbench, and Generation Program](./002-the-library-workbench-and-generation-program.md): `donationCenter`, `donny`, human verification, customer contribution, and the foundational Library workflow.
- [Session 003 — Generation, Validation, Privacy, and Platform Direction](./003-generation-validation-privacy-and-platform-direction.md): local Synthetic Replacement, schema-only behavior when OFF, privacy boundary, sample profiling, and retention principles.
- [Session 008 — Configuration Model & Management](./008-configuration-model-and-management.md): prior per-configuration Library contribution preference (P-033), configuration management, and customer control.
- [Session 009 — Library Architecture & Knowledge Acquisition](./009-library-architecture-and-knowledge-acquisition.md): modular Library knowledge, evidence/provenance standards, acquisition governance, and human verification.
- [Session 010 — dave & Intelligence Architecture](./010-dave-and-intelligence-architecture.md): dave's intelligence coordination role and internal provenance principles.
- [Decision Log](../_shared/decision-log.md): concise current approved decisions.
- [Architecting Sessions README](./README.md): chronological archive and session process.

### Relationship to earlier decisions

Session 011 **supersedes the separate per-configuration Library contribution preference established in Session 008 / P-033 only with respect to the permission mechanism**. Synthetic Replacement ON is now the single configuration-level opt-in for sample evaluation and potential Library contribution. P-033's underlying restrictions on raw records, identifiable information, and customer-specific information remain valid and are reinforced here.

Session 011 does not replace the existing local preprocessing workflow from Sessions 002 and 003. It adds a mandatory privacy assurance gate and defines the downstream governance path for contribution candidates. It also reaffirms P-010 and P-041: `donationCenter` receives, `donny` evaluates/recommends, and human verification is required before shared publication. Session 011 specifies that final authority belongs to the Human Verifier Team.

## 2. Knowledge eligibility

### Decision D11-01 — Initial knowledge eligibility categories (Approved)

The following categories are eligible for consideration and review:

| Knowledge category | Initial treatment |
|---|---|
| Generalized business structures | Eligible for review |
| Generalized relationships | Eligible for review |
| Reusable business rules | Eligible for review |
| Statistical distributions and behavioral patterns | Eligible for review after privacy assessment |
| Industry-specific terminology and definitions | Eligible for review |
| Customer-specific configurations | Not shared directly |
| Raw customer records | Ineligible |
| Identifiable customer or employee information | Ineligible |
| Proprietary company information | Ineligible unless demonstrably generalized and authorized |

**Interpretation:** “Eligible for review” does not mean automatically approved for extraction, contribution, or publication. The categories are an initial framework and may be expanded in a later session. Only knowledge that satisfies the applicable privacy, confidentiality, eligibility, provenance, and human-review requirements may enter the shared Library.

**Rationale:** The Library should benefit from reusable patterns and generalized business knowledge without becoming a repository of customer data, private configurations, or proprietary company information.

## 3. Contribution permission and established local preprocessing

### Decision D11-02 — Synthetic Replacement is the single configuration-level contribution opt-in (Approved; supersedes the conflicting portion of P-033)

When Synthetic Replacement is ON for a configuration, that setting also establishes permission for the transformed sample to be evaluated for potential contribution of eligible generalized knowledge to the shared Library. There is no separate per-configuration Library contribution toggle for the same purpose.

The permission means:
- The transformed sample may be evaluated for useful, generalized knowledge.
- Eligible derived knowledge may enter the contribution workflow.
- It does **not** authorize automatic publication or bypass privacy assessment, eligibility rules, `donny` evaluation, or Human Verifier Team approval.

When Synthetic Replacement is OFF:
- The existing schema-only path applies.
- Only schema and approved column names are submitted.
- No row data is submitted for profiling or contribution.

Turning the setting OFF prevents future contribution activity for that configuration. It does not automatically retract generalized knowledge already approved and incorporated into the shared Library. Post-publication removal is governed by Section 9 when a privacy or confidentiality concern arises.

**Rationale:** A single clear configuration-level permission avoids duplicative toggles for substantially the same purpose. Separate downstream safety and publication gates remain necessary because opt-in is not equivalent to blanket publication consent.

### 3.1 Existing local preprocessing boundary — preserved, not redesigned

The following workflow was established in earlier sessions and was explicitly reaffirmed in Session 011. It is not a new technical proposal:

1. Original customer records and sensitive values are intended to remain outside dataConfig.
2. The customer identifies sensitive columns or fields that require protection.
3. Synthetic Replacement substitutes sensitive values locally with synthetic, non-sensitive equivalents before submission.
4. The customer previews and approves the transformed sample.
5. Only the approved transformed sample may be submitted for profiling and potential knowledge contribution.
6. If Synthetic Replacement is OFF, only schema and approved column names are submitted; no row data is sent.

The transformed sample is not intended to become retained historical customer data. The derived statistical profile may be retained subject to customer approval and the applicable privacy/eligibility review. This session does not define a new retention policy for other operational metadata.

**Important boundary:** The intended local replacement workflow must not be represented as a mathematical guarantee of anonymity. Combinations of otherwise non-sensitive attributes may still create personal re-identification or business-confidentiality risk. The new privacy assurance gate exists to assess the transformed output before submission.

## 4. Mandatory privacy assurance gate

### Decision D11-03 — Privacy assurance is mandatory and fail-closed (Approved)

A privacy assurance gate must run on the customer side after Synthetic Replacement and before transformed sample data is submitted to dataConfig.

- A passing result permits submission into the contribution workflow.
- A failed result blocks submission.
- An inconclusive result is not treated as a pass; it must be resolved or remain blocked.
- Synthetic Replacement ON does not bypass the privacy gate.

The gate must consider both personal privacy and business confidentiality.

### Decision D11-04 — Personal privacy and business confidentiality are independent mandatory dimensions (Approved)

Both dimensions must be assessed. A material concern in either dimension can prevent an unqualified pass.

| Dimension | Protection objective |
|---|---|
| Personal privacy | Prevent transformed information from identifying individuals through direct identifiers or combinations of indirect attributes. |
| Business confidentiality | Prevent transformed information from exposing customer identity, proprietary operations, pricing, customer relationships, competitive information, or other confidential business details. |

### 4.1 Privacy gate outcomes

### Decision D11-05 — Three privacy outcomes (Approved)

| Outcome | Meaning | Submission behavior |
|---|---|---|
| **Pass** | No material concern requiring special review is identified by the gate. | May be submitted to `donationCenter` and proceed to `donny`. |
| **Pass with review flag** | A potential concern is identified but the gate permits submission for additional human scrutiny. | May be submitted with a special review indicator; it cannot enter the Library until the Human Verifier Team decides. |
| **Fail** | The gate cannot establish that the material is safe to submit, or a material concern remains unresolved. | Submission is blocked. The material does not reach `donationCenter` or `donny`. |

A flagged pass is not a failed assessment. It is a controlled route to additional human scrutiny. The special indicator is temporary and exists to ensure the contribution receives the required review.

A failed item never reaches `donny`; agent evaluation cannot override a failed customer-side privacy gate.

### 4.2 Risk areas identified for assessment

The discussion identified examples of risk that a privacy assessment should be able to consider. These are conceptual risk categories, not finalized algorithms or thresholds:

- Direct identifiers such as names, emails, phone numbers, and account identifiers.
- Indirect identifiers and combinations of attributes that could identify an individual.
- Rare patterns, unusual records, small groups, or combinations that stand out.
- Business identifiers and fingerprints, including unique pricing structures, operating patterns, customer relationships, and commercially revealing details.

The assessment should consider combined information, not merely whether each column appears safe in isolation.

**Unresolved:** Exact risk scoring, thresholds, statistical tests, detection algorithms, and the treatment of specific edge cases remain for later technical/privacy design. The session does not claim that an algorithm can guarantee anonymity.

## 5. Contribution workflow and responsibilities

### Decision D11-06 — Contribution governance sequence (Approved)

The approved conceptual sequence is:

1. Customer-side Synthetic Replacement and privacy assurance.
2. Submission to `donationCenter` if the privacy gate returns Pass or Pass with review flag.
3. `donny` evaluates the contribution and makes an assessment/recommendation.
4. The Human Verifier Team reviews the contribution and makes the final publication decision.
5. If approved, the contribution is added to the shared Library with source attribution and internal origin traceability.
6. If rejected, the contribution is permanently discarded.

The responsibilities remain distinct:
- **Customer:** controls the configuration-level Synthetic Replacement setting, identifies sensitive fields, previews and approves transformed sample submission.
- **Privacy gate:** determines whether submission is allowed and whether extra review is required.
- **`donationCenter`:** receives eligible submissions.
- **`donny`:** evaluates and recommends; it does not hold final publication authority and cannot receive failed submissions.
- **Human Verifier Team:** owns final all-or-nothing publication approval.

## 6. Human review and decision rules

### Decision D11-07 — Human Verifier Team has final publication authority (Approved)

Final Library publication authority belongs to the designated Human Verifier Team, not to an individual reviewer acting alone and not to `donny`.

The internal structure of the team, reviewer assignment, quorum, escalation, and approval mechanics remain unresolved.

### Decision D11-08 — Human review is all-or-nothing at the contribution level (Approved)

The Human Verifier Team makes one decision for the entire contribution:
- **Approve:** the entire contribution is accepted for Library inclusion.
- **Reject:** the entire contribution is rejected.
- Partial approval, selective extraction, and editing during the approval decision are not permitted.

This is a governance boundary, not a statement that the contribution cannot be transformed or abstracted upstream before it reaches human review.

### Decision D11-09 — Reviewers may contact the customer when necessary (Approved)

The Human Verifier Team may reach out to the customer for clarification or additional evidence when required. This should be uncommon; most contributions should be reviewable using the submitted material and available supporting information.

Customer contact is an exception to the normal background process, not a routine step or a required approval ceremony.

### Decision D11-10 — Rejected contributions are permanently discarded (Approved)

A rejected contribution is permanently discarded and is not retained as a reusable candidate for later reconsideration. This rule applies to the rejected knowledge contribution itself. A minimal operational audit record may still be retained where needed to document that a review occurred, subject to a separately defined audit/retention policy; the audit record must not preserve the rejected contribution's substantive content.

## 7. Customer-facing interaction and transparency

### Decision D11-11 — No routine contribution-status notifications (Approved)

Customers do not need to be notified when a contribution is approved or rejected. The contribution process should remain a quiet, background process from the customer's perspective.

The only ordinary customer-facing interaction for this contribution permission is the subtle Synthetic Replacement toggle. Customers may read more about the process in the Privacy Policy.

The Human Verifier Team may still contact a customer when genuinely necessary for clarification under D11-09. This is the only stated exception to the no-routine-notification approach.

**Rationale:** The customer experience should not become burdened with contribution-review statuses or routine administrative notifications.

## 8. Temporary review indicator

### Decision D11-12 — Review indicator is temporary and cleared after the decision (Approved)

A Pass with review flag contribution carries a special indicator to ensure the Human Verifier Team performs additional scrutiny before Library inclusion.

- The indicator is present while the contribution is awaiting the required human decision.
- If approved, the indicator is cleared before the knowledge enters the Library.
- If rejected, the contribution is permanently discarded.
- The indicator is not a permanent label on approved Library knowledge.

The review decision may be represented in a minimal audit record, but the user explicitly rejected permanently attaching the special indicator to the Library knowledge itself.

## 9. Library publication, attribution, and post-publication removal

### Decision D11-13 — Approved contributions normally enter and remain in the Library (Approved)

Once the Human Verifier Team approves a contribution, the approved knowledge is added to the shared Library as reusable knowledge. The expected normal lifecycle is retention and reuse; removal is an exception safeguard for concerns that arise later.

The user characterized privacy-triggered removal as an exceptional case, while emphasizing that the ordinary outcome for the overwhelming majority of approved knowledge is Library inclusion and continued retention. No numerical reliability or risk percentage is established by this statement.

### Decision D11-14 — Every Library information item must have proper source attribution (Approved)

All pieces of Library information must be properly source-labeled, regardless of acquisition channel or origin. This is a universal Library-wide requirement, not a special rule applying only to customer donations.

For customer-derived knowledge, attribution must be sufficient to support internal provenance and traceability while respecting privacy and confidentiality boundaries. This session does not define the exact public-facing or internal source-label schema; Session 009's existing provenance standard remains the baseline.

### Decision D11-15 — Published Library entries retain an internal origin reference (Approved)

Every Library entry must retain an internal link/reference to its originating contribution record. This supports:
- Identifying the origin of a knowledge item if a concern arises.
- Reviewing the contribution's approval history.
- Targeted investigation and removal where appropriate.
- Accountability without exposing customer identity or private contribution records to ordinary Library consumers.

The reference is an internal traceability relationship. It does not authorize public display of customer identity or raw contribution data.

### Decision D11-16 — Remove published knowledge if a privacy or confidentiality concern emerges (Approved)

If a privacy or confidentiality concern arises after publication, the affected Library knowledge may be reviewed and removed. Origin references support locating affected entries and assessing the scope of the issue.

This is an exception safeguard. It does not change the expected normal state that approved knowledge is retained and used. Detailed incident response, removal authority, downstream cache/index invalidation, dependent-knowledge handling, and customer communication remain unresolved.

## 10. Alternatives considered and rationale

| Topic | Alternative | Session outcome and rationale |
|---|---|---|
| Contribution permission | Separate Synthetic Replacement and Library contribution toggles | Rejected. One Synthetic Replacement toggle is the single configuration-level opt-in; downstream privacy and human gates remain separate. |
| Privacy risk | Treat any potential concern as an automatic failure | Not adopted. A concern that can proceed safely with additional scrutiny may receive Pass with review flag. Unresolved/material risk remains Fail. |
| Human approval | Allow `donny` to publish or let one reviewer decide alone | Rejected. Human Verifier Team has final publication authority. |
| Review granularity | Permit reviewers to accept selected portions | Rejected. Contribution decision is all-or-nothing. |
| Rejected material | Retain rejected contributions for possible future reuse | Rejected. Rejected contribution content is permanently discarded. |
| Customer communication | Notify customers of approval/rejection | Rejected. No routine status notifications; only the subtle toggle and Privacy Policy explanation. |
| Review indicator | Permanently label knowledge that once required extra review | Rejected. Indicator is temporary and cleared after approval. |
| Library retention | Treat post-publication removal as a routine lifecycle step | Rejected. Approved knowledge normally remains; removal is for later privacy/confidentiality concerns. |

## 11. New and changed requirements, principles, and constraints

The following requirements are approved conceptual direction:

1. Synthetic Replacement ON is the sole configuration-level opt-in for sample evaluation and potential Library contribution.
2. Synthetic Replacement OFF preserves schema-only submission with no row data.
3. The existing local sensitive-value replacement and customer-preview workflow remains upstream of dataConfig submission.
4. A mandatory customer-side privacy assurance gate runs before transformed sample submission.
5. Personal privacy and business confidentiality are both mandatory assessment dimensions.
6. The gate returns Pass, Pass with review flag, or Fail.
7. Fail blocks submission and failed material never reaches `donny`.
8. Pass with review flag permits submission only with a special indicator and additional human scrutiny before publication.
9. `donny` evaluates and recommends; the Human Verifier Team makes the final publication decision.
10. Human approval is all-or-nothing at the contribution level.
11. Rejected contribution content is permanently discarded.
12. Reviewers may contact customers for clarification when necessary, but this should be uncommon.
13. Customers receive no routine contribution status notifications.
14. The subtle Synthetic Replacement toggle is the only ordinary customer-facing interaction; the Privacy Policy explains the process.
15. The review indicator is temporary and cleared after approval.
16. Approved contributions normally enter and remain in the shared Library.
17. Every Library information item must carry proper source attribution.
18. Every published entry must retain an internal reference to its originating contribution record.
19. Published knowledge may be removed if a privacy or confidentiality concern later emerges.

## 12. Open questions, risks, and assumptions

### Open questions

- What exact algorithms, tests, and thresholds determine Pass, Pass with review flag, or Fail?
- How are personal re-identification and business-fingerprinting risks assessed across combinations of fields?
- What evidence and metadata accompany a contribution through `donationCenter` and `donny`?
- What is the Human Verifier Team's internal organization, reviewer assignment model, quorum, and escalation process?
- What is the minimal audit record retained after a rejection, and for how long?
- What is the exact source-attribution schema for all Library entries, including privacy-preserving attribution for customer-derived knowledge?
- What is the data model and access policy for the internal origin reference?
- Who can authorize post-publication removal, and what are the procedures for downstream indexes, caches, derived knowledge, and dependencies?
- What does the Privacy Policy need to disclose, and how should the subtle toggle communicate its meaning without creating a second permission control?

### Risks and constraints

- Synthetic replacement does not, by itself, prove that a transformed dataset is anonymous. Attribute combinations, rare records, and business fingerprints can remain revealing.
- The privacy gate must be fail-closed for material unresolved risk. The review-flag outcome must not become a workaround for a genuine failure.
- The Human Verifier Team must receive sufficient evidence to make a meaningful decision without unnecessary access to customer-identifying information.
- Permanent discard of rejected content must be distinguished from retaining minimal operational audit metadata.
- Internal origin references must enable traceability without exposing private customer details to ordinary Library consumers.
- Post-publication removal may require downstream dependency handling; this is not yet designed.
- The local privacy boundary is an architectural intent whose technical enforcement and verification remain unimplemented.

### Assumptions

- Existing Synthetic Replacement behavior and customer approval remain as established in Sessions 002 and 003.
- Existing Library provenance requirements from Session 009 apply to all knowledge items and are extended by the explicit universal source-labeling decision.
- The contribution workflow continues to use `donationCenter` and `donny`; Session 011 does not rename or replace them.

## 13. Dependencies and lifecycle implications

- **Architecting:** This session establishes governance decisions for the Library and privacy boundary. It does not define implementation architecture.
- **Product:** The Synthetic Replacement toggle and Privacy Policy must accurately communicate the single opt-in and contribution purpose without adding a second contribution toggle or routine status UI.
- **Research:** Privacy and confidentiality risk categories, applicable legal obligations, and customer expectations may need validation.
- **Design:** The subtle toggle and its explanatory affordance should be designed consistently with the no-notification principle.
- **Development Planning:** Later work must define the privacy gate, contribution metadata, Human Verifier workflow, audit handling, source attribution, and origin-reference model.
- **Development:** No implementation is authorized or documented by this session.
- **Quality:** Future verification must test all three gate outcomes, prove failed material cannot reach `donny`, verify flagged review handling, and validate publication/removal traceability.
- **Delivery and Growth:** Privacy Policy language, customer disclosures, operational review capacity, and incident handling must be ready before customer contribution is enabled.

## 14. Next steps and recommended next session

Recommended follow-up work, in the appropriate lifecycle stages:

1. Preserve the approved decisions in the shared decision log and archive.
2. During later privacy/security design, define risk-assessment criteria and how the client-side gate establishes Pass, Pass with review flag, or Fail.
3. During development planning, define contribution record, review state, source attribution, internal origin reference, audit metadata, and removal propagation.
4. During product/design work, ensure the toggle and Privacy Policy accurately explain the opt-in without introducing routine notifications or a second permission toggle.
5. During quality planning, define testable acceptance criteria for gate isolation, flagged review, all-or-nothing approval, rejection discard, source labeling, and post-publication removal.

**Recommended next architecting session:** Session 012 — Generation Engine Architecture, following the existing roadmap in the Architecting Sessions README. Privacy gate implementation details should be carried into the appropriate later privacy/security and development-planning work rather than reopening the established governance decisions.

## 15. What future sessions need to know

- Synthetic Replacement ON is the one configuration-level opt-in for both local sample evaluation and potential Library contribution. Do not add a second per-configuration Library contribution toggle.
- Synthetic Replacement OFF means schema-only submission; no row data.
- Original sensitive values are replaced locally before transformed sample submission. Preserve the existing workflow; do not redesign it without an explicit reason.
- The customer-side privacy gate is mandatory and evaluates both personal privacy and business confidentiality.
- The three outcomes are Pass, Pass with review flag, and Fail. Fail blocks submission entirely and never reaches `donny`.
- A flagged pass may proceed, but it must receive additional human scrutiny before Library publication. The indicator is temporary and cleared after approval.
- `donationCenter` receives; `donny` evaluates/recommends; the Human Verifier Team makes the final all-or-nothing decision.
- Rejected contribution content is permanently discarded. Do not retain it as a reusable candidate.
- Reviewers may contact the customer if needed, but this should be uncommon. Customers receive no routine approval/rejection notifications.
- The only ordinary customer-facing interaction is the subtle Synthetic Replacement toggle; the Privacy Policy explains the process.
- Approved contributions normally enter and remain in the Library. Remove published knowledge if a privacy or confidentiality concern emerges.
- Every Library information item, regardless of origin, must be properly source-labeled.
- Every Library entry must retain an internal reference to its originating contribution record. Do not expose private customer identity or contribution records through ordinary Library use.
- Session 008 P-033 is superseded only as to the separate contribution-permission toggle; its raw-data and customer-information exclusions remain valid.
- No explicit FEATURE SPEC was designated in Session 011.
- Privacy algorithms, thresholds, audit retention, reviewer-team operations, attribution schema, origin-reference schema, and post-publication removal mechanics remain open. Do not invent them.

## 16. Repository references

- [Session 002 — The Library, Workbench, and Generation Program](./002-the-library-workbench-and-generation-program.md)
- [Session 003 — Generation, Validation, Privacy, and Platform Direction](./003-generation-validation-privacy-and-platform-direction.md)
- [Session 008 — Configuration Model & Management](./008-configuration-model-and-management.md)
- [Session 009 — Library Architecture & Knowledge Acquisition](./009-library-architecture-and-knowledge-acquisition.md)
- [Session 010 — dave & Intelligence Architecture](./010-dave-and-intelligence-architecture.md)
- [Decision Log](../_shared/decision-log.md)
- [Architecting Sessions README](./README.md)
- [Architecting Sessions Context](./CONTEXT.md)
- [Command Center repository map](../command_center/data/project.json)

---
