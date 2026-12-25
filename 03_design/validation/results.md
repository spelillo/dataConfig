# V6 Validation Results — Session 037 Part 3D

**Environment:** jsdom 29.1.1 (temporary install at `/tmp/domtest/node_modules/jsdom`; not committed). No chromium/playwright/puppeteer available.  
**Date:** 2026-12-24  
**Prototype versions:** P-I.6.html (94 states), P-O.6.html (148 states).

## Harness results

| Harness | Scope | Result |
|---|---|---:|
| `matrix2.js` | Fixture render matrix — P-O.6 146/148, P-I.6 94/94 (2 P-O.6 failures are jsdom `history.replaceState` SecurityError redirect fixtures, not product defects — V9-10) | 240/242 |
| `test_profile_discard2.js` | Profile discard/dirty lifecycle (P-O.6 `#account-profile`) | 16/16 |
| `test_wb_validation.js` | Workbench empty/duplicate field + replica-name validation | 13/13 |
| `test_listener_scope.js` | Listener scoping (workbench vs. non-workbench field errors) | 5/5 |
| `test_help_clipboard.js` | Help clipboard success / rejection / unavailable | 8/8 |
| `test_generation_terminal.js` | Generation terminal identity, idempotence, distinct run identity | 23/23 |
| `test_uncertain_deletion.js` | Uncertain-deletion recovery (check status, re-check, cancel) | 21/21 |

**Total focused tests:** 70/70 pass (excluding matrix render counts, which are 240/242 with 2 jsdom-only failures).

## Known limitations
- jsdom-only; no browser/rendered verification (deferred V9-01, V9-03, V9-05, V9-06, V9-10, V9-12, V9-13).
- `matrix2.js` selector is `#app a[href]`; two redirect fixtures raise native `SecurityError` in jsdom.
- Harnesses require jsdom 29.1.1; reinstall if unavailable.
- No comprehensive regression suite or formal usability scoring was performed.

## Source-level checks
- `node --check` passes for `P-O.6-workbench.js`, `WF-037-account.js`, `WF-037-help.js`.
- `register()` route-shadowing fix verified via jsdom: `#sites` renders "Sites"; `#help-detail` default renders "Support request SR-K7M4Q".
