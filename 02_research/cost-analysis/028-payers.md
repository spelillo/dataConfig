# Who pays for the work?

Session 028 · CFO research support to COO · USD illustrations using Session 027 inputs

[P-138](../../_shared/decision-log.md) requires the subscription versus usage comparison; it does not set final prices. A third party can fund the same accepted deliveries on behalf of the user. The customer choices and cost assumptions below are research hypotheses, with no signed employer or platform buyer.

## Compare the same output

Use the four accepted-job quotes of $0.50 (100K simple), $1 (100K complex), $2 (1.2M simple), and $4 (1.2M complex) from [Session 027](027-simulation.md). For any payer, quote before starting, absorb provider retries, charge after acceptance, and obtain authorization against a hard cap. Authorized overages are included in the comparison. One configuration per operator, with repeat edits, and first-month storage only.

- **Individual usage.** An individual owes the sum of accepted-job quotes for the month, zero usage bill if no accepted work.
- **Individual subscription.** Each individual pays $12/$20/$27 monthly, including $14/$25/$36 of accepted-job quotes respectively. Overage is the excess above that allowance. These illustrative allowances are recurring monthly, with no rollover modeled.
- **Employer pool.** An employer pays $100/month for a shared $120 quoted-work allowance across ten employees. Remaining work is charged at the quoted rates. Employees pay $0 themselves and can see their remaining authorized team budget. Example price tests: this pool versus employer payment of actual aggregate usage with no minimum. This may suit a QA or engineering team that already shares a tools budget.
- **Platform/OEM.** A platform pays $150/month minimum for $200 of end-user quoted work, then the same metered overage. Platform customers pay dataConfig $0 individually, with access funded or bundled by the platform. The minimum is a sponsor commitment and provides partial protection against intermittent use. Test it with a platform buyer alongside pay-as-used, subject to a viable contract minimum, funded integration and access controls. This would require separate CEO-approved commercial and product scope if pursued.

For ten operators, model light use as one accepted 100K simple job per month and heavy use as twenty accepted 1.2M complex jobs per month. Each payer model receives identical work, even when the price paid differs. Pooled funding removes duplicate fixed payment fees but does not automatically reduce compute. One customer payment per individual, employer or platform per month uses the existing 2.9% + $0.30 domestic card proxy; contract invoicing terms, payment rails and fees require validation. Support assumed $1 per individual/month, $10 per employer/month or $30 per platform/month. All amounts are USD.

| Operators (light/heavy) | Work at quotes | Variable cost | Individual usage bill / contribution | $12 plan | $20 plan | $27 plan | Employer pool | Platform/OEM |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 10 / 0 | 5 | 0.19 | 5 / −8.33 | 120 / 103.33 | 200 / 181.01 | 270 / 248.98 | 100 / 86.61 | 150 / 115.16 |
| 8 / 2 | 164 | 53.27 | 164 / 92.98 | 252 / 178.43 | 310 / 234.74 | 358 / 281.35 | 144 / 76.26 | 150 / 62.08 |
| 0 / 10 | 800 | 265.57 | 800 / 498.23 | 780 / 478.81 | 750 / 449.68 | 710 / 410.84 | 780 / 481.51 | 750 / 432.38 |

Each contribution includes payment fees, variable cost and assigned support. The table is conditional economics, not a forecast of purchases. For 8 light and 2 heavy, a buyer who selects their cheapest available subscription would instead pay $238 total ($12 × 8 + $71 × 2). That produces $164.83 contribution. An employer paying actual aggregate usage would have a $164 bill and $95.68 contribution, with the same $10 support. At the illustrative $100 pool, the employer saves $20 against that bill. An OEM sponsor may value embedding generation within its own workflow or retaining customers. The payer must confirm a budget and benefit; willingness to pay for a bundle is unknown.

A simple job's $0.50 quote yields a loss after $1 individual support. A $1.50 minimum accepted-delivery quote produces about $0.14 contribution for a one-job month with $1 support. Test comprehension and conversion against the original minimum. Actual quote predictions and failed collection rates determine whether individual billing is viable.

## Recover beta, acquisition and overhead

