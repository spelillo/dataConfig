# Session 040 Part B — Updated V9 Deferred Register

**PROJECT:** dataConfig  
**STAGE:** 03 — Design / Prototypes  
**SESSION:** 040 · Part B — V9 Regression, Workflow and Usability Testing  
**DATE:** 2026-12-26  
**REPOSITORY:** https://github.com/spelillo/dataConfig  
**BRANCH:** main  
**V8 BASELINE COMMIT:** 259335d59fe8c3ae372401cc02ecba034bb240b4  
**DELIVERABLE:** Part B deferred-register update for Part C

---

## Current Part B result

**Browser regression and targeted workflow testing executed. Acceptance withheld.** The [Part B validation record](040-partB-validation.md) and [findings for Part C](040-partB-findings.md) carry the evidence for V9-04 and V9-06 through V9-13. No prototype file changed and no item is self-accepted.

| Register item | Part B evidence disposition | Remaining action |
|---|---|---|
| V9-04 | Browser regression executed: 242/242 registered states, zero exceptions, zero URL mismatches, zero duplicate IDs; source validators 29/29 and 25/25 | Independent QA review |
| V9-06 | Executed on I76, O130, O26 across pending/resolve/reject/unavailable. O130/O26 pass all modes. I76 fails pending and immediate-resolve ordering (QA-03) | Fix QA-03; re-test; independent QA |
| V9-07 | Executed: 29 external link targets plus 3 button flows; all reached their destination and browser Back restored origin. `WF-035#original/review` canonicalizes to `#run/review` | Independent QA review |
| V9-08 | Verified O81 `preflight-blocked`: blocked notice, approval/Generate/format/seed disabled, Return to versions enabled, no console errors | Independent QA review |
| V9-09 | Verified O95 `preview-eight`: 8 actual preview rows, correct "Showing 8 rows (maximum 25)." message, no console errors | Independent QA review |
| V9-10 | Executed: no SecurityError; replaceState redirects function for signed-out/restricted flows. `read/admin #states` remains the index and `#site-settings` shows safe denial rather than automatic redirect | Part C clarify/accept guard behavior; independent QA |
| V9-11 | Open. Observed `#closure-review` without scenario funnels to `#closure` verification on both prototypes; scoped scenarios render review | CEO product decision |
| V9-12 | Verified bare `#sites` renders Sites and `#help-detail` renders Support request SR-K7M4Q with no console errors | Independent QA review |
| V9-13 | Executed 16 normal-path behaviors and QA-01 passive-dismiss repeat. Normal Keep/Discard, hash restore, draft preservation/clearing, no duplicate modal pass. QA-01 remains: Escape/× leaves guard set | Fix QA-01; re-test; independent QA |

All other V9 items and open CEO decisions retain their [Part A register](040-partA-v9-deferred-register.md) status unless superseded by later evidence. V9-15 and V9-26 still require an independent QA reviewer; this Part B execution does not satisfy that requirement.

## Findings carried to Part C

| ID | Severity | Part B status | Acceptance impact |
|---|---|---|---|
| QA-01 | 3 | Reaffirmed in browser | Blocks V9-13 acceptance |
| QA-02 | 3 | Reaffirmed in browser | Blocks invitation/identity-boundary acceptance |
| QA-03 | 2 | Reaffirmed and expanded (immediate resolve also overwritten) | Blocks V9-06 acceptance on I76 |
| V9-10 expectation | 1 | Observation recorded | Clarify or accept safe-denial behavior |
| V9-11 | 1 | CEO decision still open | No product change authorized |

## Evidence index

- [Part B validation](040-partB-validation.md)
- [Part B findings for Part C](040-partB-findings.md)
- [Regression JSON](evidence/040-partB/regression.json)
- [Workflow JSON](evidence/040-partB/workflows.json)
- [O81 preflight-blocked](evidence/040-partB/O81-preflight-blocked.png)
- [O95 preview-eight](evidence/040-partB/O95-preview-eight.png)
- [O46 admin settings denial](evidence/040-partB/O46-admin-settings-denied.png)
- [O31 invite sign-in inconsistency](evidence/040-partB/O31-invite-signin.png)
- [Part A independent QA](040-partA-independent-QA.md)

---

## Attribution and limits

Direct CoS execution with local installed Chrome through Playwright; no prototype edits, no new paid capacity, no subagents or independent reviewers. The runtime model presented by the environment was DeepSeek V4.1 Flash 1214 Free through provider `opencode`; explicit reasoning effort and token or quota telemetry were not exposed. This document records testing evidence, not acceptance.
