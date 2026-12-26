# Session 040 Part B — Findings and Part C Handoff

**PROJECT:** dataConfig  
**STAGE:** 03 — Design / Prototypes  
**SESSION:** 040 · Part B — V9 Regression, Workflow and Usability Testing  
**DATE:** 2026-12-26  
**REPOSITORY:** https://github.com/spelillo/dataConfig  
**BRANCH:** main  
**V8 BASELINE COMMIT:** 259335d59fe8c3ae372401cc02ecba034bb240b4

---

## Part B outcome

**Browser regression and workflow testing executed against unchanged V8. Return to Part C for correction and product decisions; acceptance is withheld.** The [validation record](040-partB-validation.md) links all evidence in [evidence/040-partB](evidence/040-partB/). No prototype change was made. V9-04, V9-07, V9-08, V9-09 and V9-12 have positive browser results for independent QA review. V9-06 and V9-13 remain qualified by QA-03 and QA-01; V9-10 records a safe-denial observation instead of a historical redirect; V9-11 remains a CEO decision.

## Findings for Part C

### QA-01 · severity 3 · profile passive dismissal leaves stale discard guard

**Fixture:** `P-O.8.html?scenario=base#account-profile`  
**Part B evidence:** [workflows.json](evidence/040-partB/workflows.json) (`profile.checks`, `profile.escape`, `profile.close`); [Part A QA](040-partA-independent-QA.md) and [O100 captures](evidence/040-depth/O100.png).

**Observed in Chrome:** Editing the first name and choosing Cancel opens the discard dialog. Pressing Escape or activating the sheet × closes the dialog, but `discardPromptOpen` stays `true` and `profileDirty` stays `true`. Cancel afterwards produces no dialog or navigation. Setting `location.hash = "home"` is silently reverted to `#account-profile`. The draft remains in the field, but the customer loses the ability to recover from the prompt or navigate away.

The normal path still passes 16/16 checks: one modal, no duplicate, Keep preserves the draft and hash, restoring the baseline clears dirty, Discard reaches `#account`, and subsequent Home navigation works. After Keep, focus lands on the `Cancel` trigger rather than the editor.

**Part C treatment:** Treat Escape and × like Keep editing: close the prompt, clear `discardPromptOpen`, preserve the draft and route, return focus to the profile editor, and ensure subsequent Cancel, save, hash navigation and rail navigation all work. Re-run all 16 lifecycle checks plus passive-dismiss Escape, ×, repeated Cancel, direct hash change, rail navigation, save and validation, and `beforeunload`. Do not close V9-13 until these pass and independent QA reviews the result.

### QA-02 · severity 3 · invitation sign-in prompt shares an Owner shell and owner destination

**Fixture:** `P-O.8.html?scenario=invite-signin#site-invite`  
**Part B evidence:** [O31-invite-signin.png](evidence/040-partB/O31-invite-signin.png); [workflows.json](evidence/040-partB/workflows.json) (`qa02`); [Part A QA](040-partA-independent-QA.md).

**Observed in Chrome:** The page heading is `Continue to your Site invitation`, and the main content says `"Sign in with your matching verified organization account."` However, the shell simultaneously presents `Northstar Outfitters ORG-N5M8 · Owner`, `Organization home`, and an `Organization` link to `../wireframes/WF-039.html?role=owner#members`. Following that link reaches the organization Members wireframe with owner context. The fixture therefore shows an unauthenticated invitation prompt and an Owner organization identity at the same time.

**Part C treatment:** Make identity and verification state consistent before this fixture is accepted. A signed-out/verification-required invitation fixture should not expose Owner organization destinations or member-management links. If re-authentication of an active Owner session is intended, state that active identity and allow only its authorized routes. Re-test signed-out, wrong-account, expired, revoked and used invitation links; keep invitation details minimized. This finding is inherited from Part A and remains open; no production access breach is claimed, only a prototype identity-boundary inconsistency.

### QA-03 · severity 2 · duplicate clipboard handlers on individual help receipt

**Fixture:** `P-I.8.html?scenario=received#help-receipt`  
**Part B evidence:** [workflows.json](evidence/040-partB/workflows.json) (`clipboard.I76`, comparison `O130`, `O26`); [Part A QA](040-partA-independent-QA.md).

**Observed in Chrome:** With a controlled pending `writeText`, the page immediately shows `"Select the reference to copy it manually."`, then later shows `"Reference copied"` when the promise resolves. With an immediately resolved promise, the final visible message is `"Select the reference to copy it manually."`, because the document-level fallback handler overwrites the module success message. Rejected and unavailable clipboard APIs both show manual recovery and do not report success. O130 and O26 pass pending, resolve, reject and unavailable consistently.

