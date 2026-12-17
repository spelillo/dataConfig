# Session 027 — Alternatives comparison

**R02-002 v1 · Public desk research · accessed 2026-12-17**

## Scope and method

Question: does a reusable configuration save enough work when a website team regenerates linked customers, orders and line items after changing a discount rule? Required outcome: valid foreign-key references and order totals matching line items after discounts. Scale cases: 10,000 customers + 30,000 orders + 60,000 items = 100,000 rows; multiply each by 12 for 1,200,000 rows. These are research scenarios, not verified product capacity claims. No product was run; hands-on minutes, accepted rows, elapsed usable-download time, and repeat-run repair cost remain unmeasured.

Public documentation supports a feature comparison but not an apples-to-apples benchmark. “Not evidenced” below means I found no adequate public evidence, not that a product lacks the feature. Vendor claims are identified as claims. Price bases are listed as displayed on accessed pages and should be rechecked before commercial decisions.

## Direct platforms

| Alternative / inclusion | First run and repeat after discount change | Relational integrity / totals | Scale, latency, download | Privacy / pricing basis |
|---|---|---|---|---|
| **Mockaroo** — self-service schema-based random data is a close website fixture substitute. | Define fields and save schema; Generate API accepts a saved schema. Reuse is evidenced; whether a changed rule can be expressed and consistently recalculates child line items is not established by the cited docs. | API/schema field control is documented; no cited evidence of FK validation or computed cross-table order-total reconciliation. | Pricing page: free max 1,000 rows/file; Silver $60/year up to 100,000 rows/file and 1M records/day API; Gold $500/year up to 10M/file and 10M/day API. All three separate files in the 100K case fit Silver's stated file cap. At 1.2M, individual tables (120K/360K/720K) exceed Silver's cap, but Gold accommodates them; split browser downloads may be feasible on Silver, with assembly and validation effort unmeasured. API pagination/batching details and observed latency not measured. Browser download has no daily file count limit per pricing page. | Hosted service; no privacy/security conclusion drawn. Official pricing gives USD annual units. Sources 1–2. |
| **Tonic Fabricate** — closest agentic, relational scratch-generation competitor. | Vendor says prompt/schema/database starts, Data Agent configures, iterates, scales and exports; claims saved workflows for masking, but repeatability of a generated discount rule after edit is not publicly demonstrated here. | Vendor claims relational outputs and preserved relationships; validation agent reviews/refines output. Exact invariant assertions for order totals and independent acceptance criteria are not evidenced. | Supports relational and unstructured outputs and rapid export per vendor. No public quantitative 100K/1.2M benchmark or latency guarantee found. | Pricing page accessed 2026-12-17: Free $0/month includes $10 monthly credits; Plus $29/month includes $25 credits, then metered usage; cited guidance estimates ~$0.17 standard turn and ~$0.37 complex multi-table turn (vendor estimates, not workload quote). Enterprise custom; masking, self-hosting, training opt-out listed Enterprise. Vendor says prompts/feedback may be used to improve agent. CISO review warranted. Sources 3–4. |
| **MOSTLY AI** — synthetic relational data platform, especially relevant where seed data/model fidelity matters. | Docs describe selecting compute, sample size/temperature, rebalance/impute, conditional simulation and evaluate quality. Generator export/import and multi-table relationships are documented, but rule-edit/regenerate steps for business discount logic not evidenced. | Synthetic dataset generation and evaluation documented; exact FK preservation and arithmetic total constraints for this workload not established by sources accessed. | Docs include delivery to databases/cloud buckets. CSV, Parquet and XLSX downloads supported. No matching scale or latency benchmark found. | Docs say free tier gets 2 credits/day; credits consumed based on CPU/GPU time for generation and token use for assistant; enterprise usage configured to need. Commercial price beyond this not public in sources accessed. Privacy-safe wording is vendor positioning, not a legal/security finding. Sources 5–6. |
| **Synthesized Platform** — enterprise relational test-data alternative, especially for teams with source databases. | Web Governor or CLI uses reusable YAML, input and output connections, and run history. Editing the YAML supports repeat workflow execution; discount-rule expressiveness and hands-on time remain unmeasured. | Vendor describes parent-before-child processing and output FK integrity; no demonstrated independent order-total check for this case. | User sets generation size; CSV and database destinations documented. Actual latency, achievable 100K/1.2M with exact mix, and ZIP/browser delivery unknown. | Vendor says deployment stays inside customer network and warns some transformations retain original values; CISO must review. Scope-based sales quotes by production data and source count, AWS Marketplace time-based option with per-second billing (one-minute minimum); dollar rate unknown. Sources 8–10. |
| **GenerateData** — browser-based fake-data generator and inexpensive quick fixture tool. | Select field types, preview, select export, generate. Registered account can save configurations and retains 200 edits. Open-source installation is also available. Repeat editing is evidenced, exact edited discount rule unknown. | Website advertises dependencies between fields such as country/city. Cross-table keys and derived order totals have no comparable evidence. | Anonymous 500 rows/run. Registration removes that explicit cap, with browser download limit remaining per vendor. CSV, SQL, JSON and other formats; exact scale performance unknown. | Website lists registration at US$25 (billing cadence unstated); repository offers downloadable GPL-3.0 code, with setup/operator effort. Hosted retention and privacy controls unknown. Sources 11–13. |

