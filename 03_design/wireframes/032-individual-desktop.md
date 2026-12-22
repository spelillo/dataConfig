# Session 032 · Individual desktop wireframes

**Stage 03 · Wireframes · December 21–22, 2026 · Closed under 03-R2**
CoS closeout · COO design lead · Reviewed repository baseline `537e844` on main, following [Session 031](031-desktop-wireframes.md).

**Outcome.** The CEO liked the desktop flow through WF-037. The final invitation and demo sign-in adjustments passed local checks. No separate CEO review of those adjustments is recorded. The individual design pass covers the 38 journeys with individual scope in the [41-flow inventory](../user-flows/inventory.md). This is a coverage decision for continuing Design. Specialist acceptance, user validation and Stage 04 readiness remain open.

## Objective and decisions

After WF-030, a customer needed to recover the same accepted file, change a rule without losing a prior version, and decide what to share. Finish that journey from first access through closure, then apply it to organizations. The [Product requirements](../../01_product/requirements.md) and [Session 030 reconciliation](../user-flows/030-reconciliation.md) govern behavior. [Research 028](../../02_research/customer-discovery/028-validation.md) proposed a paired repeat task. [Research 029](../../02_research/sessions/029-organization-purchasing.md) identified uncertainty around billing predictability. The repeat task informed the example. No buyer observations, prices or validated commercial claims resulted.

