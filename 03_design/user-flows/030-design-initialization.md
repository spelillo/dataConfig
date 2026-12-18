# Session 030 Part A · Design initialization and user flow planning

**Closed under [03-R2](../../_shared/codex-session-prompts.md#03-r2-design-session-ender-prompt) · Stage 03 · User flows · December 18, 2026**

The CEO requested a complete Design workstream plan, customer journey inventory and deliverable sequence. The [roadmap](../roadmap.md) organizes all four areas. The [inventory](inventory.md) names the actors, actions, outcomes and exceptions. The [worked example](first-delivery.md) follows an individual tester from registration through a second accepted file. These are internal design materials. The opening brief requested no new Product decision or explicit FEATURE SPEC.

## Part A outcome

The COO-led plan covers 41 journeys. The CEO then refined the individual customer path through dashboard quick actions. The [decision log](../../_shared/decision-log.md#session-030--registration-sequence) records 19 decisions and directives, P-184–202. [Part B starts at Recent Configurations](#next-session-handoff) when requested. Stage 03 remains in progress.

**Design problem.** A first-time individual needs a usable dataset without committing to a single industry. On return, the same person needs to find a saved draft, distinguish a new run from another download and change a rule without losing earlier work. [Research 027](../../02_research/customer-discovery/027-followup.md) suggests repeat testing is worth exploring. The [028 paired exercise](../../02_research/customer-discovery/028-validation.md) supplies the discount-rule example. Neither demonstrates buyer demand, faster completion or product throughput.

| Decision group | Why this direction was selected | Still open |
|---|---|---|
| P-184–191 · Registration | Account type first clarifies ownership before entry. Three methods support different sign-in preferences. One visible-on-demand password field avoids retyping. A link with automatic recognition lets the customer return to the original tab. | Provider verification exceptions, recovery, terms, MFA and post-beta policy. The CEO chose P-189 for beta despite the CISO recommendation. |
| P-192–197 · Onboarding | One skippable page minimizes setup. Equally weighted selections accommodate several industries without assigning importance by entry order. One shared description avoids repeated questions. | Custom-name validation, limits, matching details and how context affects individual configurations. |
| P-198–202 · Dashboard | Hybrid navigation preserves workspace access. The first save is the first opportunity to resume work. Current totals reflect accessible inventory while Usage carries lifetime activity. Contextual actions identify the affected item. | Recent lists, exact quick-action priority, statistics drill-downs, credit units and storage measurement. |

## Startup and scope

- Started on clean main tracking origin/main. Local HEAD and GitHub main matched at 06143b0ea08050432a904c8236c608e08e69e7bc. Design contained only context and placeholders. No surviving assignments identified.
- Applied [Product requirements](../../01_product/requirements.md), [release roadmap](../../01_product/roadmap.md), [decision log](../../_shared/decision-log.md) through P-183, relevant Architecting specifications and the [029 handoff](../../02_research/sessions/029-organization-purchasing.md#next-session-handoff). Session 019 controls launch, interruption and free retention. Session 029 controls organization access and succession.
- [Prompt Log](../../02_research/prompt-log.md) checked for duplicates. All four Research v1 entries completed for desk scope. No ready queue, milestone release or implementation. No fieldwork, customer commitments or spending.
- Local Markdown, Git and JSON tools sufficed. Checked available integrations, skills, model and reasoning controls and four live slots. Agent launches supported. Nested staffing was unnecessary and untested. OpenAI GPT-6.2 Sol, Advanced medium requested for each executive for bounded document analysis under the assignment matrix. CoS used the active desktop model. Actual runtime versions, effort and per-assignment usage were not independently observable. Account windows opened at 34% five-hour and 9% weekly, below warning levels.

## Assignment and review evidence

| Role and assignment | Requested provider, model, tier and effort | Observed model and effort | Launch and rationale | Evidence | Review and disposition |
|---|---|---|---|---|---|
| COO · experience lead | OpenAI GPT-6.2 Sol, Advanced medium | Unknown | Successful, zero workers, direct planning | [41 flows](inventory.md), initial review at 3a4769c | COO checked IDs, paths and combined plan. CoS verified coverage and added multi-format clarity. |
| CTO · feasibility | OpenAI GPT-6.2 Sol, Advanced medium | Unknown | Successful, zero workers, focused review | [Walkthrough](first-delivery.md) and [roadmap](../roadmap.md) | CoS retained preflight before approval and pilot before full generation. Pilot ordering against approval and disconnect handling remain open. |
| CISO · privacy, independent usability and accessibility review, password follow-up | OpenAI GPT-6.2 Sol, Advanced medium | Unknown | Successful including follow-ups, zero workers, independent review of planning material | [UF-15 and UF-40](inventory.md), [security follow-up](#passwords-and-sitewide-input-safety) at ae995b4 | CoS added save, focus, status and denial checks. CISO verified the corrected local privacy gate before transfer. Password recommendation superseded for beta by CEO decision 41cf193. |
| CoS · integration and CEO discussion | Active desktop model, no override | Unknown | Primary session, four slots including executives | [Requirements](../../01_product/requirements.md), [Product roadmap](../../01_product/roadmap.md), decisions 786d583 through fbe81c1 | Reconciled decisions and proposals. Later dashboard refinements await prototype review. |

All three executives returned. No outstanding agent assignments, fallback, substitution or additional spending. The initial review applies to planning artifacts, not later screen designs or production controls. No Engineering or Data & Generation output required independent QA. No new explicit FEATURE SPEC in Part A.

**Resources.** Account-wide five-hour usage rose from 34% at startup to 96% at final validation, weekly from 9% to 19%. The last reading before closeout was 62% and 14%. The initial closeout reading of 92% and 18% exceeded both warning and restriction thresholds. CoS alerted the CEO and restricted remaining work to essential closeout. Per-assignment estimates and actual usage are unavailable.

## Registration sequence

**P-184 · CEO approved.** Immediately after Get Started, show Individual and Organization. The visitor chooses one before entering any registration information. Individual leads to the individual registration form.

**P-185 · CEO approved.** Starting with the initial beta, individual customers can register with Google, Microsoft or email and password. This decision covers individual registration only.

**P-186 · CEO approved.** Require first name, last name and email address for individual registration. Email is the login identifier. No separate username. Proposed provider experience — prefill available details and let the customer complete missing fields. Google and Microsoft handle their own passwords.

### Passwords and sitewide input safety

**P-187 · CEO direction.** Hash passwords managed by dataConfig. Use a dedicated password hashing method with a unique salt per password. Never store or log plaintext credentials. Evaluate [OWASP password storage guidance](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html) including Argon2id in Stage 04. No algorithm or parameters selected here.

**Initial password discussion before P-189.** The CEO proposed a minimum of eight characters with at least one uppercase letter, lowercase letter, number and symbol. [NIST SP 800-63B-4 §3.1.1](https://pages.nist.gov/800-63-4/sp800-63b.html) distinguishes password-only login (15 minimum) from passwords always used with another factor (eight minimum). It rejects mandatory character mixes. Recommend 15 for password-only login, support at least 64 characters, allow spaces, paste and password managers, reject common or compromised passwords at creation and reset, and rate-limit failed attempts. Show guidance before entry and actionable errors without echoing the secret. MFA, terms acknowledgement, verification and onboarding behavior remain open.

**P-188 · CEO directive to CISO.** Cover every text box across the site and every route by which untrusted input can reach SQL. Include account fields, search, filters, Workbench names and rules, dave inputs, imports, saved values reused later and administrative surfaces. Support legitimate punctuation such as O’Connor and O'Connor. Browser validation alone cannot enforce this boundary.

**Handoff for later stages.** CISO and CTO should map input paths to database operations in planning. Use [OWASP SQL injection prevention guidance](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html) to separate values from query structure with parameterized queries and restrict dynamic identifiers to approved mappings. Include SQL file generation in a separate output-safety review. Independent QA should verify coverage, safe handling of punctuation and rejection of unauthorized structural choices in TEST, then record findings and retest fixes. This is a prevention and verification requirement, with no implementation or testing claim.

**CISO review.** CISO acknowledged the directive and reviewed the registration and SQL controls directly (same requested executive configuration, no workers, account windows at 62% and 14% at assignment). Include least privilege, tenant isolation and safe errors without database details in review evidence. CISO recommends 15 characters for password-only login without a mandatory character mix. The review preceded the CEO’s beta decision.

### Beta password policy

**P-189 · CEO approved Option A for beta only.** Individual customers setting a dataConfig password must use at least 8 characters, including at least one uppercase letter, one lowercase letter, one number and one symbol. Google and Microsoft handle their own credentials. P-187 hashing remains required. The CEO selected this policy despite the CISO recommendation above. Post-beta rules remain open.

**Proposed form behavior.** Show the five requirements before entry and identify unmet rules in text. Test an otherwise valid seven-character password, exactly eight characters meeting every rule, and four examples each missing one required type. Provider sign-in should never prompt for the provider password inside dataConfig.

### Individual registration password field

**P-190 · CEO approved.** Email registration uses one password field with a Show/Hide toggle. Omit the confirmation field. The proposed interaction starts masked, switches between Show password and Hide password, and preserves the typed value and keyboard focus.

### Email verification

**P-191 · CEO approved.** Use a verification link that expires after 24 hours. The original registration tab automatically recognizes successful verification without a manual refresh or an extra confirmation click.

**Remaining proposals.** Confirm control of the login address before onboarding. For email registration, send a single-use, expiring verification link. For provider registration, skip the email only when the provider reliably establishes control of the exact address. [Google guidance](https://developers.google.com/identity/gsi/web/guides/verify-google-id-token) supports this for Gmail and qualifying verified Workspace accounts. For other Google addresses and [Microsoft sign-in](https://learn.microsoft.com/en-us/entra/identity-platform/id-token-claims-reference), confirm the address with the customer and use the same link flow. Request missing addresses and verify any edited address.

Show the destination, offer resend and correction, and invalidate superseded links. On expiry offer a fresh link. Confirm success in the original registration session or ask the customer to sign in on another device. Never merge identities based on matching email alone. Resend timing, retry limits and account recovery remain open. See [OWASP email verification guidance](https://cheatsheetseries.owasp.org/cheatsheets/Email_Validation_and_Verification_Cheat_Sheet.html).

### Individual onboarding

[Session 007 §2.8](../../00_architecting_sessions/007-gap-analysis.md#28-onboarding) establishes industry-first onboarding. Use industry and business context to suggest relevant templates and Library guidance. Keep intended use, structure, relationships, rules, volumes and formats in configuration.

**P-192 · CEO approved progressive onboarding for individuals.** Customers can skip initial setup entirely. During configuration, ask for missing industry or business context only when relevant to the current task. Skipping must allow customers to start a configuration without completing a separate onboarding form.

**P-193 · CEO approved.** Individual onboarding uses a single page. Guidance updates on that page to reflect the selected industry. Progressive onboarding and the option to skip remain in effect.

**Proposed first screen · UF-05.** After verification, welcome the customer by first name and ask which industries the customer works in. Offer a searchable list of 25 default industries and an optional short business description on the same screen. Explain how suggestions will use those answers. Allow Skip for now, including when no industry fits. Let customers revise context later. Defer the previously suggested experience-level question until there is a defined use for the answer.

The proposed routes both lead to the private dashboard with **Create your first configuration**. Offer relevant templates when available and keep schema import and building from scratch with dave available to everyone. Test whether a customer who skips can start a configuration without repeating setup.

### Industry selection · UF-05

**P-194 · CEO approved.** Start with one searchable dropdown containing the [25 established industries](../../00_architecting_sessions/002-the-library-workbench-and-generation-program.md). Match related terminology as well as names. Include “My industry isn't listed”.

**P-195 · CEO directed.** Support multiple selections. Place **Add another industry** beneath the dropdown. Each activation adds another instance of the same dropdown on this page. Include **Custom** in the initial dropdown and every added dropdown. This supersedes the earlier single-default proposal.

**P-196 · CEO approved.** All onboarding industry selections have equal priority, including Custom entries. Selection order conveys no preference. There is no primary industry.

#### Proposed interaction

1. Ask “Which industries do you work in?” Show one empty field labeled **Industry 1**. Support browsing alphabetically and searching by related terms, such as “online store” for Retail and E-commerce.
2. Use one always-available choice labeled **Custom** with “My industry isn't listed” as its explanatory text. Keep it visible even when search returns no matches. Selecting it reveals **Custom industry name** directly beneath that row. Offer the unmatched search text as an editable starting point. Never save a search as a new industry without selection.
3. Keep one **+ Add another industry** button below the last row, including any custom field. Append an empty row, announce it and focus its dropdown. Leave earlier selections, custom names and the business description intact. Let customers mix standard and distinct custom entries in any order.
4. Allow editing or removing any row. Name the remove control by row for assistive technology. On removal return focus to the nearest remaining dropdown and offer Undo. Clearing the last entry leaves one blank field. Keep **Skip for now** available.
5. Keep selected catalog entries visible in other dropdowns with an “Already selected” label. Check custom names against selected names ignoring case and surrounding whitespace. Show a local correction for duplicates or a missing custom name. Ignore untouched blank rows on Continue. Allow correction, removal or skipping without losing unrelated answers.
6. Update the example as selections change, without writing into the customer's description. Whether and how selections carry into each configuration remains open.

**Scope.** Custom captures private onboarding context. The broader reusable, versioned profiles in [FS-014-01](../../00_architecting_sessions/014-historical-data-and-privacy-preserving-profiling.md) remain proposed.

**Prototype checks.** Start with Custom, then add a catalog match and another custom name. Repeat with a catalog entry first. Check empty search results, duplicates, removal of the first entry, keyboard focus, narrow screens and Skip. Verify that guidance changes preserve the customer's text.

### Business or project description

**P-197 · CEO approved.** Offer one optional business or project description shared across all onboarding industries. Customers can continue without a description, including when they choose Custom.

**Proposed presentation.** Place one optional multiline field below **Add another industry**. Ask “What does your business do, or what are you building?” Explain that a sentence or two helps suggest relevant templates. Keep the example outside the field, so it stays visible while typing. Remind customers to omit personal data and confidential details.

For one industry, show a relevant example. For several, invite customers to explain whether the work overlaps or involves separate projects. Do not assume the industries belong to one business or favor the first selection. For Custom or no selection, a general prompt should work without a matching template.

Preserve their words through industry changes. Use the description as background for recommendations. Confirm any consequential ambiguity during configuration before applying a rule. Copy, length limits and how recommendations use this context remain open.

### Personal Dashboard · UF-02

**Established boundaries.** [Session 007](../../00_architecting_sessions/007-gap-analysis.md) keeps the dashboard private, supports reviewing and downloading completed output and places collaboration in Sites. [Product §4](../../01_product/requirements.md#4-workbench-and-interruption) requires dashboard resume for saved drafts. [Session 015](../../00_architecting_sessions/015-workbench-architecture-and-workflow.md) places the configuration list and secondary Generation History navigation in the Workbench.

**P-198 · CEO approved hybrid navigation.** Use a collapsible left sidebar for primary destinations and a top header for contextual actions, notifications and profile controls. Keep the same navigation across authenticated views. Exact destinations and mobile behavior remain open.

**P-199 · CEO direction for beta.** Refer to free generation usage as credits across all customer-facing surfaces. Never expose its internal dollar value in registration, onboarding, the dashboard, Workbench, usage pages, help, emails or alerts. “Beta credits” is the working label. A percentage remaining is proposed until credit units are defined. This does not change the internal limit or establish a conversion rate.

**P-200 · CEO approved.** The first successful configuration save immediately switches the Personal Dashboard to the returning experience. An autosaved Draft qualifies. Opening the editor, a pending or failed save, and signing in again do not trigger the transition. The customer can continue editing without a redirect.

#### Proposed dashboard behavior

Use one private dashboard. Base its content on available personal work, independent of sign-in count, onboarding completion and shared Site activity.

| Customer state | Main action | Supporting content |
|---|---|---|
| No personal work yet, even after a repeat sign-in | Create your first configuration | Explain reusable tables, relationships and rules. Open the Workbench creation choices for a template, schema import or building with dave. Omit empty statistics. |
| Saved Draft, even on the first visit | Resume the most recently edited draft | Show its name, saved step and last edit. Restore saved values. Keep New configuration available in the header. |
| Ready configuration without a draft | Review & Generate | Open the review page with the selected version. Require preflight and explicit run approval. |
| Accepted, available output | Review or download the latest dataset | Show its configuration, version and date. If a draft also exists, keep Resume prominent and display results below it. |
| Stopped or failed run | Review the outcome | Never resume the stopped job or offer partial output. A customer restart requires a new event and approval. |
| No remaining personal work after deletion | Create a configuration | Use neutral empty-state copy. Preserve any accessible history and credit status. |

Keep shared Sites separate. Display “Beta credits” consistently across states. When work is loading or unavailable, show loading or retry feedback before deciding that a workspace is empty. Test skipping onboarding, leaving before creating anything, returning to a draft, and retrieving an accepted file without generating again.

#### Dashboard statistics

**P-201 · CEO approved.** Show four current personal inventory totals on the returning dashboard. Exclude shared Site work. Show lifetime activity separately on the Usage page. Beta Credits remain separate.

| Statistic | Inventory definition |
|---|---|
| Configurations | Count each retained personal configuration once across Draft, Ready and Archived. Versions and autosaves do not add to the count. |
| Datasets | Count each retained, complete Check-All-accepted dataset once, regardless of format or repeat downloads. Exclude previews, failed and cancelled output. |
| Rows stored | Sum rows across all tables of those datasets once per dataset. Removing a dataset reduces this total. Deleting only its history entry leaves it unchanged. |
| Storage used | Show measured personal storage in MB or GB once the scope is defined. Metering and thresholds remain open under [Session 017](../../00_architecting_sessions/017-storage-history-and-delivery.md#38-storage-limits-and-long-term-usage-based-billing). |

Test the first Draft, another autosave, a multi-format dataset, repeat download, history-only deletion and dataset deletion. Use a loading state or retry action for unavailable figures. Lifetime metrics and their treatment after deletion remain open. This decision does not change retention rules.

#### Hybrid quick actions

**P-202 · CEO approved.** Keep **New Configuration** in the dashboard header, provide a dedicated **Continue Working** section for unfinished work and place contextual actions beside their configurations or datasets.

**Proposed details.** On the first visit also offer **Create your first configuration** in the welcome area. Both entry points open the same Workbench choices for templates, schema import and starting with dave.

Place other actions beside the item they affect. Show **Resume** for the most recently edited personal Draft with its name, saved step and last edit. Show **Review & Generate** beside Ready configurations and open review for that exact version. Preflight and explicit approval remain required. Show **Download ZIP** beside each available accepted result with its version and date. Recheck authorization and integrity on retrieval. A repeat download uses the existing file.

If a run needs clarification, surface **Answer question** above routine actions and open Generation Progress. For failed or cancelled work offer **View details**. Never offer Resume for a stopped job. Test multiple drafts, a Ready version with a newer Draft, a revoked link and a dashboard with no downloadable files. Exact action labels and priority remain open.

#### Recent configurations proposal

Below Continue Working, show up to five other personal configurations, ordered by the customer's last deliberate use. Count opening the configuration, editing it or approving a run. Exclude background saves, automatic previews and dashboard impressions. Skip the configuration already featured in Continue Working before taking five. If none remain, omit the section. Keep the full list reachable through Workbench.

Show one row per configuration with name, short description, version, status, last activity and next action. If a newer Draft exists alongside a Ready version, show Resume for the Draft and label the older Ready version separately in the menu. Review & Generate opens review for the specified Ready version without starting a run. Exclude deleted, archived and shared Site items. Archive remains accessible through **View all** in Workbench → Configurations. Test multiple drafts, a frequently reused Ready version and a customer with only one featured Draft. Count, ordering and duplicate handling await CEO review.

## Design handoff and limits

**Not ready for Stage 04.** The [Design roadmap](../roadmap.md) sequences flows, wireframes, design system and prototypes. The text sketches are exploratory. No approved screen set, interactive prototype, browser verification or participant test exists. CoS consolidated CEO refinements through fbe81c1. COO owns further experience design.

| Workstream and sources | Before acceptance |
|---|---|
| Identity and onboarding · UF-01–06, P-184–197 | COO maps link expiry, resend, account conflicts, skipped context and multiple custom entries. CISO reviews recovery and privacy. Check keyboard access, errors, focus return and preservation of typed text. |
| Dashboard · UF-02, 07, 25, 33, 38, P-198–202 | COO tests first autosave, failed save, several versions, archive, deleted output and history-only deletion. Verify private scope, accurate counts and accessible mobile actions. CEO resolves the recent lists. |
| Delivery and reuse · UF-07–26, [first delivery](first-delivery.md) | CTO checks pilot order and interruptions across tabs, pauses and lost connections. Test separate approvals, local privacy failure, validation failure, stopped runs and repeat downloads without partial files. |
| Collaboration and retention · UF-27–41, [Product §§6–8](../../01_product/requirements.md) | Preserve organization succession and immediate revocation. CISO and CEO resolve attribution after closure, tied tenure, retention exceptions and spending authority before detailed flows. |

[Development Planning](../../04_development_planning/CONTEXT.md) will need verified states for identity, draft persistence, event lineage, inventory counts and access revocation. No architecture, implementation or release was authorized. The [Prompt Log](../../02_research/prompt-log.md) retains R02-001–004 v1 Completed for desk scope. No changed executable prompts, eligible batch, execution or new release. Outreach and performance trials remain unreleased.

**Repository record.** [Root context](../../CONTEXT.md), [Design context](../CONTEXT.md), [flow context](CONTEXT.md) and [Command Center](../../command_center/data/project.json) point to these artifacts. The existing filename preserves decision links. Unrelated upstream changes were preserved. Intermittent push failures were resolved and GitHub main was verified at fbe81c1 before closeout.

## Next Session Handoff

**Session 030 Part B · 03-R1 · User flows · Personal Dashboard.** Paused at the CEO’s request. Resume only when requested. Read [Recent Configurations](#recent-configurations-proposal), [UF-02, UF-07 and UF-33](inventory.md), [requirements §4](../../01_product/requirements.md#4-workbench-and-interruption) and the [dashboard decisions](../../_shared/decision-log.md#session-030--personal-dashboard-and-beta-communication).

1. CoS refreshes branch, live resources and approvals under §9. No agent or queue is assumed active. Keep P-184–202 settled.
2. Ask the CEO whether to show **up to five** personal configurations ordered by meaningful activity, excluding the draft featured in Continue Working, archived or deleted items and shared Site work. These rules and the row menu remain proposals. Clarify how to show a Ready version alongside a newer Draft.
3. After that decision, continue with Recent Datasets, usage visibility, Sites, dataset management, support, profile controls and notifications. COO reconciles UF-02/07/25/33/38 before wireframes. Keep beta amounts private. No Part B work has been released.
