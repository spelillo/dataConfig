# Session 038 Part 1 Validation Results — A.4 / P-I.7

**Date:** 2026-12-25  
**Scope:** `03_design/prototypes/P-I.7.html` (derived from P-I.6; 94 registered examples / 9 groups / 41 routes)  
**Status:** Source-level validation only — **not** browser, rendered visual, accessibility-tree or usability acceptance. V9 remains open.

## Portable source-level harness

`03_design/validation/validate-038.js` — Node built-ins only, no npm dependencies. Run: `node 03_design/validation/validate-038.js`.

```text
PASS  P-I.7.html exists
PASS  P-I.7.md exists
PASS  Session 038 Part 1 record exists
PASS  HTML tag balance (static markup) — 0 errors
PASS  Inline JavaScript syntax — 7/7 inline blocks parse
PASS  External script syntax and existence — 2/2 external scripts parse
PASS  Local stylesheet/script asset references exist — all resolve
PASS  Registration groups reconcile to 9 groups / 94 examples — 9 groups, 94 examples, counts {"Usage and billing":9,"Storage":5,"Personal dashboard":10,"Session and return":2,"Access and registration":13,"Individual onboarding":2,"Account and profile":14,"Closure and retention":10,"Help and support":29}
PASS  Unique page routes reconcile to 41 — 41 unique routes
PASS  No duplicate page/scenario registration keys — 0 duplicates
PASS  No stale P-I.6 references in P-I.7.html — P-I.6=0
PASS  P-I.7 version markers present — P-I.7 refs=4
PASS  No P-O.7 artifact created by Part 1
PASS  Preserved A.1–A.3 source tokens present — 29/29 present
PASS  Old reset-label copy removed
PASS  A.4 correction tokens present — 20/20 present
PASS  Duplicate loading h1 removed
PASS  Footer duplicate Help links removed
PASS  Navigation and interaction wiring tokens present — 19/19 present
PASS  Static shell IDs unique — 10 ids
PASS  Required shell landmarks/controls present — rail, topbar, crumb, profile, account, app, sheet, feedback, credit-summary
PASS  P-I.7.md contains required A.4 output sections — required headings present
PASS  Historical P-I.6/P-O.6 and shared assets unchanged vs HEAD — git diff clean for 9 protected paths
HASH  03_design/prototypes/P-I.6.html sha256=99db9d2a2866467bfb1885f51b20255b40db7e50fc67231e712a81e0133e54a5
HASH  03_design/prototypes/P-I.6.md sha256=d8f6af3478615b5df6967afe81e96d0fbefa612272c1f35074275cfdf65a4f21
HASH  03_design/prototypes/P-O.6.html sha256=4c4dc5d4d854ecbd3a0c371e2a30451149c6ea43345b1135fc232725e41b785d
HASH  03_design/prototypes/P-O.6.md sha256=cdb2073efb5ece1c16b53e28becdf432e6c300f71acbf61ce31299fadc67ae48
HASH  03_design/prototypes/P-O.6-workbench.js sha256=31f0dba6feb30cda40d779f7535d4572e4ff377182a26a1e63646cb2489bdfd7
HASH  03_design/wireframes/WF-037-account.js sha256=e7f7265d2621f8a9bf3d598aed8456b803c295cc04a1d9d1de7b97288e28c2d6
HASH  03_design/wireframes/WF-037-help.js sha256=2f5c91f2deee449d4d5e352381bbe16d1309a740037f1318209022dae81070ac
HASH  03_design/prototypes/P-I.2.css sha256=ebd984ae84382eddc035f6b59997ceb55feabe8a34ceed3beb1142428f4e3f6e
HASH  03_design/wireframes/WF-035.css sha256=7211945f9968516bb9a2b6547d33437a44767490aa982710cbfe31fdfffa58cb

SUMMARY: 23 passed, 0 failed
```

## Supplementary headless jsdom checks (surrogate only)

Environment: jsdom 29.1.1 temporary install at `/tmp/domtest/node_modules/jsdom` (uncommitted). No chromium/playwright/puppeteer used. jsdom lacks native `<dialog>.showModal()/close()`; tests polyfill toggling the `open` attribute to assert content/classes only. **Not browser rendering or usability acceptance.**

- `node 03_design/validation/test_a4_focus.js` (55 assertions; requires jsdom via `/tmp/domtest` or `JSDOM_PATH`) → **focused checks: 55/55**.
- `node 03_design/validation/matrix2.js .../P-I.7.html '#states'` → states page ok, review links 94, rendered 94/94, failures 0.
- 94-state headless scan → 94/94 links render, 0 jsdom errors, exactly one `<h1>` per state, at most one `.primary` in app or open sheet. 20/94 states intentionally have no `.primary`: Usage base, Billing, usage-loading, credits-low, credits-last, credits-empty, free, storage-80, inventory-loading, account-type, account, notifications base/empty/loading/revoked/active, closure-active, closure-review/empty/unknown.

## Limitations and deferred testing

- No real browser, rendered screenshots, computed layout/contrast/typography, accessibility-tree, keyboard traversal, target-device demo derby, realistic-scale data or formal usability score.
- Supplementary jsdom checks are not portable to a clean machine without reinstalling jsdom; the portable harness has no dependencies.
- External WF-035/036/038/034 destinations were not edited or browser-tested.
- V9-01 through V9-15 remain open; no V9 item implemented or verified. No independent review or final CEO acceptance occurred.