- **Approved or directed.** [P-280–285](../../_shared/decision-log.md#session-032--individual-and-organization-design-sequence) cover Draft and Resume in the existing dashboard, individual work before organization screens, one eventual shared prototype, linked Site names, current Site context and the invitation and login walkthrough. Three groups with supporting states kept the 38 individual journeys reviewable without creating a page per exception. No explicit FEATURE SPEC was issued.
- **Design choices.** Inline retrieval feedback preserves the result context. The first successful save distinguishes a returning customer from an empty account. Separate deletion reviews make the consequences visible. Site titles replace a redundant action column. A named sidebar and role header reduce workspace mistakes. Desktop only. Sample identities, credentials, balances, industry suggestions and outcomes are illustrative.
- **Deferred.** Earlier pages link to later examples but keep separate fixture state. A single navigation and state model waits until both account paths exist. No design system, combined prototype, production implementation or new Research was commissioned at closeout.

## Artifact and downstream handoff

The [screen index](CONTEXT.md) links HTML and the reports below link captures and tests. Commit IDs identify original deliveries. The reviewed baseline above includes later integration edits to [WF-005](WF-005.html), [WF-030](WF-030.html) and subsequent pages. COO owns experience follow-up. CTO and CISO checks below remain pending.

| Evidence and version | Behavior to preserve | Dependencies and checks before planning acceptance |
|---|---|---|
| [WF-031](WF-031.md) `a9140b9`, [WF-032](WF-032.md) `26bdb5e`, [WF-033](WF-033.md) `46a6425`, [WF-034](WF-034.md) `6f14150` | Return from delivery to personal work. Locate GEN-1048 and DS-1048 through Details or History. Preview only on request. Retry or renew the ZIP without a new event or credit. | [P-200–208 and P-223–231](../user-flows/030-personal-dashboard.md). Verify integrity, entitlement, stale responses, keyboard focus and announcements. WF-031 had an initial browser limitation and has no separate PNG. Later integrated retrieval tests and the closeout render succeeded. |
| [Coverage audit](032-individual-wireframe-plan.md) `1091ac8`, [WF-035](WF-035.md) `db45e72` | 22 journeys. Three creation paths, five editor steps, preview, separate version and run approval, interruption, repair and packaging. Check $99.99, $100 and $100.01. Retain v1 after v2. | [Workbench](../user-flows/030-workbench.md) and [Generation](../user-flows/030-generation.md). Validate schema privacy, version immutability, concurrent saves, approval boundaries, cancellation and no partial delivery. |
| [WF-036](WF-036.md) `374f1f4`, revised `97716ab` and `537e844` | Eight journeys. Multiple runs, history-only versus dataset deletion, independent copies and replication. Owner and Edit invite. Read cannot. Only Owner manages pending links. Recheck a 21-day single-use invitation. | [Sites](../user-flows/030-personal-dashboard.md) and [deletion](../user-flows/030-lifecycle.md). Verify isolation, attribution, identity binding, access loss, fresh review after active runs, uncertain outcomes and purge. A copied example link sends no email. |
| [WF-037](WF-037.md) `97716ab`, revised `537e844` | Eight journeys. Registration, optional onboarding, saved-step return, profile, notification preferences, credits, storage, Help, closure and inactivity. [Demo sign-in](WF-037.md#demo-sign-in) uses a fixed local account. | [Support and preferences](../user-flows/030-dataset-management.md) and [lifecycle](../user-flows/030-lifecycle.md). Test identity and session revocation, consent, restricted reports, 20% and sub-1% warnings, zero, 80/90/100% storage, typed closure and days 60/83/90. |

**Validation boundary.** Recorded Chromium checks covered 68 Workbench, 100 dataset/Site and 94 account examples at the widths documented in each report. CoS reopened all seven entry pages at 1440 × 900 during closeout with no page errors or horizontal overflow. WF-031 scrolls vertically. The last test covered member addition, role visibility, password rejection, invitation return and ordinary sign-in. Browser checks do not establish assistive-technology conformance, realistic retrieval, account security or independent runtime QA. No live accounts, files or support cases were processed.

## Assignment Evidence

Requested configurations are recorded separately from observed runtime. All named model requests were OpenAI. Exact runtime versions and reasoning effort were unavailable.

| Role and assignment | Requested model, tier and effort | Observed | Launch and rationale | Evidence | Review and disposition |
|---|---|---|---|---|---|
| CoS coordination, integration, P-285 and 03-R2 | Existing session, no override | Unknown | Direct, no closeout agents | [Walkthrough](WF-036.md#invite-a-site-member) and checks above | Verified COO reports and final local interactions. No self-certification of specialist QA. |
| COO delivery, dashboard, details, history and audit | GPT-6.2 Sol, Advanced, medium | Unknown | Direct executive work, zero workers for bounded desk review and screens | WF-031–034 and audit above | COO reviewed continuity, CoS integrated, CEO advanced through each. |
| COO and editor/run workers | Sol, Advanced, medium lead. GPT-6 Luna, Standard, medium then Sol, Advanced, medium | Unknown | Two initial assignments plus two replacements. Incomplete interactive coverage required escalation. | [WF-035 review](WF-035.md#integration-review) | COO resumed after usage interruption and corrected the run flow. CoS retested. |
| COO and dataset/Site workers | Sol, Advanced, medium | Unknown | Two workers for separate modules. COO owned copy and replication. | [WF-036 review](WF-036.md#assignment-and-review) | COO reviewed, CoS corrected preview fidelity, entitlement and recovery. CEO requested navigation refinements. |
| COO and Help worker | Sol, Advanced, medium lead and low worker | Unknown | One bounded worker to reuse the shell economically | [WF-037 review](WF-037.md#fixture-and-review) | COO reviewed. CoS fixed form submission and topic guidance and retested. |

One executive role and seven worker assignments including replacements, at most two concurrent workers. No reported CoS launch fallback or outstanding live assignment. No conflicting recommendations remain. Five-hour and weekly readings at start and end, threshold readings, estimates and measured assignment usage were unavailable. The subscription interruption during WF-035 was resolved on resumption. No additional spend reported.

## Next Session Handoff

**Session 033 · 03-R1 · Organization desktop wireframes.** CoS should refresh branch, capacity and decisions, then brief COO to inventory organization differences and propose WF-038. Begin with UF-03/04, invited versus unaffiliated entry, verified discovery, pending join, restricted home and immediate creation. Map mixed journeys and UF-31 transfer, removal and Site succession before consolidating. Use [P-247–255](../user-flows/030-dataset-management.md), [P-271–272](../user-flows/030-lifecycle.md), [the audit](032-individual-wireframe-plan.md) and [roadmap](../roadmap.md). Keep individual Site links distinct from organization invitations. Do not reintroduce routine organization preapproval.

- COO should review the final invitation changes with the CEO as needed and carry forward keyboard, empty, failure and revoked-access states. Notification entry placement remains open under P-277.
- CTO should assess retrieval, preview formats, generation lifecycle and capacity checks. CISO should independently review identity, workspace separation, accessibility, incident privacy and retention exceptions. CFO should reconcile billing visibility, metering and limits before commercial decisions. Succession ties and unavailable owners still need resolution. Escalate consequential policy choices to the CEO.
- [Prompt Log](../../02_research/prompt-log.md) R02-001–004 v1 remain Completed for desk scope. No executable prompt changes, readiness transitions, eligible checkpoint or authorized batch. Continue Design only. No organization screens, prototype or implementation batch started during closeout.
