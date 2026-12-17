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
