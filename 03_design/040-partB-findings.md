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

**Browser regression and workflow testing executed against unchanged V8. Return to Part C for correction and product decisions; acceptance is withheld.** The [validation record](040-partB-validation.md) links all evidence in [evidence/040-partB](evidence/040-partB/). No prototype change was made. V9-04, V9-07, V9-08, V9-09 and V9-12 have positive browser results for independent QA review. V9-06 and V9-13 remain qualified by QA-03 and QA-01. The CEO accepted the V9-10 safe denial and V9-11 identity gate in [P-289 and P-290](../_shared/decision-log.md). See the [reconciled register](040-partB-v9-deferred-register.md) and [proposed Part C scope](040-partC-handoff.md).

## Findings for Part C

<a id="qa-01"></a>

### QA-01 · severity 3 · profile passive dismissal leaves stale discard guard

**Fixture:** `P-O.8.html?scenario=base#account-profile`  
**Part B evidence:** [workflows.json](evidence/040-partB/workflows.json) (`profile.checks`, `profile.escape`, `profile.close`); [Part A QA](040-partA-independent-QA.md) and [O100 captures](evidence/040-depth/O100.png).

**Observed in Chrome:** Editing the first name and choosing Cancel opens the discard dialog. Pressing Escape or activating the sheet × closes the dialog, but `discardPromptOpen` stays `true` and `profileDirty` stays `true`. Cancel afterwards produces no dialog or navigation. Setting `location.hash = "home"` is silently reverted to `#account-profile`. The draft remains in the field, but the customer loses the ability to recover from the prompt or navigate away.

The normal path still passes 16/16 checks: one modal, no duplicate, Keep preserves the draft and hash, restoring the baseline clears dirty, Discard reaches `#account`, and subsequent Home navigation works. After Keep, focus lands on the `Cancel` trigger. In the comparable individual flow, Escape and × preserve the edit and allow Cancel to open another prompt.

**Part C treatment:** Treat Escape and × like Keep editing: close the prompt, clear `discardPromptOpen`, preserve the draft and route, return focus to the profile editor, and ensure subsequent Cancel, save, hash navigation and rail navigation all work. Re-run all 16 lifecycle checks plus passive-dismiss Escape, ×, repeated Cancel, direct hash change, rail navigation, save and validation, and `beforeunload`. Do not close V9-13 until these pass and independent QA reviews the result.

<a id="qa-02"></a>

### QA-02 · severity 3 · invitation sign-in prompt shares an Owner shell and owner destination

**Fixture:** `P-O.8.html?scenario=invite-signin#site-invite`  
**Part B evidence:** [O31-invite-signin.png](evidence/040-partB/O31-invite-signin.png); [workflows.json](evidence/040-partB/workflows.json) (`qa02`); [Part A QA](040-partA-independent-QA.md).

**Observed in Chrome:** The page heading is `Continue to your Site invitation`, and the main content says `"Sign in with your matching verified organization account."` However, the shell simultaneously presents `Northstar Outfitters ORG-N5M8 · Owner`, `Organization home`, and an `Organization` link to `../wireframes/WF-039.html?role=owner#members`. Following that link reaches the organization Members wireframe with owner context. The fixture therefore shows an unauthenticated invitation prompt and an Owner organization identity at the same time.

**Part C treatment:** Make identity and verification state consistent before this fixture is accepted. A signed-out/verification-required invitation fixture should not expose Owner organization destinations or member-management links. If re-authentication of an active Owner session is intended, state that active identity and allow only its authorized routes. Re-test signed-out, wrong-account, expired, revoked and used invitation links; keep invitation details minimized. This finding is inherited from Part A and remains open; no production access breach is claimed, only a prototype identity-boundary inconsistency.

<a id="qa-03"></a>

### QA-03 · severity 2 · duplicate clipboard handlers on individual help receipt

**Fixture:** `P-I.8.html?scenario=received#help-receipt`  
**Part B evidence:** [workflows.json](evidence/040-partB/workflows.json) (`clipboard.I76`, comparison `O130`, `O26`); [Part A QA](040-partA-independent-QA.md).

