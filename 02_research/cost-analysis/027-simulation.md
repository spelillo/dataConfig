# Would usage-only work better?

Session 027 follow-up · 17 December 2026 · CFO research design, CoS calculations

**Test usage-only first for occasional buyers, with an upfront quote and a spending cap. Keep a limited subscription in the comparison.** Usage-only can cover costs, but it wins on contribution only in some mixes. No evidence establishes which offer converts better. These are USD simulations, not approved offers. All results concern the first paid month unless specified.

## How the comparison works

Use the same [reviewed cost inputs and rates](027-economics.md) for each option. The simulation assumes one configuration and repeat edits. It bills only accepted deliveries, absorbs all failed attempts and groups charges into one monthly domestic card payment at 2.9% plus $0.30. [Stripe currencies](https://docs.stripe.com/currencies) lists a $0.50 USD minimum (checked December 17, 2026). No usage means no usage bill. Retained files can still cost money.

Assign illustrative customer prices of $0.50/$1/$2/$4 per accepted job in the order below. Quote the class before generation. Complex means conditional and temporal rules with correlated data as in the [technical scenarios](../technology/027-feasibility.md). Provider retries never raise the quote. For subscriptions, test $12/$20/$27 including $14/$25/$36 of quoted work respectively. These invented limits provide progressively larger discounts. Bill additional work at the same rates only with an authorized overage budget, otherwise pause at the limit. The table assumes overages allowed and equal usage. With hard stops, the three plans allow only 3/6/9 large complex jobs respectively, so comparing their revenue to 20 delivered jobs would be misleading.

## Twenty accepted deliveries in one month

Each cell gives **customer bill / contribution** after payment and variable service costs, before support, acquisition and fixed costs. Divide contribution by bill for margin.

| Workload | Variable cost | Usage only | $12 plan | $20 plan | $27 plan |
|---|---:|---:|---:|---:|---:|
| 100K simple | 0.32 | 10 / 9.09 | 12 / 11.03 | 20 / 18.80 | 27 / 25.60 |
| 100K complex | 2.75 | 20 / 16.37 | 18 / 14.43 | 20 / 16.37 | 27 / 23.17 |
| 1.2M simple | 2.93 | 40 / 35.61 | 38 / 33.66 | 35 / 30.75 | 31 / 26.87 |
| 1.2M complex | 26.56 | 80 / 50.82 | 78 / 48.88 | 75 / 45.97 | 71 / 42.08 |

On the last row the usage margin is 63.5% versus 59.3% for the $27 plan. Both work because charges rise with usage. At exactly $36 of work the $27 plan gives a 25% discount. For identical work and one payment, usage-only yields more contribution than the cheapest subscription once quoted work exceeds $12, and less below $12. Changing the discount changes that result.

## What if the rate is wrong?

For 20 large complex jobs at flat $0.50/$1/$2/$4 per job, usage contribution is −$17.15/−$7.44/$11.98/$50.82 respectively. The minimum cent rate covering service and payment costs is $1.39 per job, or $1.82 with one failed attempt per success. At one large complex job the normal minimum is $1.69. A small 100K simple job at $0.50 leaves just $0.17, falling to −$0.83 after $1 support. At that support level the smallest break-even bill for this single job is $1.36. Test a higher minimum accepted-job quote, and measure whether buyers leave.

Across 1,920 grid cases (four flat rates × four workloads × five volumes × four offers × three support costs × two failure assumptions), 103/93/34/8 of 480 cases lost money at the respective rates. These counts include all four offers, including discounted credits. They are stress coverage, not estimated loss probabilities.

## The conversion hurdle

Consider two customer types only. Light buys one simple 100K job, heavy buys twenty complex 1.2M jobs. Charge $1 monthly support per payer. A subscriber selects the cheapest plan for their use. Hold mix equal across offers. The final column divides subscription contribution by usage contribution to give the paying-account ratio needed for equal total contribution from the same prospect pool.

| Heavy share | Usage contribution per payer | Subscription contribution per payer | Required usage payers per subscriber |
|---|---:|---:|---:|
| 10% | $4.23 | $13.41 | 3.17 |
| 50% | $24.49 | $25.71 | 1.05 |
| 90% | $44.76 | $38.01 | 0.85 |

Equal conversion crosses over at 11.50/(11.50+9) ≈ 56.1% heavy accounts. This follows from the $11.50 light bill gap and $9 heavy discount. With 10% heavy and 5% subscription conversion, usage needs about 15.8% conversion. Different mixes, churn, idle months and acquisition costs can reverse the comparison. At $1 actual free cost per signup and 5% conversion, recovering a cohort costs $20 per converted payer. At 10% heavy this takes roughly 4.7 versus 1.5 paid months if contribution persists. The free beta meter is separate.

## Stress tests on 20 large complex jobs

Monthly contribution after $1 support. Each change is independent except the last row.

| Assumption | Usage | $27 with overages |
|---|---:|---:|
| Base | 49.82 | 41.08 |
| One failure per success | 41.52 | 32.78 |
| AI rates ×20 | 45.03 | 36.30 |
| Replace metadata operations with two reads and one write per output row | 18.95 | 10.21 |
| Eleven prior months of retained ZIPs and metadata | 48.03 | 39.29 |
| 5% uncollected with no processing fee on failures | 45.95 | 37.65 |
| Collect subscription overages separately in $20 increments and residual | 49.82 | 40.18 |
| Combine all except split payments | −11.82 | −20.12 |

Added row storage, dispute fees and abandoned zero-success attempts could worsen results. Observe actual paid conversion, repeat activity, unpaid balances, support and invoice prediction errors before choosing a model. Compare contribution per eligible prospect over the same time window, including nonbuyers and retention costs.

## Reproduce

Run the Python 3 block locally with the standard library. Indices 0–3 follow table order for workloads and offers. The model calculates full precision before display rounding.

```python
from math import ceil
from itertools import product
from statistics import mean
plans=[(0,0),(12,14),(20,25),(27,36)]
prices=[.5,1,2,4]
def cost(i,a,fail=None,ai=1,rows=False,months=0):
    if not a: return 0
    m=[7.5,23,73.5,243][i]
    c=i%2
    f=[.05,.5][c] if fail is None else fail
    t=a*(1+f)
    cpu=t*m/60*(2+2*c)*(.0404784+2*.004446)
    tokens=ai*(1+f)*([.004,.016][c]+(a-1)*[.001,.008][c])
    writes=([100000,1200000][i//2] if rows else [500,2000,6000,24000][i])
    db=t*writes*.875/1e6
    z=[.01,.025,.12,.30][i]
    d=1+2*c
    stored=(a*z*.023+t*[.001,.005][c]*.25)*(1+months)
    scratch=t*[.06,.20,.72,2.4][i]*m/60/720*.023
    return cpu+tokens+db+t*.000005+a*d*.0000004+(stored+scratch+a*z*d*.09)*1e9/2**30
def sale(i,a,k,p=None,s=0,bad=0,split=False,**kwargs):
    base,credit=plans[k]
    over=max(0,(prices[i] if p is None else p)*a-credit)
    bill=base+over
    charges=1+ceil(over/20) if split and base else int(bill>0)
    return bill,(bill*.971-charges*.30)*(1-bad)-cost(i,a,**kwargs)-s
for i,a in product(range(4),[1,20]):
    print(i,a,round(cost(i,a),4),*[tuple(round(x,3) for x in sale(i,a,k)) for k in range(4)])
print('price sweep, 20 jobs, contribution per month')
for i in range(4):
    print(i,*[round(sale(i,20,0,p=p)[1],2) for p in prices])
print('mix averages per paying account, $1 support, best subscription for buyer')
for w in [.1,.5,.9]:
    for mode in [0,1]:
        def avg(i,a):
            k=min(range(1,4),key=lambda k:sale(i,a,k)[0]) if mode else 0
            return sale(i,a,k,s=1)[1]
        print(w,mode,(1-w)*avg(0,1)+w*avg(3,20))
print('stress high repair 20 jobs, $1 support')
for opts in [{},{'fail':1},{'ai':20},{'rows':True},{'months':11},{'bad':.05},{'split':True},{'fail':1,'ai':20,'rows':True,'months':11,'bad':.05}]:
    print(opts,*[round(sale(3,20,k,s=1,**opts)[1],2) for k in [0,3]])
for p in prices:
    grid=[sale(i,a,k,p=p,s=s,fail=f)[1] for i,a,k,s,f in product(range(4),[1,5,10,20,50],range(4),[0,1,5],[None,1])]
    print(p,len(grid),sum(x<0 for x in grid))
```
