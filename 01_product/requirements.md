# Product Requirements

**Source:** Sessions 018–019, 029 and 030<br>
**Status:** Product requirements baseline established; commercial model and several quantitative targets remain open.  
**Lifecycle altitude:** 01 — Product (25,000 ft)

This document is the living summary of approved product requirements. Detailed rationale, history, proposals, and feature specifications remain in the linked session records. Where later sessions address a topic, the newest applicable session controls.

## 1. Product outcomes
- Quality, Quantity, and Quickness are the core outcomes; reduced customer effort is a related benefit.
- The platform should generate large, coherent, interconnected synthetic datasets, not merely high counts of isolated rows.
- Quality is a delivery acceptance gate. Invalid or incomplete output must not be represented as a successful deliverable.

## 2. Use cases and delivery
- Support AI/ML training and evaluation; product development and demonstrations; software development and testing; analytics and reporting.
- [Progressive onboarding · P-192](../03_design/user-flows/030-design-initialization.md#individual-onboarding) lets individual customers skip initial setup. Ask for missing industry or business context during configuration only when needed.
- [P-193](../03_design/user-flows/030-design-initialization.md#individual-onboarding) keeps individual onboarding on one page and updates guidance when the customer changes the selected industry.
- [P-194–195](../03_design/user-flows/030-design-initialization.md#industry-selection--uf-05) allow multiple industries. Search the 25 established industries by name or related terminology. Include “My industry isn't listed” and a Custom option. **Add another industry** below the selector adds the same dropdown, including Custom, on the current page.
- [P-196](../03_design/user-flows/030-design-initialization.md#industry-selection--uf-05) gives all onboarding industries equal priority, including Custom entries. Selection order does not designate a primary industry.
- [P-197](../03_design/user-flows/030-design-initialization.md#business-or-project-description) provides one optional business or project description shared across all onboarding industry selections.
- Intended use is an optional, editable, multi-select configuration question. It informs dave and recommendations but does not restrict generation.
- Initial release is website Workbench plus downloadable datasets.
- Customer-facing API generation/retrieval is future scope and must not delay initial launch; keep the product API-ready.

## 3. Generation scale and validation
- Preferred scale ambition: more than 1,000,000 total records per request across the complete dataset.
- Approximately 100,000 total records is an acceptable fallback if materially higher scale is too expensive. These are targets for research, not a performance guarantee.
- Use three-stage validation: validate configuration and representative pilot before full generation; enforce constraints and validate batches during generation; independently run full Check-All after generation.
- Prevent type, key, reference, required-field, relationship, cardinality, and business-rule errors by construction wherever possible.
- Pilot success does not prove the full dataset; final full-dataset Check-All remains mandatory.
- Do not silently reduce requested counts or relax customer rules. Only accepted complete output is deliverable.

## 4. Workbench and interruption
- [P-198](../03_design/user-flows/030-design-initialization.md#personal-dashboard--uf-02) establishes a collapsible sidebar for primary navigation and a top header for contextual actions and profile controls. [P-277](../03_design/wireframes/031-desktop-wireframes.md#direction-and-rationale) removes the header bell and sidebar profile. Use first name, last initial and a chevron for Account, Usage and Billing. Notification access remains open under P-275.
- Automatically save configuration progress throughout the Workbench.
- [P-200](../03_design/user-flows/030-design-initialization.md#personal-dashboard--uf-02) switches the Personal Dashboard to the returning experience as soon as the first configuration is saved successfully, including an autosaved Draft.
- [P-201](../03_design/user-flows/030-design-initialization.md#dashboard-statistics) shows current personal inventory on the returning dashboard (Configurations, Datasets, Rows Stored and Storage Used). Lifetime activity belongs on the Usage page.
- [P-202](../03_design/user-flows/030-design-initialization.md#hybrid-quick-actions) combines a persistent New Configuration button, a dedicated Continue Working section and contextual actions beside configurations and datasets.
- [P-203](../03_design/user-flows/030-personal-dashboard.md#phase-35--recent-configurations) shows up to five distinct personal configurations by latest open, edit or run approval. Exclude background activity, the Continue Working configuration, archived, deleted and Site items. Omit an empty section. Show Draft resume and version-specific Ready review together in one row. View all opens Workbench → Configurations.
- [P-204](../03_design/user-flows/030-personal-dashboard.md#phase-36--recent-datasets) shows up to five retained personal Check-All-accepted datasets by newest completion, one row per run across formats. Include archived-source results and retain access after history-only deletion. Download ZIP reuses the verified file without reordering. View all opens personal dataset management. Hide an empty section.
- [P-207](../03_design/user-flows/030-personal-dashboard.md#phase-373--usage-page-metrics) groups personal Usage into beta credits remaining and used (%), current storage (used, available and total once defined, with Manage datasets), and lifetime activity. Count configurations once at first successful save, datasets once per completed Check-All-accepted run and rows across all tables once per accepted dataset. Exclude shared Site work, previews, failed and cancelled runs. Versions, later saves, extra formats and repeat downloads add nothing.
- [P-208](../03_design/user-flows/030-personal-dashboard.md#phase-373--usage-page-metrics) preserves aggregate lifetime counts after individual configuration, dataset or history deletion. Usage cannot retain or reconstruct deleted item details. Purge private totals at account closure.
- [P-223–225](../03_design/user-flows/030-personal-dashboard.md#391--datasets-list-and-available-actions) separate personal and Site dataset lists. Show each retained accepted dataset once with configuration/version, ID, original generation time, total rows, formats, ZIP size and imported status where applicable. Search by name or ID, filter by date, format and Site origin, and sort by date (newest first), rows or size. Preserve filters on return. Offer authorized Download ZIP and contextual View details, View configuration, View history and confirmed Delete dataset where applicable.
- [P-226–228](../03_design/user-flows/030-personal-dashboard.md#392--dataset-details-page) give each dataset a workspace-specific Details page with ID, source version, generation time, Check-All status, total rows, formats, ZIP size and authorized attribution. Show table names, verified counts and formats without automatically loading records. Preserve authorized downloads and configuration links after history-only deletion, omit erased history, require confirmation for deletion and restore list state on return. Clear stale details when access ends.
- [P-229–231](../03_design/user-flows/030-personal-dashboard.md#393--dataset-preview-capability) allow one on-demand, inline, read-only table preview on Dataset Details. Show at most the first 25 retained rows in original order without pagination or generation. Require current download authorization and integrity checks. Respect Site scope, retain preview after history-only deletion and clear it on revocation or dataset deletion.
- [P-268](../03_design/user-flows/030-lifecycle.md#c1--storage-limits) shows used, available and total storage, percentage consumed and Manage Datasets in Usage. Show amber at 80%, red at 90% and full at 100%, with distinct text labels. Keep credits separate. Block generations and uploads that would exceed available space. Preserve access, downloads and deletion. Never silently delete or overwrite data. Recheck capacity before retry. Allowances and pricing remain open.
- [P-267](../03_design/user-flows/030-lifecycle.md#b--close-an-account) requires renewed identity verification, completed or stopped generation and required ownership transfers before final closure review. Offer Cancel or require typed DELETE and Permanently Close Account. Sign out and revoke access immediately on acceptance. Purge private records, lifetime totals and individually owned Sites within 30 calendar days. Apply organization Site succession and preserve organization resources, independent copies and approved abstracted Library knowledge. Resolve exceptional succession, attribution, legal exceptions and support or incident retention before affected cases proceed.
- [P-266](../03_design/user-flows/030-lifecycle.md#b--close-an-account) limits the account closure summary to resources that will be deleted. Omit all references to preserved resources. Underlying retention and ownership rules remain unchanged.
- [P-265](../03_design/user-flows/030-lifecycle.md) permits personal owners and Site Edit or Owner roles to delete configurations or history after a fresh access check. Require typed DELETE and final confirmation for all configuration versions and associated results. Wait for affected runs to end and review again. Mark retained history Configuration Deleted. Separately confirmed history deletion preserves configurations and datasets. Revoke access immediately and purge deleted material including applicable backups and replicas within 30 calendar days. No restoration. Preserve independent copies and lifetime counts.
- [P-232–234](../03_design/user-flows/030-dataset-management.md#394--dataset-deletion-workflow) allow a personal owner or Site Edit or Owner to delete one dataset from the list or Details, including one imported Site result. Show a detailed warning with Cancel focused and require separate explicit confirmation without typing. Recheck permission. Immediately revoke access, links and previews. Purge the result and ZIP including applicable replicas and backups within 30 calendar days. Preserve the configuration, other runs and independent copies. Mark remaining history Dataset Deleted without recreating erased entries. Restore the authorized list, refresh inventory and verified storage, preserve lifetime totals and check uncertain outcomes before retry.
- Unfinished configuration must be resumable from a dashboard entry after the customer returns.
- Active generation stops when the customer confirms closing the tab/browser or logging out; no background generation continues after close/logout.
- Closing tab/browser during active generation requests native browser confirmation; logout during active generation uses a dataConfig confirmation.
- Interrupted generation is not resumable as the same job and cannot be shown as successful output.
- See the complete FEATURE SPEC in [Session 019](./sessions/019-requirements-and-roadmap.md#9-feature-spec--generation-interruption-configuration-autosave--resume).

### Workbench through configuration approval

[Session 030 Part C · P-256–259](../03_design/user-flows/030-workbench.md)

- Show one row per configuration with version-specific actions, searchable lifecycle states and reversible archive. Template, import and scratch starts create independent Drafts.
- Use five freely navigable steps, four text states, recoverable autosave and reviewed dave changes. Enable preview explicitly in Step 4 and refresh relevant changes automatically in Steps 4–5.
- [P-270](../03_design/user-flows/030-lifecycle.md#c3--library-contributions-and-synthetic-replacement) sets the approved toggle wording and Privacy Policy link. Synthetic Replacement defaults to OFF. Turning it on is the single opt-in for evaluation and potential generalized Library contribution. Sample approval and the local privacy check remain mandatory. Turning it off stops future contributions without retracting previously approved knowledge.
- Default imports to schema only. Require local Synthetic Replacement, explicit sample approval and the privacy gate before transmitting rows. Approve a versioned profile separately.
- Use a five-part review with field-level return paths and reviewed AI edits. Block approval on critical issues or material unresolved questions. Approve the saved version as immutable Ready separately from any run.

### Generation through repeat delivery

[Session 030 Part C · P-260–263](../03_design/user-flows/030-generation.md)

- Show resolved scope, dependencies and preflight before Generate Data authorizes one immutable request. Recheck changes and prevent duplicate runs.
- Show verified progress, pause for clarification and reapprove consequential changes. Confirm cancellation, preserve event lineage and restart interrupted work as a new linked event.
- Require independent Check-All acceptance before results. Deliver one integrity-verified ZIP with all selected formats and manifest under current authorization. Never deliver partial work.
- Provide scoped chronological history. Download again retrieves the same package. Repeat runs require fresh approval. Changed business rules require a new Draft and Ready approval first.

## 5. Beta and release
- First public release is an open, free beta; anyone can register without invitation/manual approval.
- [Session 030 · P-184–185](../03_design/user-flows/030-design-initialization.md#registration-sequence) requires account type selection immediately after Get Started, before any registration details. Individual registration supports Google, Microsoft and email with password from the initial beta.
- [P-199](../03_design/user-flows/030-design-initialization.md#personal-dashboard--uf-02) requires credit-based wording throughout the customer experience. Never disclose the monetary amount. The [P-133](../_shared/decision-log.md) generation limit remains internal and free during beta.
- [P-205](../03_design/user-flows/030-personal-dashboard.md#phase-37--usage-visibility-and-beta-credits) keeps Beta credits above the profile in the authenticated sidebar, including Workbench. Show a small bar and percentage remaining when expanded, a ring when collapsed and the indicator in the mobile drawer. Open a compact summary linking to Usage. Pair amber and red with accessible low and exhausted states.
- [P-206](../03_design/user-flows/030-personal-dashboard.md#phase-372--credit-warning-thresholds) uses standard styling above 20%, amber at positive balances up to 20% and red at zero. Show “<1% remaining” for positive balances below 1%. Explain shortfalls when generation is attempted. No automatic beta credit pop-ups, dashboard banners or email warnings.
- Beta accounts roll into production free accounts; beta credits do not carry over.
- Rollover accounts receive the existing free-tier allowance of up to 5,000 output rows.
- Develop and verify in a dedicated `/test` environment; promote validated releases to the normal production URL.
- Production promotion must preserve accounts, configurations, datasets, and history.

## 6. Free-tier retention
- [P-269](../03_design/user-flows/030-lifecycle.md#c2--free-account-inactivity-and-data-retention) extends P-136. Permanently delete the entire free account and its private data on day 90 of continued inactivity, with no grace period or recovery.
- Email a 30-day warning on day 60 and a seven-day reminder on day 83. Include the account deletion date and sign-in action.
- Meaningful login and active feature use reset inactivity; automated system activity and email do not.
- Paid-account retention remains governed separately by existing policy.
- Resolve exceptional ownership transfers, legal and incident retention and backup handling before implementing affected cases.

## 7. Commercial model
- Preserve the Session 018 free tier, including its 5,000-row output allowance; renewal mechanics remain unresolved.
- Compare the proposed $12/$20/$27 subscription tiers against a pure usage-based/no-subscription alternative.
- Neither paid model is final. Do not treat the usage-only alternative as approved replacement.
- Metering unit, rates, billing timing, limits, and final commercial rules remain open pending research.

## 8. Organization accounts and Sites

[Session 029 CEO decisions](../02_research/sessions/029-organization-purchasing.md#organization-accounts-and-sites) · [P-176–183](../_shared/decision-log.md#session-029--organization-accounts-and-sites). These requirements refine [Session 007](../00_architecting_sessions/007-gap-analysis.md#210-site-ownership-permissions-invitations-and-deletion) for organization Sites only.

[P-209](../03_design/user-flows/030-personal-dashboard.md#381--entering-and-leaving-a-site) places Sites in the sidebar and mobile drawer. Show the authorized Sites list even for a single Site. Keep the active Site visible and scope navigation, configurations, datasets and Generation History to it. Provide All Sites and a direct Personal Dashboard return for individuals. Preserve browser Back and deep links with current access checks. Entering a Site never transfers personal work.

[P-210](../03_design/user-flows/030-personal-dashboard.md#382--sites-listing-page-and-available-actions) defines three cumulative Site access levels, superseding the earlier combined permission in FS-005. **Read** allows viewing authorized resources. **Edit** includes Read and existing editing and invitation rights. **Owner** includes Edit and controls existing permissions, revocation and Site deletion. Invitations grant Read or Edit. Show one effective level per Site. Organization ownership and automatic administrative Read follow the rules below.

[P-211](../03_design/user-flows/030-personal-dashboard.md#382--sites-listing-page-and-available-actions) lists each authorized Site once, A–Z, with name, Site Owner and effective access. Search by name and filter by Read, Edit or Owner. Offer Create Site when eligible and Open Site per entry. Manage invitations, permissions and deletion inside the Site. Preserve search and filters on return and recheck access.

[P-212](../03_design/user-flows/030-personal-dashboard.md#383--site-creation-workflow) opens a Create Site dialog with required nonblank name, optional description and visible ownership context. Allow duplicate names. Recheck eligibility, prevent duplicate submissions and preserve input on recoverable errors. The creator becomes Site Owner. Open the confirmed empty Site immediately with Create configuration and Invite members. No automatic copying or invitations.

[P-213](../03_design/user-flows/030-personal-dashboard.md#384--site-overview-and-internal-navigation) opens new and existing Sites on Overview with Site identity, description, Owner, organization when applicable, current access and linked configuration and dataset totals. Read, Edit and Owner see Overview, Workbench and Datasets. History stays secondary in Workbench. Edit and Owner can create configurations and invite from Overview. Members management, Site settings and Site deletion are Owner-only. Generation and spending permissions remain separate.

[P-214–216](../03_design/user-flows/030-personal-dashboard.md#385--site-membership-and-invitation-workflow) let all Site members see current collaborators. Only the Site Owner manages existing permissions, removals and pending invitations. Owners and Editors can create and copy a link for one email address with Read (default) or Edit. No automatic invitation email. Each link expires 21 days after creation, is revocable and works for one successful Join Site. Recheck the verified recipient address, eligible account, organization membership when applicable, invitation and inviter authority. Grant access immediately without additional Owner approval. Invitations never alter an existing membership or grant ownership. Invalidate pending invitations when the inviter loses invitation rights or the recipient is removed.

[P-217–219](../03_design/user-flows/030-personal-dashboard.md#386--site-settings-and-deletion) restrict Site settings to the Site Owner. Only the name and description are editable. Renaming preserves membership, resources, permissions and links. Block deletion during active generation in that Site and require a fresh attempt afterward. Show the Site ID, ownership context and permanent consequences, require typed DELETE and final confirmation, then immediately revoke access, invitations and downloads. Purge affected data including backups and replicas within 30 calendar days. Personal originals and independent copies survive.

[P-220–222](../03_design/user-flows/030-personal-dashboard.md#387--copy-to-site-and-replicate) define the personal Copy to Site flow. Confirm one saved version, its retained datasets and remaining history, storage impact and one eligible destination with Edit or Owner access. Preserve the original. Mark the independent snapshot read-only and its copied history imported. Offer View copy. Edit and Owner can Replicate to a named, attributed Draft in the current Site without prior outputs, history or approvals. Generation requires separate approval.

| Rule | Individual account | Organization account |
|---|---|---|
| Membership and billing | Billed individually when charges apply. Cannot join an organization. | Can join organizations only. Never billed individually. Can register before joining. With no memberships, the only actions are searching for organizations, requesting to join one and creating one immediately. |
| Site creation | Existing individual Site rules apply. | Any organization member can create a Site for that organization. |
| Site Owner account deleted | Delete the Sites that individual owns and their Site contents under Session 007. | Preserve the Site and its contents. Apply the succession rules below. |

The organization permanently owns its Sites and all Site contents, including configurations, datasets and Generation History. Show who created each resource and who contributed what, including after Site Owner succession. Organizational ownership does not confer ownership on dataConfig or require indefinite retention of deliberately deleted content. Copy to Site and Replicate retain their [existing behavior](../00_architecting_sessions/007-gap-analysis.md#211-copy-versus-replicate).

Organization Owners and Administrators automatically have read access to every Site in their organization without explicit Site membership. This rule grants no additional edit, delete or spending privileges. Only the current Organization Owner can view billing under P-255. There is no separate Billing Admin role.

### Organization registration and discovery

[P-271](../03_design/user-flows/030-dataset-management.md#313--organization-registration-and-membership) requires first name, last name and verified email with Google, Microsoft or email/password. Email registration uses a 24-hour verification link, resend and recognition in the original tab. Never merge accounts by email. After verification offer **Find your organization** and **Create an organization**. Name search is off unless enabled by the Owner. Exact organization codes locate a group without granting access. Show only the display name and short ID. On no match, suggest checking spelling or asking for the code.

### Organization invitations and admission

[P-249–251](../03_design/user-flows/030-dataset-management.md#313--organization-registration-and-membership) approve two ways to join an organization.

- Owners and Administrators can send an invitation through dataConfig email, copy its link or do both. One revocable invitation, one verified recipient email, one acceptance and one 21-day expiry. Explicit acceptance grants membership immediately. Site invitations remain copy-only under P-214.
- Customers can find an organization by name or code and request membership. Owners and Administrators approve or decline requests. Both paths grant standard Member access only, without automatic Site or spending rights.
- Owners and Administrators can revoke pending invitations and remove standard Members. Only the Owner can promote Members to Administrator or remove Administrators. The Owner can review invitations, admissions and who authorized them.

### Switching and ownership transfer

[P-252–255](../03_design/user-flows/030-dataset-management.md#313--organization-registration-and-membership) allow one active organization at a time. Verify the selected membership, clear prior workspace data from view and preserve authorized account notifications. Finish or explicitly cancel active generation before switching or voluntarily leaving. Confirm departure. Forced removal revokes access immediately. Return to the organization chooser or the restricted home if no memberships remain.

The Owner must transfer ownership to a current Member or Administrator before leaving. Until the recipient accepts, ownership and billing visibility stay unchanged. On acceptance the successor becomes sole Owner, assumes oversight and gains billing visibility. The former Owner becomes a standard Member, loses billing visibility immediately and may leave separately. Preserve creator attribution. No spending authority transfers by implication.

### Organization Site succession

When the Site Owner leaves the organization, is removed from it or has their account deleted, transfer the Site Owner role immediately and automatically. Evaluate each affected Site separately.

1. Assign the role to the longest-tenured remaining member of that Site. Account age and time with the organization do not count. Automatic administrative read access alone does not establish Site membership.
2. If no Site members remain, assign the role to the Organization Owner.
3. Preserve the organization's ownership, Site contents and contribution history. A later deletion of the former owner's account does not trigger a second transfer.

These rules apply only to organization Sites. Individual Sites retain the Session 007 deletion rule.

### Organization scope and membership responsibility

[P-247](../03_design/user-flows/030-dataset-management.md#313--organization-registration-and-membership) allows a team, project or other group to form its own organization. Multiple independent teams can share an employer. The creator is responsible for naming the group clearly and overseeing invited and admitted users. Do not require proof of employment, corporate representation or matching company domains from creators or participants. Email verification confirms address control only. A shared domain confers no access.

### Creating an organization

[P-272](../03_design/user-flows/030-dataset-management.md#313--organization-registration-and-membership) requires a recognizable nonblank name and allows an optional description. Show membership responsibilities. Recheck eligibility, prevent duplicate creation and reconcile uncertain outcomes before retrying. Assign a distinct organization ID automatically, make the creator initial Owner and open the confirmed workspace. No purchase, automatic invitations or spending grant.

[P-248](../03_design/user-flows/030-dataset-management.md#313--organization-registration-and-membership) supersedes P-183. An unaffiliated organization account, including one that left its last organization, can select **Create an organization** and create it immediately. No application or routine CISO approval is required. CISO handles suspicious activity and reported abuse as needed. Joining an existing organization remains a separate process.

## 9. Individual identity and sitewide input safety

- [P-186](../03_design/user-flows/030-design-initialization.md#registration-sequence) requires first name, last name and email for individual registration across all three methods. Use email as the login identifier.
- [P-187–188](../03_design/user-flows/030-design-initialization.md#passwords-and-sitewide-input-safety) require secure hashing of dataConfig-managed passwords and SQL injection prevention throughout the site, including every text box. CISO owns security review.
- [P-189](../03_design/user-flows/030-design-initialization.md#beta-password-policy) applies only during beta. Individual dataConfig passwords require at least 8 characters, including at least one uppercase letter, one lowercase letter, one number and one symbol. Google and Microsoft manage their own passwords. Post-beta rules remain open.
- [P-190](../03_design/user-flows/030-design-initialization.md#individual-registration-password-field) requires one password field with a Show/Hide toggle and no password confirmation field for individual email registration.
- [P-191](../03_design/user-flows/030-design-initialization.md#email-verification) requires a 24-hour email verification link. The original registration tab automatically recognizes successful verification.

### Delegated account experience decisions

[P-274](../03_design/user-flows/030-dataset-management.md#311--profile-and-account-controls) keeps identity and sign-in method read-only in Profile. Save name and optional individual context changes explicitly. Preserve saved Drafts and confirm stopping an active run before sign-out. Recheck access on return.

[P-275](../03_design/user-flows/030-dataset-management.md#312--notifications-and-preferences) separates optional in-app support, generation and Site alerts from required verification, security and retention messages. Use neutral summaries, independent read state, explicit preference saves and fresh access checks. Reading an update never authorizes a separate action.

## 10. Help and support

[Session 030 Part C · P-235–237](../03_design/user-flows/030-dataset-management.md#3101--help-access-and-routing)

- Place Help above Beta credits and in the mobile drawer. Offer contextual links during onboarding and at errors. Use a linkable page for browsing and a panel during tasks. Preserve generation progress and cancellation throughout. Signed-out and restricted users can reach guidance, recovery instructions and security reporting without disclosing account existence.
- Offer searchable documentation and direct routes to Customer Success, restricted CISO reporting and the separate Feedback page. Escalate technical failures to CTO and preserve the COO → CoS → CEO feedback route. Keep dave focused on generation. A separate chatbot remains undecided.
- Use only generic topics or safe error categories for guidance. Opening Help submits nothing and grants no access. Never attach private context automatically. Review optional references explicitly. Announce errors and no matches, keep contact routes available, clear revoked context and restore authorized state and keyboard focus.

[Session 030 Part C · P-238–240](../03_design/user-flows/030-dataset-management.md#3102--support-request-intake-and-confirmation)

- Collect a verified reply email, category, subject and description. Allow one explicitly selected, authorized run or dataset reference. No uploads or automatic diagnostics. Signed-out or restricted customers may request account access help after verifying a reachable address via an expiring single-use link. Never reveal account existence. Security reporting remains available without verification.
- Review recipient and all content before explicit submission. Allow edits and cancellation, recheck identity, contact and permissions, require renewed review after reference removal and prevent duplicate sends. Preserve active generation throughout.
- Confirm receipt only after acceptance with a reference, category and localized time. Preserve permitted input on rejection. Check the original attempt before retrying an uncertain submission. Signed-out checks require renewed address verification bound to that attempt. A reference alone grants no access.

[Session 030 Part C · P-241–243](../03_design/user-flows/030-dataset-management.md#3103--support-request-tracking-and-follow-up)

- Provide requester-only My support requests and View request. Signed-out account-access requests require renewed verification scoped to one request. No automatic linking by email, inherited Site access, internal notes, feedback or security reports.
- Show chronological messages and five statuses — Received, In progress, Awaiting your reply, Resolved and Closed. Review text replies before sending. A customer can reopen a resolved request by replying or close it by confirming resolution. No automatic closure. Closed requests are read-only while retained.
- Mark unread updates in Help. Recheck access, remove revoked details, preserve active generation and reconcile interrupted sends before retry. Email alerts remain undecided.

[Session 030 Part C · P-244–246](../03_design/user-flows/030-dataset-management.md#3104--feedback-and-security-or-privacy-reporting)

- Signed-in feedback uses a category, message, optional subject and unchecked contact opt-in. Preserve the Feedback page → COO → CoS → CEO route.
- Accept restricted security and privacy reports without sign-in or verified contact. Require issue type and description, allow optional feature, approximate time and reply address. Limit misdirected incident content to authorized handling.
- Show each recipient and submission for review. Keep drafts and receipts separate. No uploads or automatic private context. Confirm verified acceptance only. Check uncertain attempts before retrying, preserve active work and keep both paths out of ordinary support history.

## Source sessions
- [Session 019 — Requirements & Roadmap](./sessions/019-requirements-and-roadmap.md)
- [Session 018 — Business Model & Problem Definition](./sessions/018-business-model-and-problem-definition.md)
- [Session 013 — Validation, Repair & Quality](../00_architecting_sessions/013-validation-repair-and-quality.md)
- [Session 015 — Workbench Architecture & Workflow](../00_architecting_sessions/015-workbench-architecture-and-workflow.md)
- [Session 016 — Generation Program & Execution Orchestration](../00_architecting_sessions/016-generation-program-and-execution-orchestration.md)
- [Session 017 — Storage, History & Delivery](../00_architecting_sessions/017-storage-history-and-delivery.md)
