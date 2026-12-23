# Design roadmap · Session 030

**Start with one repeatable job.** A tester needs linked records for a release, then needs a second dataset after a discount rule changes. The first design test is whether the tester can tell what was saved, what they approved, and which file belongs to each run. A successful first download alone misses the reason to keep a configuration.

[Flow inventory](user-flows/inventory.md) · [First delivery and repeat](user-flows/first-delivery.md) · [Part A](user-flows/030-design-initialization.md) · [Part B](user-flows/030-personal-dashboard.md) · [Part C closeout and handoff](user-flows/030-dataset-management.md#next-session-handoff)

This is a proposed order of Design work. [Product scope](../01_product/requirements.md) and the [release roadmap](../01_product/roadmap.md) govern what ships. [Research 029](../02_research/sessions/029-organization-purchasing.md#next-session-handoff) supports starting now, while buyer authority, switching effort, support costs and performance remain unmeasured. The COO owns the experience across all four areas. CoS coordinates review and records decisions.

## Current sequence · Session 032

[P-281](../_shared/decision-log.md#session-032--individual-and-organization-design-sequence) sets the order for the remaining desktop work.

1. [Individual desktop pass complete](wireframes/032-individual-desktop.md), including individually owned Sites. The [approved coverage checklist](wireframes/032-individual-wireframe-plan.md) groups the final individual work under WF-035–037.
2. [Session 033](wireframes/032-individual-desktop.md#next-session-handoff) starts organization wireframes. Reuse shared patterns and review organization-specific access, ownership, billing and membership changes separately.
3. Build one [static prototype](prototypes/CONTEXT.md) with both account paths. Use linked controls and fictional data. Existing links between wireframes are for review. Prototype consolidation waits for both sets.

Keep the [design system](design-systems/design_system.md) current alongside the wireframes. The order below describes dependencies and later validation.

## Deliverables in dependency order

| Order and area | Input → deliverable | Evidence needed to move on |
|---|---|---|
| 1 · [User flows](user-flows/CONTEXT.md) | Product and Research → inventory and first walkthrough in 030. Next draw the decision paths for first use, return, interrupted work and repeat. | Trace one version, request, event and file through success and failure. Identify the actor and recovery at each stop. Review approval and interruption with CTO. |
| 2 · User flows | Extend those paths with template and import, profiling, role changes, retention and deletion. Produce a permissions table and state transitions for private and shared resources. | Exercise one allowed and one denied action per role. Show who retains access after removal, deletion and succession. CISO checks consent, revocation and unresolved authority. |
| 3 · [Wireframes](wireframes/CONTEXT.md) | Reviewed flows → annotated page map and low-fidelity screens. First draw the route below, then settings, import, Sites, ownership changes and destructive dialogs. | Every in-scope flow ID maps to a screen or non-screen response, including entry, return, back, blocked and recovery states. Verify the active account, Site, version and next action are apparent. |
| 4 · [Design systems](design-systems/CONTEXT.md) | Start basic type, spacing, color and focus rules with the first wireframes. Extract recurring controls after their states are known. Document tokens, layouts, component behavior, content and accessibility examples. | Demonstrate the same stepper, field help, tables, status, warnings, confirmation and progress patterns in two contexts. Resolve responsive and keyboard failures before high fidelity. |
| 5 · [Prototypes](prototypes/CONTEXT.md) | Link reviewed screens into a low-fidelity first and repeat exercise. Add failure branches, then a separate privacy and collaboration exercise. Apply reviewed patterns to the revised prototype. | Independent reviewer walks both without coaching, records wrong turns and barriers by flow ID, then retests fixes. Demonstrate release gates with simulated data only. |
| 6 · Review and handoff | Reconcile revised flows, wireframes, component states and prototype evidence → design index for Stage 04. | COO reviews a requirement → flow → screen → pattern → test crosswalk. CTO checks feasibility, CISO checks boundaries and CoS verifies evidence. Record unresolved decisions and hold affected paths out of implementation planning until resolved. |

Work in small passes. Once the first path has been reviewed, its wireframes can start while the remaining flows are mapped. A role-sensitive screen waits for its access rules. A later test failure goes back to the earliest affected flow or pattern and all dependent examples.

## Flow coverage by design area

| Flow group | Wireframes and reusable patterns | Prototype checkpoint |
|---|---|---|
| [01–06 · Access](user-flows/inventory.md#1-access-onboarding-and-return) | Account choice, sign-in, business context, dashboard, restricted home and request status | Register independently, resume a draft, reach an unaffiliated account without granting work access. |
| [07–19 · Configuration](user-flows/inventory.md#2-workbench-configuration) | Configuration list, stepper, mapping table, privacy review, AI suggestions, preview and review summary | Complete each entry path. Block unsafe transfer, correct a missing key and distinguish Ready from approval to run. |
| [20–26 · Generation](user-flows/inventory.md#3-run-validate-and-deliver) | Request summary, progress, clarification, results and history | Complete A and B, cancel, recover, then download again without a new event. |
| [27–32 · Collaboration](user-flows/inventory.md#4-collaboration-organization-and-permissions) | Site selector, permissions, invitation, snapshot, ownership and departure | Distinguish Copy from Replicate. Test removal, two different successors and an invalid old link. |
| [33–41 · Lifecycle](user-flows/inventory.md#5-data-lifecycle-allowance-and-support) | Versions, confirmations, usage, inactivity email, consent and contextual help | Restore an archive, predict each deletion scope, handle a limit and find support without exposing sensitive inputs. |

## Current user flow coverage

**P-273 · CEO accepted all 41 main paths for continued Design.** The [3.19 C review](user-flows/030-reconciliation.md) maps each journey to its screen, interaction pattern and proposed test. Prior counts below record progress at each decision point. Exception handling and prototype validation remain open.

### Historical estimate after P-240

**Planning estimate for Session 030 Part C.** All 41 [inventory](user-flows/inventory.md) entries have an outline. Count a main path once where [Part A](user-flows/030-design-initialization.md), [Part B](user-flows/030-personal-dashboard.md) or [Part C](user-flows/030-dataset-management.md) records detailed Design decisions for the central customer action. Product policy and a proposed walkthrough alone do not qualify. This measures breadth, not hours, acceptance or prototype readiness.

| Group | Main path covered (UF IDs) | Still need detailed work (UF IDs) | Remaining |
|---|---|---|---:|
| Access | 01, 02, 05 | 03, 04, 06 | 3 of 6 |
| Configuration | — | 07–19 | 13 of 13 |
| Generation | — | 20–26 | 7 of 7 |
| Collaboration | 27–30, 32 | 31 | 1 of 6 |
| Lifecycle and support | 35 | 33, 34, 36–41 | 8 of 9 |
| **Total** | **9** | **Includes partially designed paths** | **32 of 41** |

The approved dashboard covers individual resume. The Site roles cover resource access, with configuration deletion tracked separately under UF-34. These paths still need exception checks. UF-25 has repeat download but needs the full history journey. UF-38 has Usage but needs limit handling. At P-240, UF-41 had approved Help and intake with follow-up and reporting still outstanding.

Near term, finish support, profile controls and notifications from the [Part A sequence](user-flows/030-design-initialization.md#next-session-handoff). Across the full inventory, the largest block is Workbench through repeat delivery (20 IDs). Use the [worked journey](user-flows/first-delivery.md) to review those paths together. Reconcile permissions, interruption, denial and recovery before handoff. These counts exclude wireframes, design systems and prototypes.

### Update after P-246 and delegated items 3–4

UF-41 now includes [feedback and restricted reporting](user-flows/030-dataset-management.md#3104--feedback-and-security-or-privacy-reporting). UF-06 now includes [profile and session controls](user-flows/030-dataset-management.md#311--profile-and-account-controls). This brings main-path coverage to **11 of 41**, with **30 remaining** including partially designed paths. Notifications span existing flows. P-248 later settled immediate creation. UF-04 still awaits confirmation of the form and initial Owner role, so this count is unchanged. Credential recovery and exception testing remain outstanding.

### Update after P-255

UF-31 now covers departure, transfer and Site succession. This brings main-path coverage to 12 of 41 with 29 remaining. Keep UF-03 and UF-04 partial pending registration, discovery and creation form details. At this point Workbench was still proposed.

### Update after P-259

[Items 6–7](user-flows/030-workbench.md) add UF-07–19 and UF-33, bringing approved or delegated main paths to **26 of 41**. The 15 remaining include UF-03–04, UF-20–26, UF-34 and UF-36–40. [Items 8–9](user-flows/030-generation.md) address the seven generation paths. This count measures design coverage only.

### Updates from P-263 through P-272

UF-20–26 bring coverage to 33 of 41. P-265 adds UF-34 and UF-36 for 35 of 41. P-267 adds UF-37 for 36 of 41. P-268 adds UF-38 for 37 of 41. P-269 adds UF-39 for 38 of 41. P-270 adds UF-40 for 39 of 41. P-271–272 complete UF-03 and UF-04. All 41 main paths have approved or delegated direction. Main-path approval is separate from prototype validation.

## Part C review order

CEO direction after P-243. These numbers identify work items in the remaining sequence, independent of the UF inventory IDs.

| Order | Work | Review |
|---|---|---|
| 1–2 | Customer feedback and security or privacy reporting | Approved in [3.10.4](user-flows/030-dataset-management.md#3104--feedback-and-security-or-privacy-reporting), separate destinations |
| 3–4 | Profile and account controls, notifications and preferences | [3.11–3.12](user-flows/030-dataset-management.md#311--profile-and-account-controls) decided by CoS under delegation. Recorded at 03-R2 under P-274–275. |
| 5 | Organization registration and membership | [3.13](user-flows/030-dataset-management.md#313--organization-registration-and-membership) approved under P-247–255 and P-271–272. |
| 6–7 | Workbench and configuration management plus the five configuration steps | [A–D approved](user-flows/030-workbench.md) under P-256–259 |
| 8–9 | Generation, validation and interruption plus results, Generation History and repeat generation | [Approved under P-260–263](user-flows/030-generation.md). |
| 10–11 | Remaining deletion, retention and account lifecycle workflows plus cross-flow reconciliation | [Combined report](user-flows/030-lifecycle.md) approved through P-273. See [3.19 C checks and open questions](user-flows/030-reconciliation.md). |

## Screen sequence and test coverage

**Core route** — Account choice → registration and business context → dashboard → Configurations → five-step workspace ↔ Review & Generate → Generation Progress → Completion & Results. Generation History opens from secondary navigation across configurations. Returning customers can resume a Draft from the dashboard or find an accepted output without generating again.

**First wireframe comparison.** Compare a line-item edit in the review summary with returning to the relevant step and back. Prefer the latter for linked rules so customers see affected fields. Test whether they can find their way back without losing run settings. Keep AI-proposed edits reviewable and label dave as AI. Do not make chat a prerequisite.

| Test participant | Task variant on the same route | Observable success |
|---|---|---|
| Software tester | Change a discount threshold and run again. | Finds both results, explains the changed rule and distinguishes retry from a new event. |
| ML practitioner | Choose multiple intended uses, inspect distribution and revise a scenario. | Can explain why the preview cannot establish full-dataset acceptance. |
| Product demonstrator | Start from a template, adjust a scenario and return for the same file. | Finds the retained download without a second approval or run. |
| Analyst | Import schema only, select a dependent table and inspect totals. | Predicts what leaves the device, identifies included parents and locates the manifest. |

These are proposed tests, not observed outcomes. Also try skipping intended use entirely. For the second prototype pair an editor and a read-only visitor, revoke access during retrieval, then compare an individual owner's closure with an organization Site Owner's departure. Ask who keeps each file and who can act. Test the privacy gate and typed configuration deletion by keyboard alone. Label every input, focus the safe cancel action on destructive dialogs, return focus on dismissal and announce the outcome. Check schema tables at 320 px.

**Shared checks.** Give each screen empty, loading, stale, success, denied, error and retry examples where applicable. Mark inapplicable states with the reason. Preserve context on Back and on permitted deep links. Test keyboard order, visible focus and focus return, screen-reader labels and error announcements, text alternatives to color, 4.5:1 normal-text contrast, reduced motion and 44 px touch targets. Check 320, 375, 414, 768, 1024 and 1440 px widths. Keep step names readable and contain wide table scrolling within the table. Record the failing step, severity, correction, reviewer and retest outcome. An inaccessible primary action, unauthorized disclosure or false success blocks that path.

## Decisions before detailed design

| Decision point | Working boundary and next evidence |
|---|---|
| Preview and approval | COO tests the step 4 readiness cue and stale preview. CTO checks pilot placement. Dependency resolution and preflight precede explicit run approval. A pilot must pass before full generation. |
| Continuity | Preserve the confirmed exit stop rule. CTO and COO must distinguish queued, paused, validating, repairing, packaging, lost connection and multiple tabs. Test conflicting saves and unsaved recovery. Escalate any proposed change to the stop rule to the CEO. |
| Membership and identity | Before finalizing access screens, resolve directory visibility, registration details, tied or interrupted tenure, unavailable Organization Owner, and surviving contributor identifiers with CISO and CEO. Separate automatic read from Site membership. |
| Retention and release | Resolve free-account deletion scope, exceptions and interaction with shared assets. Confirm release timing for organization and collaboration paths. They must not gate individual beta registration. |
| Commercial terms | CEO retains enrollment, renewal, payer succession and spending decisions. Keep [bill exercises](../02_research/customer-discovery/029-purchasing.md) isolated from beta. No paid checkout, seat cap, conversion promise or automatic overage follows from this plan. |

**Research return.** Once a usable prototype exists, return the [paired task](../02_research/customer-discovery/028-validation.md) to Research. Compare initial and repeat setup, corrections, waiting, export and import against the cheapest [adequate alternative](../02_research/competitors/027-alternatives.md). Separate observed effort from simulated waits. Require CEO outreach authorization and CISO handling review before collecting artifacts. The [local exercise](../02_research/technology/027-reference.md) cannot establish product throughput. API access, integrations and full business simulations stay future scope. This plan sets no implementation architecture or release dates.

## Session 031 · Desktop wireframes

[031 record and screen index](wireframes/031-desktop-wireframes.md) closed under 03-R2. P-276–279 cover WF-005, WF-011 and WF-021. The CEO advanced through WF-027. The CEO subsequently accepted WF-030. Fresh specialist review remains pending. [Session 032 handoff](wireframes/031-desktop-wireframes.md#next-session-handoff) proposes delivery and return. Stage 04 remains pending.

## Session 033 · Organization desktop wireframes

[P-286](../_shared/decision-log.md#session-033--organization-desktop-wireframes) sets the [desktop sequence](wireframes/033-organization-wireframe-plan.md). Start with [WF-038 access and home](wireframes/WF-038.md), then [WF-039 membership and authority](wireframes/WF-039.md). Under P-288, [WF-040](wireframes/WF-040.md) combines Sites and shared work with account lifecycle and billing visibility as the final desktop wireframe. Keep the combined static prototype after the organization pass.
