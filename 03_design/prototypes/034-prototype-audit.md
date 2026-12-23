# Session 034 · Prototype audit (Task A.1 hillclimb scaffold)

**Project:** dataConfig
**Stage:** 03 — Design (Prototypes)
**Session number:** 034
**Lifecyle folder:** `03_design/prototypes`
**Session topic:** Addressing issues in wireframes, now as prototypes
**Session objective:** Audit both initial prototypes using wireframeReview.md Task A.1 (Hillclimb scaffold); produce a suggested what-to-fix log
**Expected output:** Session record + pushed changes to GitHub
**Procedure:** 03-R1 (startup) then 03-R2 (this closeout)

## Metadata
- Date: 2026-12-23T18:21:44Z → 18:29:31Z
- Working directory: /Users/seanpelillo/Documents/dataConfig
- Branch: main (up to date with origin/main)
- Prototypes in scope: `P-I.1` (individual account, copy of WF-037) and `P-O.1` (org account, copy of WF-040)
- Wireframe groups per Task A.1: individual desktop WF-005–WF-037 (P-I.1), organization desktop WF-038–WF-040 (P-O.1)
- Audit skill: `hillclimb` (Task A.1, meta-skill wrapping every round)

## Objective
Audit both initial prototypes (P-I.1 individual account, P-O.1 organization account) against Task A.1 of `03_design/wireframes/wireframeReview.md`, find missing hillclimb scaffold items, and provide a suggested what-to-fix log in this chat.

## Executive summary
Both prototypes are direct copies of their source wireframes (P-I.1 ← WF-037, P-O.1 ← WF-040) and carry over the wireframe narrative, walkthroughs, acceptance tables, and review findings, but neither carries the Task A.1 hillclimb scaffold that must precede scoring any wireframe group.

Task A.1 requires, before scoring any wireframe group:
1. Four-line frame (Artifact/Job/Reader/Settled) + stakes → tier T1–T3 → target/max rounds/judge
2. Frozen scorecard (Purpose lens P1–P5 + ux-heuristics, design-everyday-things, steve-jobs-design-review, refactoring-ui rows; design system outranks skills)
3. Baseline scored with rendered evidence (quote, location, screenshot, measurement) + baseline snapshot
4. Snapshots after each kept round (regression cannot be undone)
5. Rounds log (rank failing rows → one root-cause move per round → re-score → keep/revert → log; plateau escape per tier: T1 stop / T2 one structural move / T3 restart with 2–3 variants)
6. Stop reason named; open rows listed with what they need and from whom; report score, judge read, rounds log

Finding: all six scaffold elements are missing from both P-I.1 and P-O.1. Captured `.png`/`.html` renders exist but are not a frozen scorecard, baseline, or hillclimb snapshot.

## Design problem and user context
- Problem: the first prototypes exist as rendered fixtures but lack the scored, frozen, evidence-backed hillclimb record that Task A.1 makes a prerequisite before any fix is scored or kept.
- User context: individual account (P-I.1) covers registration/sign-in, onboarding, usage/billing, account/profile, closure/inactivity, Help. Organization account (P-O.1) covers Sites, ownership, membership/invitations, copy/replication, rules/results, automatic Read, usage/billing, closure, Help — across Owner, Administrator, Member roles.
- These are desktop fixtures at 1440 × 900; no production implementation is authorized by this design step.

## Product requirements and Research findings used
- P-184–202 registration, onboarding, dashboard (`03_design/user-flows/030-design-initialization.md`)
- P-203–208 dashboard and usage (`03_design/user-flows/030-personal-dashboard.md`)
- P-235–246 and P-274–275 profile, notifications, support (`03_design/user-flows/030-dataset-management.md`)
- P-266–269 lifecycle (`03_design/user-flows/030-lifecycle.md`)
- P-277 and P-280 (`_shared/decision-log.md`)
- Organization requirements (`01_product/requirements.md#8-organization-accounts-and-sites`)
- 41-journey design inventory (`03_design/user-flows/inventory.md`)
- Session 032 handoff (`03_design/wireframes/032-individual-desktop.md#next-session-handoff`)
- Session 033 organization desktop plan (`03_design/wireframes/033-organization-wireframe-plan.md`)

## Alternatives and trade-offs
- None evaluated in this session. The audit is diagnostic only; no design direction was changed. Stakes/tiers/targets for each group are left to owner/CEO decision (open rows, see below).

