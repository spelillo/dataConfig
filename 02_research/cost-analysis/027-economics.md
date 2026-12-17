# Cost analysis: conditional unit economics

**Session 027 · R02-004 v1 · Finance & Administration · 2026-12-17**

## Status and interpretation

This is a reproducible scenario model, not a forecast, quote, approved price, or measured cost. CTO-approved quantities are stress inputs only; no benchmark ran and the backend architecture is undecided. Dollar amounts are USD. Rates below are public US-region prices checked 2026-12-17. Product pricing tiers are proposals. No strategy or price decision is made here.

## Rate card assumptions

| Resource | Rate / billing unit | Source and limits |
|---|---:|---|
| Compute | $0.0404784/vCPU-hour | AWS Fargate Linux/x86, US East (N. Virginia), $0.000011244/vCPU-second, [AWS Fargate pricing](https://aws.amazon.com/fargate/pricing/) accessed 2026-12-17. One task per attempt, billed from image pull to termination, 1-minute minimum. |
| Memory | $0.004446/GiB-hour | Same rate card, $0.000001235/GiB-second. |
| AI | $0.10/million input tokens; $0.50/million output tokens | [OpenAI GPT-6 Luna model pricing](https://developers.openai.com/api/docs/models/gpt-6-luna), accessed 2026-12-17. Standard uncached rate, short-context, no regional premium or tools; product dave model remains open. |
| Database | $0.125/million read request units; $0.625/million write request units; $0.25/GiB-month | [AWS DynamoDB pricing](https://aws.amazon.com/dynamodb/pricing/), Standard on-demand N. Virginia example; accessed 2026-12-17. Assume one strongly consistent read unit and one write unit per listed operation; actual item sizes/indexes can increase this. Charge storage before account-wide free allowance. |
| Scratch | $0 incremental under scenario | Fargate includes 20 GiB ephemeral per task, and all scenarios fit. A separate $0.023/GiB-month object scratch cost is modeled conservatively below rather than presuming this architecture; remove it if scratch stays ephemeral. |
| S3 Standard storage | $0.023/GiB-month, first 50 TB; PUT $0.005/1,000, GET $0.0004/1,000 | [AWS S3 pricing](https://aws.amazon.com/s3/pricing/), [AWS Data Transfer Hub implementation guide](https://docs.aws.amazon.com/pdfs/solutions/latest/data-transfer-hub/data-transfer-hub.pdf#page=21), [AWS storage example](https://aws.amazon.com/blogs/storage/monitor-data-transfer-costs-related-to-amazon-s3-replication/); accessed 2026-12-17. |
| Internet transfer | $0.09/GiB illustrative first paid tier; $0 first 100 GB/month account-wide aggregate | [AWS S3 pricing](https://aws.amazon.com/s3/pricing/) and [AWS Data Transfer Hub implementation guide](https://docs.aws.amazon.com/pdfs/solutions/latest/data-transfer-hub/data-transfer-hub.pdf#page=21), accessed 2026-12-17. Use paid rate conservatively for per-customer model, since shared allowance is not per-customer. |
| Payment processing | 2.9% + $0.30 per successful domestic online card charge | Stripe US standard public rate; [pricing](https://stripe.com/pricing) accessed 2026-12-17. Taxes, disputes, international cards and billing vendor not included. |

Published prices can change; access date is the evidence date. Model excludes fixed staffed support, engineering, security, compliance, observability, e-mail, domain, minimum database capacity, idle compute, payment failures, tax, chargebacks, and customer acquisition. These are unknown, not zero in total cost of business.

## Workload quantities from reviewed CTO handoff

The exact four numerical stress cases and phase quantities are reproduced from [CTO feasibility](../technology/027-feasibility.md#cto-approved-cfo-stress-scenarios), reviewed and accepted for conditional arithmetic. A = accepted deliveries/month; f = failed attempts per accepted delivery; attempts T=A(1+f). Failures are charged as full attempts and earn zero accepted output. First month assumes one new configuration and A−1 repeats.

| Case per attempt | 100K simple | 100K complex | 1.2M simple | 1.2M complex |
|---|---:|---:|---:|---:|
| vCPU-h / GiB-h | .25 / .5 | 1.5333 / 3.0667 | 2.45 / 4.9 | 16.2 / 32.4 |
| AI first input/output tokens | 20k / 4k | 80k / 16k | 20k / 4k | 80k / 16k |
| AI repeat input/output tokens | 5k / 1k | 40k / 8k | 5k / 1k | 40k / 8k |
| DB reads/writes | 1k/500 | 4k/2k | 12k/6k | 48k/24k |
| scratch GB, minutes | .06, 7.5 | .20, 23 | .72, 73.5 | 2.40, 243 |
| retained metadata GB | .001 | .005 | .001 | .005 |
| accepted ZIP GB / downloads | .01 / 1 | .025 / 3 | .12 / 1 | .30 / 3 |
| failed attempts per accepted delivery f | .05 | .5 | .05 | .5 |

## Reproducible formula and validation

Let g=10^9/2^30 convert CTO decimal GB to provider GiB, m=elapsed minutes per attempt, T=A(1+f), and first/repeat tokens IF/OF and IR/OR. One new configuration per month; each failure consumes a complete attempt. Calculate:

- Compute and memory = T×m/60×(vCPU×0.0404784 + GiB×0.004446). Includes dave preflight, pilot, generation, batch validation, independent Check-All, repair/recheck and ZIP. No extra charge for validation beyond these included phase minutes.
- AI = (1+f)×[(IF+(A−1)IR)×0.10 + (OF+(A−1)OR)×0.50]/1e6.
- DB operations = T×(reads×0.125 + writes×0.625)/1e6.
- Storage = g×[A×ZIP×0.023 + T×metadata×0.25 + T×scratch×m/60/720×0.023]. Metadata assumed in database, ZIP in object storage, and scratch conservatively charged at object-storage rate even though bundled ephemeral capacity could suffice. 30-day month, full month for retained output/metadata, immediate scratch cleanup; prior inventory, backup and staging requests excluded.
- Object operations = T×0.000005 + A×downloads×0.0000004; one PUT per attempt including conservative partial PUT for failed attempts, one GET per accepted download.
- Egress = g×A×ZIP×downloads×0.09; charge paid marginal rate instead of allocating the shared AWS free allowance independently to each customer.
- Monthly variable cost V = sum of above. Accepted delivery cost = V/A. Failed attempts yield zero accepted records/downloads. A=0 has no defined per-accepted-job cost.

Rate-card application is illustrative, not a stack selection. No paid access used. As a check, A=1 at 100K simple gives 1.05 attempts, .2625 vCPU-hours and .525 GiB-hours, 21K/4.2K tokens, 1,050 reads/525 writes. At A=20 for 1.2M complex, 30 attempts give 486 vCPU-hours, 972 GiB-hours, 1.26M/252K tokens, 1.44M reads/720K writes, six decimal GB accepted ZIP, .15 GB metadata and 18 GB download transfer. These agree with CTO.

## Variable-cost results

COO approved 1 and 20 jobs/month for sensitivity only; no measured frequency. Conditional first-month USD totals, full precision calculation before displayed rounding.

| Workload | A / f | CPU+RAM | AI | DB requests | Storage | Object ops | Transfer | Total variable | Per accepted |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 100K simple | 1 / 0.05 | 0.0130 | 0.0042 | 0.0005 | 0.0005 | 0.0000 | 0.0008 | 0.0189 | 0.0189 |
| 100K simple | 20 / 0.05 | 0.2592 | 0.0242 | 0.0092 | 0.0092 | 0.0001 | 0.0168 | 0.3186 | 0.0159 |
| 100K complex | 1 / 0.50 | 0.1136 | 0.0240 | 0.0026 | 0.0023 | 0.0000 | 0.0063 | 0.1488 | 0.1488 |
| 100K complex | 20 / 0.50 | 2.2710 | 0.2520 | 0.0525 | 0.0457 | 0.0002 | 0.1257 | 2.7471 | 0.1374 |
| 1.2M simple | 1 / 0.05 | 0.1270 | 0.0042 | 0.0055 | 0.0028 | 0.0000 | 0.0101 | 0.1496 | 0.1496 |
| 1.2M simple | 20 / 0.05 | 2.5401 | 0.0242 | 0.1103 | 0.0568 | 0.0001 | 0.2012 | 2.9326 | 0.1466 |
| 1.2M complex | 1 / 0.50 | 1.1997 | 0.0240 | 0.0315 | 0.0086 | 0.0000 | 0.0754 | 1.3393 | 1.3393 |
| 1.2M complex | 20 / 0.50 | 23.9940 | 0.2520 | 0.6300 | 0.1721 | 0.0002 | 1.5087 | 26.5571 | 1.3279 |
| 1.2M complex, higher failure | 20 / 1.00 | 31.9920 | 0.3360 | 0.8400 | 0.1867 | 0.0002 | 1.5087 | 34.8636 | 1.7432 |

If the AWS account-wide free egress allowance remains unused, subtract the transfer column. Actual concurrency, task startup, network path, private endpoints, logs, multipart handling and backup replication can add costs. Row-by-row DB persistence instead of the coordination model adds T×rows×(2×0.125+0.625)/1e6 before stored record bytes, e.g. $31.50 for 30 attempts at 1.2M rows. Model variation alone: OpenAI GPT-6.2 Sol standard rates $2/$10 per million tokens are 20× Luna, so add 19× the AI column if that model is needed ([OpenAI pricing](https://developers.openai.com/api/docs/pricing), accessed 2026-12-17).

## Proposed subscription and usage-only comparison

For one successful domestic payment per month, net proceeds P×0.971−0.30. Contribution after variable and payment fees is P×0.971−0.30−V; percentage of P is contribution margin before support and fixed overhead. No included tier capacity is approved, so the comparison assumes all displayed usage is included and no overage charged.

| Monthly pattern | Variable | $12 contribution | $20 contribution | $27 contribution | Usage-only minimum whole-month bill |
|---|---:|---:|---:|---:|---:|
| Occasional | 0.02 | 11.33 | 19.10 | 25.90 | 0.33 |
| Frequent | 0.32 | 11.03 | 18.80 | 25.60 | 0.64 |
| High repair | 26.56 | -15.21 | -7.44 | -0.64 | 27.66 |
| Higher failure | 34.86 | -23.51 | -15.74 | -8.95 | 36.22 |

Usage-only break-even monthly bill = (V+0.30+S)/0.971 for one payment and support cost S, before shared fixed cost. For target contribution margin M and k successful payments, required bill = (V+S+0.30k)/(0.971−M). Taxes, refunds and bad debt excluded. Example: if $1,000/month fixed overhead, divide by positive contribution and round up to find minimum paid accounts. Occasional low-complexity workload needs approximately 89, 53 or 39 accounts at the three prices. Negative contribution in high repair cannot be solved by adding accounts with that mix. Monthly support cost $1 or $5 is separately illustrative: reduces contribution by same dollars, and margin by 8.3 or 41.7 points on $12, 5 or 25 on $20, 3.7 or 18.5 on $27.

Break-even usage at zero fixed/support allocation occurs where V(A)≤0.971P−0.30. Since one configuration and constant f make V(A) affine, calculate intercept b=V(1)−(V(2)−V(1)), slope r=V(2)−V(1), and maximum integer A=floor((0.971P−0.30−b−S)/r). This assumes unchanged workload mix, no retention carryover and no marginal rates changing. Illustrative limits before overhead/support:

| Workload | $12 | $20 | $27 |
|---|---:|---:|---:|
| 100K simple | 719 | 1212 | 1643 |
| 100K complex | 82 | 139 | 189 |
| 1.2M simple | 77 | 130 | 176 |
| 1.2M complex | 8 | 14 | 19 |

Margin sensitivity: for 20 × 1.2M complex jobs, changing failure ratio from .5 to 1.0 worsens the monthly variable bill as shown above. Doubling all resource prices doubles V; any margin changes by −V/P ×100 points. Retained inventory costs rise each month by approximately A×ZIP×g×$0.023 plus T×metadata×g×$0.25 per month of undeleted historical inventory. Months with zero generation can still incur inventory, support, and account overhead. No measured blend of workload types, conversion or willingness to pay exists.

Subscription helps budget predictability where included capacity and overage are understandable; high-repair users may exceed revenue if allowance is generous. Usage-only more directly reflects cost variation and occasional usage, but surprise bills and small card settlements create friction, and post-paid use carries collection risk. Working subscription direction includes $20 overage settlement increments and calendar month-end residual charge, notification thresholds are alerts, spending cap defaults off. Each extra settlement adds $0.30 plus percentage fee. Usage-only concept includes card on file, user-set limits and monthly visibility; final terms remain open. Consider customer comprehension, fairness (complex rules, failed attempts, repeated downloads), visibility into expected charges and actual charges, collection failures and refunds in later research. No pricing unit or billable handling of failures is approved.

Fixed platform overhead, paid support, security, acquisition and billing tooling remain independently unknown. Example break-even model is sensitivity only, not a cost budget. Compare public alternatives on their actual units: Mockaroo Silver $60/year, Gold $500/year; Tonic Plus $29/month including $25 credits; MOSTLY AI 2 free credits/day with paid terms unknown. See dated [CMO report](../competitors/027-alternatives.md). None supplies an equivalent accepted-delivery price or buyer spend.

## Beta, free allowance, retention, and abuse

The beta's **up to $15 tracked usage is a customer allowance, not $15 of provider expense**. Under the rate proxy, a $15 provider cost could support very large workloads, but actual expense depends on architecture, retries, usage mix and unmodeled fixed costs. Track both customer-visible consumption units and actual provider invoices; reconcile by job, account and failure. Do not infer conversion from allowance use. Production free users separately receive up to 5,000 output rows; this is not equivalent to beta dollars. No usage profile for that 5K limit is available, so cost cannot be inferred by simple row scaling.

Illustrative unknown conversion/abuse scenarios: if 100 beta accounts each incur $0.10/$1/$5 actual variable cost and 1%/5%/20% convert, cohort expense is $10/$100/$500 and converted accounts 1/5/20. Conversion does not retroactively recover beta cost; recurring contribution depends on paid usage and retention. Open registration means abuse could exceed these examples; stress 10x signups or usage, with no defensible probability estimate. Add card/identity friction, rate limits and spending controls only as future costed options, not approved decisions.

Retention: free-account inactivity warning at day 60; scheduled deletion at day 90. Treat any purge tail of up to 30 days after deletion trigger as an additional bounded retention scenario, not included in the 90-day inactivity window. At deletion, revoke access immediately; approved maximum 30-day purge for backups and replicas is separate. One retained decimal GB for a month adds $0.023×g for ZIPs or $0.25×g for modeled DB metadata, with backup/replica costs separate. Meaningful customer login or feature use resets free inactivity, automated activity and email do not. No ordinary restoration during purge tail. Three months of inactivity adds $0.069×g per decimal GB of ZIP storage and at most a distinct $0.023×g per decimal GB retained in tail at the same proxy rate. Active free/paid inventory may persist longer. Paid retention follows Session 017 until deletion/account closure. Exact free deletion scope, applicability to beta, reconciliation with maximum 30-day purge (D017-08), legal holds, statutory accounting/security retention, bounced warning and grace handling require CISO review. Warning email, deletion jobs, backup/replica costs and storage classes for standing inventory, failed/diagnostic artifacts and retained derived profiles remain unquantified. Transformed samples are discarded after profiling under Session 014. Scratch immediate cleanup is a cost assumption subject to these policies. No legal conclusion is made.

## Unknowns, confidence, and next measurement

Rate confidence is high for official OpenAI/AWS/Stripe public cards as accessed, medium/low for proxy application, low for end-to-end cost because architecture and workload are hypothetical. Unknowns: idle database/compute floor, database storage/I/O/backup, observability, email, taxes, refunds, chargebacks, support minutes, concurrency, retries distribution, regional deployment, compression, actual download patterns, cache/reuse, fixed engineering/security costs, usage-only unit, allowance size, paid retention, conversion, abuse and customer willingness to pay. Public competitor prices are heterogeneous units and not comparable per accepted delivery; see [CMO alternatives](../competitors/027-alternatives.md).

Next authorized measurement should capture per-job cloud invoice tags and CPU/RAM/bytes/token/DB counters, accepted versus failed attempts, support labor, retention occupancy, download count, payment fees, and beta conversion. Repeat for first/repeat configurations, all four CTO workload cases, and failure rates 0.05/0.5/1.0. CFO review required before using outcomes for pricing. CMO buyer spend evidence remains insufficient; no WTP inference is made.

**CFO review (Session 027):** accepted as conditional research after replacing the initial instance-based proxy with independently sourced Fargate/DynamoDB rate-card units, correcting erroneous monetary totals, recalculating every size/complexity pair, including storage, object requests and paid transfer, and clarifying financial break-even, failure sensitivity and retention. Worker requested GPT-6 Luna Standard medium, resumed after interruption; actual settings and usage unavailable. CTO and CISO cross-functional reviews completed after corrections. No price approval.
