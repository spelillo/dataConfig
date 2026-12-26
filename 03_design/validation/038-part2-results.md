# Session 038 Part 2 · P-O.7 validation

Run from repository root with Node v24.14.0. The source harness uses built-ins. It checks static markup, syntax, registration parity, selected wiring and assessment evidence. Protected SHA-256 values come from commit 99c9277cf8c0c41e4d28c5b83c6f40b6e95d56b3 and remain independent of HEAD.

```sh
node 03_design/validation/validate-038-part2.js
```

```text
PASS HTML tag balance (static markup)
PASS 7 inline scripts, Workbench and six local references
PASS Version markers
PASS V6 = V7 registration order, labels, roles, routes and scenarios: 11 groups, 143 + 5 states, 64 routes, 97 tokens
PASS Navigation, A.1–A.3 safeguards and F1–F7 source markers
PASS Both assessment tables match all registrations, 84 occurrences across 77 corrected states
PASS ../prototypes/P-O.6.html 4c4dc5d4d854ecbd3a0c371e2a30451149c6ea43345b1135fc232725e41b785d
PASS ../prototypes/P-O.6.md cdb2073efb5ece1c16b53e28becdf432e6c300f71acbf61ce31299fadc67ae48
PASS ../prototypes/P-O.6-workbench.js 31f0dba6feb30cda40d779f7535d4572e4ff377182a26a1e63646cb2489bdfd7
PASS ../prototypes/P-I.6.html 99db9d2a2866467bfb1885f51b20255b40db7e50fc67231e712a81e0133e54a5
PASS ../prototypes/P-I.6.md d8f6af3478615b5df6967afe81e96d0fbefa612272c1f35074275cfdf65a4f21
PASS ../prototypes/P-I.7.html e51396e7d5839422bb5f631a326449e68544118e2577927330fb9f5a21b14b22
PASS ../prototypes/P-I.7.md 37aa3206ae76b32b7d60050e39e952cd355199481316e2d0963fbb44936c8441
PASS ../wireframes/WF-037-account.js e7f7265d2621f8a9bf3d598aed8456b803c295cc04a1d9d1de7b97288e28c2d6
PASS ../wireframes/WF-037-help.js 2f5c91f2deee449d4d5e352381bbe16d1309a740037f1318209022dae81070ac
PASS ../prototypes/P-I.2.css ebd984ae84382eddc035f6b59997ceb55feabe8a34ceed3beb1142428f4e3f6e
PASS ../prototypes/P-O.2.css 1dcb17452e858dd3d07aa7bb801a4631ca61046583dbc5928b39172a53b47deb
PASS ../prototypes/P-O.1-workbench.css 315068f0cd5d5ba22f07a60da44f255c5f4d138fcd0f78fba55e1585cc3c9354
PASS ../prototypes/P-O.1-account.css 7da7eaeefbc01a77c7064f4e2a35eb9f0840eaf900bd1ecfc242edc7b39fff03
PASS ../wireframes/WF-035.css 7211945f9968516bb9a2b6547d33437a44767490aa982710cbfe31fdfffa58cb
PASS ../wireframes/WF-038.css eae23be940e737fde3164b8651dfd3077d6241ce3fa32317ab14635a417d397a
PASS ../wireframes/WF-035.html c90f7d055fb477acd31e8819d8069c4dc6ba1952e452b5316b297f95dcfbded8
PASS ../wireframes/WF-038.html 1edc994184f6c1d4edb3fb92541b57da5b6515e9bda706fdfe5386c1740486b5
PASS ../wireframes/WF-039.html 182dfa6a9fc2e35a0288813760ad1cf766441dd924f542ab58a332b09211785c
PASS ../wireframes/WF-034.html d8018ac3c613fb8b672f2ef6a94bb655bf14956ad8b1dd84decf953aff9c6918
```

## Corrective pass after independent review

