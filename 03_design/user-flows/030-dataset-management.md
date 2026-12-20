# Session 030 Part C · Dataset Management and User Flow Planning

Stage 03 · User flows · December 19, 2026 · **Open under [03-R1](../../_shared/codex-session-prompts.md#03-r1-design-session-starter-prompt)**

## 3.9.4 · Dataset Deletion Workflow

**In review · A–C proposed for CEO decision.** A tester has two Retail Orders v2 runs and needs to remove the older result while keeping the configuration for another test. [Research 027](../../02_research/customer-discovery/027-followup.md) supports investigating repeat work. This scenario and the wording below still need usability testing.

The [Part B handoff](030-personal-dashboard.md#next-session-handoff) preserves P-184–231. [Session 017](../../00_architecting_sessions/017-storage-history-and-delivery.md) decisions 017-02, 03 and 07 establish deletion scope, timing and confirmation. [FS-017-01](../../00_architecting_sessions/017-storage-history-and-delivery.md#fs-017-01--deletion-warnings--confirmation-ux) supplies the warning requirements. See [UF-25, 30, 34–36 and 38](inventory.md).

### A · Identify one result

From a [Datasets row](030-personal-dashboard.md#391--datasets-list-and-available-actions) or [Dataset Details](030-personal-dashboard.md#392--dataset-details-page), open the actions menu and select **Delete dataset**. Both paths open the same review. Keep deletion separate from Download ZIP. A name and version can match several runs, so identify the workspace and exact dataset ID throughout.

| Workspace | Who can proceed | Scope |
|---|---|---|
| Personal | Owner of the personal result | Only that result, including one from an archived configuration |
| Site | Current Edit or Owner under P-210 | That Site’s result for everyone with access. Read alone, including automatic organization Read, cannot delete. |

Verify the target and current delete permission on opening and again at submission. Neither visibility nor a download link authorizes deletion. For identically named Sites, include Site ID and ownership context. Never reveal private source links.

**Imported results · proposed interpretation.** Apply the same deletion right to one imported Site result. Keep the copied configuration read-only and preserve independent originals and other copies. [D7-11](../../00_architecting_sessions/007-gap-analysis.md#211-copy-versus-replicate) and [P-220–222](030-personal-dashboard.md#387--copy-to-site-and-replicate) establish independence and immutability. Treating removal as a lifecycle action lets an editor remove one file without deleting the entire snapshot. Confirm this interpretation before applying it to imports.

### B · Explain the consequences and confirm

Example for a Site-generated result with retained history, using illustrative values.

> **Delete dataset DS-1042?**
>
> Retail QA · Site ST-004821 · Owner Sarah Mitchell<br>
> Retail Orders v2 · Generated Dec 18, 2026 at 2:14 PM EST<br>
> 30,000 rows · CSV and JSON · 8 MB ZIP
>
> Everyone in Retail QA will immediately lose access to this dataset, all its tables and formats, and its ZIP. Existing download links will stop working. You can’t undo this.
>
> The configuration, other runs and independent copies will remain. Generation History will keep the run details and mark it **Dataset Deleted**.
>
> We’ll permanently purge the dataset and ZIP, including applicable backups and replicas, within 30 calendar days. Files already saved outside dataConfig are unaffected.
>
> **Cancel**　 **Delete dataset**

Localize the timestamp, label imports and show only verified values. In Personal, use “You’ll immediately lose access” and omit Site details. Add “Your lifetime activity totals will stay the same.” Omit the history sentence when no authorized entry remains. Never recreate erased history. Deleting history alone keeps the dataset and configuration. Deleting a configuration affects all associated results and has a separate typed confirmation.

Use a labelled modal with a readable warning, visible focus and keyboard navigation contained while open. Focus **Cancel** first. Cancel or Escape before submission changes nothing and returns focus to the invoking control. Keep both actions reachable at 320 px with 44 px touch targets. Only an explicit **Delete dataset** submits. No typed phrase for one dataset. Announce “Deleting dataset…” and prevent repeat submissions. Dismissal after submission cannot recall the request.

### C · Verify the outcome and return

| Situation | Response |
|---|---|
| Deletion accepted | Immediately revoke access and old links. Clear previews, stale Details and pending row responses across affected views. Keep any existing history marked **Dataset Deleted** without preview, download or restore. Announce “Dataset DS-1042 deleted. Retail Orders v2 is still available” only when the configuration remains accessible. Otherwise announce only the verified deletion. |
| Return from either entry | Restore the authorized list, search, filters, sort and position. Focus the next row, previous row or list heading. Direct visits return to that workspace’s list. Distinguish no matches (Clear filters) from an empty inventory (Workbench). Back and old links must recheck access. |
| Target or scope changed | Stop. Never substitute another run. Refresh the authorized view and require a fresh review for a changed selection. If another user already removed it, announce unavailability without claiming credit or decrementing twice. |
| Permission changed | Dismiss the confirmation and remove restricted actions. Clear any revoked preview immediately. If workspace access is lost, clear its data and follow [P-209](030-personal-dashboard.md#phase-38--sites-and-shared-workspace-navigation). Do not infer deletion from denied access. |
| Confirmed failure | Announce “Dataset wasn’t deleted.” Keep authorized content available. Offer Retry through fresh review, or support if the problem persists. |
| Interrupted or unknown | Announce “We couldn’t confirm deletion.” Offer **Check status**. Verify the original result before another attempt. While uncertain, withhold success, storage credit and repeat submission. If retained and authorized, reopen review on request. If unavailable, clear stale content. |

Update Recent Datasets and current personal counts under P-201 and P-204, or the affected Site’s inventory and Overview under P-213. Refresh storage using verified usage. ZIP size cannot predict recovered space. At the storage limit, allow deletion and retry eligible work once capacity is confirmed. Preserve P-208 aggregate lifetime activity without reconstructing deleted details.

### Walkthroughs for validation

1. Start with two personal runs totaling 50,000 rows. Delete the 30,000-row run from the filtered list. Expect one dataset and 20,000 rows, even with two export formats. Lifetime counts stay unchanged. Verify the surviving run opens and the old ZIP link fails.
2. Erase only the second run’s history. Preview still works. From Details, cancel by keyboard and verify focus and preview. Then confirm deletion. Expect zero datasets, no recreated history and no Recent Datasets section.
3. Repeat in a Site with an imported result. Check the personal original and a second Site copy independently. Downgrade Edit to Read during confirmation, then revoke access during preview. Verify no late rows appear.
4. Interrupt submission at the storage limit. Recheck before retry. Verify a single count change, a single announced outcome and no promise of immediate free space. Repeat with a second editor deleting first.

## Session controls

COO owns the flow. CTO reviewed feasibility and CISO independently reviewed privacy, usability and accessibility. CoS integrates. CoS requested OpenAI GPT-6.2 Sol, Advanced medium for each executive. Actual runtime versions and effort were not independently verified. Each chose zero workers for bounded document review. COO reviewed the consolidated proposal. CoS incorporated the lifetime totals warning and clarified model reporting. CoS used the active desktop model. Four available slots including CoS, no nested launch needed. Initial main matched local upstream and GitHub at cf382b3 with a clean tree. Account usage opened at 3% five-hour and 0% weekly. Assignment usage unavailable. No new spending.

[Prompt Log](../../02_research/prompt-log.md) checked. R02-001–004 v1 remain Completed for desk scope. Live design only. No new executable prompt, readiness change, implementation or runtime testing. Stage 04 still needs to verify concurrent deletion and copying, in-flight transfers, cache clearance, purge evidence and storage timing. No new Product decision recorded.
