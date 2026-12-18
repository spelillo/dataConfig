# Session 029 · Organization purchase and billing comprehension

**Status — research proposal only.** This supplements the [Session 028 validation guide](028-validation.md) and tests [FS-028-01](../sessions/028-pricing.md#fs-028-01--organization-registration-and-enrollment-workflow). Prices, billing mechanics and roles are hypotheses. No fieldwork or Product changes occurred.

## Purchasing evidence

Interview the operator and separately the person who could authorize payment. Before showing prices, reconstruct the most recent comparable purchase or reimbursement: date, business problem, supplier or script, actual expenses, seat count, budget source, approval threshold, signer, payment method, vendor onboarding, security review, renewal owner, elapsed approval time, and evidence available. Ask who can add seats, authorize additional spending and reconcile the invoice. Ask who resolves billing disputes and membership changes.

Test company payment, employee reimbursement and the current alternative with identical accepted work. Ask which existing expense enrollment would replace, whether procurement accepts annual prepayment, what benefit justifies it, and which purchase path would actually be possible. Record sponsor funding separately. Grade purchasing evidence A (documented recent comparable purchase/approval), B (specific reported budget, approval roles, threshold and sequence), or U (unknown). A hypothetical selection establishes preference only.

## Candidate purchase-to-renewal workflow

| Step | Proposed operating procedure to test |
|---|---|
| Purchase | Verified representative identifies the intended paying organization, selects tier, confirms fee and dates, payment method, named billing owner and applicable procurement steps. Activation follows confirmed payment and authority. Failed, duplicate or pending payments trigger reconciliation before activation. |
| Enrollment | Billing owner invites individual accounts for funded use; only active enrolled accounts count as seats. Test whether one user can participate in multiple organizations, with separately selected funding context. Include personal usage as an explicit individual-funded context. Test invite resend, expiry, duplicates and seat availability before acceptance. |
| Usage | Show selected payer, quoted credits, shared annual balance, overage status, monthly authorized maximum and remaining spend before generation. Successful accepted deliveries consume credits. Test reservation against concurrent requests and release for failed attempts. Record usage per payer and job so reconciliation and disputes can be assessed. |
| Seat administration | With owner approval, add seats at the prorated $3 annual fee and display charge before purchase. No extra pool credits. Test removal, invitation cancellation, replacing an active member in an already-paid seat, billing-owner departure, and transfer of administrative responsibility. Replacement and deactivation rules still require a decision. |
| Month-end | Send an itemized usage and overage statement, including opening/closing pool, accepted jobs, excess credits, approvals, added seats and payments. Collect authorized excess monthly. A declined payment or disputed entry goes to billing-owner resolution. Test duplicate-collection prevention, access suspension rules and recovery while preserving records. |
| Renewal | Before expiry, show remaining credits, expiry date, requested next-term tier/seat count, new fee and overage setting. Seek named renewal authorization. Proposed annual reset forfeits unused credits. Test nonrenewal, failed renewal, downgrade and reactivation. New funding requires confirmed payment, without automatically shifting a user's charges to personal billing. |

Funding enrollment and Site membership are distinct in this exercise. [Session 007](../../00_architecting_sessions/007-gap-analysis.md#210-site-ownership-permissions-invitations-and-deletion) establishes individual accounts, private dashboards and shared Sites. A billing owner has no implied access to personal configurations or Site artifacts. Ending funding membership stops new organization-funded work under the proposed procedure; Site access follows its existing permissions. Removing a Site member also revokes historical Site access and old download links under the approved direction. Deleting a Site Owner account currently deletes owned Sites. Test departing staff and owner deletion as separate cases; no transfer, retention or company ownership rights are assumed. CEO Product review is required for any change.

Research questions still open include active-seat counting and replacement, billing administrator authority, funding across multiple organizations, adding seats and changing tiers midterm, expiry boundary, payment-failure grace and settlement, refunds, in-flight work and the permissions and ownership implications of organization enrollment. Monthly collection and a hard spending stop differ from the existing [Session 018 working billing rules](../../01_product/business-model.md#6-overage-and-billing-direction). This proposal tests them without superseding that direction.

## Blind buyer exercise

Present the following USD terms without the worked answers. Start with a hypothetical twelve-month term, all pool credits available at enrollment, and active-account limits. A separate monthly overage opt-in requires an explicit dollar ceiling; default is zero. The hypothetical proration uses exact remaining months divided by twelve. For these examples, reserve enough allowance and authorized overage before starting an accepted job, charge no credits for failed attempts, expire remaining credits at renewal, and collect authorized usage excess monthly. Exclude tax and any payment fees in the participant exercise.

| Tier | Annual fee | Included accounts | Shared annual pool |
|---|---:|---:|---:|
| Small | $99 | 50 | 5,000 credits |
| Medium | $199 | 100 | 10,000 credits |
| Large | $499 | 250 | 25,000 credits |

Extra accounts cost $3 annually prorated through term end, with no additional pool credits. Each excess credit is $0.01. A 100K complex accepted delivery consumes 100 credits; a 1.2M complex accepted delivery consumes 400. A user can consume the entire pool if authorized. Ask the buyer to identify payer, date, amount and whether work proceeds.

### Participant questions and evaluator-only key

| # | Read to participant | Withhold answer until both passes are recorded |
|---|---|---|
| 1 | A team of 50 buys Small and makes no accepted deliveries. How much does it pay at purchase? What does the team receive, and what is the individual's dataConfig bill? | $99; 50 accounts and 5,000 pooled credits; $0 individual charge for organization-funded work. |
| 2 | The Small team adds four accounts halfway through the term. What is the additional charge and pool size? | $6 (4 × $3 × 6/12); 54 funded seats; 5,000 total annual credits before usage. |
| 3 | Small opens a month with 600 credits. The billing owner opts in with $10 monthly maximum; four 400-credit accepted jobs are requested in order. How much is billed at month-end? What remains available? | 1,600 total used, 600 included, 1,000 excess = $10. Annual balance and current monthly overage authorization both zero. Annual fee is separate. |
| 4 | Same starting balance and jobs, monthly overage disabled. Which jobs proceed? What remains and is charged? | One 400-credit job; 200 credits remain, $0 excess charge. Second job would cross the pool and is blocked pending authorization; third and fourth similarly blocked at this balance. |
| 5 | Start with 600 credits and $2 overage authority. Two 400-credit jobs are accepted. A further 400-credit attempt is requested, and an earlier job had required one failed retry. What is the bill and can the further job proceed? | $2 overage (800−600 credits); failed retry adds zero; further job blocked at cap. |
| 6 | A Medium team reaches renewal with 300 unused credits. It renews the same tier on confirmed payment with no extra seats or renewed overage authority. What is its balance, annual invoice and overage authority? | Prior 300 expire; new 10,000; $199; $0 authorized overage. |
| 7 | Large has 250 active seats, a departing employee and an unpaid renewal invoice. Who can authorize renewal, can the employee continue organization-funded jobs, and what happens to their private and Site data? | Authorized representative must resolve renewal/payment; removed funding membership cannot initiate funded jobs. Existing Site permission and ownership rules and personal dashboard privacy govern data; no automatic transfer. |

Test unaided first, then reread the same terms and explain the accepted-use, cap, annual reset and seat-proration rules without giving worked totals. Repeat all questions and use the same option order. Score each item 2 when answer, amount and governing rule are correct unaided, 1 when correct only after explanation, 0 if still incorrect. Maximum 14. Record both passes independently, number correct out of seven, per-bill signed and absolute USD prediction errors and mean absolute error over numeric items (1–6). Report cap, expiry, accepted-only charging, departure and ownership mistakes individually. Revise terms if any participant expects an unauthorized charge or misunderstands departure/privacy. These are provisional qualitative rejection criteria, not statistically validated acceptance thresholds.

## Support observation and handoff

Record all minutes and contacts per organization by tier for vendor onboarding, payment setup, verification, invitations, seat replacement, multi-organization assistance, job acceptance/disputes, cap changes, collection failures, departures, renewals and cancellation. Separate one-time setup from recurring and exceptional support. Include operator and budget-owner time, loaded support cost when observable, escalation/rework and unresolved cases. Record denominators (organization-months, active accounts, paid seats and accepted jobs). Send totals and incident frequencies to CFO with the same organization-month basis used in the [full-use model](../cost-analysis/028-payers.md#full-use-of-the-pool); Small's $7.17 monthly average support ceiling consumes all modeled pre-support contribution before overhead. A convenience test estimates observed effort only. Neither support savings nor profitability follows from buyer preference.

**COO self-review:** Verified the tier totals, $6 half-term seat addition, prorated fee independent of credits, $10 and $2 crossing calculations, $0 disabled-overage example and renewal reset. Matched the Session 028 annual proposal and flagged deviations from the existing working billing direction and Site ownership boundaries. The proposed support workflow and comprehension test are internal planning instruments. CEO authorization precedes recruitment; CISO data-handling review precedes collection. No outreach, participant records, spending, implementation, pricing approval, queue release or commercial commitment.
