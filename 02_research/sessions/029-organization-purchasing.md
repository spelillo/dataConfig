# Session 029 · Organization purchasing, billing and support

Stage 02 Research · 02-R1 open · December 18, 2026 · CEO research brief

**Test whether one company bill saves enough administrative work to justify enrollment.** At the proposed rates, an organization always spends more than reimbursing identical personal usage at list price. The case for enrollment depends on purchasing controls, simpler reconciliation or an employer requirement. No interviews or purchase tests have occurred.

The [028 handoff and FS-028-01](028-pricing.md#next-session-handoff) now have [specific CEO decisions](#organization-accounts-and-sites). The [purchase and billing exercise](../customer-discovery/029-purchasing.md) and [operating model](../cost-analysis/029-support.md) extend that work. Commercial terms remain proposals.

## Cost and service recommendation

Keep invitations, seat swaps, receipts and balance checks self-service. Route billing exceptions to the organization creator for review and failed delivery investigations to support. Track staff minutes even when the founder responds. The [CFO sensitivity analysis](../cost-analysis/029-support.md#full-pool-sensitivity-and-fixed-cost-coverage) replaces the flat support assumption for this exercise. At $45 per hour with 48, 90 and 210 staff minutes per year per organization, Small, Medium and Large contribute $50.04, $105.85 and $277.79 after mixed full-pool use, payment processing and labor. This excludes shared overhead and acquisition. Doubling those minutes at $60/hour leaves −$9.96, −$6.65 and $15.29.

In a hypothetical cohort of 500 accounts sharing $12,000 annual overhead equally, Small has about 83 total minutes before breaking even at $45/hour. An extra hour on top of the 48-minute estimate takes it past that point. A $1.50 half-year seat on an existing invoice covers under two staff minutes. Measure exceptions, time to resolution and escalations before promising assisted enrollment or service levels.

## What the employer buys

Let U be annual accepted work at list price before credits. With no extra seats, the organization pays the annual fee plus any positive excess over the pool value. Reimbursement costs U, ignoring administrative labor and free allowances. The premium equals fee minus the smaller of U and pool value.

| Tier | Annual fee | Included users | Shared credits | Minimum premium at full use | Time to recover premium at $60/hour |
|---|---:|---:|---:|---:|---:|
| Small | $99 | 50 | 5,000 | $49 | 49 minutes/year |
| Medium | $199 | 100 | 10,000 | $99 | 99 minutes/year |
| Large | $499 | 250 | 25,000 | $249 | 249 minutes/year |

The hourly rate is illustrative. At zero usage the premium is the entire fee. Compare the last real expense process against the time to set up, manage and renew the organization. Count additional seats and any procurement review. At full use, a Small buyer saving five minutes per month at $60/hour saves $60 annually, leaving just $11 after the premium before setup costs. If reimbursement is prohibited, compare with an acceptable company-funded alternative.

## Billing controls worth testing

Separate alerts from authorization. [GitHub Docs, Budgets and alerts](https://docs.github.com/en/billing/concepts/budgets-and-alerts) distinguishes spend notifications from controls that can stop metered work. For dataConfig, quote the payer, credits used, dollars above the pool and remaining authorized amount before approval. Require a new decision when the quote exceeds the limit. An invitation to a Site does not grant spending authority.

**A monthly statement can differ from a card charge.** A 200-credit job with 170 credits left creates a $0.30 overage. [Stripe, Supported currencies](https://docs.stripe.com/currencies) lists a $0.50 USD minimum for USD settlement. Test carrying subminimum balances onto the next statement and waiving a final subminimum residual on closure. Show opening balance, new activity, collected amount and closing balance separately. Count incurred usage against the approved month even if collected later. Never charge an organization account personally.

[Stripe US pricing](https://stripe.com/en-us/pricing) lists 2.9% plus $0.30 per successful domestic card transaction. Twelve separate $1 payments cost about $3.95 in aggregate versus $0.65 for one $12 payment before per-charge rounding. Consolidate seats and usage on one monthly statement. [Stripe Billing pricing](https://stripe.com/billing/pricing) separately lists 0.7% of Billing volume on pay-as-you-go. If applicable to the entire annual fee, subtract a further $0.69, $1.39 or $3.49 per year from card-only estimates. These are provider examples. No processor selection or new billing terms are approved.

## Labor evidence

The [US Bureau of Labor Statistics, Customer Service Representatives](https://www.bls.gov/ooh/office-and-administrative-support/customer-service-representatives.htm) reports a May 2025 median wage of $21.53/hour. Its [September 2026 Employer Costs for Employee Compensation](https://www.bls.gov/news.release/ecec.nr0.htm), released December 16, 2026, puts wages at 70% of private industry compensation. Dividing $21.53 by 0.70 gives a rough $30.76/hour before non-ticket time. Combining a national occupational median and a broader compensation ratio across periods is a sensitivity check. Technical escalation, actual staffing and time spent per organization remain unknown.

All external sources here accessed December 18, 2026. Publication dates unavailable unless noted. Vendor documentation describes available mechanisms, not buyer comprehension.

## Who can purchase?

The [University of Texas at Austin, Purchasing Software with a ProCard](https://afm.utexas.edu/hbp/part-7/8-2-1-purchasing-softwar-with-a-procard) (September 7, 2018, revised October 14, 2026) disallows reimbursement for personally funded software. The [University of Oregon, Reimbursement (UO Employees)](https://ba.uoregon.edu/reimbursement-staff) allows certain individual licenses but requires contract review for multiuser licenses. Both checked December 18, 2026. These policies establish contrasting routes in universities. Their prevalence among private engineering teams is unknown.

Ask which route applied to the last comparable tool before offering prices. Test a company card with delegated authority first. If procurement requires a quote or purchase order, provide a dated estimate showing the annual fee, seat limit, renewal date and maximum authorized overage for review. Treat pending review as unpaid. Assess procurement labor separately before promising invoice terms. Test employer-paid usage without enrollment and the existing script as alternatives.

## Proposed operating decisions for FS-028-01

These defaults make the [COO exercise](../customer-discovery/029-purchasing.md) testable. They require CEO review before Product adoption.

- **Funding and access.** Verify purchaser authority and payment. Count each enabled member once per organization. Pending invitations do not consume seats. Identify the paying organization on each request. Compare personal reimbursement separately, using individual accounts only.
- **Changes.** Reuse a vacated paid seat at no additional charge through term end. For net expansion, quote $3 per seat times the fraction of the term remaining without adding credits. Activate added seats only after an authorized purchaser approves the quoted charge. Collect it on the monthly statement separately from the usage cap. Use the annual anniversary for tier changes and seat reductions in this test. Offer a comparison with the next tier before an expansion. Do not automatically switch tiers.
- **Crossing the pool.** Reserve credits and approved overage at request approval. A 400-credit job with 200 credits remaining needs $2 of remaining authorization. Otherwise keep the 200 credits and pause before running. Settle once on independent acceptance, release failed or cancelled reservations and absorb retries. Attribute in-flight work to its original payer and term. Show pending amounts separately at renewal. An unexpected debit or a mistaken belief that a cap is only an alert requires revision and retest.
- **Exceptions.** A declined charge freezes new paid commitments pending reconciliation. Preserve historical records under existing retention rules. Give billing disputes one reference and reverse verified duplicate charges. Keep plans and credit expiry explicit at renewal. Without confirmed renewal, stop new funded work, never transfer costs to a person. Refund terms, dispute escalation, procurement exceptions and data continuity require review before a paid trial.

## Evidence and authority

CoS recovered clean main matching GitHub ffeffe9 and the [Prompt Log](../prompt-log.md). R02-001 through 004 v1 remain completed. No queued release. Direct assignments under 02-R1 used all four slots including CoS. COO led purchasing and reviewed the integrated proposals, CFO modeled support and CMO assessed reimbursement. CoS verified buyer sources, fee schedules, bill examples and CFO arithmetic and clarified seat authorization before collection. Each executive requested OpenAI gpt-6.2-sol Advanced medium, no additional workers or substitutions. CoS preference Astra 6.3 Premium medium. Runtime settings and individual costs unknown. Account windows moved from 4%/5% to 15%/6% five-hour/weekly during research. No additional spending.

Confidence is high in conditional arithmetic and low in demand and actual support frequency. CEO outreach authorization and CISO review before artifact collection remain outstanding. The proposed next study pairs the operator and payer, records a recent purchase path, scores seven bill predictions, and times staff interventions including zero-ticket accounts. Actual conversion, paid costs and retention require separately authorized trials. No implementation or live billing occurred.

## Organization accounts and Sites

**CEO decisions during Session 029** · [Product requirements §8](../../01_product/requirements.md#8-organization-accounts-and-sites) · P-176–183. These decisions supersede the earlier single-login payer switch, optional administrator visibility, dedicated billing administrator and creator-dependent organization Site deletion discussed during research. Preserve the [Session 007](../../00_architecting_sessions/007-gap-analysis.md) individual model.

- Separate account types prevent organization costs from falling to a person. Individuals cannot join organizations. Organization accounts join organizations only and are never individually billed. An unaffiliated organization account may only search for organizations, request to join or apply to create an organization.
- Any member can create a Site. The organization permanently owns its Sites and their contents. Preserve visible creator and contributor attribution independently of current responsibility.
- When a Site Owner deletes their account, transfer the role on each organization Site to its longest-standing remaining Site member. For example, a member who joined the Site in March precedes one who joined in June even if the June member has worked for the organization longer. The organization remains owner. Individual Sites still follow owner-account deletion.
- Organization Owners and Administrators have automatic read access to all their organization's Sites. The creator can view billing without a dedicated Billing Admin. Billing approval and delegation remain separate questions.

### Succession and organization applications

The CEO approved all three follow-up recommendations. [Product §8](../../01_product/requirements.md#8-organization-accounts-and-sites) incorporates P-181–183. When a Site Owner leaves or is removed from the organization, transfer responsibility immediately even if the account stays active. Use Site tenure for each affected Site. When no Site members remain, the Organization Owner automatically takes the role. The same fallback applies on account deletion. Individual Site deletion is unchanged.

An organization account without memberships may also apply to create an organization. Submission routes the application to the CISO for security review before creation. This expands P-176 and resolves the first-organization registration gap.

**Open cases.** Tied or interrupted tenure, an unavailable Organization Owner, and detailed review criteria remain unresolved. Reconcile historical attribution with [Session 017 account closure](../../00_architecting_sessions/017-storage-history-and-delivery.md) before specifying which identifiers survive. Avoid assuming access to another account type's resources or new export rights. The earlier five-person individual limit, conversion workflow and enrollment fees remain proposals.

COO revised the purchasing guide for these decisions. CoS integrated the approved scope into Product and the decision log. No change to pricing approval, release scope or implementation authority.
