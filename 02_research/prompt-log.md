# Research Prompt Log

The CoS maintains this log under [Part I §§6–9 and 02-R1](../_shared/codex-session-prompts.md). All four entries originate in [Session 026](sessions/026-initial-research-objectives.md), Stage 02, for proposed Session 027 research. Each executable brief includes the shared instructions below and its named section.

## Release and handoff

- **Draft** records scope. Record the accountable executive's review and approval evidence for an exact version before marking **Approved**. Obtain CEO authority for reserved decisions. Mark **Ready for Execution** only after verifying the inputs, acceptance criteria, permissions, resources and blockers. The CoS records the authorized milestone and released IDs before **In Progress**. A new session alone releases nothing.
- **First checkpoint** — Confirm the common comparison and authorize public evidence collection. Release eligible customer, competitor and technology briefs individually or together within live capacity. **Economics checkpoint** — Release the cost model after the COO and CTO accept the frequency and resource inputs or explicitly bounded scenarios, and the CMO supplies comparable prices or documented gaps.
- **Synthesis checkpoint** — Workers self-check and submit to their executive. Record reviewer, decision, evidence path, limitations, revisions and actual model, effort, workers and usage where observable. Use **Blocked** for missing dependencies or **Needs Attention** for corrections. Only mark **Completed** after required reviews and CoS verification. Preserve dated transitions and prior versions, including **Superseded** or **Rejected** dispositions. CMO combines accepted results and CoS briefs the CEO.
- Each executive selects the actual configuration. Plan one temporary worker per assignment, OpenAI GPT-6 Luna Standard medium where available. Sequence work to fit live slots including leads and reviewers. These are capability briefs under the [assignment matrix](../01_product/roles/agent_assignment_matrix.md). Permanent staffing remains proposed.

## Shared worker instructions

Read the linked session, [requirements](../01_product/requirements.md) and [business model](../01_product/business-model.md). Use the common comparison where relevant. Use public desk research only. No outreach, personal datasets, paid access, implementation, provider commitments or product changes. Escalate exceptions through the executive to CoS. Send sensitive or legal claims to CISO for review. Any later Engineering or Data & Generation work requires separate independent QA.

Write only the named output relative to this folder. Link each material claim to source title, publisher, URL, publication or update date if known and access date. Prefer primary sources. Separate observations, reported claims, estimates and hypotheses. Show units, formulas, sampling limits, contradictory evidence, confidence with reasons, gaps and the next test. Seek independent corroboration. Report shortfalls explicitly and leave unsupported comparisons unresolved.

### R02-001 · Customer discovery · COO · Product

**v1 · Draft** — Created in 026. No approval, release or run. Input: first checkpoint and four Product use cases.

Write `customer-discovery/027-workflows.md`. Seek two independent first-person accounts per use case in public issue threads, practitioner reports or discussions. Record user, buyer, trigger, frequency, scale, current approach, time spent fixing data, privacy barriers, budget signals and reasons to stay. Distinguish actual spend from stated interest. Include counterexamples. Identify one promising recurring job or explain why none stands out. Give CFO a frequency range or explicit unknown. Draft neutral questions about the last task, purchasing authority and predicting a bill. Submit to COO for coverage and bias review.

### R02-002 · Competitors · CMO · Commercial

**v1 · Draft** — Created in 026. No approval, release or run. Input: first checkpoint and common workflow.

Write `competitors/027-alternatives.md`. Aim for five direct platforms and three substitutes including scripts, general AI and existing sample data. Explain inclusion. Use official docs, release notes, pricing and independent accounts. Compare first run and reuse, setup, rule enforcement, relational checks, scale, latency, privacy, download and pricing unit. Separate plan restrictions from missing evidence. Show where a substitute wins and one falsifiable differentiation hypothesis. Supply CFO with dated price bases. At synthesis, use available COO evidence to outline a bottom-up market range using eligible organizations, reachable share and annual spend, or identify missing inputs. Submit to CMO for comparability review.

### R02-003 · Technology · CTO · AI Research & Intelligence

**v1 · Draft** — Created in 026. No approval, release or run. Input: first checkpoint, [validation](../00_architecting_sessions/013-validation-repair-and-quality.md), [profiling](../00_architecting_sessions/014-historical-data-and-privacy-preserving-profiling.md) and [delivery](../00_architecting_sessions/017-storage-history-and-delivery.md).

