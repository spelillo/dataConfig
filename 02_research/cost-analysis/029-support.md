# Organization enrollment operating costs

Session 029 · CFO research support to COO · First-year USD scenarios, December 18, 2026

## Cost boundaries

The [Session 028 annual enrollment proposal](028-payers.md#annual-organization-enrollment) remains a pricing hypothesis. Model $99 / $199 / $499 yearly for 50 / 100 / 250 active accounts and fully consumed pools of 5,000 / 10,000 / 25,000 credits. Use the same mixed accepted deliveries, retained storage and retry assumptions. Assume one enrollment transaction at 2.9% + $0.30, the earlier illustrative fee. Additional collection costs are separate. No overages, extra seats, acquisition, beta recovery or taxes in this base case. There is no observed administrative or support workload, wage, or provider invoice yet.

The economic cost comprises:

- Variable generation, storage, transfers and metadata activity from [027](027-simulation.md#reproduce), plus payment processing, additional collection, disputes and refunds as incurred.
- Variable human time for organization setup, billing/renewal, membership exceptions, generation problems, and escalation. Count actual staff time even when a founder performs it without drawing cash. Do not count end-user self-service time as dataConfig labor.
- Recurring shared capacity, including baseline hosting, monitoring and backup, security/incident readiness, engineering maintenance, accounting and internal tooling. Track fixed and step-fixed labor, including an employee's available capacity and paid time. Exclude labor charged to variable activity from any fixed-cost allocation to avoid counting it twice.
- Acquisition, free-account/beta subsidy and one-time build investment are distinct. Recover them over measured retained paid terms and include failed-only activity and collection losses in actual unit economics.

## Annual support and administration hypotheses

Assume automated registration, invitations, membership changes, budgeting and renewal, with human handling of exceptions. Ticket counts mean tickets per organization per year across all users, including generation and billing problems. Twelve minutes includes reading, responding, investigating and documenting, without long escalation. Administrative minutes include billing or renewal administration and three minutes each for 4 / 8 / 20 membership exceptions respectively. These are first-year planning inputs for self-service, not measured averages or promised service levels. At maximum seats, the middle case implies about four tickets and eight membership exceptions per 100 seats per year, which requires testing even if usage per seat is low.

| Tier | Setup minutes | Billing/renewal minutes | Membership exception minutes | Tickets × minutes | Total minutes/year | Cost at $45/hour |
|---|---:|---:|---:|---:|---:|---:|
| Small | 12 | 0 | 12 | 2 × 12 = 24 | 48 | $36 |
| Medium | 18 | 0 | 24 | 4 × 12 = 48 | 90 | $67.50 |
| Large | 30 | 0 | 60 | 10 × 12 = 120 | 210 | $157.50 |

Routine invoice and renewal are assumed automated; billing questions are included in tickets. An extra ten-minute review would cost $7.50. If staff manually onboard every included member at two minutes each, incremental annual labor costs $75 / $150 / $375. Those amounts alone can make the base offer uneconomic when its seats are filled. Measure actual seat occupancy, activation and turnover along with exceptions, since these can differ greatly between organizations with the same credit pool.

## Full-pool sensitivity and fixed-cost coverage

The annual contribution before human labor from 028 is $86.04 / $173.35 / $435.29, leaving $7.17 / $14.45 / $36.27 per month for all labor and other costs. Lean customer operations assume half of the middle annual minutes at $30/hour. Stress assumes double those minutes at $60/hour. All rates are fully loaded illustrative labor costs, and the minutes already include tickets and administration.

| Tier | Lean contribution | Middle contribution | Stress contribution | Middle, full complex pool | Middle margin |
|---|---:|---:|---:|---:|---:|
| Small | $74.04 | $50.04 | −$9.96 | $43.05 | 50.5% |
| Medium | $150.85 | $105.85 | −$6.65 | $90.82 | 53.2% |
| Large | $382.79 | $277.79 | $15.29 | $240.74 | 55.7% |

Even with mixed full-pool usage and normal processing, Small can absorb about 115 labor minutes at $45/h before all contribution is consumed; at $60/h the ceiling is 86 minutes. If Small has $24 allocated annual overhead (500 equal-share organizations and $1,000 monthly shared overhead), the $45/hour maximum drops to 83 minutes before acquisition or other omitted costs. An ordinary one-hour troubleshooting escalation costs $45 at the middle rate, leaving $5.04 before overhead if incurred in addition to middle labor. A $10/month support burden still makes Small negative (−$33.96/year), before fixed overhead. Full-pool economics place a practical constraint on included human assistance; test self-service and clear exception handling before commitment. No support entitlement is approved by these illustrations.

| Tier | Middle annual contribution before fixed costs | Accounts at $1,000/month fixed | Accounts at $5,000/month fixed |
|---|---:|---:|---:|
| Small | $50.04 | 240 | 1,200 |
| Medium | $105.85 | 114 | 567 |
| Large | $277.79 | 44 | 216 |

These are whole-year retained accounts of one tier if costs and mix remain constant. The fixed amounts are planning scenarios ($12,000 / $60,000 annual), not budgets or actual operating invoices. For 100 / 500 / 1,000 enrolled organizations, simple equal-share allocation of $12,000 annual fixed costs is $120 / $24 / $12 per organization respectively. For $60,000 it is $600 / $120 / $60. Actual pricing should consider total weighted contribution and capacity: at 500 organizations all on Small, middle contribution less $24 allocated overhead is $26.04 each before acquisition and omitted costs. If fixed staff time expands with volume, recalculate the thresholds; headcount and shared infrastructure costs may increase in steps. A negative variable contribution cannot be overcome by additional identical accounts.

## Extra seats and overages

The proposal charges $3 annually per additional active account, prorated, without adding credits. On an existing invoice, incremental revenue after the 2.9% proxy is $2.91, or $2.61 if charged as a separate transaction at the $0.30 fixed fee. At $45/hour, that covers 3.88 or 3.48 minutes of incremental annual human time, respectively, with no remaining contribution. At half-year proration, $1.50 provides only $1.46 or $1.16, covering 1.94 or 1.54 minutes. A three-minute manual exception costing $2.25 leaves $0.66 at a fully billed seat on a shared invoice, and becomes negative on a prorated half-year seat. Measure incremental identity, logging, storage, membership turnover and human costs as well as processor fees. The proposal therefore relies on self-service and inexpensive incremental billing. Credits being unchanged does not establish that account costs are zero. Invoice aggregation and a viable minimum collection threshold are research candidates. Do not impose either without testing authorized caps, billing comprehension and collection outcomes.

At $0.01 per authorized excess credit, a mixed 5,000-credit equivalent would cost the buyer $50 against approximately $9.79 modeled delivery service. With one $50 charge, the earlier processor proxy gives $1.75 of fees, leaving $38.46 before support and collection risk. Smaller invoices incur proportionally higher fixed fees; a $0.50 collection costs approximately $0.31 in processing alone. Overage performance must be measured separately, including failed-only work and aged unpaid receivables. The base enrollment should survive without assuming unknown overage demand.

## Evidence and decision criteria

Before setting a price, use a first-year cohort ledger by tier, organization, seat occupancy, allocated pool and actual use. Record setup and renewal time, number of membership changes, automated completion versus human exceptions, help contacts, minutes and escalation time by reason, retry/abandonment costs, first response/resolution time, billed amount, fees, refunds, disputes, recovered revenue and retention. Count zero-ticket customers and zero-success users in denominators. Record owner/operator context and estimated staff and infrastructure capacity. A timed exercise may establish initial workload measures; actual paid cohorts and observed renewal/retention are required to validate economics. Any field testing needs existing CEO authorization and privacy safeguards.

Test whether a Small organization remains viable under full credit consumption, maximum active seats, observed membership turnover and the observed distribution of support minutes, rather than relying on mean cost alone. Report median, p90 and cost per enrolled organization plus account-weighted cohort totals. Compare contribution after variable costs to measured fixed costs and realistic paid organization volume, including subsidy and acquisition recovery. Reject or reprice an offer if comparable enrollment cohorts consume more in variable activity than they pay, or cannot recover all-in costs at a credible retained scale. Small at 83 minutes under the illustrated $24 overhead allocation has no room for acquisition or contingency. Additional fee mechanisms or revised credits/tiers would be CEO commercial decisions, not approved changes. Continue measuring individual pay-as-you-go economics independently.

## Reproduce

```python
from pathlib import Path
from math import ceil
source = Path('02_research/cost-analysis/027-simulation.md').read_text()
namespace = {}
exec(source.split('```python\n')[1].split('for i,a in product')[0], namespace)
cost = namespace['cost']
for price, pool, minutes in [(99, 5000, 48), (199, 10000, 90), (499, 25000, 210)]:
    mixed = [n * (pool // 5000) for n in (20, 10, 5, 5)]
    complex_counts = [0, 0, pool % 400 // 200, pool // 400]
    assert sum(n * q for n, q in zip(mixed, (50, 100, 200, 400))) == pool
    assert sum(n * q for n, q in zip(complex_counts, (50, 100, 200, 400))) == pool
    fees = price * .029 + .30
    service = sum(n * cost(i, 1, months=5.5) for i, n in enumerate(mixed))
    complex_service = sum(n * cost(i, 1, months=5.5) for i, n in enumerate(complex_counts))
    pre = price - fees - service
    lean, middle, stress = [pre - m * r / 60 for m, r in
                            [(minutes / 2, 30), (minutes, 45), (minutes * 2, 60)]]
    comp_middle = price - fees - complex_service - minutes * 45 / 60
    print(price, lean, middle, stress, comp_middle, middle / price,
          ceil(12000 / middle), ceil(60000 / middle))
```

CFO direct research, arithmetic self-check; no staff or provider expenditure, customer contact, production work, new pricing or commitment. Model configuration and usage unobserved. CoS reproduced the model and COO reviewed the scenarios for research planning.
