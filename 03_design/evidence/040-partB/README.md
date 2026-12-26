# Session 040 Part B — Evidence Index

Generated 2026-12-26 against V8 baseline `259335d59fe8c3ae372401cc02ecba034bb240b4`.

## Records

| File | Producer | Contents |
|---|---|---|
| [regression.json](regression.json) | `03_design/validation/040-partB-regression.cjs` | Source hashes and validators; all P-I.8 (94) and P-O.8 (148) registry entries with final URL, heading, region, controls, shell presence, duplicate IDs and errors |
| [workflows.json](workflows.json) | `03_design/validation/040-partB-workflows.cjs` | V9-06 clipboard modes; V9-07 external navigation and Back; V9-08 preflight-blocked; V9-09 preview-eight; V9-10/V9-12 route fixtures; V9-11 closure routes; V9-13 profile lifecycle and QA-01; QA-02 recheck; supplemental individual profile parity |

## Captures

| File | State |
|---|---|
| [O81-preflight-blocked.png](O81-preflight-blocked.png) | V9-08 `P-O.8.html?scenario=preflight-blocked#run-review` |
| [O95-preview-eight.png](O95-preview-eight.png) | V9-09 `P-O.8.html?scenario=preview-eight#dataset-details` after Preview rows |
| [O46-admin-settings-denied.png](O46-admin-settings-denied.png) | V9-10 `P-O.8.html?scenario=read&role=admin#site-settings` safe denial |
| [O31-invite-signin.png](O31-invite-signin.png) | QA-02 `P-O.8.html?scenario=invite-signin#site-invite` sign-in prompt with Owner shell context |

## Reproduction

From repository root with Playwright available through `NODE_PATH`:

```sh
NODE_PATH=/Users/seanpelillo/.claude/skills/gstack/node_modules node 03_design/validation/040-partB-regression.cjs
NODE_PATH=/Users/seanpelillo/.claude/skills/gstack/node_modules node 03_design/validation/040-partB-workflows.cjs
```

Both scripts run read-only against prototypes, serve local files over an ephemeral loopback HTTP port and write only this directory. See [Part B validation](../../040-partB-validation.md) for interpretation and limits; evidence is not acceptance.
