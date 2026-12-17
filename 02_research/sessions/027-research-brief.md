# Session 027 · Research brief

Stage 02 · 02-R2 · Closed · December 17, 2026

## Recommendation to the CEO

Test one job first. Ask a developer or QA lead to refresh linked application test data after a business rule changes. This is a low-confidence interview priority. Keep all four launch uses. No evidence yet justifies a segment change, performance promise or price decision.

The best reason to switch would be less work correcting a second delivery. The strongest reason to stay is an existing seed script that generates data in the application and already enforces its rules. Find the last real refresh, observe the workaround and identify the budget owner. Drop this priority if teams rarely regenerate, their current tool matches quality and total labor at lower cost, or no buyer values the difference.

Eight public accounts cannot estimate how many organizations have this recurring problem, which buyers are reachable or what they spend. A market revenue range would depend entirely on unsupported assumptions. The next evidence should come from an authorized paired comparison and a bill-prediction exercise with actual buyers. Neither was conducted here.

## What would justify switching?

[Session 026](026-initial-research-objectives.md) asks whether a team saves enough work on a second delivery to switch. Keep both runs in the calculation. If switching adds 60 minutes upfront and saves 15 minutes per repeat, the fourth repeat only recovers setup time. The fifth begins to save time. This illustration excludes fees and assumes equal quality. For a monthly premium of P dollars and loaded labor cost W dollars/hour, add 60P/W minutes to the hurdle each month. Count import and cleanup time. A failed delivery adds time and earns no credit.

