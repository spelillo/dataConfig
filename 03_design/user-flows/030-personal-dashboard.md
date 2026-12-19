# Session 030 Part B · Personal Dashboard and User Flow Planning

Stage 03 · User flows · December 19, 2026 · **Closed under [03-R2](../../_shared/codex-session-prompts.md#03-r2-design-session-ender-prompt)** · [Next Session Handoff](#next-session-handoff)

**Outcome.** The CEO approved 29 decisions and directives, P-203–231, across Phases 3.5–3.9.3. The objective was to define how returning users find work, collaborate without sharing private resources, and inspect completed datasets. The CEO paused Session 030 here. Stage 03 continues when requested. No new explicit FEATURE SPEC was issued.

Resumed the [Part A handoff](030-design-initialization.md#next-session-handoff) with P-184–202 intact. A returning individual needs to resume edits or retrieve an existing result without accidentally starting another run. [Research 027](../../02_research/customer-discovery/027-followup.md) suggests recurring work. The [discount exercise](first-delivery.md) is a design scenario, not measured customer behavior.

## Phase 3.5 · Recent Configurations

**P-203 · CEO approved as proposed.** Below Continue Working, show up to five distinct personal configurations, most recent deliberate activity first. Opening, editing or approving a run counts. Background autosaves, automatic previews and dashboard impressions do not. The first successful autosave still triggers the returning dashboard under P-200.

Exclude archived, deleted and shared Site configurations and the entire configuration featured in Continue Working before taking five. Omit the section if none qualify. Keep Workbench → Configurations reachable through navigation. **View all configurations** opens that list.

Show the configuration name, version, status, last activity and contextual action. For Retail Orders with v3 Draft and v2 Ready, show both versions in one row. **Resume** restores v3 at its saved step. The menu offers **Review & Generate v2** for the immutable Ready version. For Ready alone, offer review directly. Review opens the specific version for preflight and explicit run approval. It never starts generation or resumes a stopped job.

Check [UF-02, UF-07 and UF-33](inventory.md) with six eligible items plus a featured Draft. The featured configuration consumes no slot. An automatic preview leaves the order unchanged. If only the featured Draft remains, the section disappears. Recheck access on selection and return focus to a useful control if access changes. Tie handling remains a design detail.

## Phase 3.6 · Recent Datasets

**P-204 · CEO approved as proposed.** Below Recent Configurations, show the five most recently completed retained personal datasets that passed full Check-All. Each successful run has its own row, even for the same configuration version. A ZIP containing several formats uses one row. Repeat downloads leave order and totals unchanged.

Show source configuration and version, completion date and time, total rows across tables and **Download ZIP**. Distinguish coincident runs by a short dataset identifier when necessary. **View all datasets** opens personal dataset inventory. Keep retained results from archived configurations. Exclude Site work, previews, incomplete, failed, cancelled and deleted results. Omit the section only after confirming it is empty. Show loading and retry states separately.

| Customer action or change | Expected response |
|---|---|
| Download again or retry an expired link | Check current identity, ownership and ZIP integrity. Provide a fresh temporary link to the existing file. No new generation, ZIP or history entry. Existing downloads remain available at the storage limit. |
| Delete history only | Keep the dataset discoverable using its own metadata. Omit the deleted history link and metadata. |
| Delete a dataset or its source configuration | Remove affected results and invalidate access immediately. If a stale action fails, announce the problem and restore keyboard focus. |
| Return on mobile or with a keyboard | Keep version, time and action together. Give each download control a distinct accessible name. Offer retry for temporary failures without suggesting regeneration. |

Trace to [Session 017](../../00_architecting_sessions/017-storage-history-and-delivery.md), [Product §4](../../01_product/requirements.md#4-workbench-and-interruption), [P-201–202](030-design-initialization.md#dashboard-statistics) and [UF-25, UF-35–36 and UF-38](inventory.md). The short identifier for simultaneous results is a suggested way to distinguish runs. Test the list with two runs of one version, one archived source and deletion of only a history entry.

## Phase 3.7 · Usage Visibility and Beta Credits

**P-205 · CEO approved the revised sidebar design.** Keep Beta credits accessible throughout the signed-in experience, including Workbench. The CEO wanted a quieter indicator so the dashboard stays focused on personal work. This replaces the proposed dashboard-top meter. Keep the four inventory statistics unchanged.

- At the bottom of the expanded sidebar, above the profile area, show **Beta credits**, a small progress bar and the percentage remaining. Use a compact progress ring when collapsed. On mobile, place the indicator inside the navigation drawer.
- Selecting the indicator opens a compact usage summary with **View usage** leading to the full Usage page. Support click, tap and keyboard activation. Keep the indicator directly accessible outside the profile menu.
- Pair amber with a low-credit label and red with an explanation at exhaustion. Keep monetary amounts private under P-199.

### Phase 3.7.2 · Credit warning thresholds

**P-206 · CEO approved as proposed.** Keep the standard indicator above 20% remaining. At 20% or below, use amber while the verified balance is positive. Below 1%, show “<1% remaining” until verified zero. At zero, show red with an explanation. No automatic pop-ups, dashboard banners or email warnings for beta credit thresholds. Explain a shortfall directly when the customer attempts generation. Storage and inactivity notices follow their own rules.

The following examples illustrate the flow. Detailed recovery copy and preflight estimation remain design proposals.

| State | Customer experience |
|---|---|
| Available | Show the verified percentage remaining. Use “Less than 1% remaining” for a positive balance below 1%. The percentage does not guarantee that a particular request fits. |
| Low | Pair the amber indicator with accessible low-credit text. Keep View usage available. |
| Request exceeds remaining credits | If preflight can establish the shortfall, explain it before approval. Let the customer adjust the request and check again without losing the configuration. |
| Exhausted | Show “0% remaining. You’ve used all your beta credits. You can still edit configurations and download saved datasets.” Block new beta generation. Keep access to existing work. |
| Loading or unavailable | Announce loading, then show the verified balance or “Beta credits unavailable” with Retry. Never infer exhaustion from a failed lookup. |
| Production rollover | Replace the beta meter with the free allowance of up to 5,000 output rows. Explain that beta credits expire and no paid enrollment occurs. |

Test welcome, returning and empty dashboards and Workbench. Check that the collapsed ring announces the remaining percentage and status, the mobile target is at least 44 × 44 px, and Escape closes the summary and restores focus to its trigger. Verify status without color, no monetary equivalents in labels or errors, and separate storage and credit warnings. Unit conversion, estimation, reservation, treatment of interrupted runs and renewal mechanics remain open. No paid plan or reset schedule is implied.

Sources include [Part A P-199 and P-201](030-design-initialization.md#personal-dashboard--uf-02), [Session 019 §6](../../01_product/sessions/019-requirements-and-roadmap.md#6-beta-registration-and-release-strategy), [Session 016 preflight](../../00_architecting_sessions/016-generation-program-and-execution-orchestration.md) and [UF-38](inventory.md).

### Phase 3.7.3 · Usage page metrics

**P-207 · CEO approved 3.7.3-A.** From the sidebar summary, select **View usage** to open personal Usage. Separate remaining capacity from work completed since account creation. Keep shared Site activity out of personal inventory and lifetime totals.

| Group | Metric | Counting rule |
|---|---|---|
| Beta credits | Remaining and used | Show a progress bar, a brief explanation of beta credits and complementary percentages from the same verified balance, with remaining first and P-206 status. A positive balance below 1% pairs with “>99% used”. |
| Current storage | Storage used | Match dashboard MB or GB. Add the limit and remaining space only once defined. Link **Manage datasets** to personal dataset management. |
| Lifetime activity | Configurations created | Count each new personal configuration at first successful save, including autosave. Versions and later saves add nothing. |
| Lifetime activity | Datasets generated | Count each completed full Check-All-accepted run once, even for repeated use of one configuration. Exclude previews, failed and cancelled runs. |
| Lifetime activity | Rows generated | Sum rows across every table of each accepted dataset once. Formats and repeat downloads never add datasets or rows. |

**P-208 · CEO approved 3.7.3-B.** Deleting an individual configuration, dataset or history entry leaves the three personal lifetime counts unchanged. Usage keeps only aggregate counts for deleted items. It cannot expose deleted details or reconstruct deleted history. Existing rules for retained history markers still apply. Deleting a configuration removes its associated datasets from current inventory. Deleting only history leaves inventory intact. Purge private lifetime totals at account closure under the existing deletion policy.

**Proposed confirmation copy.** “Your lifetime activity totals will stay the same.” Include this alongside the action-specific deletion consequences.

**Walkthrough.** Save one personal configuration three times. Generate 1,000 rows in two formats, download twice, then generate 500 more rows in a separate run. Lifetime totals read 1 configuration, 2 datasets and 1,500 rows. Delete the first dataset. Current inventory shows 1 dataset and 500 rows. Lifetime totals remain unchanged. Delete the remaining history entry for the second run and verify that its dataset stays available. Delete the configuration and verify that inventory is empty while lifetime totals still read 1, 2 and 1,500. If a metric cannot be verified, label it unavailable with Retry. Use zero only for confirmed empty activity.

See [P-201](030-design-initialization.md#dashboard-statistics), [Session 017](../../00_architecting_sessions/017-storage-history-and-delivery.md) and [UF-35, UF-36 and UF-38](inventory.md).

## Phase 3.8 · Sites and shared workspace navigation

### 3.8.1 · Entering and leaving a Site

**P-209 · CEO approved navigation.** Give Sites one primary sidebar destination and the equivalent mobile drawer entry. Keep the personal dashboard private and focused on personal inventory. A dedicated list lets people check where they are going and what access they have before acting. Keep the list even for a single Site so its destination remains predictable.

**Illustrative walkthrough.** From Personal Dashboard, select **Sites**. Choose **Retail QA** from the list and open Workbench. The header reads **Sites › Retail QA › Configurations** and shows **Shared Site** and the current access level. The Sites entry stays active. Open a configuration in the Site Workbench or select Site datasets. Generation History remains secondary in the Workbench. All three views stay within Retail QA. A personal configuration with the same name stays private. Entering a Site never copies personal work or changes the destination of an existing draft.

Select **All Sites** to return to the list and restore focus to the original row when available. Select **Personal Dashboard** to return directly to private work. An explicit **Copy to Site** action remains separate under UF-29. Keep the Site name visible even with the sidebar collapsed or mobile drawer closed.

| Entry or event | Response |
|---|---|
| Individual opens Sites | List owned and shared Sites with name, ownership context and effective access. Offer Create Site. With no Sites, explain creation and invitation access. Distinguish loading and retry from an empty list. |
| Organization member opens Sites | Show the applicable organization and only accessible Sites. Any member can create a Site in that organization. Identify automatic administrative Read separately from explicit membership and respect additional grants. Return to organization Sites without offering a personal workspace. |
| Organization account has no memberships | Use UF-03. Allow only organization search, join request or application to create an organization. |
| Customer follows a resource link or uses browser Back | Restore the requested Site and resource only after checking current access. Show the workspace name and effective access before actions. Keep keyboard navigation and visible focus available. |
| Access is lost while viewing a Site | Remove inaccessible content and block old downloads immediately. Show “This Site is no longer available to you.” Announce the message and move focus to the authorized Sites list or UF-03. If access only changes, refresh the permitted actions. |

**Design checks.** Use two Sites with identically named configurations. Verify that opening one, returning to the list and entering the other never mixes resources. Test an invitation link after revocation, an administrator with automatic Read and a keyboard-only return on mobile. Do not infer editing, export or spending privileges from visibility.

**Still open.** Multiple-organization navigation and switching during active generation need separate decisions. Never silently move a run between workspaces. [Session 019 §9](../../01_product/sessions/019-requirements-and-roadmap.md#9-feature-spec--generation-interruption-configuration-autosave--resume) governs tab closure and logout.

**Sources and review.** [FS-005](../../00_architecting_sessions/007-gap-analysis.md#fs-005--user-accounts-private-dashboards-and-shared-sites), [Product §8](../../01_product/requirements.md#8-organization-accounts-and-sites), [P-198](030-design-initialization.md#personal-dashboard--uf-02) and [UF-03, UF-27–32](inventory.md). The same three executives returned read-only reviews without workers. COO reviewed entry and return, CTO identified the active-run question and CISO independently checked access revocation and accessible recovery. CoS integrated the proposal. No prototype test was performed.

### 3.8.2 · Sites listing page and available actions

**P-210 · CEO direction.** Use exactly three Site access levels throughout the product. This supersedes the separate combined permission in [Session 007](../../00_architecting_sessions/007-gap-analysis.md#fs-005--user-accounts-private-dashboards-and-shared-sites). Edit includes Read. Show one effective level per Site.

| Access | Capabilities |
|---|---|
| Read | View permitted Site resources. |
| Edit | Includes Read. Replicate or delete configurations and associated datasets, and invite members with Read or Edit. Existing snapshot restrictions apply. |
| Owner | Includes Edit. Manage existing permissions, revoke access and delete the Site. |

Invitations offer Read or Edit. Ownership follows Site creation and succession. An administrator with automatic Read and explicit Edit appears once under Edit. If that Edit grant is revoked while administrative access remains, show Read. Automatic Read alone does not establish Site membership.

**P-211 · CEO approved the listing with the P-210 correction.** Let customers find the right workspace, confirm access and open it. Keep management actions inside that workspace so the customer sees the Site name before changing access or deleting content.

**Page header.** Show **Sites**, the organization name where applicable and **Create Site** when eligible. Individual customers create independent Sites. Organization members create within their selected organization. Confirm eligibility and destination before starting creation. An unaffiliated organization account stays in UF-03.

**Finding a Site.** Default to all authorized Sites sorted A–Z by Site name. Provide labelled **Search Sites** by name and a **Your access** filter with All Sites (no filter), Read, Edit and Owner. Match the displayed access level exactly. Restrict suggestions, counts and results to authorized Sites. A Site appears once even when several grants apply.

| Site name | Site Owner | Your access | Action |
|---|---|---|---|
| Banking Validation | Sarah Mitchell | Edit | Open Site |
| Healthcare Testing | James Wilson | Read | Open Site |
| Retail QA | You | Owner | Open Site |

These fictional examples show an individual account. For an organization, distinguish the owning organization from the person holding the Site Owner role. Identify automatic administrative Read in text without implying membership. Show only the highest applicable level in Your access. Distinguish duplicate names with owner or organization and a short Site reference if still ambiguous.

**Opening and returning.** Use one keyboard-accessible Open Site link per row with the Site name and distinguishing context in its accessible name. Recheck access before showing content. Return through All Sites or browser Back with search, filter and focus restored if still authorized. If access was lost, remove the entry, announce the change and focus the list heading. On mobile, stack the same labelled fields with a 44 px minimum touch target.

**Actions inside the Site.** Owners and members with Edit can invite. Only the Site Owner can change or revoke existing permissions or delete the Site. Keep those controls off the list. See P-213 for placement.

| State | Response |
|---|---|
| No accessible Sites | Explain how to create a Site or use an invitation. Show Create Site when eligible. |
| Search or filter has no matches | Announce “No matching Sites” and offer Clear filters to reset both controls. |
| Loading or failed | Announce loading. On failure, offer Retry and preserve the search and filter. |

**Review checks.** Test two Sites called Retail QA with different owners, an administrator who also has an explicit grant, a revoked result opened from browser Back and an empty filtered list on mobile. COO reviewed action placement, CTO reviewed access and return behavior, and CISO independently reviewed accessible controls and privacy. Same read-only executive configuration, zero workers. CoS checked the listing against [Product §8](../../01_product/requirements.md#8-organization-accounts-and-sites) and [UF-27, UF-28, UF-30 and UF-32](inventory.md). No implementation or user testing.

### 3.8.3 · Site creation workflow

**P-212 · CEO approved as proposed.** Use a short dialog from **Create Site** in the Sites header or empty state. Keep the list and filters in place behind it. Give the customer a chance to check ownership before creating anything. Inviting collaborators is a separate action inside the Site.

1. **Confirm the destination.** Display the current account context as read-only text. For an individual, show “You’ll own this Site. Your personal configurations and datasets stay private.” For an organization, show “Northwind owns this Site and its contents. You’ll manage it as Site Owner. Northwind’s Owner and Administrators can read it.” Substitute the selected organization’s name. Require a clear, eligible destination before submission. Never default to another organization.
2. **Describe the Site.** Focus **Site name (required)**. Provide **Description (optional)** for the purpose of the workspace. Reject a name that is blank after trimming spaces. Announce “Enter a Site name” at the field. Allow intentional duplicate names and distinguish accessible Sites by owner, organization or short reference as in P-211. Do not reveal inaccessible matches. Exact character limits remain open.
3. **Cancel or create.** Cancel or Escape before submission returns focus to the invoking control with the list unchanged. Keep keyboard focus inside the open dialog. On **Create Site**, verify the destination and current membership again. Announce “Creating Site…” and prevent repeat submission.
4. **Open the confirmed Site.** Assign the creator the Owner role and preserve creator attribution. For an organization, ownership remains with the organization. Open the new empty workspace with focus on its heading and announce “Retail QA created.” Offer **Create configuration** and **Invite members** as optional next steps. No automatic copy, invitation, generation or change to personal inventory. Existing organizational Read access applies immediately.

| Exception | Recovery |
|---|---|
| Recoverable error | Keep both fields intact and explain how to retry. |
| Creation outcome unknown | Check whether this submission succeeded before allowing a retry. Open the confirmed Site once. A matching name alone cannot identify it. |
| Access or destination changes | Stop submission to the old destination. Recheck access before displaying any result. Return to eligible Sites or UF-03 if membership ended. Never redirect the submission to a different workspace. |

**Checks.** Cancel from a filtered list, submit a blank name, create two identically named Sites intentionally, retry after a lost response and lose organization membership while the dialog is open. Verify that one submission creates at most one Site and that only intentional invitations add members.

**Review.** [UF-27 and UF-28](inventory.md), [FS-005](../../00_architecting_sessions/007-gap-analysis.md#fs-005--user-accounts-private-dashboards-and-shared-sites) and [Product §8](../../01_product/requirements.md#8-organization-accounts-and-sites) govern ownership and access. COO reviewed the short flow, CTO reviewed duplicate names and uncertain submissions, and CISO independently reviewed ownership disclosure and keyboard recovery. Same executive configuration, read-only, zero workers. CoS integrated the proposal. No prototype or runtime testing.

### 3.8.4 · Site Overview and internal navigation

**P-213 · CEO approved as proposed.** Open Site and successful creation both lead to **Overview**. A direct link opens its authorized destination within the named Site. Keep the existing sidebar and header. Expand the active Sites section to show the current workspace destinations. Keep **All Sites** available above them and **Personal Dashboard** available for individuals. Show the Site name, Shared Site label and current access in text even when the sidebar is collapsed. Indicate the active page in the mobile drawer and header.

**Overview.** Show the optional description, current Site Owner and owning organization when applicable. Identify automatic administrative Read separately. Two linked inventory totals help the customer choose the next destination. Count each accessible retained configuration once across versions and each accessible retained complete dataset once across formats. Include authorized copied resources in inventory with their imported status in the lists. Copying never counts as a new generation. Keep personal statistics and other Sites out of these totals.

| Destination | Access | What opens |
|---|---|---|
| Overview | Read, Edit, Owner | Site identity, access, description, linked Configurations and Datasets counts and permitted actions |
| Workbench | Read, Edit, Owner | Site Configurations list. Keep Generation History as a secondary Workbench button. Show imported snapshots as immutable, including for the Owner. |
| Datasets | Read, Edit, Owner | Site dataset inventory. Verify permissions separately for downloads and other actions. |
| Members | All Site members | P-216 opens the collaborator directory to all members. Only the Site Owner manages membership and pending invitations. Edit can invite directly from Overview. |
| Site settings | Owner | Site details and a separate deletion action with confirmation. See P-217–219 for editing and deletion. |

**Example.** Retail QA shows 12 configurations and 24 datasets. Select **12 configurations** to open Retail QA → Workbench → Configurations. Open a copied configuration to inspect its snapshot. An editor can choose Replicate to create an editable version with a new identity. Browser Back restores the prior authorized list and then Overview. The Site stays visible throughout.

**Empty and restricted states.** A new Owner sees Create configuration and Invite members per P-212. Offer the same shortcuts to Edit. Read sees a clear empty message without creation controls. Do not grant generation, export or spending rights through navigation. Distinguish loading and retry from zero. If an Owner becomes a reader, remove restricted actions and move focus to Overview if needed. On loss of all access follow P-209. Announce changes and verify keyboard, touch, deep links and two identically named Sites.

**Open decisions.** P-213 covers navigation and shortcuts. Generation authority, organization switching and switching during active generation remain separate.

**Review.** [Session 015 §3.8](../../00_architecting_sessions/015-workbench-architecture-and-workflow.md#38-generation-history-navigation-and-organization), [Product §8](../../01_product/requirements.md#8-organization-accounts-and-sites) and [UF-27–32](inventory.md). COO reviewed the landing view, CTO checked Workbench and permission boundaries, and CISO independently reviewed privacy and accessible navigation. Same read-only executive configuration, zero workers. CoS integrated the recommendations. No prototype testing or implementation.

### 3.8.5 · Site membership and invitation workflow

**Established rules.** Owners and Editors may invite with Read or Edit from Overview. All Site members can view Members. Valid acceptance grants access immediately without another approval. Only the Owner can change or revoke an existing membership. A Site invitation cannot grant ownership, organization membership or spending rights.

**P-214 · A · CEO approved invitation flow.** Select **Invite members**. Show the Site and owning organization if applicable. Enter one recipient email address and select **Read** by default or **Edit**. Explain that Edit includes inviting others and deleting configurations and associated datasets. Choose **Create link**, then **Copy link** to share it directly. Show expiry and confirm copying. If clipboard access fails, offer a selectable link. The application sends no automatic email. Invitation feedback must not reveal private account information beyond the authorized directory.

**P-215 · B · CEO approved with revised expiry.** Bind each link to one Site, recipient email and access level. Expire it 21 days after creation or on first successful acceptance, whichever comes first. The Owner can revoke it sooner. Opening a link does not consume it. Ask the recipient to sign in or register with the appropriate account type and verify the matching email. Preserve the return path through sign-in. For an organization Site, require current membership in that organization. After eligibility checks show the Site, organization where relevant, inviter and offered access. On **Join Site**, recheck eligibility, identity, invitation status, Site availability and inviter authority. Open Overview with the granted level. Cancel leaves membership unchanged.

**P-216 · C · CEO directed shared visibility and Owner-only management.** All Site members can see their current collaborators, including names and Site access levels. Automatic organization Read alone does not confer Site membership. Keep pending invitations and management controls visible only to the Site Owner. The Owner can see join dates, change Read or Edit access and remove members with confirmation. Editors retain Invite members on Overview. Show pending recipient, offered access, inviter and expiry with **Revoke invitation**. Replacing a pending invitation invalidates its old link. Removing a member invalidates outstanding invitations for that person. Revoking an unused link does not remove an accepted member.

| Case | Expected outcome |
|---|---|
| Existing member opens a different grant | Keep their current role and offer Open Site. A Reader cannot become an Editor through an invitation. Refer changes to the Owner. |
| Organization administrator has automatic Read only | Allow an explicit membership if eligible. Removing it leaves automatic Read while the administrative role remains. Distinguish this in the confirmation. |
| Signed in with the wrong account | Offer Switch account without revealing the intended address or private Site details. |
| Expired, revoked, already consumed or unavailable | Grant no new access. Provide a neutral message with a route to Sites or instructions to ask for a fresh invitation. Invalidate pending links when the inviter loses invitation rights. |
| Owner removes access | Remove the explicit grant immediately and block inaccessible content and prior downloads. Preserve any independent authorized access. |

**Review checks.** Test forwarded links, repeated acceptance, a revoked inviter, an existing Reader invited with Edit and an organization member leaving before acceptance. Include keyboard navigation, visible labels, announced copy and error feedback and focus return. Test acceptance just before expiry and rejection at 21 days. Registration verification keeps its separate deadline. Verify that Read and Edit members see collaborators without pending recipient emails or management controls.

**Evidence.** [Session 007 FS-005](../../00_architecting_sessions/007-gap-analysis.md#fs-005--user-accounts-private-dashboards-and-shared-sites), [Product §8](../../01_product/requirements.md#8-organization-accounts-and-sites) and [UF-28 and UF-31](inventory.md). COO reviewed the flow, CTO checked acceptance and access transitions, and CISO independently reviewed privacy and accessibility. Same read-only executive configuration, zero workers. CoS integrated the proposal. No invitation was sent or feature implemented.

### 3.8.6 · Site settings and deletion

**CEO approved all three decisions as proposed.** Only the current Site Owner can use Site settings.

**P-217 · A · Site details.** Open Site settings as the current Site Owner. Edit the required nonblank name and optional description. Display the current Site Owner, owning organization when applicable and Site ID as read-only context. Save changes explicitly or cancel to restore saved values. Confirm success and update the list and workspace header without changing membership, resources or links. Retain input on recoverable errors. Check access again on save. A change of Owner closes restricted controls.

**P-218 · B · Permanent deletion.** Separate Delete Site from ordinary edits. Identify the exact Site by current name, organization or individual owner and short reference even when names match. Show the affected configuration and dataset counts when available. Explain that Site configurations, generation sessions, history and datasets including ZIPs will be permanently removed for everyone. Personal originals and independent copies elsewhere are unaffected. Access ends immediately. The existing 30-calendar-day purge window for applicable backups and replicas offers no restoration period.

Open with focus on Cancel. Require the labelled confirmation field **Type DELETE** and a final **Permanently delete Site** action. Cancel or Escape restores focus to the trigger. Recheck the exact Site, current Owner and generation state on confirmation. If the context changed, stop and refresh. Prevent repeated submission. If the outcome is unknown, verify it before retrying. On success immediately invalidate member access, all pending invitations and download links. Clear the workspace, return to the authorized Sites list and announce deletion.

**P-219 · C · Active generation.** Block deletion while a run is active in that Site. Link to Generation Progress and allow the Owner to return after the run ends. Never silently cancel a run or schedule automatic deletion. Require a fresh confirmation afterward. Other Sites’ runs do not block this action.

**Checks.** Use two identically named Sites, cancel a deletion, remove ownership during confirmation, start a run during confirmation and retry an old invitation after deletion. An organization administrator with only automatic Read cannot delete. Explicit Site deletion is distinct from succession when an organization Site Owner leaves.

**Review.** [FS-005](../../00_architecting_sessions/007-gap-analysis.md#fs-005--user-accounts-private-dashboards-and-shared-sites), [Session 017](../../00_architecting_sessions/017-storage-history-and-delivery.md), [Product §8](../../01_product/requirements.md#8-organization-accounts-and-sites) and [UF-31–32](inventory.md). COO reviewed settings and confirmation, CTO reviewed rename and active-run cases, and CISO independently reviewed directory privacy and accessible deletion. Same read-only executive configuration, zero workers. CoS integrated the proposal. No runtime testing or Site changes.

### 3.8.7 · Copy to Site and Replicate

**CEO approved all three workflow decisions.** [UF-29](inventory.md) connects private configurations with shared work. [FS-006](../../00_architecting_sessions/007-gap-analysis.md#fs-006--copy-configuration-to-another-site) and P-021 establish independent immutable copies and editable replicas. The following choices concern the customer workflow.

**P-220 · A · Choose what to share.** In personal Workbench, select **Copy to Site** on a saved configuration. Show the exact saved version and require an explicit choice when several exist. Copy one version per operation with its associated retained datasets and remaining Generation History. Show only eligible destinations where the customer has Edit or Owner access. Distinguish same-name Sites by ownership and Site ID. Select one destination per confirmation. Repeat for another independent copy. This flow grants no new transfers between Sites, organizations or account types.

**P-221 · B · Review and confirm.** For example, Retail Orders v2 → Retail QA (Site ST-004821, Owner Sarah Mitchell). Display the actual dataset and history counts, a list of included items and storage required when verified. State that people with access to the destination can see the shared material according to their permissions. Explain that the snapshot will stay unchanged even if the original changes or is deleted. Cancel returns focus to the source. **Copy to Site** rechecks access, source version, included items and destination capacity. If the selection changed, refresh the review before proceeding.

- Include retained datasets even if their history was separately deleted. Preserve existing deletion markers without reconstructing deleted content. If an expected retained file is missing, stop and offer retry. Never silently share an incomplete snapshot.
- Announce progress and prevent duplicate submission. If access or storage is insufficient, explain the issue and allow a different eligible destination. Verify an uncertain result before retrying. Do not expose partial work.
- Stay in the source workspace on success. Offer **View copy** to open the destination snapshot. Label it **Imported · Read-only** and mark copied history as imported. No generation has occurred.

**P-222 · C · Create an editable Draft.** In the Site, Edit and Owner can select **Replicate** on the snapshot. Show source version, current Site and an editable new configuration name. **Create Draft** opens a separate configuration in that Site’s Workbench. Preserve source attribution without exposing private links. The source retains its results and history. The Draft starts without inherited results, Generation History or approval. Only a subsequent separately approved generation produces a new run and history entry under [Session 015 §3.8](../../00_architecting_sessions/015-workbench-architecture-and-workflow.md#38-generation-history-navigation-and-organization).

**Checks and review.** Copy v2 while a v3 Draft exists, verify v3 stays private, change the original, then replicate the snapshot and verify all three remain independent. Test duplicate names, a revoked destination and history-only deletion. COO reviewed the experience, CTO checked storage, versions and retry behavior, and CISO independently reviewed disclosure and accessible confirmation. Same read-only executive configuration, zero workers. CoS integrated the proposal. No implementation or runtime testing.

## Phase 3.9 · Dataset management

### 3.9.1 · Datasets list and available actions

**CEO approved 3.9.1 A–C as proposed.** A tester needs to retrieve the right file among several runs or find a large file to manage storage. Use one layout with separate inventories. Personal **Datasets**, **View all datasets** from Recent Datasets and **Manage datasets** from Usage open the personal list. Site Overview and Site navigation open that Site’s list. Show “Personal › Datasets” or “Sites › Retail QA › Datasets” with current access. Never combine workspaces in results or counts.

**P-223 · A · Inventory.** Show one row per accessible, retained, complete Check-All-accepted dataset, newest completion first. Show configuration and version, a short dataset ID, localized generation date and time, total rows, included formats and ZIP size. Repeat runs have distinct IDs. Multiple formats and downloads do not add rows. Include results from archived configurations and after history-only deletion. Omit previews, failed, cancelled and deleted results. Label Site copies **Imported** and retain the original generation time. Do not expose unauthorized source links. ZIP size describes the download, not the full storage charge.

**P-224 · B · Finding a file.** Search by configuration name or dataset ID. Filter by date range and included format. In Sites, also filter by Generated here or Imported. Sort by generation date, total rows or ZIP size. Break ties by dataset ID. Preserve filters and focus when returning to the same authorized workspace. Offer Clear filters for no matches and Retry on failure. For an empty inventory, explain when accepted results appear and link to Workbench. Announce loading and result counts. On mobile stack labelled fields, with keyboard-accessible sorting and actions.

**P-225 · C · Actions.** Open details from the dataset name, ID or View details menu action. Show **Download ZIP** when authorized and use a labelled menu for View configuration, View history and Delete dataset when applicable. Only link to accessible, retained records. Never reconstruct erased history. Require separate confirmation for deletion. Verify current authorization and file integrity on retrieval, issue a fresh temporary link to the same ZIP and allow downloads at the storage limit. If verification fails, block download and explain recovery. A visible row alone grants no export or deletion right.

**Walkthrough.** Generate two Retail Orders v2 datasets on the same day. Download the older ZIP twice and delete only its history entry. Both datasets remain listed. The older one has no history link. Copy v2 to Retail QA and verify both Site files show Imported without creating a generation event. Sort largest first and return from details. Revoke Site access and confirm no stale details or file access remain.

**Sources.** [P-204](#phase-36--recent-datasets), [P-207–208](#phase-373--usage-page-metrics), [P-213](#384--site-overview-and-internal-navigation), [P-220–222](#387--copy-to-site-and-replicate), [Session 017](../../00_architecting_sessions/017-storage-history-and-delivery.md) and [UF-24–25, UF-35–36 and UF-38](inventory.md). Detailed dataset view and deletion confirmation follow separately. COO reviewed the list and actions. CISO independently reviewed privacy and accessibility. After the initial CTO check stalled, CTO confirmed feasibility from prior reviews of P-204 and FS-006. Same read-only executive configuration, zero workers. CoS checked manifest and file metadata in Session 017. No runtime testing.

### 3.9.2 · Dataset Details page

**CEO approved 3.9.2 A–C as proposed.** A tester has two runs of Retail Orders v3 and wants to confirm the correct package before downloading. Open a dedicated, linkable page for the selected dataset in the active workspace. Keep Datasets active. The page describes the saved result even if a newer configuration version exists.

**P-226 · A · Identify the result.** Lead with Back to datasets, the personal or named Site context, configuration name and exact version, dataset ID and authorized **Download ZIP** action. Show the original generation date and time, Check-All acceptance, total rows, included formats and ZIP size. Identify Site imports in text and show permitted attribution. Keep validation of generated data distinct from file integrity, which is checked on retrieval.

**P-227 · B · Inspect the contents.** Show a table with readable headers and one row per included table. Use only verified retained metadata. Example for a 100,000-row dataset exported twice within one ZIP:

| Table | Rows | Formats |
|---|---:|---|
| Customers | 10,000 | CSV, JSON |
| Orders | 30,000 | CSV, JSON |
| Order items | 60,000 | CSV, JSON |

Count each table once across formats. If table counts are unavailable, label them unavailable and retain the verified summary. Do not infer counts from a current configuration or recreate deleted history. Use labelled stacked rows on narrow screens. No automatic record preview or internal diagnostics.

**P-228 · C · Actions and recovery.** Use the approved list actions. View configuration opens the exact authorized version or Site snapshot. View history opens only a retained, authorized entry. Keep Delete dataset in a separate menu with explicit confirmation. Download ZIP reuses the original package after current access and integrity checks. Announce progress and failures. If integrity fails, block delivery and offer retry or support. Back to datasets restores the filtered list, sort, position and focus when opened from that list. A direct visit returns to the matching workspace list.

| Check | Expected behavior |
|---|---|
| Same configuration and version, different runs | Each ID opens its own package, timestamp and counts. |
| Only history deleted | Details and authorized download remain. Omit the history link and deleted metadata. |
| Imported Site result | Show Imported and the original generation time. Never expose a private source link or imply another run. |
| Access lost or dataset removed | Clear stale details and actions, announce unavailability and return to an authorized destination. A temporary lookup failure instead offers Retry. |

**Evidence.** [P-223–225](#391--datasets-list-and-available-actions), [Session 017](../../00_architecting_sessions/017-storage-history-and-delivery.md) and [UF-24–25, UF-35–36](inventory.md). COO reviewed the page and return path, CTO flagged that per-table counts require verified retained data, and CISO independently reviewed accessible presentation and privacy. Same executive configuration, existing evidence only, zero workers. CoS integrated the proposal. No runtime testing.

### 3.9.3 · Dataset preview capability

**CEO approved 3.9.3 A–C as proposed.** A tester wants to check the saved Orders columns and example values before downloading a large ZIP. This is an inspection of an accepted result. The [Workbench preview](../../00_architecting_sessions/015-workbench-architecture-and-workflow.md#34-preview-behavior) continues to reflect configuration settings during Steps 4 and 5.

**P-229 · A · Open on request.** Add **Preview rows** beside each supported table in Dataset Contents. The initial page loads metadata only. Selecting Orders opens one inline read-only panel below the table list. Show dataset ID, table name and original column headings. Selecting another table replaces the panel and clears the previous rows. Close preview returns focus to the invoking button. Keep Download ZIP available when authorized.

**P-230 · B · Show the first 25 saved rows at most.** Preserve original order for the selected table. Display “Showing the first 25 of 30,000 rows” or “Showing all 8 rows” when verified. If the total is unknown, show only the count displayed. The first rows do not establish the distribution of the full dataset. Show a single table view across equivalent formats. Distinguish nulls from empty strings and let users expand long values. Keep horizontal scrolling inside the labelled table with keyboard access and visible focus. Allow one read-only preview at a time. No editing, pagination, generation, new history entry or inventory change.

**P-231 · C · Access and recovery.** Require current download permission for the exact retained result before each preview. Apply the active Site’s permissions to imports. Check integrity before showing values. No rows are exposed by list visibility alone. Clear visible data immediately on revocation or deletion. Preserve authorized previews after history-only deletion without reconstructing history. Announce loading, result counts and errors. Distinguish a verified empty table from an unsupported format or failed retrieval. Offer Retry on transient failure and an authorized ZIP download if preview alone is unsupported. Block both actions on failed integrity verification.

**Checks.** Test 0, 8, 25 and 26 rows, wide tables, switching tables before loading finishes, an imported dataset, two versions of the same configuration and revoked access. Never substitute generated examples for unavailable rows. Whether each retained format supports efficient, ordered extraction remains a Stage 04 feasibility question.

**Review.** [Session 017](../../00_architecting_sessions/017-storage-history-and-delivery.md), [P-226–228](#392--dataset-details-page) and [UF-25](inventory.md). COO reviewed the interaction, CTO reviewed the extraction constraint and CISO independently reviewed authorization and accessibility. Same read-only executive configuration using existing evidence, zero workers. CoS issued the usage warning at 76% of the five-hour window. No implementation or runtime testing.

## Session evidence

Clean main matched GitHub at 06c9f31 on startup. Account usage was 2% five-hour and 20% weekly. CoS integrated Phases 3.5–3.9.3. COO led the experience review, CTO checked version handling, retained files and credit preflight, and CISO independently reviewed access and accessible recovery. All three returned read-only reviews with no workers. OpenAI GPT-6.2 Sol, Advanced medium requested for each bounded review. Actual runtime details and assignment usage were not independently observable. No spending or implementation. For Phase 3.7.3, COO reviewed metric scope, CTO checked counting and CISO independently reviewed deletion and accessibility. All three recommended separate approval for retaining aggregate counts. Reviews covered design documents only. CoS recorded the subsequent CEO-approved sidebar revision. Its interaction design still needs prototype testing. [Prompt Log](../../02_research/prompt-log.md) R02-001–004 remain completed for desk scope. No executable prompt or release.

### Assignment and review evidence

All three executives returned. No open assignments, workers, substitutions or CoS-launched fallback workers. Branch reviews covered design documents. No Engineering or Data & Generation work required independent QA. CISO reviewed privacy and accessible interactions independently. No participant, prototype, browser or production validation occurred.

| Role and task | Requested provider, model, tier and effort | Observed model and effort | Launch and rationale | Evidence | Review and remaining work |
|---|---|---|---|---|---|
| COO · customer experience | OpenAI GPT-6.2 Sol, Advanced medium | Unknown | Successful, 0 workers, direct flow review | [Inventory](inventory.md), [Sites](#phase-38--sites-and-shared-workspace-navigation), [datasets](#phase-39--dataset-management) | CoS integrated CEO revisions. COO owns future walkthroughs. |
| CTO · feasibility | OpenAI GPT-6.2 Sol, Advanced medium | Unknown | Successful, 0 workers, scoped checks | [Sharing](#387--copy-to-site-and-replicate), [inventory](#391--datasets-list-and-available-actions), [preview](#393--dataset-preview-capability) | Initial 3.9.1 follow-up stalled and was interrupted. Same CTO returned findings from prior evidence. Format extraction and performance remain unverified. |
| CISO · privacy and independent usability review | OpenAI GPT-6.2 Sol, Advanced medium | Unknown | Successful, 0 workers, focused review | [Invitations](#385--site-membership-and-invitation-workflow), [deletion](#386--site-settings-and-deletion), [preview](#393--dataset-preview-capability) | CoS incorporated access rechecks and accessible recovery. Test denial, keyboard focus and revocation in prototypes. |
| CoS · integration and closeout | Active desktop model, no override | Unknown | Primary session, coordinated 3 executives | [Decision log](../../_shared/decision-log.md#session-030-part-b--personal-dashboard), [requirements](../../01_product/requirements.md) | CEO approved through P-231. No pending acceptance for these design decisions. |

**Resources.** Account-wide five-hour and weekly usage started at 2% and 20%. Closeout opened at 78% and 31%. Final validation readings were 82% and 32%. CoS warned the CEO at 76% five-hour usage. Assignment-level estimates and actuals were unavailable. No additional spending authorized or initiated.

### Decision rationale and readiness

- The sidebar meter leaves space for the customer’s work. Separate lifetime totals explain why deleting files changes current storage without changing past activity. The CEO chose a quiet 20% warning.
- Three cumulative permissions remove the ambiguity of a combined role. The CEO extended the proposed seven-day link to 21 days and opened collaborator visibility to all members while retaining Owner control. [Research 029](../../02_research/sessions/029-organization-purchasing.md#organization-accounts-and-sites) governs organization ownership and succession.
- Explicit copy review prevents accidental sharing of outputs and history. Replicate creates a separate editable Draft. A bounded, on-demand preview keeps records off the initial details page. The first rows may not represent the full distribution.

**Artifacts.** This record, [flow inventory](inventory.md) and [roadmap](../roadmap.md) trace the approved direction. Updated [root](../../CONTEXT.md), [Design](../CONTEXT.md) and [flow](CONTEXT.md) context, Product requirements, decision log, [Prompt Log](../../02_research/prompt-log.md) and [Command Center](../../command_center/data/project.json). The reviewed preview proposal was at 0ebfc80. This 03-R2 revision records approval. Examples and proposed copy remain illustrative. No wireframes, design system or prototypes changed.

**[Development Planning](../../04_development_planning/CONTEXT.md) is not ready.** COO owns the flows below. Before acceptance, validate with CTO and CISO against this revision and [Product §§4–8](../../01_product/requirements.md#4-workbench-and-interruption).

| Direction | Validation and dependencies |
|---|---|
| P-203–208 · Return and usage | Test first save, separate versions, repeat downloads, deletion and unavailable balances. Resolve metering, storage scope and interrupted-run accounting. |
| P-209–222 · Collaboration | Test duplicate Site names, invitation expiry, revoked access and downloads, succession, active-run deletion block and independent snapshots. Resolve organization switching, tied tenure, attribution after closure, spending and transfer authority. |
| P-223–231 · Dataset access | Test filtered return, imported results, missing history, wide tables, 0/25/26 rows and revocation during preview. Verify per-format extraction, integrity, performance and export permissions before implementation. |

## Next Session Handoff

**Session 030 Part C · Stage 03 Design · User flows · Phase 3.9.4 — Dataset Deletion Workflow.** Paused at CEO request. Resume only when requested under [03-R1](../../_shared/codex-session-prompts.md#03-r1-design-session-starter-prompt). No Phase 3.9.4 design or execution has begun.

1. CoS refreshes branch, live resources and staffing. Read [P-203–231](../../_shared/decision-log.md#session-030-part-b--personal-dashboard), [Dataset Details](#392--dataset-details-page), [preview](#393--dataset-preview-capability), [UF-25, 34–36 and 38](inventory.md) and [Session 017](../../00_architecting_sessions/017-storage-history-and-delivery.md). Preserve P-184–202 from Part A.
2. COO maps deletion from the list and details. Preserve separate explicit confirmation, configuration retention, existing history marked Dataset Deleted, immediate access loss and the 30-day purge rule. Distinguish history-only deletion and Site deletion. Do not inherit the Site-specific typed confirmation by default. Test inventory versus lifetime counts.
3. CTO checks stale links, interrupted requests and storage updates. CISO checks scoped permissions, preview clearance and accessible cancellation and recovery. Return unresolved policy choices to the CEO. Then continue the Part A sequence of support, profile controls and notifications.
4. R02-001–004 v1 remain Completed for desk scope. No new executable prompt, readiness transition, eligible batch, execution or implementation release. No new approvals needed to close Part B.
