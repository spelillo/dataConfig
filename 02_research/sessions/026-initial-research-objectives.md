# Session 026 — Initial Research objectives

**Stage 02 · Open · December 17, 2026 · 02-R1**

**CEO objective** — Plan all four Research folders and prepare Session 027 worker briefs. The CMO leads market synthesis. The CoS integrates the four executive reviews for the CEO.

## The question to answer

When a team needs a second realistic, linked dataset after its business rules change, does reusing a dataConfig configuration save enough setup and repair work to justify switching? Compare the first delivery and the repeat separately. A fast first export could conceal expensive cleanup. A team that only needs a one-off sample may have little reason to switch.

Treat the product as available for comparison. Its advantages remain hypotheses. The [problem definition](../../01_product/problem-definition.md), [requirements](../../01_product/requirements.md), [business model](../../01_product/business-model.md) and [roadmap](../../01_product/roadmap.md) govern scope. [Session 019](../../01_product/sessions/019-requirements-and-roadmap.md) and [P-127–139](../../_shared/decision-log.md) take precedence over earlier API and pricing examples.

## Common comparison

Use a hypothetical website Workbench request for customers, orders and line items. Require valid references and matching order totals. Repeat after changing a discount rule. Compare hands-on minutes, elapsed time to a usable download, accepted records and manual corrections. Separate missing evidence from failures.

For scale comparisons, try 10,000 customers, 30,000 orders and 60,000 items, then multiply each by 12. These are proposed **100,000 and 1.2 million total record** scenarios. Hold the mix constant, then vary rule complexity separately. Neither size is guaranteed. Keep the 5,000-row production free allowance separate. Use other examples where these relationships poorly represent the job, especially model evaluation.

## Four research decisions

| Area and owner | Evidence to collect in Session 027 | How it changes the next step |
|---|---|---|
| [Customer discovery](../customer-discovery/) · COO | Find first-person accounts of the last task, who did it, who pays, frequency, hours lost, broken rules, current spend and why the workaround persists. Cover software testing, product demos, analytics/reporting and AI/ML training or evaluation. | Select a workflow for follow-up if independent accounts show recurring pain and a plausible buyer. If existing tools suffice, explain where and why. |
| [Competitors](../competitors/) · CMO | Trace setup, saved rules, regeneration, validation, limits, export and price through vendor documentation, repositories and user reports. Compare direct services with scripts, AI assistants and static samples. | Identify a specific gap that survives comparison with the cheapest adequate substitute. If claims are equivalent, prioritize a side-by-side test. |
| [Technology](../technology/) · CTO | Check published methods for related records, deterministic generation, AI-assisted configuration, pilot checks, batch checks and independent full Check-All. Capture hardware, time by phase, memory, failures, retries and output size. | Decide which scale claims have comparable evidence and which require later measurement. Exclude partial or invalid results. Preserve the 100K fallback if higher volume proves materially more expensive. |
| [Cost analysis](../cost-analysis/) · CFO | Combine rate cards with workload quantities, failure rates, retention, downloads and repeat frequency. Model cost per accepted delivery and monthly customer cost for occasional and frequent use. | Show where proposed subscriptions or usage-only billing cover costs, which assumptions reverse the result and what buyers would need to understand. Leave pricing open. |

## Session 027 handoff

1. **Start with the job and its alternatives.** The COO and CMO can gather evidence independently. Match their results by use case. Look for both costly workarounds and satisfied users. Public accounts can guide interviews but cannot establish willingness to pay.
2. **Check feasibility and economics.** The CTO can begin with the common comparison while discovery proceeds. The CFO can collect rates early. Wait for reviewed workload estimates and usage patterns before combining them. CISO reviews privacy, security and retention questions.
3. **Bring one decision back.** The CMO should recommend which workflow merits direct customer validation first, with the strongest contrary evidence and the measurement that could reverse the recommendation. The CoS returns unresolved trade-offs to the CEO. If evidence is thin, identify the missing observation instead of ranking segments. Keep all four launch use cases.

The [Prompt Log](../prompt-log.md) contains the four proposed worker assignments and release checks. Later work includes authorized interviews, metering comprehension tests, observed beta conversion and abuse, and actual cost and performance measurements. No primary research, benchmark, commercial decision or strategy change occurred here.

## Startup and review evidence

[Session 025](../../01_product/sessions/025-session-procedures.md) handed off initialization with no queued work. [025.1](../../01_product/sessions/025.1-commit-and-push.md) supplies standing Git authority. Clean main was one commit behind GitHub. After inspecting the starter and ender templates, the CoS fast-forwarded from 543ccf3 to 86a0d7a. Command Center and disk showed four placeholder folders under 02_research. Stage 03 is Design. Empty Product customer and use-case files supply no segment evidence.

The CoS reviewed the CMO recommendation against Product and [02-R1](../../_shared/codex-session-prompts.md). The CMO selected zero workers for this integrated planning assignment. CoS chose the example, sequencing and first-pass sample targets. Supporting executive reviews are future work. No Engineering or Data & Generation work occurred.

OpenAI routing preferences were available. CoS preference was Astra 6.3 Premium medium, desktop settings unverified. One fresh CMO launch requested gpt-6.2-sol Advanced medium and returned a reviewed plan. Actual runtime settings and per-assignment usage were unavailable. Four slots including CoS were available at startup, with only CoS active. Nested delegation was listed and untested here. Repository, GitHub access, web search and customer/competitor research skills were available. No new integration or spend was required. Account usage at startup was 32% five-hour and 5% weekly, below warning thresholds.