Write `technology/027-feasibility.md`. Compare published benchmark methods against both sizes and simple versus complex rules. Trace dave assistance, deterministic generation, pilot, batch validation, independent full Check-All, repair and ZIP delivery. Tabulate compute time, memory, AI units, bytes, failures and accepted throughput with environment and exclusions. Give CFO sourced bounds or unknowns and specify a reproducible future measurement plan. Flag local sensitive-data replacement and retention risks for CISO. Submit to CTO for feasibility review. Do not run benchmarks or select a stack.

### R02-004 · Cost analysis · CFO · Finance & Administration

**v1 · Draft** — Created in 026. No approval, release or run. Inputs: economics checkpoint and reviewed R02-001–003 v1 handoffs.

Write `cost-analysis/027-economics.md`. Cite dated regional rate cards, currency and billing units. Multiply workload quantities by rates for compute, AI, database, validation, retries, storage and transfer. Include failed attempts in total variable cost divided by accepted deliveries. Show fixed overhead, support and payment fees separately. Compare occasional, frequent and high-repair months, break-even usage and margin sensitivity for proposed $12/$20/$27 subscriptions versus usage-only. State assumed rates or solve for required prices. Compare bill predictability, fairness, spending controls and payment risk.

Separate the free beta's $15 tracked usage from actual expense and the production 5,000-row allowance. Model conversion and abuse as unknown scenarios. Reflect the day-60 warning and 90-day free inactivity window, flag deletion scope and applicable obligations for CISO. Submit reproducible calculations to CFO and workload assumptions to CTO. Do not approve prices.

## Session 027 · December 17, 2026

The Draft lines above are the original 026 history. The following ledger controls current status. CEO requested all 026 research under 02-R1. CoS confirmed the 026 comparison unchanged and authorized public desk evidence only. Linked inputs and criteria checked, web and repository available. Four live slots including CoS, worker launches sequenced.

- R02-002 v1 · CMO approved exact scope → CoS verified readiness (sizing gaps permitted) → Ready for Execution → first checkpoint released → In Progress.
- R02-001 v1 · COO approved exact scope, including reporting unknowns. Awaiting capacity.
- R02-003 v1 · CTO approved exact scope and checked 013/014/017 inputs. Awaiting capacity.
- R02-004 v1 · CFO approved exact scope. Economics gate pending reviewed inputs.
- R02-001 v1 · CoS verified four use cases, permissions and capacity → Ready for Execution → first checkpoint released → In Progress.
- R02-003 v1 · CoS verified permissions, scope and capacity → Ready for Execution → first checkpoint released → In Progress.
- R02-002 v1 · CMO reviewed and revised the [comparison](competitors/027-alternatives.md), replacing an unsupported example and adding primary and practitioner sources. CoS checked published Mockaroo and Tonic prices. Accepted for economics with no equivalent cost per accepted delivery. Sizing and final review pending.
- R02-001 v1 · COO reviewed eight sources, revised [workflow evidence](customer-discovery/027-workflows.md) and accepted coverage with selection bias. CoS verified two accounts per workflow and interview questions. One and twenty accepted jobs/month approved for sensitivity only. No frequency distribution.
- R02-003 v1 · CTO reviewed and revised [feasibility](technology/027-feasibility.md), accepting four numerical stress cases only. CoS verified coverage and limitations. CISO accepted first three reports for desk research.
- R02-004 v1 · CoS verified reviewed inputs above, rate research permissions, criteria and live capacity → Ready for Execution → economics checkpoint released → In Progress.

### Routing and evidence

[027 brief](sessions/027-research-brief.md) · [026 comparison](sessions/026-initial-research-objectives.md). Clean main matched live GitHub d5f0065 at startup. No previous research outputs or active agents to reuse. Repository and public web access available, nested agent launches demonstrated. No added integration, outreach, paid service, implementation or benchmark. CoS owns integration. OpenAI model catalog offered the preferred models and effort controls. CoS desktop model/effort unverified (Premium Astra 6.3 medium preference). Account usage observed at 41% five-hour and 6% weekly near startup. No per-assignment token or cost telemetry. No paid escalation.

Each branch requested one OpenAI gpt-6.2-sol Advanced medium executive for evidence review and one nested gpt-6-luna Standard medium worker for bounded desk research, sequenced across four slots including CoS. R02-001 Product under COO, 002 Commercial under CMO, 003 AI Research & Intelligence under CTO, 004 Finance & Administration under CFO. CISO direct review requested gpt-6.2-sol Advanced medium, no worker. Requested settings are observable, actual runtime versions and efforts unverified. Commercial worker recalled after acknowledgment and technology worker resumed after interruption with no model changes or CoS substitution. Research involved no Engineering or Data & Generation deliverable.

