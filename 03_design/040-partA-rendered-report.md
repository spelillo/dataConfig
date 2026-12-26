# Session 040 Part A · Independent rendered assessment

**Hold design acceptance.** Both prototypes give customers recognizable navigation and clear primary actions in routine use. Their most serious problems arise when the interface announces an outcome that the customer cannot trust. Fix status accuracy and the organization’s navigation and identity exceptions before tuning surface depth. These are Part C candidates. V8 remains unchanged.

## Frame and evidence

- **Artifact** · P-I.8 and P-O.8 at `259335d`. Use the [entry snapshots](evidence/040-depth/README.md) as the baseline for later comparisons.
- **Job** · Help a customer define, generate and retrieve synthetic data with the correct account, scope and recovery options.
- **Reader** · CEO reviewing the desktop experience for personal customers and organization members, administrators and owners.
- **Settled** · Desktop fixtures, illustrative values, navy #162456, existing permission and approval boundaries. U1–U3 remain open. No scoring dimension was added for depth.

The individual reviewer examined [94 entries](040-partA-I.md). The CTO examined [148 organization entries](040-partA-O.md), checked the worker’s coverage, cases and shared contradictions against [individual](evidence/040-validation/I.json) and [organization](evidence/040-validation/O.json) browser records, and integrated the results. State IDs below map to exact links in those reviews. See [browser checks](040-partA-validation.md), [independent QA](040-partA-independent-QA.md) and [depth comparisons](040-partA-depth.md). The same registered entry can precede several outcomes. These judgments cover rendered entries and specified interactions only. A visible control does not prove its destination works.

## What changes the decision

1. **Severity 3.** I77 and O131 claim receipt before confirmation. Reply reviews I81–83, I90, O135–137 and O144 announce failure before sending. I86–88 incorrectly announce unavailability. Keep the current action or state in the breadcrumb and require agreement with the heading, accessible location and actual outcome. IA4 and O-G share one cause to investigate.
2. **Severity 3.** O100 can silently block movement after dismissing a discard dialog. O31 asks for sign-in while offering Owner navigation. QA-01 and QA-02 need separate closure tests. The latter is a fixture inconsistency. No production exposure is inferred.
3. **Severity 2.** QA-03 observed premature manual fallback while Copy reference was pending in I76. Retain one authoritative status per attempt and compare delayed success, rejection and unavailable clipboard with O130. The [personal menu](evidence/040-depth/I14-menu.png) and [organization switcher](evidence/040-depth/O0.png) show labels that differ from their accessible names. The account trigger is flagged in 200 entries, organization switcher in 132 and credits control in four, with overlapping cases. Apply IA5 to both shells. Preserve the visible name at the start of the spoken name and append role or purpose. Require matching visible and accessible labels, no remaining mismatch flags and selection by spoken text. A.1 uses the same states, A.2 consistency, A.3 signifiers, A.4 coherence and A.5 label hierarchy. Reaching every eligible Tab stop does not demonstrate speech access.
4. **Severity 2.** On the personal dashboard promote the draft above totals. On the organization overview place authorized actions beside site identity. In Workbench use one inset for derived examples. Keep confirmation overlays above a dimmed workspace and anchored menus above an undimmed page. Preserve role distinctions and the full warning text. D01–D07, IA1–7 and O-A–G contain the tests. Review shared search duplication and destructive action emphasis once across both shells.

**Viewport boundary.** Every tested width from 320 to 1024 encountered the desktop minimum width. Do not count those checks as responsive passes. If narrower use is authorized, preserve the task and focus order without page-level horizontal scrolling, confining necessary scrolling to data grids. This is a coverage boundary for the desktop review.

## A.1 · Hillclimb baseline

The inherited [individual](prototypes/P-I.4.md) and [organization](prototypes/P-O.4.md) inventories precede scoring. Use their row definitions for this V8 comparison. Historical runs remain unchanged. T2 Important, target 8, inherited three-round ceiling, CEO judge. Reach 2, consequence 1, permanence 0, lifespan 2. The original audit has five lenses including Purpose. Preserve that inventory for comparison. Unverified rows fail. P means pass and F means fail for this desktop evidence.