Use the reviewed [beta distinction](027-economics.md#beta-free-allowance-retention-and-abuse). The one-time $15 user-visible beta meter is free to the user; track provider subsidy independently. The 5,000-row production free allowance is separate. Illustratively, $1 actual cost per beta participant × 100 participants = $100 subsidy to recover. Conversion of 1%, 5% and 20% means $100/$20/$5 subsidy per converted individual; a sponsor funnel requires measurement at the organizational payer level. Include continuing free-account retention and support in actual subsidy accounting.

For a separate illustrative cohort that acquires ten paying individuals, one paying employer or one paying OEM through a funnel costing $100 in total beta subsidy, assume acquisition costs of $20 per individual, $100 per employer or $500 per OEM (excluding beta). Spread acquisition plus that subsidy across 12 retained paid months. These are scenarios, not measured CAC or churn. At the 8/2 workload mix and $1,000/month fixed overhead:

| Payer offer | First-month recurring contribution per ten operators | Net after acquisition/subsidy recovery per month | Cohorts needed to cover $1,000 fixed/month | Payback months before fixed overhead |
|---|---:|---:|---:|---:|
| Individual usage | 92.98 | 67.98 | 15 (150 individuals) | 3.23 |
| $12 subscription | 178.43 | 153.43 | 7 (70 individuals) | 1.68 |
| $20 subscription | 234.74 | 209.74 | 5 (50 individuals) | 1.28 |
| $27 subscription | 281.35 | 256.35 | 4 (40 individuals) | 1.07 |
| Employer actual usage | 95.68 | 79.01 | 13 employers | 2.09 |
| Employer pool | 76.26 | 59.59 | 17 employers | 2.62 |
| Platform/OEM | 62.08 | 12.08 | 83 platforms | 9.66 |

Ongoing profit requires coverage of actual fixed security, engineering, infrastructure, maintenance, finance and other overhead, plus updated retention and billing costs. At $5,000/month fixed and unchanged assumptions, employer actual usage requires 64 similar accounts, the employer pool requires 84 and OEM requires 414. At $75/month platform support, pooled OEM contribution falls to $17.08 before recovery and becomes negative after recovery. Funded integration or a higher minimum is necessary if measured setup/support/acquisition costs exceed the quoted contribution. At the mixed workload, one failure per success increases $53.27 service cost to $70.01. Combining that with 20× AI rates, row-level DB operations and 11 months of prior retained files raises modeled cost to $171.62; both pooled sponsor alternatives become negative even before CAC and fixed costs. Some users produce zero successful outputs while incurring compute and diagnostics costs, outside this accepted-work model.

## Test and rejection criteria

Provide a bill exercise with known workloads and ask the individual, budget owner and platform buyer to predict their charge and explain included work, failed attempts, overage authorization, reset date, and the hard cap. Ask them to reconstruct their last comparable purchase, name who approves funds, and state the alternative and incremental benefit. Example hypotheses for consideration are employer payment without a minimum for occasional teams, a $100 shared pool for predictable team work and a $150 minimum plus overage for a small OEM evaluation funded by the platform. Actual enterprise or integration pricing depends on measured costs and negotiated scope. No direct buyer evidence supports those prices today.

Reject or revise an offer if payer authority cannot be established, users cannot predict the bill, the sponsor will not fund the authorized workload, or measured contribution per eligible prospect after failures, collection losses, support, subsidy and acquisition is insufficient to cover overhead at credible payer volume and retention. Halt work at a customer-authorized cap and measure both blocked demand and abandoned attempts. A negative contribution mix cannot be repaired solely by adding similar accounts. Sponsor funding requires a measured route to acquire and retain sponsors, payer isolation/budget enforceability, authorization to embed or redistribute, and a quantified integration/support cost. These require COO/CMO, CTO and CISO review before any commercial proposal or build.

## Reproduce

Run Python 3 from repository root. It reuses the reviewed simulation's cost and sale functions directly. Cohort composition, quoted allowances and fixed cost illustrate sensitivity only. Calculations use full precision before display rounding.

```python
from pathlib import Path
from math import ceil
source = Path("02_research/cost-analysis/027-simulation.md").read_text()
code = source.split("```python\n")[1].split("for i,a in product")[0]
namespace = {}
exec(code, namespace)
cost, sale, prices = (namespace[n] for n in ("cost", "sale", "prices"))

for heavy in (0, 2, 10):
    workloads = [(0, 1)] * (10 - heavy) + [(3, 20)] * heavy
    work = sum(prices[i] * jobs for i, jobs in workloads)
    service = sum(cost(i, jobs) for i, jobs in workloads)
    offers = []
    for plan in range(4):
        results = [sale(i, jobs, plan, s=1) for i, jobs in workloads]
        offers.append(tuple(map(sum, zip(*results))))
    for minimum, allowance, support in ((0, 0, 10), (100, 120, 10), (150, 200, 30)):
        bill = minimum + max(0, work - allowance)
        offers.append((bill, bill * .971 - .30 - service - support))
    print(heavy, work, service, offers)
    if heavy == 2:
        for (_, contribution), acquisition in zip(
            offers, (200, 200, 200, 200, 100, 100, 500)
        ):
            recovery = (100 + acquisition) / 12
            net = contribution - recovery
            print(net, ceil(1000 / net), (100 + acquisition) / contribution)
        print("best subscriptions",
              sum(min(sale(i, a, plan, s=1) for plan in (1, 2, 3))[1]
                  for i, a in workloads))
        for scenario in ({"fail": 1},
                         {"fail": 1, "ai": 20, "rows": True, "months": 11}):
            print(scenario, sum(cost(i, a, **scenario) for i, a in workloads))
```

CFO direct analysis and arithmetic self-check submitted for CoS verification and COO review. No worker slot available; runtime model, individual usage and buyer conversion are unobserved. No new external rate lookup, spend, customer outreach, pricing approval, or implementation.

## Annual organization enrollment

December 18, 2026 · Later CEO discussion and CFO follow-up · First-year USD simulation, unapproved. The earlier monthly employer and platform examples above remain comparisons. The CEO proposed individual pay-as-you-go, annual organization enrollment, pooled annual credits and monthly overages. The CEO suggested the three fees, 50 Small accounts and 100 credits per included account as a placeholder. CFO and CoS tested proportional capacities, credit value and extra seats.

| Tier | Annual fee | Included active accounts | Shared annual credits | Retail value at $0.01 per credit |
|---|---:|---:|---:|---:|
| Small | $99 | 50 | 5,000 | $50 |
| Medium | $199 | 100 | 10,000 | $100 |
| Large | $499 | 250 | 25,000 | $250 |

Assume the full pool is available at enrollment regardless of seats filled. One person could use it all. Charge authorized excess monthly at $0.01 per credit and expire unused credits at renewal. Proposed extra member fee is $3 annually, prorated for remaining term, without new credits. Comparing full-year fees alone, 84 Small members cost $201 versus $199 for Medium. At 200 members Medium ties Large at $499. Higher allowances can favor earlier upgrades. Active membership, overage authorization, proration and expiration remain open.

### Full use of the pool

No overage or extra seats. One annual payment costs 2.9% plus $0.30. Deduct modeled service cost and that fee from annual revenue for contribution. Divide by revenue for margin. Support sensitivity deducts another $120 per organization per year. The monthly support ceiling divides pre-support contribution by 12 and leaves nothing for other costs.

| Tier | Service | Payment | Contribution | Margin | Monthly support ceiling | After $120 support | Margin after support |
|---|---:|---:|---:|---:|---:|---:|---:|
| Small | $9.79 | $3.17 | $86.04 | 86.9% | $7.17 | −$33.96 | −34.3% |
| Medium | $19.58 | $6.07 | $173.35 | 87.1% | $14.45 | $53.35 | 26.8% |
| Large | $48.94 | $14.77 | $435.29 | 87.2% | $36.27 | $315.29 | 63.2% |

Use [027 modeled costs](027-simulation.md#reproduce) and [rate assumptions](027-economics.md) reviewed December 17. Assume fresh configurations and even monthly activity, with 6.5 months of retained storage on average including the delivery month. Carry over the modeled retries. In order, 100K simple, 100K complex, 1.2M simple and 1.2M complex accepted deliveries consume 50, 100, 200 and 400 credits. Each 5,000-credit mixed basket contains 20, 10, 5 and 5 deliveries respectively. This is an illustrative mix. The simple case spends everything on 100K simple jobs. The complex case maximizes 1.2M complex jobs and spends any remaining 200 credits on a large simple job.

| Tier | Simple margin before support | Complex margin before support | Simple after $120 support | Complex after $120 support |
|---|---:|---:|---:|---:|
| Small | 94.6% | 79.9% | −$26.32 | −$40.95 |
| Medium | 94.8% | 79.6% | $68.64 | $38.32 |
| Large | 94.9% | 79.8% | $353.51 | $278.24 |

Reproduce with the Python definitions above, using unrounded amounts until display.

```python
for fee, pool in [(99, 5000), (199, 10000), (499, 25000)]:
    baskets = [[n * (pool // 5000) for n in (20, 10, 5, 5)],
               [pool // 50, 0, 0, 0], [0, 0, pool % 400 // 200, pool // 400]]
    for counts in baskets:
        assert sum(n*q for n,q in zip(counts, (50,100,200,400))) == pool
        service = sum(n*cost(i, 1, months=5.5) for i,n in enumerate(counts))
        payment = .029*fee + .30
        c = fee - service - payment
        print(fee, counts, service, payment, c, c/fee, c/12, c-120, (c-120)/fee)
```

Confidence is high in conditional arithmetic and low in actual margins. The complex case is not a worst-case bound. No measured support burden, seat administration, failed-only usage, long-term storage, customer acquisition, beta subsidy, fixed overhead or tax is established here. The earlier flat 30% cost illustration is superseded for this test. Positive contribution cannot establish net profit.