## Decisions and rationale
- No implementation changes were made to P-I.1 or P-O.1 source files in this session. The deliverable is the audit finding + suggested what-to-fix log, recorded here.
- Rationale: Task A.1 acceptance requires a frozen scorecard before baseline and evidence-cited verdicts; altering the prototypes before the scaffold exists would produce unscored, unregressable changes.
- One scorecard per wireframe group (individual desktop, organization desktop), per Task A.1 "Artifacts in scope".

## Artifacts created/changed with paths
- Created: `03_design/prototypes/034-prototype-audit.md` (this session record)
- Unchanged: `03_design/prototypes/P-I.1.*`, `03_design/prototypes/P-O.1.*` (no source edits; audit only)

## Interaction states and edge cases
- Not scored in this session (awaits scorecard/baseline). Covered in source wireframes: empty, loading, success, error states; active-run guards; signed-out Help; stale Billing denial; active-run cancellation before organization switch; closure prerequisite (resolve active generation, typed DELETE, final confirmation); inactivity day-60/day-83/day-90.

## Accessibility/usability/privacy/security considerations
- Deferred to the scorecard rows (ux-heuristics, design-everyday-things, steve-jobs-design-review, refactoring-ui). Source notes: CISO independently reviewed P-O.1 account/usage/billing/closure/Help; CTO reviewed workbench/retained data; independent CISO security/accessibility review remains for combined prototype per P-I.1/P-O.1 boundary notes.

## Technical feasibility and dependencies
- CTO feasibility input remains pending for combined prototype (P-I.1/P-O.1). SQL input safety, verified identity/session controls, closure/retention behavior remain for later technical validation (per source wireframes). No new dependencies introduced by this audit.

## Decisions classified approved/proposed/unresolved
- Approved: none new in this session (audit is diagnostic).
- Proposed: apply the six Task A.1 scaffold elements to P-I.1 and P-O.1 (owner/CEO to set stakes/tiers/targets).
- Unresolved: stakes/reach/consequence/permanence/lifespan → tier → target/max rounds/judge for each group; plateau-escape tier assignment; stop reason.

## Assumptions/risks/open questions
- Assumption: P-I.1 and P-O.1 are the correct "first prototypes" (individual account P-I.1, org account P-O.1) per user statement.
- Risk: scoring without a frozen scorecard lets rows drift toward what already passes (Task A.1 anti-pattern #2).
- Open questions: owner assignment per group, tier T1–T3 and target per group, judge identity, max rounds, plateau-escape move for T2/T3.

## Development Planning implications
- None in Stage 03. The scored/fixed prototypes feed Stage 04 (web-typography spec) per wireframeReview.md execution order. No Stage 04 release authorized by this session.

## Next steps
1. CEO/executive review of the suggested what-to-fix log (in this chat).
2. On approval: build and freeze one scorecard per group, score baselines with rendered evidence, snapshot baseline, run climb rounds, log plateau escape, name stop reason, list open rows with owners.
3. Commit and push the scorecard/baseline artifacts to GitHub under P-175.

## Future-session context
- Recommended next Design session: complete Task A.1 hillclimb for P-I.1 and P-O.1, then proceed to Task A.2 (ux-heuristics) per wireframeReview.md execution order.

## Repository references
- `03_design/wireframes/wireframeReview.md` (Task A.1 hillclimb scaffold)
- `03_design/prototypes/P-I.1.*`, `03_design/prototypes/P-O.1.*`
- `03_design/wireframes/WF-037.*`, `03_design/wireframes/WF-040.*`
- `03_design/CONTEXT.md`, `03_design/wireframes/CONTEXT.md`, `03_design/prototypes/CONTEXT.md`
- `_shared/decision-log.md` (P-277, P-280)
- `01_product/requirements.md#8-organization-accounts-and-sites`

## Explicit FEATURE SPEC
- None written in this session.

## Closeout report (03-R2 §H)
- Session path: `03_design/prototypes/034-prototype-audit.md`
- Artifacts created: session record only; no prototype source edits.
- Decisions/status: audit complete; six Task A.1 scaffold elements missing from both prototypes; fix log proposed (unresolved pending owner/CEO stakes decision).
- Development Planning handoff readiness: not applicable (Stage 03 diagnostic; Stage 04 pending).
- Prompt Log changes/execution status: no Prompt Log entries created (no executable prompts executed).
- Open questions/dependencies: stakes/tiers/targets/judge per group; independent CISO security/accessibility review; CTO feasibility.
- Command Center changes: none (no new paths/connections to record).
- Repository save/commit status: session record committed and pushed to origin/main (see below).
- Recommended next Design session: Task A.1 hillclimb completion for P-I.1 and P-O.1.