The competing handlers are the [document click handler](prototypes/P-I.8.html#L1781) and the [help module click handler](prototypes/P-I.8-help.js#L578). Only one handler should own the clipboard result.

**Part C treatment:** Consolidate to one copy handler/result path. Verify that pending shows no premature success or fallback; resolved ends with one success message; rejection and unavailable show only manual recovery; one write occurs per click; and O130/O26 remain unchanged. Re-run V9-06 after the fix. Do not close V9-06 while I76 immediate-resolve fails.

### V9-10 · severity 1 · replaceState fixtures work; read/admin guard does not auto-redirect

**Fixtures:** `P-O.8.html?scenario=read&role=admin#states`, `?scenario=read&role=admin#site-settings`, plus guest/restricted/logout sequences.  
**Part B evidence:** [O46-admin-settings-denied.png](evidence/040-partB/O46-admin-settings-denied.png); [workflows.json](evidence/040-partB/workflows.json) (`routes`).

**Observed in Chrome:** No `SecurityError` or console error occurred in any fixture. `guest#home` and `guest#sites` canonicalize to `#signed-out`; `restricted#home` canonicalizes to `#sites` with `Find or create an organization`; individual sign-out reaches `#login` and a later `#home` renders the visitor welcome. In contrast, `read/admin#states` remains the registry index, and `read/admin#site-settings` renders a safe-denial panel with explicit **Return to overview** rather than automatically redirecting. The historical V9-10 wording (“verify redirect to overview”) is not met literally, but the implemented guard is consistent and error-free.

**Part C treatment:** Record a product decision: either accept the explicit safe-denial/registry behavior and update the V9-10 acceptance wording, or specify a future automatic redirect and test it separately. Keep the no-console-error evidence; do not describe the guard as a browser failure.

### V9-11 · severity 1 · `closure-review` base route decision remains with CEO

**Fixtures:** `#closure-review` without scenario vs scenario-qualified closure routes.  
**Part B evidence:** [workflows.json](evidence/040-partB/workflows.json) (`closureReview`).

**Observed in Chrome:** On both prototypes, bare `#closure-review` resolves through the closure guard to `#closure` identity verification; scenario-qualified routes render `#closure-review` (`Review account closure`). No errors occurred. Whether a base fixture route should exist or whether this remains fixture-only is a product decision, not a technical blocker. Leave V9-11 open for CEO disposition.

## Confirmed items for independent QA review

| V9 item | Part B browser result | Evidence |
|---|---|---|
| V9-04 | 242/242 states render with heading and active region/dialog; 0 console/page errors; 0 URL mismatches; 0 duplicate IDs; source validators 29/29 and 25/25 | [regression.json](evidence/040-partB/regression.json) |
| V9-07 | 29 external targets (20 individual, 9 organization) + 3 button flows all reached expected destinations and restored origin on Back; WF-035 legacy alias canonicalizes to `#run/review` | [workflows.json](evidence/040-partB/workflows.json) (`navigation`) |
| V9-08 | O81 preflight-blocked: blocked notice; approval, Generate, format and seed disabled; Return enabled; no errors | [O81-preflight-blocked.png](evidence/040-partB/O81-preflight-blocked.png) |
| V9-09 | O95 preview-eight: 8 body rows and matching message; no errors | [O95-preview-eight.png](evidence/040-partB/O95-preview-eight.png) |
| V9-12 | Bare `#sites` renders Sites; `#help-detail` renders Support request SR-K7M4Q; no errors | [workflows.json](evidence/040-partB/workflows.json) (`routes`) |
| V9-06 (partial) | O130 and O26 pass all four clipboard modes; I76 rejected/unavailable pass, pending and immediate-resolve fail QA-03 | [workflows.json](evidence/040-partB/workflows.json) (`clipboard`) |
| V9-13 (partial) | Normal 16/16 lifecycle checks pass; Escape/× fail QA-01 and keep focus lands on Cancel | [workflows.json](evidence/040-partB/workflows.json) (`profile`) |

## Recommended Part C order

1. **Correct QA-01** in `P-O.8.html` profile discard guard; re-run the 16 lifecycle checks and passive-dismiss cases. This is the blocker for V9-13 acceptance.
2. **Correct QA-02** in the invitation sign-in fixture/shell; re-test identity and invitation access boundaries without exposing invitation details.
3. **Correct QA-03** by removing the duplicate clipboard handler on individual Help; re-run I76, O130 and O26 across all four clipboard modes.
4. **Resolve V9-10 wording/behavior** with product/CEO direction; keep the no-SecurityError evidence and the safe-denial capture.
5. **Escalate CEO decisions** V9-11, U1, U2, U3/P-277 while other corrections proceed. Do not treat Part B as approval.
6. **Commission independent QA** for V9-15 and V9-26 after corrections. Part B was direct CoS testing and does not satisfy independent review.
7. **Keep remaining V9 scope open** (V9-02 formal scoring, V9-05 keyboard-only traversal, V9-16/V9-18 rendered acceptance, V9-19/V9-20 checks, V9-21–V9-25 responsive/data/permissions and others) until their own evidence is obtained.

## Acceptance status

**Not accepted.** No finding was resolved by Part B alone. QA-01 and QA-02 are severity 3 with no sign-off; QA-03 is severity 2. No prototype files were changed and no production, security or release claim is made beyond the local prototype evidence.
