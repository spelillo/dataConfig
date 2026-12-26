# Session 040 · Part B · V9 register for Part C

**Acceptance withheld.** This updates the [original register](039-v9-deferred-register.md) and the [Part A disposition](040-partA-v9-deferred-register.md). Original IDs, source requirements and dependencies remain traceable there. The first Part B run and its attribution remain in commit `50f53cb`. A passed check applies to the recorded V8 fixture only. Only V9-10 and V9-11 below record CEO decisions about expected behavior. Neither accepts a prototype.

[Current findings](040-partB-findings.md) · [Part C decision and scope](040-partC-handoff.md) · [CEO decision log](../_shared/decision-log.md)

## Evidence keys

- [A review](040-partA-rendered-report.md) includes A.1–A.5 and historical reconciliation. [A validation](040-partA-validation.md) covers the 242 entries, browser trees, keyboard, widths, type and contrast. [A QA](040-partA-independent-QA.md) includes the independent run and triggered outcomes.
- [B validation](040-partB-validation.md) covers the [regression](evidence/040-partB/regression.json) and [workflow](evidence/040-partB/workflows.json) records. [Access](040-partB-access.md) covers permission and notification probes. [Recovery](evidence/040-partB/recovery.json) covers targeted active and exceptional transitions.
- The [individual](040-partA-I.md), [organization](040-partA-O.md) and [hierarchy](040-partA-depth.md) reviews resolve each I/O reference to the route, state and screenshot. Supplemental findings remain separate from the original numbered register.

## Reconciled checks and decisions

