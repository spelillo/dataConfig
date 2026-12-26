# Session 038 Part 2 · Independent CTO retest

**Recommend accepting the three source corrections and authorizing Part 3.** The [original review](038-part2-independent-review.md) placed a hold on progression. The corrected P-O.7 passed all three reproductions and the additional checks below. No blocking finding remains in the reviewed transitions. The CEO owns the progression decision.

| Finding | Original severity | Independent retest result |
|---|---:|---|
| R1 · Saved version identity | 3 | **Closed.** Ready v1 kept 30,000 orders after the Draft changed to 237. It remained eligible for separate run approval. Both completion paths kept the approved version, count and rule. Changing the request cleared approval. All four blocked preflights stayed blocked. After approving v3, I selected v2 and confirmed its Every order rule and Excel format in review and run settings. |
| R2 · Discount rule | 3 | **Closed.** Every order kept the minimum inactive on return and ignored input sent to the disabled field. Switching styles after a negative or blank entry restored the valid minimum. An explicit zero remained valid. A $102.57 minimum survived switching styles and leaving the step. The retained test also matched the $137 rule in preview and review. |
| R3 · Schema-only recovery | 2 | **Closed.** The failed privacy check led to an editable v2 Draft. I also followed a named import through failure and verified that opening the profile directly still required sample review. Schema-only recovery preserved the imported fields and omitted the profile. The positive path accepted an approved sample. An existing Draft with 237 orders survived an attempted second import. |

During retest, I found two gaps in intermediate edits. Copy to Site displayed the Draft name for a saved version, and switching discount styles could apply a negative minimum. I reported both to the CoS and verified the fixes. With a differently named import in progress, the picker, confirmation and destination identified Retail Orders v1. The copied snapshot retained its original five fields.

**A.4 provisional source score — 4/10, unfinished.** Schema-only recovery restores diagnostic row 6 for this source review. Rows 1, 5 and 6 pass provisionally. Rows 2, 3, 4 and 7 remain open for path length, cold use, a real-device demo and sign-off. Browser rendering, accessibility, service behavior, full regression and final acceptance remain with V9.

## Evidence

I compared the working tree with `7b1a07e` and verified both reviewed source files by SHA-256.

- [P-O.7.html](prototypes/P-O.7.html) — `4540cfa0d57878365391a5ab0b200619b3244be6f76b5814253d670553c1d992`
- [P-O.7-workbench.js](prototypes/P-O.7-workbench.js) — `6c883271602d84e73fab729fb7a299e56b14115bce2a2f32bc258cb6279d4b3c`

Both commands exited 0 from the repository root with jsdom 29.1.1. The original reproduction script matches the reviewed baseline. The expanded checks simulate local approvals, generation and copying. The source validator also reconciled all 148 examples and 84 finding occurrences across 77 corrected states.

```sh
NODE_PATH=/tmp/domtest/node_modules node 03_design/validation/review-038-ready.js 7
NODE_PATH=/tmp/domtest/node_modules node 03_design/validation/check-038-corrections.js
```

The original independent CTO reviewer performed this retest through CoS. OpenAI `gpt-6.2-sol`, Advanced, high reasoning. Zero workers. Usage telemetry unavailable. The assessment covers Part 2 source and simulated transitions.