**Observed in Chrome:** With a controlled pending `writeText`, the page immediately shows `"Select the reference to copy it manually."`, then later shows `"Reference copied"` when the promise resolves. With an immediately resolved promise, the final visible message is `"Select the reference to copy it manually."`, because the document-level fallback handler overwrites the module success message. Rejected and unavailable clipboard APIs both show manual recovery and do not report success. O130 and O26 pass pending, resolve, reject and unavailable consistently.

The competing handlers are the [document click handler](prototypes/P-I.8.html#L1781) and the [help module click handler](prototypes/P-I.8-help.js#L578). Only one handler should own the clipboard result.

**Part C treatment:** Consolidate to one copy handler/result path. Verify that pending shows no premature success or fallback; resolved ends with one success message; rejection and unavailable show only manual recovery; one write occurs per click; and O130/O26 remain unchanged. Re-run V9-06 after the fix. Do not close V9-06 while I76 immediate-resolve fails.

### V9-10 · P-289 · Safe denial and scoped Return accepted

**Fixtures:** `P-O.8.html?scenario=read&role=admin#states`, `?scenario=read&role=admin#site-settings`, plus guest/restricted/logout sequences.  
**Part B evidence:** [O46-admin-settings-denied.png](evidence/040-partB/O46-admin-settings-denied.png); [workflows.json](evidence/040-partB/workflows.json) (`routes`).

**Observed in Chrome:** No `SecurityError` or console error occurred in any fixture. `guest#home` and `guest#sites` canonicalize to `#signed-out`; `restricted#home` canonicalizes to `#sites` with `Find or create an organization`; individual sign-out reaches `#login` and a later `#home` renders the visitor welcome. In contrast, `read/admin#states` remains the registry index, and `read/admin#site-settings` renders a safe-denial panel with explicit **Return to overview** rather than automatically redirecting. The historical V9-10 wording (“verify redirect to overview”) is not met literally, but the implemented guard is consistent and error-free.

**Regression requirement.** Preserve reviewer access to the index and the explanation of the access restriction. Return must open the same site’s overview. Verify the guest and restricted redirects independently. An automatic redirect from this denial is no longer an acceptance criterion.

### V9-11 · P-290 · Identity verification accepted

**Fixtures:** `#closure-review` without scenario vs scenario-qualified closure routes.  
**Part B evidence:** [workflows.json](evidence/040-partB/workflows.json) (`closureReview`).

**Observed in Chrome:** Opening bare `#closure-review` shows only identity verification on both prototypes. P-I.8 changes the hash to `#closure`. P-O.8 retains `#closure-review` while showing Verify identity. P-290 governs the gate, with no hash requirement. Qualified scenarios render Review account closure. No errors occurred. Retain the identity requirement for both account types. Qualified review fixtures are for testing only. Do not create an unverified shortcut.

## Browser results and remaining exceptions

| V9 item | Part B browser result | Evidence |
|---|---|---|
| V9-04 | 242/242 states render with heading and active region/dialog; 0 console/page errors; 0 URL mismatches; 0 duplicate IDs; source validators 29/29 and 25/25 | [regression.json](evidence/040-partB/regression.json) |
| V9-07 | 29 external targets (20 individual, 9 organization) + 3 button flows all reached expected destinations and restored origin on Back; WF-035 legacy alias canonicalizes to `#run/review` | [workflows.json](evidence/040-partB/workflows.json) (`navigation`) |
| V9-08 | O81 preflight-blocked: blocked notice; approval, Generate, format and seed disabled; Return enabled; no errors | [O81-preflight-blocked.png](evidence/040-partB/O81-preflight-blocked.png) |
| V9-09 | O95 preview-eight: 8 body rows and matching message; no errors | [O95-preview-eight.png](evidence/040-partB/O95-preview-eight.png) |
| V9-12 | Bare `#sites` renders Sites; `#help-detail` renders Support request SR-K7M4Q; no errors | [workflows.json](evidence/040-partB/workflows.json) (`routes`) |
| V9-06 (partial) | O130 and O26 pass all four clipboard modes; I76 rejected/unavailable pass, pending and immediate-resolve fail QA-03 | [workflows.json](evidence/040-partB/workflows.json) (`clipboard`) |
| V9-13 (partial) | Normal 16/16 lifecycle checks pass; Escape/× fail QA-01 and keep focus lands on Cancel | [workflows.json](evidence/040-partB/workflows.json) (`profile`) |

## Additional findings carried from rendered review

**IA4 and O-G · severity 3.** [I77](evidence/040-depth/I77.png) and [O131](evidence/040-depth/O131.png) display a receipt breadcrumb over an unconfirmed request. I81–83, I90, O135–137 and O144 claim failure on a reply review. I86–88 show an unavailable location above visible content. The [recovery trace](evidence/040-partB/recovery.json) shows why an entry-only correction would be insufficient. I83 proceeds through uncertain delivery and Check status to an In progress thread while its location still says Request unavailable. Preserve the recovery path. Require agreement among heading, title, breadcrumb and accessible location before and after sending, retrying, opening, resolving and closing. Keep the true denial in I80.

**Other discrepancies.** O27 labels an editor as Owner, O87 presents an unknown run as In progress and O90 retains active-looking progress after cancellation. I2 and I49–50 display premature or unqualified status in the shell. Preserve existing controls while correcting state and role labels. See [O-A and O-E](040-partA-O.md), [IA6](040-partA-I.md), and the [independent review of identical entries](040-partA-independent-QA.md). Distinguish the seven deliberately generic unavailable invitations from misleading status labels. Revealing the reason for each invalid link could disclose information.

**Interaction and visual evidence.** [AV1 and AV2](040-partA-validation.md) identify repeated naming mismatches and a fixed desktop width. [Functional Simplicity](040-partA-functional-simplicity-assessment.md) and the [cross-prototype review](040-partA-cross-prototype-assessment.md) explain why reducing control visibility or removing scope labels would worsen the current problems. The [handoff](040-partC-handoff.md) records each remaining IA, O, D and AV candidate with risks and acceptance tests. There is no new score or implementation here.

## Additional workflow evidence

The CTO reviewed all 21 passing [recovery checks](validation/040-partB-recovery.cjs) and their [step records](evidence/040-partB/recovery.json), including final headings, routes and visible consequences. These tests use separate local desktop fixtures. They do not demonstrate real cancellation, real delivery, service persistence or concurrent changes.

| Entry IDs | What the checks establish | Preserve in V9 |
|---|---|---|
| I25 twice, I54, I57 | Keep returns to progress through Help. Explicit cancellation retains the support draft. Stopping at sign-out or closure leads to sign-in or gated review. | No cancellation on opening Help, no draft loss, no silent stop. |
| I3, I23, I7, I12, I13 | Retry restores usage or inventory. Cancelling a credit, generation or upload shortfall returns to Usage. | Preserve the reason, cancellation and usable return path. |
| I60, I77, I83 | Check status reconciles uncertain closure, receipt or reply. A rejected closure clears typed confirmation and requires a new decision. IA4 persists. | Prevent repeat submissions while status is unresolved. Do not present success before confirmation. |
| O2, O105, O114 | Keep leaves the run in place. Explicit stop permits the organization chooser, sign-out or closure review. | Retain safe initial focus and verified final destinations. |
| O85–90 | Cancellation withholds delivery, clarification and return to settings require new approval, status reconciliation retains the run ID, repair and packaging retry lead to acceptance before download. | Keep all gates. Correct residual progress wording independently of these successful transitions. |

Of 129 access checks, 128 passed and one reproduced QA-02. See the [independent access review](040-partB-access.md) for organization and site roles, access loss and notifications. QA-02 remains a condition on any permission claim. I51 and O103 have different notification scopes. U3 governs placement separately.

## Disposition

V8 remains immutable. [Part A QA](040-partA-independent-QA.md) covered inherited engineering and A.5 changes. QA-01, QA-02, IA4 and O-G remain severity 3 without sign-off. QA-03 remains severity 2. V9 requires a fresh independent review after any authorized changes. Production permissions, physical device support and real data volumes remain outside these browser results.