| ID | Evidence and present disposition | Remaining action and owner |
|---|---|---|
| V9-01 | A validation and A QA independently covered 94 individual and 148 organization entries. All rendered with an active region or dialog. | CTO and QA repeat on V9. Semantics remain under V9-20. |
| V9-02 | A review scored the original diagnostics. A.3 is 6/10 individual and 2/10 organization. Major failures remain. | CTO rescore changed flows and independent QA verify remedies. |
| V9-03 | [Full pages](evidence/040-depth/README.md) and [component captures](evidence/040-validation/README.md) indexed for all entries. | CTO retain immutable comparison set and capture the V9 equivalents separately. |
| V9-04 | B validation passed entry regression, including URL, heading, region, duplicate IDs and browser errors. Shared behavior has exceptions below. | CTO rerun both validators and browser regression after changes. QA review differences. |
| V9-05 | A validation reached 3,488 eligible controls in each direction. Activation follow-ups recorded. O100 loses navigation after passive dismissal. | Engineering and QA test complete keyboard tasks and focus after all dialog exits. |
| V9-06 | B validation reproduced QA-03 for I76 pending and immediate clipboard resolution. O26 and O130 provide controls. | Engineering unify the result handler. QA retest all four modes and one write per attempt. |
| V9-07 | B validation followed 29 distinct external targets and three button flows with Back. QA-02 qualifies the authority of one origin. | QA compare origin, role, URL and heading. Keep external destinations distinct from full journey validation. |
| V9-08 | [O81](evidence/040-partB/O81-preflight-blocked.png) and A QA confirm the blocked preflight and disabled generation. | QA retain the block and Return action while testing O-D. |
| V9-09 | [O95](evidence/040-partB/O95-preview-eight.png) and A QA count eight actual rows. A QA distinguishes 0, 25 and unsupported previews. | QA repeat row counts and notices alongside D06. |
| V9-10 | **CEO accepted · P-289** Read/admin registry access and safe denial at settings with explicit Return to overview. [O46](evidence/040-partB/O46-admin-settings-denied.png) and the workflow record support that expectation. | QA preserve the registry and denial, verify Return reaches the scoped overview and retain guest/restricted redirects without SecurityError. Automatic redirect from safe denial is retired. |
| V9-11 | **CEO accepted · P-290** the identity gate. Bare `#closure-review` exposes only verification. P-I.8 changes to `#closure`. P-O.8 retains `#closure-review`. No hash is prescribed. Qualified fixtures exercise review. | QA retain verification and test both bare and qualified routes. No direct unverified review route. |
| V9-12 | B validation confirmed organization Sites and Help detail resolve correctly. Individual bare Sites is outside its registry. | QA keep route-shadowing regression coverage. |
| V9-13 | B validation normal profile lifecycle passes. Escape and × leave a stale guard in O100, QA-01. | Engineering restore editing and release the guard. QA repeat the 16 normal checks and passive dismissals, save, navigation and unload. |
| V9-14 | Historical V6 acceptance remains ungranted. | CEO retain explicit disposition in Part D. No retrospective approval inferred. |
| V9-15 | A QA independently reviewed inherited engineering work and returned it for correction. | Independent QA verify fixes on V9, with open major items escalated. |
| V9-16 | A review recorded two of seven A.4 criteria, at most 3/10 for each. Outcome contradictions and human evidence gaps remain. | CTO retest exceptions. CEO/Product retain U1 and human judgment. |
| V9-17 | Notification surfaces rendered in I47–52 and O102–103. Placement remains U3. | Product/CEO decide placement separately from removal, access and status checks. |
| V9-18 | A review scored 7/8 A.5 checks, 9/10 for each desktop prototype. Competing visual weight remains. | CTO compare D01–D07 and related IA/O candidates in context. Independent QA review V9. |
| V9-19 | A validation found no confirmed resting text contrast failure. A QA resolved five glyph cases. Type scale recorded. | QA retest changed colors, dynamic states, non-text indicators and zoom. |
| V9-20 | A validation and A QA inspected exposed controls. AV1 flags 336 instances across 200 entries. O62 repeats Continue. | Engineering and QA resolve AV1/IA5 and O-C, inspect names and test spoken selection. |
| V9-21 | A validation observed 1,200 px document width through 1,024 px and no page overflow at 1,440 px. AV2 remains open. | CTO and QA check supported devices and zoom under desktop-first P-276. No mobile commitment implied. |
| V9-22 | Small representative records and sample tables cannot establish production-scale behavior. | CTO and QA exercise realistic list lengths, long identifiers, duplicate names, dense results and permission wording in V9. |
| V9-23 | A QA triggered all 19 identical-entry groups. B recovery passed 21 targeted transitions. Known recovery and status issues remain. | Engineering and QA retest passive dismissal, uncertain outcomes, interruption and recovery without duplicate submissions. |
| V9-24 | 128 of 129 access checks passed across site authority, organization role, identity and notification scenarios. O31 contradicts its sign-in requirement. | CISO and QA retest QA-02 and affected role transitions. Preserve denial and prevent inappropriate destinations. |
| V9-25 | A QA confirmed I51 removal on open, I52 held destination and O103 scoped suppression. See B access evidence. | Preserve the separate scopes and recheck access on open. Product records U3 before full closure. |
| V9-26 | A QA independently examined the A.5 implementation and exceptions. Findings remain open. | Independent QA rerun visual, keyboard, recovery and access checks after remediation. |
| V9-27 | V8 remains the immutable baseline. CEO acceptance is withheld. | CEO review V9 evidence and record historical dispositions in Part D. |
| V9-28 | A review recorded provisional capped scores of 5.0 each. Missing historical snapshots, individual H10 interpretation and CEO read remain unresolved. | CTO freeze the same criteria and record actual rounds, kept evidence and stop reasons. CEO clarify H10 and judge. |
| V9-29 | A review reconciled V2 individual 8.9 reported versus 9.0 arithmetic, organization 8.7 versus 8.9. | Preserve original claims and differences. Independent QA check arithmetic without certifying historical ratings. |
| V9-30 | A review covers all individual entries and identifies five external WF-035 steps and exceptions. Link traversal alone cannot certify the complete external workflow. | CTO and QA verify remaining external steps and delayed outcomes in the integrated flow. |
| V9-31 | A review reconciles final V5 skip and dialog corrections with later O100 regression and cross-prototype status issues. | QA compare corrected behavior with final implementation and retain the historical exceptions. |
| V9-32 | Closed as a tooling blocker. Local Chrome and Playwright available. | Retain versions and reproducible scripts. |
| V9-33 | Closed as a reviewer availability blocker. A QA and B access review available. | Keep V9 independent reruns separate from implementation. |

## Reserved decisions

| ID | Current disposition | Interim rule |
|---|---|---|
| U1 | Open · steps to value · CEO | Measure the current task sequence. Preserve steps and gates until a change is approved. |
| U2 | Open · production copy · CEO/Product | Retain prototype disclaimers and illustrative terms. Correct demonstrably false state labels within authorized V9 scope. |
| U3 / P-277 | Open · notification placement · CEO/Product | Preserve the existing entry pattern. Do not add a bell, duplicate entry or move the destination. Keep access-sensitive checks independent. |

The [prioritized handoff](040-partC-handoff.md) consolidates QA-01–03, IA1–7, O-A–G, AV1–2 and D01–07. Shared symptoms retain their source IDs without being counted as independent defects. No severity-3 or severity-4 exception is waived by this register.