## Independent user evidence

A June 6, 2021 Mockaroo forum user reported that customer generation was straightforward but was unsure how to assign variable order counts per customer. A second participant on June 25 described a saved customer dataset plus lookup formula, and on June 26 noted that a different dataset field appeared to pull values sequentially despite a random setting. Source 14 is a search-index excerpt only; direct page access failed. This is an older qualitative account of setup friction and an available workaround, with no time, repair, or current functionality measurement. Other independent comparative accounts remain a gap.

## Substitutes

| Substitute | Where it wins | Where it may lose on the stated job | Evidence/gap |
|---|---|---|---|
| **Handwritten Python/Faker or SQL script** | Wins for a developer who already has a codebase: exact discount formula, FK construction, deterministic seeds, tests, local execution, no vendor workflow or per-use charge; easy to automate after initial engineering. | Initial setup and maintenance move to the team; business-rule changes require code/test ownership; usability and delivery depend on local implementation. This is a hypothesis for comparison, not a measured disadvantage. | Faker documentation confirms fake-field generators and test fixtures (source 15). No independent time study collected. Compare one-off setup and second run including changed discount formula, validation and export. |
| **General AI assistant** | Wins for rapid one-off schema/code drafting and explanation, especially when a developer can validate and run code locally. | Prompt-only output may not make repeatable, auditable multi-table delivery or guarantee totals/constraints; usage/privacy depend on chosen service and settings. | No model-specific benchmark or policy reviewed; not enough evidence to claim failure. Validate generated output with deterministic tests. |
| **Existing sample data / fixtures** | Wins when a fixed, small dataset already covers the scenario: effectively zero setup and repeat cost, stable regression tests, no generation latency. | Loses when customers/orders/items must scale, distributions or discount rules change, or edge cases are absent; updating fixtures becomes manual. | No public workflow evidence; highly context-dependent. A static sample is adequate if requirements are stable and volume small. |

## Common comparison status

| Metric | First delivery | Repeat after discount-rule change | Evidence status |
|---|---|---|---|
| Hands-on setup / edit minutes | Unknown | Unknown | No tools operated; future side-by-side required. |
| Elapsed time to usable download | Unknown | Unknown | Vendor “minutes/seconds” language is not workload evidence. |
| Accepted records / manual corrections | Unknown | Unknown | Must validate FKs and recompute order totals independently. |
| 100K and 1.2M output fit | Some published caps (Mockaroo); others unknown | Unknown | Fit does not establish valid output or throughput. |

## Falsifiable differentiation hypothesis

For teams that repeatedly change business logic in linked test datasets, hypothesis: a saved dataConfig configuration plus independent relationship-and-total checks reduces median hands-on minutes and manual corrections on the second delivery against the cheapest adequate alternative, while meeting the same accepted-record target at both 100K and 1.2M rows. Agree a meaningful time-savings threshold with practitioners before testing. Falsify if a controlled comparison shows no meaningful repeat-run advantage, or a simple local script matches quality and total labor at lower cost. Test with identical schema, distribution, discount change, machine/network conditions, seeded inputs where possible; independently assert every FK and each order total, log labor, wall time, output size, corrections and failures.

## CFO price basis and market-sizing input

Public price anchors as accessed 2026-12-17: Mockaroo Silver $60/year (up to 100K/file, 1M API records/day), Gold $500/year (10M/file, 10M/day); Tonic Fabricate Free $0/month with $10 monthly credits, Plus $29/month with $25 credits plus metered use; MOSTLY AI free allowance 2 credits/day, paid enterprise pricing not established here. Prices and included usage are not normalized because units differ (files/API records, LLM tokens/credits, compute credits). GenerateData registration: USD $25 as listed (cadence unstated), or downloadable GPL-3.0 code plus self-hosting labor. Synthesized quotes by data/source scope, and offers time-metered AWS Marketplace deployment; dollar rates unavailable. This is not evidence of willingness to pay or directly comparable TCO.

### Bottom-up market sizing at synthesis

