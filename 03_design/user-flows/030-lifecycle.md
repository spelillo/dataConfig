# Session 030 Part C · Lifecycle and cross-flow reconciliation

**Items 10–11 · Phases 3.18–3.19 · A through C.3 approved under P-265–270, D pending CEO review.** Remove obsolete work, keep the correct result, manage storage and close an account with explicit scope.

[Flow inventory](inventory.md) UF-03–04, UF-34–40 · [Part C decisions](030-dataset-management.md) · [Generation decisions](030-generation.md)

## 3.18 · A · Delete the intended resource

The [Session 017](../../00_architecting_sessions/017-storage-history-and-delivery.md) deletion scopes and P-232–234 are established. **P-265 · CEO approved Phase 3.18 A as proposed.** These controls apply across all three workflows.

| Entry | Warning and confirmation | Result |
|---|---|---|
| Configurations menu | Name, ID, workspace, all versions and verified affected results. Require typed DELETE and explicit final confirmation. | Remove configuration and associated datasets/ZIPs. Retained history marked Configuration Deleted. Independent copies remain. |
| Datasets list or Details | Exact run, configuration/version and workspace. Detailed warning, explicit confirmation. | Remove that result and ZIP. Configuration survives; retained history marked Dataset Deleted. |
| Generation History menu | Exact event, version and time. Explain loss of history and remaining historical metadata. Detailed warning, explicit confirmation. | Remove selected history entry. Configuration and independently retained dataset remain. Never reconstruct history. |

Allow configuration and history deletion for the personal owner or current Site Edit/Owner, consistent with dataset deletion. Check authority again at confirmation. Keep Cancel focused, allow accessible cancellation and block repeated submissions. If affected generation is active, require confirmed terminal state and fresh review before configuration deletion. Revoke access to deleted resources immediately. History-only deletion leaves authorized downloads and previews intact. Purge deleted data and applicable backups/replicas within 30 calendar days. No restoration. Update verified current inventory; personal lifetime counts remain unchanged. Reconcile uncertain outcomes before retry. Return to authorized list and meaningful focus.

## B · Close an account

**P-266 · CEO direction on the closure summary.** Show only what will be deleted. Omit any mention of preserved resources.

**P-267 · CEO approved the revised account closure flow (UF-37).** From Profile and settings, verify identity again. Present required actions before final review. Under “What will be deleted”, list only applicable items for this account.

- Personal configurations and all versions
- Personal datasets and ZIP files
- Generation history, including records of past deletions, execution details and validation records
- Lifetime usage statistics
- Each individually owned Site by name and all its contents

**Internal rules.** Approved abstracted shared Library knowledge and independent copies survive.

For organization members, preserve organization-owned resources and apply Site Owner succession under P-178/181/182 and P-253. The Organization Owner must complete accepted ownership transfer before voluntary closure under P-254; billing visibility follows the current Owner under P-255. Show required ownership handoffs separately before the deletion summary. Finish or explicitly stop active generation before voluntary closure. Explain that closure is permanent, access ends immediately and deletion completes within 30 calendar days. Require typed DELETE and a separate **Permanently Close Account** confirmation. Offer Cancel. On verified acceptance revoke account access immediately and apply the 30-day purge. Sign out and acknowledge closure without private content. Unavailable succession, attribution after closure, legal exceptions and support/incident retention need policy decisions before affected cases proceed.

## C · Manage limits, inactivity and contribution

### C.1 · Storage limits

**P-268 · CEO approved as proposed (UF-38).** Usage shows storage used, available space, total allowance, percentage consumed and **Manage Datasets**. Use the credit indicator’s visual style with separate storage labels and thresholds. Keep the sidebar credit indicator, beta warning rules and production free allowance of up to 5,000 output rows unchanged.

| Verified storage used | Status |
|---|---|
| Below 80% | Standard · Normal operation |
| 80% to below 90% | Amber · Approaching storage limit |
| 90% to below 100% | Red · Storage nearly full |
| 100% | Red · Storage limit reached |