| Frozen criteria | Individual | Organization |
|---|---|---|
| P1 purpose, P2 vocabulary, P3 task | P/P/P · I14 personal dashboard, named draft and Resume | P/P/P · O5 named sites, access and creation |
| P4 sourced accuracy, P5 necessity | F/F · I77 false receipt, I66 repeated topics | F/F · O27 role, O120 repeated topics |
| H1 status, H2 language, H3 control | F/P/P · I77, I5 remaining, I53 Cancel | F/P/F · O87, O18 Read explanation, QA-01 |
| H4 consistency, H5 prevention, H6 recognition | F/P/P · IA5, I54 safe choice, I17 editor recovery | F/F/P · O27, QA-02, O18 access cue |
| H7 flexibility, H8 minimalism, H9 recovery | P/F/P · I84 filter, I66, I3 Retry | P/F/P · O5 filters, O120, O22 Retry |
| H10 inherited merged row | F · undefined, CEO clarification needed | Absent from frozen inventory |
| D1 affordance, D2 signifier, D3 constraint | P/F/P · I14 Resume, IA5, I54 | P/F/F · O5 links, O62 duplicate names, QA-02 |
| D4 mapping, D5 feedback, D6 model | P/F/P · I0 storage, I77, I0 personal scope | P/F/F · O73 threshold, O90, O27 |
| J1 simplicity, J2 focus, J3 whole journey | P/P/F · I14 menu, Resume, I86 contradiction | P/P/F · O0 menu, O5 Create Site, QA-01 |
| R1 hierarchy, R2 spacing, R3 contrast, R4 depth | F/P/P/P · I14 counters, I0 groups, automated text checks, I14 menu | F/P/P/P · O16 counts, O5 grouping, automated text checks, O42 overlay |

| Prototype | Purpose | H | D | J | R | Mean before cap | Provisional ceiling |
|---|---|---|---|---|---|---|---|
| P-I.8 | 3/5 | 6/10 | 4/6 | 2/3 | 3/4 | 6.6 | 5.0 |
| P-O.8 | 3/5 | 4/9 | 2/6 | 2/3 | 3/4 | 5.6 | 5.0 |

Score each lens as ten times its fraction, then average before rounding. Incorrect outcome statements are wrong facts and invoke the 5.0 blocker cap. No CEO read exists for this assessment. The lower-of-judge-and-rows result remains pending. Zero rounds were authorized in Part A. Stop at the assessment boundary with the failed rows above open. No kept-round snapshots, plateau, measured gain or target attainment are claimed.

## A.2 · UX Heuristics

Each failed Quick Diagnostic row costs one point at severity 1–2 or two at 3–4. Apply the deduction once per row. The Nielsen checks in the entry reviews describe causes. They incur no additional deductions.

| Diagnostic | Individual | Organization |
|---|---|---|
| 1 Identify page | F2 · I86 misleading location | F2 · O27 role mismatch |
| 2 Main action | P · I14 Resume, I17 return | F2 · O92 Actions shows status |
| 3 Navigation | P · I14 rail and I0 return | F3 · O31 owner path |
| 4 Find search | P · I66 Help | P · O5 Sites |
| 5 Show state | F3 · I77 unknown receipt | F3 · O131 unknown receipt |
| 6 Helpful errors | P · I3 Retry, I17 recovery | P · O22 Retry, O88 repair |
| 7 Go back | P · I53 Cancel, I0 Dashboard | F3 · QA-01 |
| 8 No hover dependency | P · I14 visible actions and traversal | P · O5 visible actions and traversal |
| 9 Labels | F2 · IA5 | F2 · switcher and O62 |
| 10 Avoid confusion | F2 · I66 repeated results | F2 · O120 repeated results |
| **Diagnostic score** | **5/10** | **0/10** |

The organization penalty totals ten across seven failed rows. This measures accumulated diagnostic failures across the entire prototype. It does not estimate a task completion percentage. The navigation and location checks distinguish a wrong destination from a wrong label.

