# P-O.5 — Task A.2 UX heuristics implementation

Date: 2026-12-23 · Session 036 · Stage 03. Status: partial source remediation committed; full screen audit, rendered validation and CEO acceptance outstanding.

Baseline: P-O.4.html (153ef609730ea27d510cec3af5a9a93df8118502). V5 HTML: 5b22ec70d5a0a13e78d41a526bc4e95e6be693b6. Prior versions preserved. Scope: prototype fixture only; no backend or policy changes.

## Implemented findings (provisional severity)
Severity uses the repository ux-heuristics scale (0 not a problem, 1 cosmetic, 2 minor, 3 major, 4 catastrophic). Ratings are source-based hypotheses, not observed user failures.

| ID | Screen/state | Heuristic | Severity | Source correction | Validation |
|---|---|---|---:|---|---|
| A2-O-01 | All keyboard-operated screens | H3/H7 accessibility | 2 | Explicit focus-visible outline for interactive controls | Tab order, contrast, clipping |
| A2-O-02 | Routed screens, account and Help | H4/H6 Trunk Test | 2 | Main landmark named from heading; document title follows heading; current-location landmark and account/Help current state | Direct links, back/forward, guest and role paths |
| A2-O-03 | Action feedback | H1/H9 | 2 | Explicit polite atomic status; toast duration extended from 3.7 to 8 seconds | Screen reader announcements, timing and repeated actions |
| A2-O-04 | Review states index | H6/H7 | 2 | Search example names and announce matching count or recovery instruction | Filter, clear, no matches, keyboard |
| A2-O-05 | Site forms | H5/H9 | 2 | Associate field error with invalid control; clear invalid marker on input | Invalid submission, correction, retry |
| A2-O-06 | Help receipt | H1/H9 | 2 | Explicit manual-copy recovery when clipboard API unavailable | Secure and unavailable clipboard contexts |

## Source checks
- version: pass (source inspection)
- refreshHook: pass (source inspection)
- externalScriptsPreserved: pass (source inspection)
- scriptTagsBalanced: pass (source inspection)
- groupedAccountPreserved: pass (source inspection)
- stateSearchContainer: pass (source inspection)
No JavaScript parser, browser execution, independent executive review or QA was performed. No score or severity-3+ clearance claimed. Shared external dependencies unchanged.

## Outstanding validation / implementation review
- Complete screen-by-screen A.2 inventory against WF-005–040 and every applicable route, empty/loading/success/error state; include external linked fixtures.
- Evaluate all ten Nielsen heuristics, six Trunk Test questions, accessibility and dark patterns; record remaining issues and implement any required corrections before acceptance.
- Verify navigation and permissions, unsaved input, cancel/undo, destructive actions, error recovery, keyboard and assistive technology, responsive layout, primary CTA and contextual help.
- Carry forward all A.1 scorecard, historical evidence and CEO judgment requirements from P-O.4.md.
- V9: rendered evidence, independent QA, per-screen scoring and CEO acceptance. No A.3 authorization inferred.

Execution: CoS direct source changes; no separate executive or worker agents ran. This is a partial implementation, not an exhaustive A.2 audit.
