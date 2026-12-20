# Session 030 Part C · Generation, results and repeat work

**Items 8–9 · Phases 3.16–3.17 · CEO approved A–D · P-260–263.** A tester has approved Retail Orders v2 with a 10% discount on every order. They need linked Customers, Orders and Items, then a second run using a $100 discount threshold.

[Flow inventory](inventory.md) UF-20–26 · [Worked example](first-delivery.md) · [Workbench decisions](030-workbench.md) · [Product §4](../../01_product/requirements.md#4-workbench-and-interruption)

[Sessions 015–017](../../00_architecting_sessions/015-workbench-architecture-and-workflow.md) establish separate approval, progress, accepted results and retained history. Approved controls follow those boundaries.

## 3.16 · A · Review and authorize one run

Review & Generate identifies the exact Ready version, workspace and run settings separately from defaults.

| Selection | Review before approval |
|---|---|
| Tables and rows | Show requested and automatically included required tables, resolved counts and dependency reasons. Explain unsupported selections. |
| Scenario, period and seed | Show resolved values, including defaults. Allow valid overrides without modifying the Ready version. |
| Formats and purpose | Choose supported CSV, SQL, Excel or JSON formats, alone or together. Label sample/test or full generation. |
| Preflight | Show verified feasibility, readiness, storage and allowance checks. Explain material warnings and link blocking issues to correction. |

Only **Generate Data** authorizes the exact preflight-cleared request. Recheck authorization, scope and request freshness before accepting. Block unresolved dependencies, missing authority and insufficient capacity. Never silently lower counts or change the rules. Preserve draft run inputs on correction, repeat preflight after relevant changes, disable duplicate submission and reconcile uncertain outcomes before retry. An approval is one immutable request. Queue that exact revision once. A material change requires fresh approval. Pilot placement remains open. Show the authorized payer where applicable and enforce spending authority under existing policy, including P-199 and P-255. Display no beta dollar values.

## B · Monitor, clarify and recover

Open a dedicated linkable Generation Progress page for that workspace, event and approved version. Show overall status, meaningful milestones and table-level Completed, Active or Pending labels where verified. Distinguish preparation, generation, validation, repair and packaging. Use a percentage only when real progress supports it. Check-All independently owns acceptance.

| Situation | Customer action and response |
|---|---|
| Clarification required | Show the affected scope, reason and question. Safely independent work may continue. No automatic pause expiry. If meaning or parameters change, review the revised request and approve explicitly before affected work resumes. Clarifying existing meaning alone needs no new approval. |
| Recoverable failure | Show meaningful status during bounded internal retry; never silently change the approved request. Terminal failure shows a useful reason, Get support and a linked new attempt requiring approval. No partial download. |
| Cancel / leave | Confirm cancellation with Keep running focused initially. Confirm browser closure with the native prompt and logout inside dataConfig. Confirmed cancellation, tab/browser closure or logout stops generation under FS-019-01. Saved configuration remains resumable; the interrupted run cannot resume. Preserve progress controls during help; reconcile unexpected disconnect before offering any restart. |

Distinguish Paused, Failed and Cancelled. Announce verified outcomes; preserve prior event lineage. On revocation, clear protected data, actions and late responses immediately. Forced removal cannot wait for generation; disposition of in-flight work is open under P-253. Voluntary switching follows P-252.

## 3.17 · C · Receive and retrieve the accepted dataset

Open Completion & Results after full Check-All acceptance, retaining workspace, configuration/version, request and event IDs. Show verified counts by table, total rows and format selections, validation outcome and completion time. One ZIP contains selected formats and manifest for the same dataset. Enable **Download ZIP** only after packaging, current authorization and integrity checks succeed. While packaging is pending, announce its verified state; if packaging fails, block retrieval and offer appropriate retry or support without asserting another generation is required.

Offer authorized Details, configuration and retained history links. Follow P-204, P-223–231 for inventory, preview and expiring download links. Each accepted retained result has one inventory row; multiple formats and repeat downloads add nothing. Never recreate deleted history or expose partial output.

## D · Review history or repeat with a new request

The secondary History button opens one chronological list across authorized configurations in the current workspace, newest first. Include event and engine versions where applicable. Provide search by configuration, event or dataset ID and filters for date, outcome and origin where applicable. Show exact version, date, status, resolved settings, seed and authorized result links. Omit internal diagnostics. Label imported history as Imported. Preserve Failed, Cancelled, Dataset Deleted and Configuration Deleted outcomes when retained. Back restores filters and focus.

**Download again** retrieves the existing verified ZIP through a fresh temporary link. For an authorized, active Ready version, **Review & Generate again** opens approved settings for fresh preflight and approval. Edit the $100 threshold as a new Draft, approve the next Ready version, then authorize a new run. Keep earlier versions, events and results intact. No guarantee of reproducibility across engine versions.

**Walkthroughs.** Select dependent tables, interrupt approval, resolve a consequential clarification, cancel, fail Check-All, retry retrieval, revoke Site access and compare $99.99/$100/$100.01 rules between versions. Verify safe focus, status announcements and 320 px layout. Recovery, metering, security, packaging and performance need Stage 04 and prototype evidence. See [016](../../00_architecting_sessions/016-generation-program-and-execution-orchestration.md), [017](../../00_architecting_sessions/017-storage-history-and-delivery.md) and P-203–259.

**Session record.** COO drafted this report with CTO feasibility and independent CISO privacy and accessibility input. CoS reviewed and integrated it. Same executive configuration as Part C, zero workers. Account usage was 81% five-hour and 13% weekly at entry, then 89% and 14% during review. Assignment-level usage unavailable. Design only, no implementation, runtime tests or prompt release.
