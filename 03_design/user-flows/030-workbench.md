# Session 030 Part C · Workbench and five-step configuration

**Items 6–7 · Phases 3.14–3.15 · CEO approved A–D as proposed · P-256–259.** A tester needs linked Customers, Orders and Items. The first version applies a 10% discount to all orders. A later version limits the discount to subtotals of at least $100. The tester must be able to change the rule without losing the first version or generating a file by mistake.

[Flow inventory](inventory.md) UF-07–19 and UF-33 · [Worked example](first-delivery.md) · [Part C decisions](030-dataset-management.md) · [Product §4](../../01_product/requirements.md#4-workbench-and-interruption)

The example is a design exercise. [Research 027](../../02_research/customer-discovery/027-followup.md) suggests recurring work but has not established the time saved. [Session 008](../../00_architecting_sessions/008-configuration-model-and-management.md) governs versioning. [Session 015](../../00_architecting_sessions/015-workbench-architecture-and-workflow.md) establishes the flexible steps, preview boundaries and separate review page. The approved controls below make those decisions testable.

## 3.14 · A · Find or start a configuration

Open Workbench → Configurations in the current Personal or Site workspace. Keep the workspace visible and Generation History secondary. Show one row per configuration with name, description, ID, versions, status and last deliberate activity. Search by name or ID, filter by Draft, Ready or Archived, and sort by activity or name. A matching version keeps its configuration visible. Preserve the selected version, filters, position and focus on return.

| Example | Actions and consequences |
|---|---|
| Retail Orders · Draft v3 · Ready v2 | **Resume v3** at the saved step or **Review & Generate v2** for the exact immutable version. Never silently substitute v3. |
| Ready v2 only | Inspect the five steps read-only. **Edit as new Draft** leaves v2 and its results intact. If a Draft already exists, offer Resume without overwriting it. |
| Archived | View retained versions, history and authorized results. Confirm Archive for the whole configuration before it moves here. Restore returns its previous version states without granting approval or running anything. |
| Imported Site snapshot | Keep read-only even for the Owner. Authorized Edit or Owner may **Replicate** into a separate Draft without results or history. Never expose private source links. |

Use [P-203 and P-220–222](030-personal-dashboard.md) for version actions, Copy to Site and Replicate. Show only authorized actions. Configuration deletion stays separate under UF-34. Distinguish Loading, failed lookup with Retry, no matches with Clear filters and an empty workspace with New configuration where allowed.

**New configuration** shows the destination and three choices. All produce an editable Draft. Confirm the name and allow an optional description. Show the first confirmed save before adding it to the dashboard.

| Start | What the customer reviews |
|---|---|
| Template | Browse by industry, inspect included tables and assumptions, then customize an independent copy. If none fits, offer a blank start. |
| Import | Inspect detected tables, types and possible relationships locally. Correct unmapped fields or replace unsupported files. Review structure before applying. Default to schema only under C below. |
| From scratch | Add the first table manually or describe the desired data to dave. Review proposed tables and assumptions before applying. Manual entry stays available. |

## 3.15 · B · Edit across five connected steps

Keep the configuration name, version, workspace, lifecycle and save status visible. Use a numbered horizontal stepper with icons and labels. On small screens show the current step and an accessible list of all five. Any step can be opened at any time. Mark the current step independently from **Not started**, **In progress**, **Needs attention** and **Complete**. Complete means the step’s current checks pass. It never grants Ready status.

| Step | Customer action | Example and recovery |
|---|---|---|
| 1 · Structure | Define tables, fields, data types, required and unique values, and keys. | Mark Customer ID as a unique key. Link a duplicate field error to its definition. Before removing a referenced key, show affected relationships and allow Cancel. |
| 2 · Relationships | Choose source and target fields, cardinality and optionality in a keyboard-accessible list. A diagram can supplement the list. | Connect Customers → Orders → Items. If key types differ, link back to Structure and return to the same relationship. Flag unresolved cycles for review. |
| 3 · Data Rules | Specify field, row, table and cross-table rules using structured controls or reviewed dave suggestions. | Set 10% off every order. If another rule disallows discounts, show both rules and let the customer choose the correction. |
| 4 · Distributions & Behavior | Define frequencies, correlations, time patterns and separate or combined scenarios. Optional historical calibration follows C. | Set a repeat-purchase pattern. If it conflicts with a one-order limit, explain the conflict. Offer **Enable preview** once the customer is ready. |
| 5 · Generation Preferences | Save reusable defaults such as preferred output format and the version’s default seed. | Keep preview available. A one-run change to format, counts, scenario, period, tables or seed belongs on Review & Generate. Never promise identical output across engine versions. |

**Saving and corrections.** Autosave incomplete Drafts. Show Saving, Saved or Save failed with Retry. Preserve local edits on recoverable failure and warn before discarding unsaved work. Resume the last confirmed step and revision. On conflicting edits, stop the overwrite and offer comparison with the saved revision. Recheck affected downstream settings without resetting unrelated input.

**dave assistance.** Label dave as AI. On request, explain an input or propose changes with affected values shown before and after. Offer Apply, Revise or Reject. Ask about consequential ambiguity. Disclose defaults and preserve explicit choices. Follow P-053’s combined limit of one to four additional questions across Steps 4–5 when follow-up is needed.

**Preview.** Use one deliberate Enable preview action in Step 4 instead of guessing confidence. Refresh relevant changes automatically in Steps 4–5. No preview in Steps 1–3. Mark stale results while updating, ignore late responses and provide Retry after failure. Show only the current revision on review. Preview creates no accepted dataset or history entry. A sample or test run requires separate run approval and history.

## C · Import and optional historical calibration

Follow [Session 014](../../00_architecting_sessions/014-historical-data-and-privacy-preserving-profiling.md) and [P-056–061](../../_shared/decision-log.md). This decision applies at import and when adding history later.

1. **Synthetic Replacement off.** Send only reviewed schema and approved column information. Zero row data leaves the device. Continue without historical calibration.
2. **On.** Explain that this is the single opt-in for sample evaluation and potential Library contribution. Select sensitive fields and rows manually or by rule. Replace values locally and consistently across related files to preserve joins. Originals and replacement mappings stay local.
3. Review the transformed sample locally and require explicit approval. The mandatory customer-side check covers personal privacy and business confidentiality before any transmission. Fail blocks transfer and contribution. Offer correction or schema only. Pass permits approved transfer. Pass with review flag requires additional human scrutiny for any contribution. Do not promise anonymity.
4. Discard the transient sample after profiling. Omit unsafe findings. Show material evidence gaps and let the customer approve or reject the derived profile independently. Preserve prior approved versions. Recalibration requires fresh review and cannot silently override a business rule. No second contribution toggle or routine publication notices.

## D · Review and approve the version

After Step 5, **Continue to Review & Generate Data** opens the dedicated summary of all five components, current preview, blockers, warnings and recommendations. Provide **Edit** beside each line to focus its original field and **Return to review** to restore position and still-valid run inputs. A wider dave request shows the proposed changes before acceptance. Reassess affected decisions after any edit.

Link blockers and material unanswered questions to the relevant field. Explain why **Approve configuration** is unavailable while these remain. Warnings alone do not block approval. Recheck authority, successful save and exact revision on approval. If another edit landed, refresh the summary for a new review. If the outcome is uncertain, check the original version before retrying.

On confirmation show **Retail Orders v2 is Ready. No run has started.** Freeze that version. The same page keeps run-specific settings separate. Only the later **Generate Data** action authorizes a particular run after preflight. Items 8–9 cover that boundary onward.

## Walkthrough and review evidence

Continue with [items 8–9](030-generation.md) after configuration approval.

- Start from all three entry paths. Jump from Structure to Step 5 with a broken key, then follow the blocker back. Test keyboard focus, labelled inputs, 44 px controls at 320 px, announced save errors and safe Back navigation.
- In an imported file, fail the privacy check and continue schema only. Verify zero rows were transmitted. Reject a new profile and retain the earlier one.
- Edit Ready v2 as Draft v3. Change the rule to 10% off orders of at least $100. Check $99.99, $100 and $100.01 in the rule review. A generated preview need not contain all three values. Verify that v2 stays unchanged, v3 alone needs approval and no run was started.
- Revoke Site access while preview or dave work is pending. Clear private content, discard late responses, recheck deep links and return to an authorized destination. Test archive and restore without losing prior results.

COO led the combined flow. CTO reviewed version, preview and approval constraints. CISO independently reviewed privacy and accessibility. CoS integrated the recommendations. Same requested executive configuration as Part C, zero workers. Account usage rose from 69% to 78% five-hour and 11% to 12% weekly during review. CoS issued the usage warning. No implementation, runtime testing or Prompt Log release. Concurrent editing, supported import formats, archive during active generation, preview performance and privacy-check reliability need later validation.
