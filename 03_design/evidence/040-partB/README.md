# Session 040 Part B — Evidence Index

Generated 2026-12-26 against V8 baseline `259335d59fe8c3ae372401cc02ecba034bb240b4`.

## Records

| File | Producer | Contents |
|---|---|---|
| [regression.json](regression.json) | `03_design/validation/040-partB-regression.cjs` | Source hashes and validators; all P-I.8 (94) and P-O.8 (148) registry entries with final URL, heading, region, controls, shell presence, duplicate IDs and errors |
| [workflows.json](workflows.json) | `03_design/validation/040-partB-workflows.cjs` | V9-06 clipboard modes; V9-07 external navigation and Back; V9-08 preflight-blocked; V9-09 preview-eight; V9-10/V9-12 route fixtures; V9-11 closure routes; V9-13 profile lifecycle and QA-01; QA-02 recheck; supplemental individual profile parity |
| [access.json](access.json) | `040-partB-access.cjs` · 129 checks of role and Site scope, invitations, billing, notifications and identity gates. QA-02 is the single known failure. |
| [recovery.json](recovery.json) | `040-partB-recovery.cjs` · 21 desktop sequences covering generation, cancellation, approval, retry, uncertain outcomes and recovery. |

## Captures

| File | State |
|---|---|
| [O81-preflight-blocked.png](O81-preflight-blocked.png) | V9-08 `P-O.8.html?scenario=preflight-blocked#run-review` |
| [O95-preview-eight.png](O95-preview-eight.png) | V9-09 `P-O.8.html?scenario=preview-eight#dataset-details` after Preview rows |
| [O46-admin-settings-denied.png](O46-admin-settings-denied.png) | V9-10 `P-O.8.html?scenario=read&role=admin#site-settings` safe denial |
| [O31-invite-signin.png](O31-invite-signin.png) | QA-02 `P-O.8.html?scenario=invite-signin#site-invite` sign-in prompt with Owner shell context |

## Reproduction

Run each command from the repository root with Chrome installed and Playwright 1.62.1 available to Node. The local runtime used for the repeat run is shown below. Each command replaces its corresponding evidence.

```sh
export NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
node 03_design/validation/040-partB-regression.cjs
node 03_design/validation/040-partB-workflows.cjs
node 03_design/validation/040-partB-access.cjs
node 03_design/validation/040-partB-recovery.cjs
```

Regression and recovery exit 0 on this baseline. Workflows exits 1 for QA-01, QA-02 and QA-03. Access exits 1 for the same QA-02. Run separately so one failure does not skip the remaining checks. Inspect the JSON for any change in failure set. Access uses local file URLs. The other scripts serve local fixtures on loopback HTTP. The [validation report](../../040-partB-validation.md) and [handoff](../../040-partC-handoff.md) distinguish executed checks from acceptance.
