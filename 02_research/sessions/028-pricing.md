# Session 028 · Who should pay for dataConfig?

Stage 02 Research · 02-R1 open · December 18, 2026 · CEO decision brief

**Test the employer as buyer and the developer or QA engineer as user.** Start with one company bill for accepted website deliveries. Show the dollar amount before each run and the remaining authorized budget. Test a shared monthly commitment with teams that refresh regularly. Offer the identical work in both exercises. Keep the current script and spending nothing as explicit choices.

This is a recommendation for research. No one has purchased dataConfig in the evidence reviewed. We have no buyer responses, observed bill errors, measured conversion, or verified operating profit. Confidence is higher in the arithmetic than in demand.

## What the market establishes

| Evidence checked December 18, 2026 | Implication and limit |
|---|---|
| [Tonic.ai, Fabricate pricing](https://www.tonic.ai/pricing), undated, lists $29/month with $25 credit for Plus, custom enterprise credits and a feature for consolidated billing and pooled AI credits. [Mockaroo, Pricing](https://www.mockaroo.com/pricing), undated, lists $60/year Silver and $7,500/year Enterprise for company-wide use on private infrastructure. | Vendors sell to organizations. The hosted low-cost alternative and the private deployment solve different problems. Neither tells us what a team will pay per usable ZIP. |
| [UK Find a Tender, Provision of Smart Data Synthetic Data (BigSpark), official release 073236-2025](https://www.find-tender.service.gov.uk/api/1.0/ocdsReleasePackages/073236-2025), published November 12, 2025. The FCA signed a £117,000 excluding VAT licence on November 11 for a cross-sector dataset for its sandbox, following a smaller dataset. [FCA, Digital Sandbox](https://www.fca.org.uk/firms/innovation/digital-sandbox), first published April 28, 2020, describes participating firms’ access. | A real institution can pay for data used by other organizations. This is contracted value, not proof of payment, renewal economics or a comparable software price. The FCA programme and procurement record describe the same opportunity. Count it once. |
| [Session 027 buyer accounts](../customer-discovery/027-followup.md) describe test-data work tied to releases and changing rules. | Engineering and QA can introduce us to the budget owner. Individual signers and recurring spend remain unknown. Vendor-selected accounts may overstate results. |

**Second choice if the whole user organization must pay zero** — test an accelerator, training provider or sandbox operator funding a finite cohort. Ask how many participants need fresh variations, what they paid last time and who supports participants. A one-time shared file may satisfy everyone. In that case there is little reason to buy recurring generation. Prefer this path if a sponsor can document a funded repeat programme and teams cannot show a purchasing path. Price any custom work separately against delivery labor and support. Embedding via API and licensing curated datasets are future options under the [business model](../../01_product/business-model.md). Assume no right to resell customer outputs.

## Why frequency changes the answer

Under the [027 illustration](../cost-analysis/027-simulation.md), let Q be a month's sum of prequoted accepted work in USD. A plan costs base plus max(0, Q minus allowance), assuming authorized overages. The cheapest bill changes at **$12, $22 and $32** of quoted work. Adjacent choices tie at each boundary. Usage wins below $12, Base between $12 and $22, Growth between $22 and $32, Scale above $32. These boundaries come entirely from invented allowances.

For twelve $4 deliveries spread one per month, usage costs $48 annually against $144 on continuous Base. Put the same twelve in one month and Scale costs $39 for that month versus $48 usage. Staying subscribed all year would cost $336. This assumes no rollover, no other charges and no proration. Ask for the monthly pattern before recommending a subscription. A buyer who can turn plans on and off may only subscribe in peak months.

At twenty such deliveries the $27 plan bills **$71**. A buyer who expects a $27 maximum is off by $44. With no overage authority only nine fit. Test whether the buyer can predict both the bill and the stop point. The $44 is a possible misunderstanding, not an observed error.

## What has to be true to make money?

[Full CFO model and reproducible calculations](../cost-analysis/028-payers.md). Eight people each complete one small simple job and two each complete twenty large complex jobs. All 48 deliveries pass. Each user pays zero directly.

| Who pays for one month | Invoice | Left after service, fees and support | Left after also recovering acquisition and beta costs | Accounts to cover $1,000 monthly overhead |
|---|---:|---:|---:|---:|
| Employer, actual usage | $164 | $95.68 | $79.01 | 13 |
| Employer, $100 including $120 of work plus overage | $144 | $76.26 | $59.59 | 17 |
| Platform, $150 including $200 of work plus overage | $150 | $62.08 | $12.08 | 83 |

These are scenarios with 12 paid months at constant volume, first-month service cost of $53.27, $10 employer or $30 platform support and $200 or $600 respectively in total acquisition and beta costs spread across the year. Fixed costs are a placeholder. Integration costs are unknown. The platform example models embedded access, a different service from commissioning a dataset.

- **Discount only for a measurable return.** With unchanged costs and retention the pool needs about 33% more paying organizations per equal prospect group ($79.01 / $59.59) to match usage. Alternatively it needs lower costs or better retention. Compare realized contribution per prospect over a common period including nonbuyers.
- **Avoid relying on tiny transactions.** Ten small jobs on one employer invoice yield $5 and lose $5.63 after $10 support. At those assumptions the break-even invoice rounds up to $10.81 before acquisition and overhead. Test a $1.50 minimum per accepted job against $0.50 for that workload. Even $15 would leave only $4.08 before acquisition. A heavy retry and storage stress case also wipes out contribution at the mixed workload.
- **Check what the buyer gains.** At an assumed $60/hour, a $164 invoice needs 164 minutes of monthly labor savings against a maintained script with no incremental licence cost. Add migration time and count repairs, import and maintenance on both sides. Ask which hours actually become available for other work.

## Decision requested

Authorize a first round of buyer conversations if you want direct evidence. Start with paired operator and budget-owner conversations at firms that recently changed a test rule. Include teams happy with scripts. Ask for the last paid alternative, repeat frequency, approval route and a blind bill prediction using the [interview guide](../customer-discovery/028-validation.md). Hold back the answer key. Record unsupported claims as unknown. If buyers cannot explain the cap or overage, simplify the quote before testing demand. A preference alone cannot validate pricing. Look for a funded purchase decision and subsequent repeat use in a separately authorized paid trial.

No outreach occurred. CISO review precedes artifact collection. A runnable product, fixed test cases and independent checks are prerequisites for performance comparisons. [P-127–139](../../_shared/decision-log.md) remain intact, including all four uses, website launch, free beta up to $15 tracked generation, separate 5,000-row free allowance and independent validation. A hard stop and single monthly collection here are experiments distinct from [Session 018 working billing mechanics](../../01_product/business-model.md).

## Execution record

[027 handoff](027-research-brief.md) recovered on clean main matching live GitHub 8235913. [Prompt Log](../prompt-log.md) R02-001 through 004 v1 completed. Live CEO assignment only, no queued release. CoS integrated the public evidence, reproduced the model and added the employer actual-usage recovery comparison. COO reviewed the Product worker's instrument, revised the scoring and checked the CFO scenarios. CFO directly modeled payer economics and CMO directly checked the procurement evidence and buyer priority. No implementation or fieldwork.

OpenAI requested configurations were gpt-6.2-sol Advanced medium for each executive and gpt-6-luna Standard medium for one bounded Product worker under COO. Four live slots including CoS, commercial review sequenced after Product. Nested delegation succeeded. No fallback or model change. CoS preference Astra 6.3 Premium medium. Actual runtime settings and assignment costs unavailable. Five-hour and weekly usage readings moved from 2% and 0% to 14% and 2% during research. No new spending.
