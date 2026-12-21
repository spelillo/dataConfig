# Business Model

**Source:** [Session 018 — Business Model & Problem Definition](./sessions/018-business-model-and-problem-definition.md)  
**Status:** Initial business model agreed; commercial pricing and economics remain proposals/open questions.

## 1. Initial business model

**Customers buy access to dataConfig's synthetic data generation infrastructure.**

dataConfig is a customer-led guided self-service platform. Customers use it to:

1. Define business context and data requirements.
2. Configure dataset structures, relationships, rules, and behavior.
3. Generate customized synthetic datasets.
4. Validate and, where necessary, refine outputs.
5. Retrieve, retain, reuse, and replicate configurations and datasets within established product rules.

The primary offering is the infrastructure and repeatable generation capability, not simply a collection of pre-made datasets or one-off generated files. This is consistent with the customer-led self-service direction in Session 007.

## 2. Value proposition

dataConfig aims to save businesses the time, development effort, and maintenance burden of building their own synthetic data generation infrastructure, while providing the scale, speed, and reliability needed to generate useful data repeatedly.

The differentiation is not that Python scripts or AI tools cannot generate data. They can solve individual parts of the problem. dataConfig aims to make the end-to-end process more scalable, repeatable, reliable, and low-remediation.

This extends the existing Quality, Quantity, and Quickness (3Q) product objectives. These are intended outcomes that require customer and market validation.

## 3. Commercial model: unified platform usage

### Working direction

Paid subscriptions provide one unified monthly platform-usage allowance. A customer's activity consumes that shared allowance across a combination of:

- AI assistance and dave interactions.
- Dataset generation and workload complexity.
- Validation and quality checks.
- Remediation and repair processing.
- Storage and retention.
- Packaging, downloads, and delivery bandwidth.
- API requests and processing.
- Other backend/infrastructure demand.

This is not a model with separate paid row quotas and infrastructure quotas. Different combinations of activities consume the same monthly capacity. A customer may use much of the allowance through AI assistance or primarily through generation; complex workloads may consume more resources than simple workloads with the same row count.

Rows remain a useful output measure and customer expectation-setting tool, but row count alone is not a sufficient measure of resource consumption or cost.

### Terminology

“Platform Usage” and “platform-usage allowance” are working terms. “Platform Usage Credits” was proposed as a possible name for the customer-facing balance but has not been approved. The customer-facing representation and internal resource metering model remain open.

## 4. Free access

**Proposed direction:**
- Free access to the platform.
- A 5,000-row output cap across any number of datasets.
- A small included allowance for AI usage, storage, and other backend/platform activity.
- A way to experience dataset generation and download within the included limits.

The exact allowance, renewal behavior (one-time versus recurring), eligibility, and abuse controls are unresolved.

## 5. Proposed paid subscription tiers

| Tier | Proposed monthly price | Status |
|---|---:|---|
| Base | $12 | Proposal |
| Growth | $20 | Proposal |
| Scale | $27 | Proposal |

Higher tiers should include progressively more unified platform capacity. The exact allowance per tier is not yet defined. Prices are hypotheses, not approved launch pricing. No guaranteed row output, storage quota, or AI quota has been set for paid tiers.

## 6. Overage and billing direction

The working commercial behavior established in Session 018 is:

- Customers may continue platform usage after exhausting included capacity.
- Additional usage is billed automatically in $20 increments as each increment is reached.
- Any remaining overage balance below $20 is charged on the last calendar day of the month.
- Customers can configure custom overage notification thresholds (for example, $5). These thresholds trigger alerts only; they do not charge the threshold amount or stop usage.
- Default spending limit is off.
- Subscription fee and included usage allowance renew on the customer's subscription anniversary.
- Residual overage under $20 is settled at calendar month-end, independent of the subscription anniversary.

Detailed payment processing, failed-payment handling, taxes, refunds, cancellation, proration, and invoice presentation remain unresolved.

## 7. Future commercial/product opportunities

These are outside initial launch scope and are not approved requirements.

### End-to-end synthetic business environments

Future expansion could generate connected business-system databases and support large-scale simulations rather than generating individual datasets alone. Scope and sequencing are undefined.

### Dataset curation and licensing

A future opportunity could involve identifying, curating, improving, and licensing highly repeatable or popular industry datasets generated through the platform.

No ownership transfer is established. dataConfig must not assume it owns customer-generated datasets. Any downstream commercialization would require explicit contractual rights, customer permissions, privacy and confidentiality safeguards, governance, review, and takedown rules. A possible curation/commercialization function should be considered during Session 021 — Roles.

## 8. Research and validation required

Before pricing or metering is finalized, research must establish:

- Actual fixed and variable hosting, database, compute, storage, bandwidth, AI/API, payment-processing, support, and operational costs.
- How different dataset complexity and customer activities consume resources.
- A fair and understandable usage-metering model and customer-facing unit.
- Sustainable included capacity and margins for each proposed tier.
- Free-tier allowance, renewal, and abuse controls.
- Overage and payment failure behavior.
- Customer willingness to pay and competitive alternatives.
- Legal and commercial feasibility of any dataset licensing model.

The informal early operating-cost illustration discussed in Session 018 is not a validated cost model and must not be used as a pricing basis.

## 9. Source and related decisions

- [Session 018 — Business Model & Problem Definition](./sessions/018-business-model-and-problem-definition.md)
- [Session 007 — Gap Analysis](../00_architecting_sessions/007-gap-analysis.md)
- [Session 017 — Storage, History & Delivery](../00_architecting_sessions/017-storage-history-and-delivery.md)
- [Shared Decision Log](../_shared/decision-log.md)


---

## 10. Session 019 update — beta and commercial-model comparison

Session 019 preserves the free-tier direction from this document and Session 018:
- Free production accounts retain the existing allowance of up to 5,000 output rows.
- Beta customers receive a separate, one-time beta allowance of up to $15 in tracked generation usage at no charge.
- On beta-to-production rollover, beta accounts become production free-tier accounts. The $15 beta allowance does not carry over.
- The free-tier renewal mechanics remain unresolved; Session 019 does not redefine them.

### Paid commercial model comparison

The proposed subscription tiers remain:
- Base: $12/month.
- Growth: $20/month.
- Scale: $27/month.

Session 019 adds a competing alternative for Research to evaluate: usage-based billing with no subscription fee. This is an option under consideration, not an approved replacement. The free tier should remain as currently defined while the two paid models are compared.

Research should compare customer comprehension/predictability, willingness to pay, revenue predictability, variable-cost coverage and margin, fairness across workload complexity, billing transparency, spending controls, payment risk, and operational complexity.

An exploratory usage-only proposal mentioned a card on file, a welcome usage amount, month-end billing, customer-set limits, monthly usage-cost visibility, and immediate settlement upon account deletion. These details are not finalized. The welcome amount, if any, is not the beta $15 allowance; no amount or eligibility rule was approved.

### Other Session 019 product decisions

- Initial release is open free beta; anyone may register.
- Beta accounts roll into production free accounts.
- The initial release is website Workbench and downloadable output; API is future.
- Under P-269, email warnings on days 60 and 83 precede permanent free-account deletion on day 90 without a grace period. Meaningful activity resets inactivity. Paid-account retention is separate.

See [Session 019](./sessions/019-requirements-and-roadmap.md) for complete requirements and rationale.
