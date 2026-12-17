# IBM watsonx and customer reviews of alternatives

Session 027 · December 17, 2026 · Public sources accessed that day. This extends the [original comparison](027-alternatives.md), which omitted IBM.

**The clearest test is a linked dataset built without source rows.** IBM already supports preserving relationships in imported tables. Ask whether a team can start with just a schema, enforce matching order totals, change a discount and get a verified download faster than with its current tools. A successful join alone cannot prove correct totals.

## IBM watsonx.ai Synthetic Data Generator

This covers the SaaS tabular tool. Evidence comes from indexed IBM documentation excerpts, undated, without a product run. Text generation and general watsonx.ai ratings are outside this comparison.

| Question | Documented behavior and limits |
|---|---|
| How does it start? | IBM’s [tabular quick start](https://www.ibm.com/docs/en/watsonx/saas?topic=data-generate-synthetic-tabular) describes visual flows from existing data or a custom schema. |
| Can it link tables? | [Referential integrity and multi-table nodes](https://www.ibm.com/docs/en/watsonx/saas?topic=data-referential-integrity-multi-table-nodes) describes importing related tables, modeling their characteristics, generating linked rows and exporting to a database connection. [Multi-gen](https://www.ibm.com/docs/en/watsonx/saas?topic=generator-multi-gen-node) allows per-table row counts. |
| What happens on a repeat? | IBM’s [Multi-import documentation](https://www.ibm.com/docs/en/watsonx/saas?topic=generator-multi-import-node) instructs users to rerun Multi-mimic after changing import sources or settings. It explicitly excludes custom-schema generation from this referential-integrity workflow. This limitation concerns that documented path only. |
| How is it billed? | [Studio billing details](https://www.ibm.com/docs/en/watsonx/saas?topic=services-billing-details-watsonxai-studio) requires Studio and Runtime provisioning. Small, medium and large environments list 7, 10.5 and 14 capacity units per hour. Initialization consumes capacity too. No verified cost per accepted delivery without plan, time and retry evidence. |

IBM is a credible alternative for existing database teams. We could not verify performance at 100K or 1.2M accepted rows, independent full reconciliation of changed discount totals, or equivalent ZIP delivery. These are open comparisons. No firsthand review specifically of this tabular generator was verified.

## What users reported

Five selected G2 accounts across four products, paraphrased. Dates refer to reviews. Outcomes are self-reported and workflows differ.

| Review | Benefit | Friction |
|---|---|---|
| [Tonic.ai](https://www.g2.com/products/tonic-ai/reviews), Pax8 revenue enablement, Feb 15 2024, organic | Demo data sourcing reportedly fell from days or weeks to overnight, with some subsets around 30 minutes. | Sales pressure. |
| [Tonic.ai](https://www.g2.com/products/tonic-ai/reviews), financial services, Nov 4 2025, incentivized | Production-like debugging data without using real personal details. | Setup for complex schemas and cost for small teams. |
| [MOSTLY AI](https://www.g2.com/products/mostly-ai-synthetic-data-platform/reviews), Quang B., Jan 24 2024, organic | Estimated 80% time savings with little coding. | Wanted clearer generation controls, adjustable quotas and more control of dependencies. |
| [Mockaroo](https://www.g2.com/products/mockaroo/reviews), Nancy B., Apr 23 2023, organic | Basic fields were easy. | Formula errors and documentation made advanced work difficult. |
| [GenRocket](https://www.g2.com/products/genrocket/reviews), financial services, Sep 1 2021, seller-invited and incentivized | Reused a model for multiple formats and reported 20–80% shorter cycles depending on task. | Dynamic XML modeling was difficult. |

These accounts were selected for relevance, not representativeness. Incentives, older versions and self-selection limit confidence. Tonic reviews cover broader workflows than Fabricate. They cannot establish buyer budgets or a pricing preference.

**Decision implication.** Existing tools already save time. Compare against an experienced user's saved workflow. Track minutes spent resolving rule errors and ask users to predict the charge before both runs. Prioritize source-free relational setup and understandable error recovery as hypotheses. No product change approved.

CMO reviewed customer evidence directly. CoS checked IBM documentation and integrated the findings. Existing OpenAI Sol 6.2 Advanced medium executive request, no additional workers. Actual runtime settings and assignment usage unavailable. At 95% five-hour usage, scope restricted to the requested follow-up.
