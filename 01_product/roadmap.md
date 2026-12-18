# Product Roadmap

**Source:** Session 019 — Requirements & Roadmap  
**Status:** Sequencing structure approved; dates, detailed release gates, and final paid commercial model remain open.

The roadmap is organized into three horizons. This is a product-level sequence, not a dated delivery commitment.

## 1. Initial beta / first usable release

The first public release is an open, free beta through the website Workbench.

- Open account registration; no invitation or manual approval.
- [Individual registration](requirements.md#5-beta-and-release) with Google, Microsoft or email and password from the initial beta.
- Free beta with up to $15 of tracked generation usage per customer.
- Workbench configuration supporting all four use cases.
- Website-based generation and downloadable dataset delivery; no customer-facing API requirement for initial launch.
- Pre-generation configuration checks and representative pilot.
- Controlled, dependency-aware generation with constraints enforced by construction.
- Incremental validation during generation and independent full Check-All before delivery.
- Progress visibility and generation interruption behavior.
- Configuration autosave and dashboard resume.
- Dashboard, configuration management, and generation history.
- Dedicated `/test` environment and controlled promotion to the normal production URL.

The $15 beta allowance is beta-only. Beta accounts roll into production free accounts with the existing 5,000-row free-tier allowance; the beta amount does not carry over.

## 2. Post-beta

- Improve Workbench and generation experience using beta feedback.
- Refine scale, speed, quality, reliability, and cost based on measured use.
- Finalize commercial model after research: proposed $12/$20/$27 subscriptions versus pure usage-based/no-subscription billing.
- Establish metering, spending controls, billing policies, and paid availability.
- Continue feature development in `/test` and promote validated enhancements to production.

## 3. Future

- Customer-facing API generation and retrieval.
- Additional integrations and automation.
- End-to-end synthetic business environments and autonomous simulations, subject to future product decisions.
- Other longer-term opportunities documented in Session 018.

## Sequencing constraints
- Do not delay the website-first initial release for API functionality.
- Do not weaken full-dataset validation to meet scale or speed goals.
- Do not claim 1M+ generation as a guarantee before cost/performance evidence; approximately 100K is an acceptable fallback if higher scale is materially more expensive.
- Do not activate paid billing until the commercial model and its operational rules are selected and documented.

## Related records
- [Session 019 — Requirements & Roadmap](./sessions/019-requirements-and-roadmap.md)
- [Product Requirements](./requirements.md)
- [Business Model](./business-model.md)