Two independent checks narrow the claim. [Mockaroo Help](https://www.mockaroo.com/help) documents reusable schemas and dataset lookups. [Synthesized, What is the Synthesized Platform?](https://docs.synthesized.io/tdk/latest/user_guide/030_core_concepts/what_is_tdk) describes preserving foreign keys. Both are vendor documentation accessed December 17, 2026, with publication dates unclear. A valid join can still give the wrong invoice total. Neither source establishes how much time a user saves after a discount changes.

## Proposed comparison

Use the same operator and their existing method alongside the website Workbench. Alternate which goes first across participants. Record setup, generation wait, repair, download and import separately. Freeze the expected answers before either run. Use 10,000 customers, 30,000 orders and 60,000 items, then 12 times each. Try a flat rule first, then a threshold discount with boundary cases and an explicit rounding convention. Independently recompute totals from items, check every key and required count, and reject incomplete downloads. Record failures and retries even if the final ZIP passes. Compare both runs separately and cumulatively. A small sample that already serves the task is a legitimate alternative. These are proposed tests, not results.

## What the published prices buy

[Mockaroo pricing](https://www.mockaroo.com/pricing) lists Silver at $60/year, equivalent to $5/month with annual payment. Each of the three 100K-scenario tables fits its 100,000-row file cap separately. At 1.2M, even the smallest table has 120,000 rows. Splitting is possible in principle because browser downloads have no daily file cap. It would take at least 2 + 4 + 8 = 14 files at that cap if kept separate. Whether keys and totals survive splitting is unverified. Gold lists $500/year for up to 10M rows per file. [Tonic Fabricate pricing](https://www.tonic.ai/pricing) lists Plus at $29/month with $25 in credits and metered overages. Both vendor pages checked December 17, 2026, publication dates unclear. File limits and credits cannot establish cost per usable delivery.

Against Silver alone, proposed $12/$20/$27 monthly plans need to recover a $7/$15/$22 monthly premium if Silver suffices and the buyer would commit annually. At an illustrative $60/hour, that means 7/15/22 minutes saved per month before migration costs. Against a maintained script with no additional license cost, the corresponding hurdles rise to 12/20/27 minutes. These are buyer-side thresholds, not evidence of purchase intent.

## Evidence across the four launch uses

The [customer review](../customer-discovery/027-workflows.md) found eight public accounts. They document tasks and workarounds. None establishes a purchase. Seven are Reddit discussions with unverified identities. The [alternatives review](../competitors/027-alternatives.md) compares five platforms with scripts, general AI and existing samples.

| Use | What matters for the next observation |
|---|---|
| Software testing | Ask for the last broken fixture and time to restore it. A local scripted test already knows application rules and can run without a manual import. |
| Product demos | Observe a sandbox reset. Monthly resets can reuse existing data. [James Adam’s Jelly account](https://interblah.net/demo-data-in-a-json-file) describes daily reuse and quick customization with JSON and Claude, a strong reason to stay. |
| Analytics and reporting | Linked sales history matters for realistic dashboards. The two examples concern showcases or portfolios. Find an operating reporting team before inferring budget. |
| AI/ML | Ask how generated examples changed results on unseen real data. Computer vision examples say little about linked orders. Passing arithmetic checks alone cannot demonstrate training value. |

## Scale and quality

The [technical review](../technology/027-feasibility.md) found no comparable accepted-delivery benchmark. Published methods cover parts of the job, sometimes measuring bytes or query latency instead of rows. Test both sizes with simple and complex rules separately. Count the pilot, incremental checks, independent full Check-All, repair, revalidation and ZIP delivery. Keep 100K as the fallback and 1.2M as an unverified target. Neither has a supportable delivery-time promise.

## Privacy and retention review

CISO accepted the evidence for desk research. A vendor’s privacy description gives no permission to submit sensitive data. Check model-training terms, hosting, retention and original values surviving transformations. [Session 014](../../00_architecting_sessions/014-historical-data-and-privacy-preserving-profiling.md) keeps originals and mappings local, requires consistent field and row replacement across tables and discards transformed samples after profiling. Rare combinations, derived profiles, temporary files and telemetry still need scrutiny.

[Product requirements](../../01_product/requirements.md) govern free inactivity. Warn at day 60 and schedule deletion at day 90 absent meaningful activity. Automated events do not reset the clock. [Session 017](../../00_architecting_sessions/017-storage-history-and-delivery.md) distinguishes immediate loss of access upon deletion from up to 30 calendar days for purge including applicable backups. Paid retention is separate. Resolve scope for private history, profiles, billing and security records, holds and beta treatment before making deletion promises.

## Why the cost changes

In the [economics model](../cost-analysis/027-economics.md), failed attempts consume resources without producing accepted deliveries. One simple way to check the result is to isolate compute. Using the Linux x86 N. Virginia example on [AWS Fargate Pricing](https://aws.amazon.com/fargate/pricing/) (undated, accessed December 17, 2026), each allocated vCPU-hour with two memory units costs 3,600 × ($0.000011244 + 2 × $0.000001235) ≈ $0.04937.

- Twenty simple 100K deliveries with one failed attempt use 21 × 0.25 = 5.25 vCPU-hours, or about $0.26 in compute.
- Twenty complex 1.2M deliveries with ten failed attempts use 30 × 16.2 = 486 vCPU-hours, or about $23.99 in compute. At one failed attempt per success, compute alone rises to $31.99.

These constructed extremes vary size, rule complexity and failures together. They do not isolate the effect of scale. With a $27 charge and the assumed US domestic card fee, $25.92 remains before service costs. The second case leaves less than $2 after compute for AI, storage, transfer, database, support and overhead combined. Metering only accepted rows would also miss differences in repair work at a given size.

### First-month scenarios

| Accepted deliveries | Modeled variable cost | Contribution at $27 after one card fee |
|---|---:|---:|
| 1 simple 100K | $0.02 | $25.90 |
| 20 simple 100K | $0.32 | $25.60 |
| 20 complex 1.2M with 10 failed attempts | $26.56 | −$0.64 |
| 20 complex 1.2M with 20 failed attempts | $34.86 | −$8.95 |

All three proposed subscriptions lose money in the last two cases if they include the entire workload. Support and fixed costs would reduce contribution further. In the ten-failure case, a single usage bill needs about $27.66 just to cover modeled variable costs and payment processing. Test whether buyers can predict both a subscription bill with stated limits and a usage bill with a spending cap. Keep prices open. The one-time $15 beta meter is free to the user and says nothing about actual provider expense. The separate production allowance is 5,000 rows. Conversion and abuse remain unknown.

## Session evidence

[Prompt history and executive reviews](../prompt-log.md) · [Product requirements](../../01_product/requirements.md) · [Business model](../../01_product/business-model.md). CMO led synthesis. CoS verified the comparison and cost sensitivity. No outreach, private data, paid execution, benchmark, implementation or change to Product. This records 02-R1 work only.

## CEO follow-up · December 17, 2026

The CEO then requested direct validation, timing, benchmarking and pricing simulations. This extends the original desk research. The following measurements apply only to a standalone local reference.

**Pricing recommendation.** Compare usage-only with limited subscriptions in a buyer test. [1,920 pricing scenarios and reproducible simulation](../cost-analysis/027-simulation.md) show why the earlier unlimited loss does not settle the question. At twenty large complex jobs, charging $4 per accepted delivery leaves $50.82 before support and overhead. A $27 subscription including $36 of work plus authorized overages leaves $42.08. The buyer saves $9 with the subscription. With mostly small, occasional buyers, usage-only can need more than three times the paying accounts to match contribution. No forecast or price approval follows.

**Demand and authority.** [Additional evidence](../customer-discovery/027-followup.md) supports recurring enterprise test-data refreshes and a bundled commercial purchase. No confirmed signer or budget for this product. Ask the technical evaluator and budget owner to reconstruct the last purchase together. No outreach was authorized or conducted.

**Effort and performance.** [Six local trials](../technology/027-reference.md) measured first generation, repeat with a saved configuration and repeat by rebuilding. The 100K runs took 0.190/0.185/0.183 seconds respectively. At 1.2M they took 2.232/2.206/2.251 seconds. No clear speed advantage follows from a single trial per condition. These simple local timings include ZIP verification. They exclude human work, hosted delivery and AI, so cannot replace cloud cost assumptions. No runnable product exists in Stage 05. Matched human effort and end-to-end product performance remain open.

Live assignments under 02-R1 §7, separate from the four completed prompts. COO reviewed demand, CFO led economics and reproduced CoS calculations, CTO ran the benchmark with independent QA. Existing OpenAI executive requests used gpt-6.2-sol Advanced medium, QA requested gpt-6-luna Standard low for read-only reconciliation. QA checked source and six raw results without rerunning. Actual settings and individual usage unavailable. Five-hour usage reached 90%, so work was restricted to required review and delivery. No spend or product changes.

## Pricing note and IBM follow-up · December 17, 2026

CEO asked to record the recommendation. Prioritize usage-only billing without a mandatory subscription for initial commercial testing. Quote before generation, bill only successful deliveries, collect monthly with a payment method and hard customer limits, and retain the 5,000-row free allowance. Test $0.50/$1 for simple/complex 100K and $2/$4 for simple/complex 1.2M, including a minimum-charge sensitivity. Keep discounted packages for later evaluation. These are recommended experiments, not approved commercial terms.

[IBM watsonx and five customer reviews](../competitors/027-watsonx-reviews.md) extend the earlier comparison. The strongest test is whether linked data can be generated from a schema alone and corrected easily after a rule change.

## Closeout · 02-R2

Objective met for the four [026](026-initial-research-objectives.md) desk briefs. The later CEO request added simulations and a local reference experiment. Direct buyer validation, human effort and production performance remain incomplete. Supporting reports linked above contain dated sources, assumptions and methods. Confidence is moderate for recurring category demand, high for the arithmetic under stated inputs and low for purchase intent, market size, production economics and comparative speed.

Approved Product scope remains unchanged under [P-127–139](../../_shared/decision-log.md). Keep all four use cases, website delivery and independent validation. Usage-only is a proposed experiment. No new strategic decision or explicit FEATURE SPEC. Design could test quote comprehension and rule correction. Development would need an authorized build and independent test oracle before making performance claims. Neither stage is released.

### Execution evidence

All requests used OpenAI. Executive means gpt-6.2-sol Advanced medium, worker means gpt-6-luna Standard medium unless noted. Runtime model and effort were unobservable. Five executives and five workers launched successfully across four slots. One specialist per original brief limited duplication. CoS integrated and accepted the scoped evidence.

| Assignment | Requested | Observed | Execution and rationale | Evidence | Review and disposition |
|---|---|---|---|---|---|
| COO discovery | Executive + worker | Unknown | One Product worker, direct follow-up | [Accounts](../customer-discovery/027-workflows.md), [buyers](../customer-discovery/027-followup.md) | COO checked bias and sources. Signer unknown |
| CMO synthesis | Executive + worker | Unknown | One Commercial worker recalled after acknowledgment | [Comparison](../competitors/027-alternatives.md), [reviews](../competitors/027-watsonx-reviews.md) | CMO revised alternatives and accepted sizing gap. CoS added IBM |
| CTO feasibility | Executive + worker | Unknown | One research worker resumed after interruption | [Workloads](../technology/027-feasibility.md) | CTO revised and accepted assumptions only |
| CFO pricing | Executive + worker | Unknown | One Finance worker, CoS simulated | [Costs](../cost-analysis/027-economics.md), [simulation](../cost-analysis/027-simulation.md) | CFO replaced erroneous rates and totals, CTO rechecked, CFO reproduced grid |
| CISO review | Executive | Unknown | Direct review, zero workers | [Retention](../cost-analysis/027-economics.md) | Accepted revised boundaries, no legal clearance |
| CTO reference | Executive + gpt-6-luna Standard low | Unknown | One independent QA worker for verification | [Benchmark](../technology/027-reference.md) | QA passed inspection, CTO accepted limited trial |

Worker checks and revisions reconciled with the [ledger](../prompt-log.md). No outstanding agent, substitution or CoS launch fallback. CoS preference OpenAI Astra 6.3 Premium medium, actual unknown. Five-hour/weekly usage moved from 41%/6% to 97%/15% at closeout. Warning issued at 76%, essential work only from 90%. No added spend. Per-assignment estimates and actual usage unavailable.

## Next Session Handoff

**028 · Stage 02 · Buyer validation and pricing comprehension.** Start with [02-R1](../../_shared/codex-session-prompts.md), this brief and the linked reports. R02-001 through R02-004 v1 completed. Nothing ready or awaiting release. Check capacity and usage before delegation.

1. COO leads. Prepare a paired task and recruit only with explicit outreach authorization. Confirm the last paid refresh, budget owner and actual repeat frequency. CISO reviews data handling before collecting artifacts.
2. CFO and CMO compare equal-work quotes, prediction errors and conversion by usage mix. Revisit pricing only with buyer evidence and CEO approval.
3. CTO retains the measurement gap until a runnable product and authorized trials exist. Measure human minutes and accepted delivery against the cheapest adequate alternative at both sizes. Do not infer production results from the reference script.