[Original hold](../038-part2-independent-review.md) · [Independent retest and reviewed hashes](../038-part2-retest.md)

Before edits at `7b1a07e`, the unchanged reproduction script exited 1 on P-O.7. Ready v1 displayed 237 instead of 30,000, approval was blocked, Every order could become a $137 minimum and schema-only recovery landed on Saved configuration. During retesting the copy flow leaked the Draft name and invalid minimums survived a style switch. Both were corrected. An intermediate test selected the version placeholder. It now selects v1 explicitly.

The source validator above and all three jsdom commands below exited 0 on the corrected files. Use the isolated install below or the existing dependency directory used for capture. The expanded suite uses local simulated approvals, generation, completion and copying only. The original reproduction remains unchanged for comparison.

```sh
deps=$(mktemp -d)
npm install --prefix "$deps" --no-save jsdom@29.1.1
export NODE_PATH="$deps/node_modules"
# For this capture: export NODE_PATH=/tmp/domtest/node_modules
node 03_design/validation/review-038-ready.js 7
node 03_design/validation/check-038-corrections.js
node 03_design/validation/check-038-part2-dom.js
```

### Original regression cases after correction

```text
{
  before: { title: 'Retail Orders · v1', orders: '30,000' },
  after: { title: 'Retail Orders · v1', orders: '30,000' },
  approvalDisabled: false,
  draftBlock: false
}
Schema-only destination: Retail Orders · v2 Draft
```

### Extended R1–R3 checks

```text
PASS R1 Edit as new Draft copies saved fields independently
PASS R1 saved v1, approval reset, completion and retained identity: draft
PASS R1 saved v1, approval reset, completion and retained identity: packaging
PASS R1 saved v1, approval reset, completion and retained identity: termination
PASS R1 four blocked preflights
PASS R2 both discount styles through navigation, preview and review
PASS R1 copy selection, confirmation and destination use saved name
PASS R3 privacy failure and named import reach editable schema-only drafts
```

### All registered states after correction

```text
148 links, one app heading each, unchanged hashes, no jsdom errors
{
  none: [
      1,   2,  19,  20,  22,  93,
     99, 100, 103, 104, 108, 109,
    112, 117, 118, 119
  ],
  disabled: [ 68, 70, 78, 79, 81 ],
  multiple: [ 12, 13, 14, 15, 44, 63 ]
}
PASS Sites retry and return, preview opt-in, settings refresh, saved version, draft resume and opt-out
```

Numbers are one-based audit rows. Multiple primary controls occur on five page-plus-dialog states and the three equal starting choices in row 63. Disabled primaries await confirmation. The scan examines DOM classes, not computed visibility. Remote fonts are omitted. Dialog methods have fallbacks. Early harness runs exposed callbacks after jsdom cleared the document, a premature query before hash navigation finished, and unsupported scrolling. The final harness disconnects observers only at teardown, waits for hash changes and stubs scrollTo. The source test initially rejected missing audit rows before table integration.

No browser layout, accessibility tree, native focus or inert behavior, live service, asynchronous preview behavior, usability or final QA result is implied. See the [audit](../038-part2-a4-audit.md) for V9 and Part 3 boundaries.

## Historical Part 1 guard

Running `node 03_design/validation/validate-038.js` in the Part 2 tree gave 22 passes and one failure, “No P-O.7 artifact created by Part 1”. That time-specific assertion checks for file absence. The untouched historical harness passed 23/23 in an isolated snapshot using these commands. The local snapshot commit exists solely to support its HEAD comparison. Part 2 verifies fixed hashes above.

```sh
d=$(mktemp -d)
git archive 99c9277 03_design/validation/validate-038.js 03_design/038-part1-a4-audit.md 03_design/prototypes 03_design/wireframes | tar -x -C "$d"
(cd "$d" && git init -q && git add . && git -c user.name=Test -c user.email=local@example.invalid commit -qm baseline && node 03_design/validation/validate-038.js)
```