## A.3 · The Design of Everyday Things

Two points per passed Quick Diagnostic row. Discoverability fails where an accessible label omits the control’s visible name. Evaluation fails on contradictory outcomes.

| Test | Individual | Organization |
|---|---|---|
| Discoverability | F · IA5 | F · O62 three Continue controls |
| Understand outcome | F · I77 | F · O87, O131 |
| Recovery | P · I3 Retry and I17 return | F · QA-01 |
| Mapping | P · I0 meters beside their values | P · O73 boundary examples follow controls |
| Constraints | P · I54 and I57 interrupt guards | F · QA-02 |
| **Score** | **6/10** | **2/10** |

## A.4 · Steve Jobs Design Review

Both pass the one-sentence job above and the working desktop demonstration criterion through the live browser interactions. Both lack evidence of value within three steps (U1), a cold customer trial, removals in this read-only cycle and team sign-off. Both fail exceptional-state parity on I77 and O131. **Two of seven passed for each. The original band is ≤3/10.** Use 3 as an upper bound only. The missing human evidence cannot be supplied by a simulated endorsement.

## A.5 · Refactoring UI

| Quick Diagnostic | Desktop evidence for both prototypes |
|---|---|
| Blur hierarchy | F · reduced, blurred I14 and O16 retain the button but competing counts dominate the task label. |
| Grayscale | P · I5 and I17 retain warning text and recovery. O73 and O42 retain active-step and overlay boundaries. |
| White space | P · I0 and O5 separate controls and data without crowding. |
| Labels below values | P · I0 balance and O107 allocation lead supporting labels. |
| Spacing scale | P · the V8 foundation and repeated I0 and O5 section spacing support a consistent desktop rhythm. |
| Constrained text | P · I53 and O42 instructions wrap inside bounded review surfaces. |
| Contrast | P · automated checks report no confirmed text contrast failure on entry. Manual exceptions and non-text contrast remain separate. |
| Shadow purpose | P · I14 menu and O42 dialog express distinct temporary layers. |

**Both score 9/10** from rounding 7/8 × 10. These are desktop rubric judgments, with sampled blur and grayscale comparisons. The prior source-only 10 is not a rendered baseline. This score does not clear any workflow defect.

## Historical reconciliation

- **V9-28** · Above is a new V8 assessment of the frozen rows. Missing historical baselines, kept rounds, independent judgment and the individual H10 meaning remain open under [Session 035](prototypes/035-a1-completion.md).
- **V9-29** · [Individual V2](prototypes/P-I.2.md) reports 8.9 while 8.4 + 0.2 + 0.1 + 0.3 = 9.0, a 0.1 discrepancy. [Organization V2](prototypes/P-O.2.md) reports 8.7 while 8.2 + 0.2 + 0.2 + 0.3 = 8.9, a 0.2 discrepancy. Both started above target and recorded only one no-gain round before escape. Preserve the reported figures as historical claims. Neither the sums nor attributed judge remarks constitute verified ratings.
- **V9-30** · [Session 036](036-session-closeout.md) left individual screens, Workbench and exceptions incomplete. The individual review covers every registered entry and separates the external WF-035 five-step flow and its exceptions. Live external transitions and delayed outcomes remain open. O71–78 cover the distinct organization editor and approval screens.
- **V9-31** · The final Part 3 sections of [P-I.5](prototypes/P-I.5.md) and [P-O.5](prototypes/P-O.5.md) supersede earlier broad source assurances. Skip routes focus the main landmark without changing the hash. Individual native dialog focus moved to a control, aligning with organization handling. These source corrections do not establish universal dismissal or focus restoration. O100 demonstrates a remaining regression. The historical “none blocking” cross-prototype conclusion cannot carry forward given IA4, O-G and QA-02.

**Next decision.** Keep U1 steps to value, U2 production copy and U3 notification placement with the CEO. Preserve all five skill rubrics. Separate the later workflow checks from permission to modify either prototype.
