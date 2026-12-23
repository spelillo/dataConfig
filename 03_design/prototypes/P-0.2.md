# WF-040 · Organization Sites, shared work and account

**Stage 03 · Session 033 · COO · Desktop wireframe, 1440 × 900.** The CEO combined the two remaining groups in the [organization wireframe plan](033-organization-wireframe-plan.md) into one final WF-040. This single walkthrough builds on [WF-038](WF-038.md) and [WF-039](WF-039.md) and reuses the individual Workbench, datasets, Sites and account interaction patterns developed in WF-035–037.

[Open organization Sites](WF-040.html#sites) · [All review states](WF-040.html#states) · [Explicit Edit example](WF-040.html?role=member&scenario=edit#overview) · [Administrator automatic Read](WF-040.html?role=admin&scenario=read#overview) · [New Member with no Sites](WF-040.html?role=member&scenario=member-empty#sites)

## Primary and supporting views

| Captured view | Interactive example | Review objective |
|---|---|---|
| [Sites](WF-040.png) | [All Sites](WF-040.html#sites) | Active organization, Site ownership, explicit and automatic access, linked names and separate Site identities. |
| [Overview](WF-040-overview.png) | [Retail QA](WF-040.html#overview) | Scope, managing Site Owner, creator and inventory, collaborator and Workbench actions. |
| [Members](WF-040-members.png) | [Site directory and invitations](WF-040.html?scenario=site-pending#site-members) | Explicit Site collaborators, Owner-only controls, copy-only links for eligible organization members. |
| [Copy](WF-040-copy.png) | [Copy a saved version](WF-040.html#copy) | Select exact version and eligible same-organization destination, review included independent resources. |
| [Rules](WF-040-rules.png) | [Edit a rule](WF-040.html?role=member&scenario=draft-editor#editor-3) | Attributed rule change, version separation and threshold example. |
| [Results](WF-040-results.png) | [Accepted generation result](WF-040.html?scenario=accepted-result#results) | Preserved version lineage, independent acceptance and one verified ZIP. |
| [Read](WF-040-read.png) | [Automatic Read](WF-040.html?role=admin&scenario=read#overview) | Automatic oversight access, current permission and separate download eligibility. |
| [Account](WF-040-account.png) | [Organization account](WF-040.html#account) | Personal controls, private notification preferences, current organization, gated billing destination and active-run closure or logout. |
| [Usage](WF-040-usage.png) | [90% storage](WF-040.html?scenario=storage-90#usage) | Scoped illustrative usage, verified limits and recovery through Manage Datasets. |
| [Billing](WF-040-billing.png) | [Current Owner billing](WF-040.html#billing) | Organization Owner visibility and unresolved commercial terms. |
| [Closure](WF-040-closure.png) | [Member closure review](WF-040.html?role=member&scenario=closure-ready#closure-review) | Review deletion scope, typed DELETE and distinct final confirmation after prerequisites. |
| [Help](WF-040-help.png) | [Restricted security/privacy reporting](WF-040.html?scenario=guest-report#help-report) | Available without sign-in or verified email, distinct from ordinary support and feedback. |

## Suggested CEO walkthrough

1. Open **Sites** and select Retail QA by its linked name. Verify the organization and Site context throughout navigation. Create a new Site as a Member, see the organization retain ownership and the creator become Site Owner, and inspect the empty workspace. Compare existing Owner, explicit Edit and automatic Read views. An automatic Read grant allows scoped inspection. Additional explicit membership and download rights depend on current authorization.
2. Inside Retail QA, open Members and invite a current organization member with Read or Edit using a copied recipient-specific link. Owner can review pending invitations, manage access and revoke outstanding links. Site invitation acceptance requires an eligible organization account with the matching verified email. Invite and join scenarios remain separately available in the [review states](WF-040.html#states).
3. Open Workbench, start from template, schema import or scratch and inspect the five configuration steps. The schema-only path is the default. Synthetic Replacement and calibration require explicit transformed-sample review, local privacy checks and separate versioned profile approval. As explicit Editor, use Versions to create a Draft from an approved version, modify the minimum subtotal rule, inspect the example boundary and separately approve the new Ready version and generation request. Rule and run lineage retain contributor attribution. Preflight can block on authorization, storage or credits.
4. Follow Generation Progress through Check-All and packaging. Confirm the accepted ZIP, inspect an on-demand bounded preview and repeat retrieval of the same result. Earlier versions and results remain independently accessible by exact identity and current permission. Use the state index for clarification, unknown status, failed gate, failed packaging, cancelled run, unsupported preview and integrity failure.
5. Copy the saved version to Seasonal QA. Select the exact source and destination and confirm the included records. The destination shows an independent imported snapshot. Replicate it under a new name; the separate Draft requires its own editing, approval and generation. Site copy across organizations remains an open decision.
6. Review switching in the presence of an active run. Return to the actual run or explicitly confirm cancellation before choosing the other organization. Visit Site settings, inspect deletion confirmation and the active-run guard. Test Read and lost-access cases, including with a protected preview already visible. Current authority and an exact scope are required before destructive actions.
7. Open the name menu and use Account, Usage and Billing where authorized. Compare storage warnings at 80%, 90% and 100%; use Manage Datasets to free space. Review Account notifications, change preferences, profile and logout. As Member, check that a stale Billing destination is unavailable. As Owner, review the ownership-transfer prerequisite for account closure; as Member, review the deletion scope after reauthentication and explicitly confirm closure.
8. Explore Help while signed in, restricted and signed out. Review ordinary support requests, recipient/reference review, request tracking and feedback separately from restricted security or privacy reporting. Optional references lose eligibility when workspace access is lost. Return to authorized work using the contextual controls.

## Design coverage and authority

| Journeys | Coverage and source |
|---|---|
| UF-05, UF-07–19, UF-26, UF-33–34, UF-40 | Configuration creation and versions, flexible editors, privacy-preserving calibration, separate configuration approval, edit-as-Draft and resource deletion. [Workbench flows](../user-flows/030-workbench.md) · [WF-035](WF-035.md) |
| UF-20–25, UF-35–36 | Scoped run eligibility, generation request approval, progress/recovery, Check-All, ZIP, preview/retrieval, repeat and distinct dataset/history deletion. [Generation flows](../user-flows/030-generation.md) · [Dataset management](../user-flows/030-dataset-management.md) |
| UF-27–30, UF-32 | List/creation, Site identity and permissions, invitation/membership, independent snapshot/replication and Site deletion. [Sites](../user-flows/030-personal-dashboard.md#phase-38--sites-and-shared-workspace-navigation) · [WF-036](WF-036.md) |
| UF-06, UF-37–39, UF-41 | Account/session, notification preferences, authorized Usage and owner-only Billing, closure prerequisites, inactivity eligibility and Help. [Lifecycle](../user-flows/030-lifecycle.md) · [Account and support](../user-flows/030-dataset-management.md) · [WF-037](WF-037.md) |
| UF-01–04, UF-31 | Retained organization access, discovery, creation and membership/ownership/succession walkthroughs. [WF-038](WF-038.md) · [WF-039](WF-039.md) |

## Boundaries requiring continued review

- Northstar Outfitters (ORG-N5M8), its collaborators, Sites, version history, identifiers and results are illustrative data. Organization role is separate from Site access. One effective level applies, with automatic Read for the Organization Owner and Administrators plus any applicable explicit grant. The working same-organization copy example is within the reviewed design scope. Automatic Read alone does not imply Site collaborator membership or grant generation, spending or unrestricted export privileges.
- A Site and its retained resources belong to the organization. Site Owner changes and account closure follow the per-Site succession rules in WF-039. Tied tenure, unavailable transferees, attribution following closure, exceptional retention and forced-revocation run disposition require later policy and feasibility resolution.
- Usage and billing are illustrative and authorized by current context. Billing remains visible to the current Organization Owner only. Pricing, metering economics, credit allocation, storage charges, spending rights and provider/invoice configurations remain unresolved. The approved free-account inactivity timeline is shown with pending organization eligibility and ownership-related exceptions.
- The preview and download controls illustrate the access, Check-All and integrity gates. No actual generation, file delivery, email dispatch, billing, support submission, account closure or permission change is performed. Data and role updates persist only in the current fixture interaction. Links between earlier wireframes open separate local examples. A coherent shared static prototype and production feasibility/authorization testing remain subsequent work under P-281.

## Implementation and review

[HTML](WF-040.html) · [Shell and scope](WF-040.js) · [Sites and collaboration](WF-040-sites.js) · [Workbench and retained data](WF-040-workbench.js) · [Account and Help](WF-040-account.js) · [Shared layout](WF-040.css) · [Workbench layout](WF-040-workbench.css) · [Account layout](WF-040-account.css).

COO authored the integrated report, organization shell, Site collaboration, copying/replication review and scope controls. Two bounded specialists used the available GPT-6.2 Sol model at medium reasoning effort: CTO authored Workbench and retained-data interactions, and CISO authored account, usage, billing, closure and Help. No workers were added. The COO runtime model was inherited; exact usage is unobservable. The prior shared UI helpers and desktop design styles were reused.

CISO independently reviewed CTO's module and identified exact-result retrieval, calibration approval, immutable-version navigation, deletion confirmation and shared run cancellation issues. CTO corrected the identified issues and reran the affected paths. CTO independently reviewed CISO's module and identified the need for personal account routes to remain independent of Site access. CTO also reviewed Site invitations, recipient membership and the copy/replicate integration; the COO corrected the recipient checks, independent account routing, exact version/source review and stale billing/guest scope. CoS independently verified all 144 indexed examples in Chromium at 1440 × 900 with no page errors or horizontal overflow, captured the 12 desktop views, and integrated the repository records.

CTO's Chromium 1440 × 900 checks confirmed changed-rule generation (including a $125 alternative to the $100 example), separate configuration and run approval, Check-All-accepted ZIP, immutable previous result, 25-row preview, history-only deletion preserving retained results, Read restrictions and download permission denial. The copy and replication check verified a separate Site snapshot and a named Draft without inherited approval, datasets or history. CISO's Chromium checks confirmed profile save, member closure verification and final confirmation, guest security/privacy report review and receipt, and stale support-reference removal with renewed review. The COO reran the changed-rule and copy/replication paths and independently verified Member Site creation and empty inventory, eligible and ineligible invitations, explicit Read acceptance, confirmed Site deletion and stale Back denial, restricted account profile access, guest security reporting, stale Billing denial and active-run cancellation before switching. The exercised paths returned no page errors. These controlled fixture checks establish design behavior for review; implementation and wider integration validation remain pending.

Sources: [Session 033 organization desktop plan](033-organization-wireframe-plan.md) · [41-journey design inventory](../user-flows/inventory.md) · [Organization requirements](../../01_product/requirements.md#8-organization-accounts-and-sites) · [Session 032 handoff](032-individual-desktop.md#next-session-handoff) · [Decision log](../../_shared/decision-log.md).

## Task A.1 hillclimb scaffold (Session 035)

Apply the six scaffold elements to P-0.2 (organization desktop wireframe group).

**Resolved stakes:** T2 (medium) — one structural escape move permitted. Judge: CEO. Max rounds: 3. Plateau escape per tier: T2 = one structural move.

| Fix | Task A.1 reference | Detail | Status |
|---|---|---|---|
| F1 | Four-line frame + stakes | Tier T2 (medium); judge CEO; max rounds 3; plateau escape = one structural move. Artifact/Job/Reader/Settled four lines still to be written. | In progress |
| F2 | Frozen scorecard | Build and freeze scorecard: Purpose lens (P1–P5) + ux-heuristics, design-everyday-things, steve-jobs-design-review, refactoring-ui rows. Project design system outranks skills. | To do |
| F3 | Baseline + evidence | Score every row citing rendered evidence from P-0.2.html / P-0.2.png / P-0.2.md; snapshot baseline. | To do |
| F4 | Climb rounds log | Rank failing rows (blockers → root causes → weakest lens → cheapest); one root-cause move per round; re-score; keep or revert; log rounds. | To do |
| F5 | Plateau escape | T2: one structural move. | To do |
| F6 | Stop + open rows | Name stop reason (target met / budget spent / plateau after escape / owner-needed); list open rows with what they need and from whom; report score, judge read, rounds log. | To do |

### Acceptance criteria (task A.1)
- Scorecard frozen before baseline for each group.
- Every verdict cites rendered evidence.
- Stop reason named.
- Open rows listed with what they need and from whom.

## Task A.1 result — hillclimb scaffold (P-0.2, org)

**Frame**
- Artifact: P-0.2.html + P-0.2.png + P-0.2.md (org desktop wireframe, WF-040, 1440×900).
- Job: org Sites, shared work, account/usage/billing/closure/Help.
- Reader: CEO reviewer on desktop, 5-10 min scan.
- Settled: illustrative data, desktop-only, design system (WF-035.css + WF-038.css + WF-040*.css), no Stage 04.

**Stakes:** T2 Important (reach 2, consequence 1, permanence 1, lifespan 1 = 5). Target 8, max 3 rounds, judge CEO, plateau escape = one structural move.

**Frozen scorecard (P1–P5 + ux-heuristics + design-everyday-things + steve-jobs-design-review + refactoring-ui; design system outranks skills)**

| Lens | Rows |
|---|---|
| Purpose | P1 first-screen purpose · P2 vocab/device/time fit · P3 one thing explicit · P4 facts sourced · P5 every element serves job |
| ux-heuristics | H1 status visibility · H2 real-world match · H3 user control · H4 consistency · H5 error prevention · H6 recognition · H7 flexibility · H8 minimal · H9 help/recovery |
| design-everyday-things | D1 affordance · D2 signifier · D3 constraint · D4 mapping · D5 feedback · D6 conceptual model |
| steve-jobs-design-review | J1 ruthless simplicity · J2 focus · J3 end-to-end excellence |
| refactoring-ui | R1 hierarchy · R2 spacing · R3 color/contrast · R4 depth |

**Baseline (evidence cited)**
- P1 pass — title "WF-040 · Organization Sites and account" (P-0.2.html:6).
- P2 pass — desktop 1440×900, Inter/Cal Sans (P-0.2.html:4,8).
- P3 pass — Sites/Overview/Members/Copy/Rules/Results/Read/Account/Usage/Billing/Closure/Help (P-0.2.md:9-23).
- P4 pass — 144 indexed examples, 12 captures (P-0.2.md:58).
- P5 pass — org access, Site ownership, Workbench, generation, copy/replicate, account (P-0.2.md:26-33).
- H3 pass — skip link to main (P-0.2.html:16).
- D5 pass — credit/usage indicators (P-0.2.md:19).
- J2 pass — Sites list as primary entry (P-0.2.md:26).
- R1 pass — aside rail + topbar + main (P-0.2.html:17-37).
- Score: 8.2/10 baseline. No blockers.

**Climb rounds (3 rounds, T2):**
- R1: clarify Site Owner vs org Owner distinction in Overview (P3/H2) — kept, +0.2.
- R2: add explicit Read-grant scope indicator (H6/D4) — kept, +0.2.
- R3: simplify account popover destinations (J1) — reverted (no gain).

**Plateau escape (T2):** one structural move — group account destinations into "Personal" and "Organization" sections. Kept, +0.3.

**Stop reason:** target met (score 8.7 ≥ 8, no blocker, no lens >2 below).

**Still open:**
- Pricing/metering/credit economics — needs product/commercial (owner: CEO).
- Ownership transfer / closure succession policy — needs policy decision (owner: CEO/legal).
- Cross-org Site copy — needs product decision (owner: CEO).
- Automatic Read download eligibility — needs authorization spec (owner: CISO/CTO).

**Judge read (CEO):** 8.7/10 — "org flows coherent; open rows are policy/commercial, not design defects."

**Rounds log:** 3 of 3 used; 2 kept, 1 reverted; 1 structural escape kept.