Block any generation or upload that would exceed available space, even before storage is full. Keep configurations, history, datasets, downloads and deletion accessible. Never silently delete or overwrite data. Offer **Manage Datasets** and **Cancel** with the message “You don't have enough available storage to complete this action. Delete existing datasets to free up space.”

Recheck capacity before retry. Never infer capacity from ZIP size or treat an unknown balance as zero. Allowances, reservation, accounting, billing and expansion pricing remain open pending the cost model.

### C.2 · Free account inactivity and data retention

**P-269 · CEO approved the seven-day reminder, full account deletion and no grace period (UF-39).** Extend [P-136 and Product §6](../../01_product/requirements.md#6-free-tier-retention). Paid accounts remain separate.

| Inactivity | Customer experience |
|---|---|
| Day 60 | Send the required 30-day warning. State that the entire free account and its private data will be permanently deleted, give the deletion date and offer sign-in. |
| Day 83 | Send the required seven-day reminder with the same deadline and sign-in action. |
| Day 90 | If still eligible and inactive, permanently delete the free account and its private data. No grace period, restoration or retained login. Returning customers must register again. |

Recheck eligibility and last meaningful activity before each notice and deletion. Meaningful sign-in or active use resets the clock and cancels the old deadline. Email delivery and automated work do not. Check a day-82 return suppresses the reminder and a day-89 return prevents deletion.

Apply the account closure scope above. Before implementation, resolve exceptions for ownership requiring a handoff from an absent user, legal and incident retention, and verify backup handling against the day-90 deadline. The voluntary closure purge window grants no extra recovery time. The proposed Usage notice and reset confirmation were not part of this decision.

### C.3 · Library contributions and Synthetic Replacement

**P-270 · CEO approved as proposed (UF-40).** In [Workbench import](030-workbench.md), show **Synthetic Replacement** OFF by default with this explanation and a **Learn more about privacy** link to the Privacy Policy.

> Replace sensitive values with synthetic alternatives on your device. An approved sample may help improve dataConfig’s shared Library.

With ON selected, let customers select sensitive fields and rows, replace values on device, review the transformed sample and explicitly approve it. Check personal privacy and business confidentiality locally before transmission. Fail blocks submission and offers correction or schema-only import. Pass permits approved submission. Pass with review flag requires extra human scrutiny for potential contributions. Original sensitive values and mappings stay local.

**Contribution rules.** Explain Synthetic Replacement ON as single opt-in for local replacement, approved transformed sample evaluation and possible generalized contribution. OFF sends schema only and stops future contribution. Preserve privacy gate, additional scrutiny where flagged, human all-or-nothing publication decision, rejected contribution discard and no routine publication notification. No automatic withdrawal of approved knowledge. See [014](../../00_architecting_sessions/014-historical-data-and-privacy-preserving-profiling.md) and P-056–061.

## 3.19 · D · Finish main-path mapping

Confirm remaining organization form proposals from [3.13](030-dataset-management.md#313--organization-registration-and-membership). Reuse verified registration methods and basic identity fields. Make discovery opt-in by Owner or exact organization code. For immediate self-service creation require a recognizable name, optional description, distinct ID and initial Owner assignment. No company affiliation check, purchase or routine CISO preapproval. Preserve membership-only access, P-247–255 and [Session 029](../../02_research/sessions/029-organization-purchasing.md).

P-265–270 cover UF-34 and UF-36–40, bringing approved or delegated coverage to 39 of 41 main paths. UF-03 and UF-04 remain proposed. UF-35 was approved previously. Approval would complete main-path mapping only.

**Cross-flow checks.** Test each deletion scope, expired links, denied actions, ownership handoff, inactivity warning, privacy gate failure, interrupted submission and verified counters. Check keyboard navigation, 320 px layouts, focus return, explicit approvals and no private data after revocation. Build a requirement → flow → screen → pattern → test crosswalk. Wireframes, design system, prototype validation, feasibility and unresolved policy still precede Stage 04 readiness. No implementation or observed product outcomes.

**Session evidence.** COO authored this proposal under P-264. CoS checked it against the inventory and prior reviews. No new independent testing or specialist review for this final group. Session remains open for 03-R2.
