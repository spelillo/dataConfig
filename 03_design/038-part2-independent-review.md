# Session 038 Part 2 · Independent CTO review

**Recommendation to the CEO — hold Part 3 for three Workbench fixes and a focused independent retest.** The approved flow already defines the expected behavior. The most consequential defect is that an unapproved Draft changes what the customer sees under an immutable Ready version. All three failures reproduce in both P-O.6 and P-O.7. I found no new severity 3–4 regression in the changes inspected.

## Findings in priority order

1. **3/4 · Ready review shows Draft values and blocks the saved run.** In the Draft fixture, inspect Ready v1, change the Step 5 Draft count to 237 and inspect v1 again. The v1 Orders row changes from 30,000 to 237. Distribution and scenario also follow the Draft. Run settings disables approval and asks for configuration approval despite selecting Ready. Review reads shared settings while only the rule uses a version lookup. Run review treats the presence of any Draft as a blocker. Bind both screens to the selected saved revision and retain separate generation checks. Recheck version selection, Draft resume, preview isolation and entitlement gates. This is a misleading prototype state. No run was attempted. [Review and run settings](prototypes/P-O.7-workbench.js#L588) · [Approved version behavior](user-flows/030-workbench.md#L15)
2. **3/4 · The discount selector can contradict the rule awaiting approval.** Choose **Every order** in Step 3, continue to Step 4 and return. The minimum field becomes editable again. Enter 137 and the selector still reads Every order while the definition and review require at least $137. F7 now carries this contradiction into the illustration. Restore the disabled state from the selected rule on each visit and ignore inactive thresholds. Verify both rule types through review after navigating back. [Step 3 controls](prototypes/P-O.7-workbench.js#L454) · [Threshold handler](prototypes/P-O.7-workbench.js#L509) · [Approved walkthrough](user-flows/030-workbench.md#L71)
3. **2/4 · The promoted schema-only recovery loses the import path.** In `?scenario=gate-fail#sample-review`, choose **Use schema only**. The same result follows Import schema → Optional historical calibration → Continue schema-only. Both land on **Saved configuration** with instructions to start a separate Draft from Versions. The handlers navigate to Step 1 before establishing an editable import. Preserve the reviewed schema through an editable Draft or return to the import confirmation. Recheck failed-sample blocking and schema-only recovery. This local prototype provides no evidence of live transmission. [Recovery handlers](prototypes/P-O.7-workbench.js#L353) · [Editor guard](prototypes/P-O.7-workbench.js#L419) · [Approved recovery](user-flows/030-workbench.md#L70)

## Audit and decision

The [Part 2 audit](038-part2-a4-audit.md) and [prototype record](prototypes/P-O.7.md) reconcile 148 examples across 11 groups and 64 routes. The 75 occurrences across 72 corrected examples count recorded changes. Reopen the conclusions for rows 60, 67, 69, 74, 78 and 81 when correcting these transitions. F7 carries an opted-in discount illustration into Step 5 and Draft review. The saved-version check verifies that the illustration disappears. It misses the saved values underneath it. F3 promotes a recovery button whose destination prevents continuation.

**A.4 remains unfinished.** The submitted 3/7 maps to 4/10 under the [review rubric](wireframes/wireframeReview.md#L117). I credit rows 1 and 5 for the stated goal and actual cuts. I withdraw the provisional edge-state pass on row 6 because schema-only recovery fails. That leaves **2/7, at most 3/10** pending correction. Rows 2, 3, 4 and 7 remain open for path length, cold use, device demonstration and sign-off. The CEO owns the final verdict. Keep the approved workflow and existing V9 evidence schedule.

## Reproduction and limits

From the repository root with jsdom 29.1.1 available, both runs of the [regression checks](validation/review-038-ready.js) exit 1 with all three failures on the reviewed sources.

```sh
# The review reused /tmp/domtest. For a fresh installation use an isolated directory.
deps=$(mktemp -d)
npm install --prefix "$deps" --no-save jsdom@29.1.1
NODE_PATH="$deps/node_modules" node 03_design/validation/review-038-ready.js 6
NODE_PATH="$deps/node_modules" node 03_design/validation/review-038-ready.js 7
```

I compared `a53460f` with `99c9277`. The seven additions preserve historical files. The CoS checked the 19 protected hashes and reran the retained harnesses. I independently scanned the 148 linked examples with the jsdom helper, found one app heading each and zero script errors, and exercised restricted member, settings and deletion returns. The [recorded checks](validation/038-part2-results.md) support registration, selected interactions and source integrity. Heading counts, hashes and marker checks cannot establish successful task completion. Browser, device, accessibility, service behavior and final acceptance remain open.

Independent CTO review through CoS, OpenAI `gpt-6.2-sol`, Advanced, high reasoning. One reviewer independent of implementation, zero workers. Usage telemetry unavailable. Scope ends at Part 2 review.