- R02-004 v1 · Needs Attention during review. CTO confirmed transferred workload quantities. CTO and CoS identified understated monthly compute and inconsistent rate units. CFO assigned correction and CISO requested explicit purge and scope distinctions. Discard the first draft figures.
- R02-004 v1 · In Progress after correction request → CFO replaced the rate basis and recalculated [economics](cost-analysis/027-economics.md). CTO independently rechecked all workload totals and break-even counts. CISO confirmed retention corrections. CoS reproduced compute and checked key rate cards. CMO reconfirmed synthesis using corrected results.
- Synthesis checkpoint, December 17, 2026 · R02-001 v1, R02-002 v1, R02-003 v1 and R02-004 v1 each **Completed** for desk research after executive reviews and CoS verification. CMO incorporated COO evidence and found no supportable market range. [CEO brief](sessions/027-research-brief.md) records limitations and proposed follow-up. No release of fieldwork or pricing decisions. Five-hour usage reached 76% and CoS issued a warning.

### 02-R2 reconciliation · December 17, 2026

[027 execution evidence and handoff](sessions/027-research-brief.md#execution-evidence). All four v1 entries remain Completed for desk scope. First, economics and synthesis milestones exhausted. Evidence commits 660c862, ae696b3 and 5c53e13. Later CEO-directed follow-ups were live assignments, without new queued versions. No remaining authorized batch, rerun or fieldwork release.

## Session 028 · 02-R2 reconciliation · December 18, 2026

[Session evidence and handoff](sessions/028-pricing.md#execution-record). R02-001, R02-002, R02-003 and R02-004 v1 remain Completed for Session 027 desk scope. No new or revised executable prompt, eligible queued work or new batch milestone. The buyer guide, payer comparisons and CFO annual scenarios were live assignments. No batch ran. Outreach, artifact collection, trials and commercial decisions remain unreleased.

## Session 029 · 02-R2 reconciliation · December 18, 2026

[Execution and review](sessions/029-organization-purchasing.md#execution-and-review) · R02-001, R02-002, R02-003 and R02-004 v1 remain Completed for desk scope. Purchasing, cost and Product follow-ups were live work. No new or revised executable prompt, qualifying batch milestone, release or rerun. P-176–183 establish requirements without authorizing implementation. Buyer outreach and trials remain unreleased.

## Session 030 · Stage 03 startup · December 18, 2026

[03-R1 planning](../03_design/user-flows/030-design-initialization.md) is a live assignment. R02-001 through R02-004 v1 remain Completed for desk scope. No duplicate, new executable brief, release or rerun. The proposed Design sequence supplies no batch authority.

## Session 030 Part A · 03-R2 · December 18, 2026

[Execution evidence](../03_design/user-flows/030-design-initialization.md#assignment-and-review-evidence) · [Design handoff](../03_design/user-flows/030-design-initialization.md#next-session-handoff). R02-001 through R02-004 v1 remain Completed for desk scope. No executable prompt changed, no readiness transition and no milestone batch released or run. Part B is paused.

## Session 030 Part B · 03-R2 · December 19, 2026

[Assignment evidence](../03_design/user-flows/030-personal-dashboard.md#assignment-and-review-evidence) · [Next session](../03_design/user-flows/030-personal-dashboard.md#next-session-handoff). R02-001 through R02-004 v1 remain Completed for desk scope. Live design reviews produced no new or changed executable prompts. No readiness change, eligible batch, release or execution. Paused before 3.9.4.

## Session 030 Part C · 03-R2 · December 21, 2026

[Execution evidence](../03_design/user-flows/030-dataset-management.md#session-030-part-c-closeout) · [Accepted crosswalk](../03_design/user-flows/030-reconciliation.md) · [Next session](../03_design/user-flows/030-dataset-management.md#next-session-handoff). R02-001 through R02-004 v1 remain Completed for desk scope. No executable prompt added or changed, readiness transition, authorized checkpoint batch, release or execution. The proposed wireframe exercise is a Design handoff only.

## Session 031 · 03-R2 · December 21, 2026

[Assignment evidence](../03_design/wireframes/031-desktop-wireframes.md#assignment-evidence) · [Design handoff](../03_design/wireframes/031-desktop-wireframes.md#next-session-handoff). R02-001–004 v1 remain Completed for desk scope. Live wireframe work added or changed no executable prompts. No readiness change, eligible checkpoint, release or batch execution.

## Session 032 · 03-R2 · December 22, 2026

[Assignment evidence](../03_design/wireframes/032-individual-desktop.md#assignment-evidence) · [Design handoff](../03_design/wireframes/032-individual-desktop.md#next-session-handoff). R02-001–004 v1 remain Completed for desk scope. No executable prompt changes, readiness transitions, checkpoint releases or queued executions.