The reviewed [COO workflow evidence](../customer-discovery/027-workflows.md#coo-review--2026-12-17) contains eight first-person accounts across the four use cases. Daily use of existing demo fixtures, a monthly sandbox reset, occasional creation of new demo teams, and generation for each new ML model are observed triggers or use frequencies. None provides the paid generation frequency, organization population, purchasing authority, or amount spent needed to extrapolate a market. The student analytics account has no organizational buyer and the ML examples include imagery, which differs materially from linked tabular data. The report approves 1 and 20 accepted jobs/month for sensitivity arithmetic only.

For a defined geography and period, estimate annual reachable revenue as eligible organizations × share with recurring linked-data pain and buyer authority × reachable share × annual spend per paying organization (USD/year). Estimate each factor at low, base and high values, deduplicating organizations across overlapping use cases. Eligible organizations and recurring-workflow prevalence need a defined organizational sampling frame and screening evidence. Reachable share needs observed channel coverage and validated conversion. Annual spend needs current invoice/tool expenditure, or interview and eventual observed purchase evidence. The dated competitor rate cards specify alternative price units but establish neither adoption nor spending for these organizations. All four factors remain unknown, so no numerical range is defensible. Proposed dataConfig prices remain open; they are not evidence of buyer spend.

## CISO review flags

Review retention/deletion, prompt and generated-data use for model improvement, subprocessors, hosting region, encryption/access controls, contractual DPA, training opt-out and re-identification claims before any sensitive or customer data is evaluated. This report makes no compliance or privacy-safety conclusion. Tonic pricing/product pages state Enterprise includes masking/self-hosting/training opt-out and say prompts/feedback may improve its agent; confirm exact terms directly in authoritative contract/privacy materials. MOSTLY AI vendor privacy-safe positioning also needs evidence review. Synthesized warns that some transformation modes can retain original data; verify configuration, storage, and deployment boundaries.

## Sources (titles, publisher, access date)

1. “Mockaroo pricing,” Mockaroo, https://www.mockaroo.com/pricing (accessed 2026-12-17; publication/update date not stated).
2. “Mockaroo APIs,” Mockaroo, https://www.mockaroo.com/docs (accessed 2026-12-17; publication/update date not stated).
3. “Pricing | Tonic.ai,” Tonic.ai, https://www.tonic.ai/pricing (accessed 2026-12-17; publication/update date not stated).
4. “Tonic Fabricate,” Tonic.ai, https://www.tonic.ai/products/fabricate (accessed 2026-12-17; publication/update date not stated).
5. “What are credits?” and “Usage and credits,” MOSTLY AI, https://mostly.ai/docs/concepts/what-are-credits and https://mostly.ai/docs/usage (accessed 2026-12-17; publication/update date not stated).
6. “Synthetic datasets,” MOSTLY AI, https://mostly.ai/docs/synthetic-datasets (accessed 2026-12-17; publication/update date not stated).
7. Independent corroboration: “Do Algorithms Dream of Synthetic Data?” Blue Dun, https://blue-dun.com/mostly-ai-synthetic-data/ (published about 2022 per page indexing; accessed 2026-12-17). Older commentary, not used for current prices or present capabilities.

8. “What is the Synthesized Platform?”, Synthesized, version 1.190, https://docs.synthesized.io/tdk/latest/user_guide/030_core_concepts/what_is_tdk (accessed 2026-12-17; update date unstated).
9. “Book a Demo or Get Pricing,” Synthesized, https://www.synthesized.io/contact-sales?intent=pricing (accessed 2026-12-17; update date unstated).
10. “AWS Marketplace,” Synthesized Docs, https://docs.synthesized.io/tdk/latest/user_guide/050_deployment_operations/installation_methods/aws_marketplace (accessed 2026-12-17; update date unstated).
11. “Register,” GenerateData, https://generatedata.com/register (search-index result accessed 2026-12-17; update date unstated).
12. “Generate test data,” GenerateData, https://generatedata.com/pricing (accessed via search-index result 2026-12-17; update date unstated).
13. “benkeen/generatedata,” Ben Keen/GitHub, https://github.com/benkeen/generatedata (accessed 2026-12-17; update date unstated).
14. “Create Master-Detail Datasets,” Mockaroo Community Forum, https://forum.mockaroo.com/t/create-master-detail-datasets/6609 (posts dated 2021-06-06, 06-25, 06-26; indexed excerpt accessed 2026-12-17, direct page unavailable).
15. “Welcome to Faker’s documentation!”, Faker 40.83.0 documentation, https://faker.readthedocs.io/en/master/ (accessed 2026-12-17; update date unstated).

## Self-check and handoff

- Compared first and repeat runs separately and included exact requested table mix and total sizes.
- Covered five direct alternatives and three substitutes; direct evidence depth is uneven. Executive replaced unsupported Gretel entry with Synthesized, substantiated GenerateData via its website and repository, and added an independent practitioner account. Several cells remain unknown.
- Separated vendor claims, public plan constraints, missing evidence, and untested hypotheses; no substitute is declared inferior without evidence.
- Material limitations include absence of matched hands-on benchmarks, independent accounts beyond the older indexed forum discussion, and unknown costs of accepted deliveries. Confidence is high for published price/plan descriptions, moderate for documented workflows, and low for comparative performance, differentiation, and market sizing.
- Actual model/effort/worker/usage telemetry: not observable to this worker.

**CMO review, 2026-12-17:** Accepted as scoped public desk research with explicit evidence gaps following the above executive revisions. Mockaroo, Tonic Fabricate, and MOSTLY AI plan prices/credits rechecked. Buyer spend and competitive superiority remain unproven. CFO may use the dated anchors while treating alternative pricing and comparable workload expenditure as unresolved; market-sizing inputs reconciled with COO evidence and remain insufficient for a numerical estimate. Privacy and data-handling claims referred to CoS for CISO review.
