# Session 040 · Part A — Purposeful depth in V8

[Functional Simplicity](040-partA-functional-simplicity-assessment.md) · [Cross-prototype assessment](040-partA-cross-prototype-assessment.md) · [Remediation recommendations](040-partA-remediation-recommendations.md)

## Decision for Part C

Retain the navy **#162456** brand and the familiar desktop layout. Use the smallest change that makes the next customer decision easier to see. Start with weight, proximity and alignment. Use a tonal boundary where two areas perform different jobs. Reserve elevation for a surface that actually floats over another. Avoid added gradients, glass, illustrations, oversized cards and repeated shadows.

## How to read the evidence

The linked V8 screenshots show the current appearance. Attention order, likely benefits and treatments are design judgments for Part C. No customer timing, task failure or improvement is inferred from a still image. Each severity uses the existing A.2 scale. A 2 indicates avoidable scanning or interpretation effort and a 1 indicates a cosmetic refinement. These observations leave the original scorecards intact.

**A.1 Hillclimb applies to every entry.** Freeze the linked state, test and original rubric before any authorized change. Repeat the task with identical content, permissions and viewport. Compare the first control selected and whether the reviewer can identify the specified information unaided. Keep a change only if the original evaluation improves without losing feedback or access. Check the same grouping in grayscale, verify visible keyboard focus and preserve readable contrast. The remaining references identify which A.2 heuristic, A.3 design principle, A.4 review question and A.5 visual technique guide each test.

## Findings for Part C

### D01 · Put the unfinished task ahead of inventory · Severity 2

**P-I.8** [Dashboard, base, view 2-0](evidence/040-depth/I14.png) · `#dashboard`

Four equal outlined counters give 275,000 stored rows and 28.2 MB more type weight than the active Retail Orders draft. The navy Resume button already stands apart, but its target is small and distant. For a returning customer the order should be **draft and step → Resume → inventory**.

Move Continue Working above the counters and emphasize the draft name above its timestamp. Group the totals into one compact line with consistent label/value pairs. This should reduce scanning before resuming work. Keep New Configuration secondary in this state.

**Accept when** the reviewer identifies Retail Orders, draft v3, step 3 of 5 and Resume before reading totals, and can still find all four figures and both recent lists. Preserve the distinct recovery action in [save failed, view 2-3](evidence/040-depth/I17.png).

**Criteria** · A.2 recognition over recall · A.3 action mapping · A.4 focus · A.5 type hierarchy and grouping.

### D02 · Reduce repeated framing around organization identity · Severity 1

**P-O.8** [Organization home, base](evidence/040-depth/O0.png) · `#home`

Northstar Outfitters appears in the navigation, breadcrumb, heading and a separate full-width card. Below, a large “3” and “Organization” dominate the smaller destination links. The screen spends its strongest visual signals on repeated context. The useful order is **confirm organization and role → choose Sites or membership**.

Keep the switcher and breadcrumb. Group ID and role with the page heading, retain My organizations and give the destination names more weight than the count. This should make the two paths easier to tell apart without a new surface.

**Accept when** the reviewer can name the active organization, ID and role, locate the switch destination and distinguish both paths by their visible labels. The site count remains associated with Sites. Preserve keyboard focus independently of any changes to card borders.

**Criteria** · A.2 location and navigation · A.3 signifiers · A.4 purposeful reduction · A.5 label/value hierarchy.

### D03 · Keep shared work near the site identity · Severity 2

**P-O.8** [Retail QA overview, base, Owner](evidence/040-depth/O16.png) · `#overview`

The page gives two counts of “1” a full row of side-by-side panels, between the site details and Shared work. The owner’s Create configuration and Invite members actions sit below both layers. Prioritize **site and access → authorized work → supporting details**.

Move the existing action group beside or just below the site name and access. Preserve the filled Create configuration and outlined Invite members distinction. Use compact, labeled count links. This should shorten the scan to start work while keeping ownership visible.

**Accept when** the owner can identify Retail QA and access before choosing Create configuration, both counts still lead to their respective lists, and the [administrator Read state](evidence/040-depth/O18.png) gains no editing privileges. Keep site owner and organization role distinct.

**Criteria** · A.2 visibility and consistency · A.3 constraints · A.4 end-to-end coherence · A.5 proximity and action weight.

### D04 · Separate configuration, output and progression · Severity 2

**P-O.8** · `?scenario=draft-editor` · [Structure](evidence/040-depth/O71.png) `#editor-1` · [Data Rules](evidence/040-depth/O73.png) `#editor-3` · [Distributions & Behavior, preview off](evidence/040-depth/O74.png) `#editor-4`

With [illustrative preview enabled](evidence/040-depth/O74-preview.png), the example table starts directly below the toggle and pushes progression below the initial viewport. The active step and navy Continue are clear when visible. Within the editor, rule definition, editable threshold, boundary results and save controls share a white plane. The assistant and attribution use headings and enclosures similar to the core task. The desired sequence is **edit → inspect the effect → confirm save state → continue**.

Keep the editable surface white. Use one light neutral inset for computed output with a short heading. Group save status with Save Draft and separate progression with a small gap. Reduce the weight of Attribution and the assistant heading while retaining AI disclosure and explicit approval. This should help customers distinguish values they can change from results they can inspect.

**Accept when** the reviewer identifies $100 as the input, correctly reads eligibility at $99.99 and $100, and locates Save Draft and Continue independently of Review suggestion. On step 4, preview controls stay adjacent to output, the no-run/no-history explanation stays with the examples, and the next step is reachable by normal scrolling without an overlapping footer. Preserve the active step and field focus.

**Criteria** · A.2 system status · A.3 mapping and feedback · A.4 design follows the workflow · A.5 surface contrast and spacing.

### D05 · Distinguish a dataset destination from its status · Severity 2

**P-O.8** [Retained datasets, base](evidence/040-depth/O92.png) · `#datasets` · compare [Sites, base, Owner](evidence/040-depth/O5.png) `#sites` and [P-I.8 recent datasets, base](evidence/040-depth/I14.png) `#dashboard`

The Actions column contains “Available” in a pale badge. The control for opening the dataset sits at the opposite end as an outlined ID. On Sites the site name leads each row, and the personal dashboard puts Download ZIP under Action. Prioritize **identify dataset and version → read availability → open details**.

Use the existing site-name emphasis for DS-1048 while retaining an explicit interactive cue and keyboard focus. Label the status column for what it contains. Preserve any actual row actions in their own labeled location. This should prevent mistaking a status for a button without adding an action to every row.

**Accept when** the reviewer opens DS-1048 on the first selection, recognizes Available as status, and can scan version, contributor and formats in aligned columns. Retain the individual download affordance and each account’s permission rules.

**Criteria** · A.2 consistency with conventions · A.3 perceived affordance · A.4 coherence · A.5 table typography.

### D06 · Give routine retrieval priority over deletion · Severity 2

**P-O.8** [Dataset details, preview-eight, before opening preview](evidence/040-depth/O95.png) · `#dataset-details`

A solid red Delete dataset competes with navy Download ZIP, with Preview rows between them. For retrieval the order should be **verify dataset → preview or download → deliberately choose deletion only when intended**.

Keep Download ZIP filled and Preview rows outlined. Separate Delete dataset from the pair with space and use a visible outlined danger treatment. Reserve the strongest destructive styling for confirmation. This should reduce accidental entry into the destructive flow.

**Accept when** the reviewer can identify both retrieval actions as a group and still find deletion without opening a menu. Retain the explicit destructive label, permission checks, confirmation and cancellation path.

**Criteria** · A.2 error prevention · A.3 constraints and signifiers · A.4 focus · A.5 action hierarchy.

### D07 · Let urgency change emphasis · Severity 2

**P-I.8** `#usage` [base, view 0-0](evidence/040-depth/I0.png) and [credits-last, view 0-5](evidence/040-depth/I5.png) · **P-O.8** `#usage` [base](evidence/040-depth/O107.png) and [storage-100](evidence/040-depth/O110.png)

Below 1% personal credits, the remaining sliver nearly disappears and Low credits sits below the bar. Lifetime totals still rival the balance in size. The organization’s full-storage state gives the consequence and Manage Datasets more emphasis. Prioritize **remaining capacity → consequence → available next step → historical totals**.

Place the existing personal warning beside the remaining value and lower the type weight of lifetime totals. Preserve the text and units explaining remaining versus used. Keep View billing secondary unless the approved workflow makes it a recovery action. This should make scarcity apparent even without color or a visible bar.

**Accept when** a reviewer can identify less than 1% remaining versus more than 99% used in grayscale, distinguish the normal state and explain what full organization storage blocks and what remains accessible. Preserve account-specific terminology and avoid implying a purchase is required.

**Criteria** · A.2 visibility of system status · A.3 evaluation and feedback · A.4 customer focus · A.5 contrast and typography.

## Where depth already communicates purpose

- **Application and workspace.** The light navigation rail, selected item, top bar divider and white work area distinguish location from content in [P-I.8 Dashboard](evidence/040-depth/I14.png) and [P-O.8 Sites](evidence/040-depth/O5.png). Preserve these cues. The heavier outline visible in some organization captures changes with focus. Keep it out of judgments about decorative borders.
- **Menus.** The open Alex M. menus on [P-I.8 Dashboard](evidence/040-depth/I14-menu.png) and [P-O.8 Home](evidence/040-depth/O0-menu.png) use an anchored edge and light shadow to float above the page. The organization menu separates personal and organization destinations. Keep those scope labels and leave the workspace undimmed.
- **Dialogs.** On P-O.8, [Cancel generation on active-run `#switch-run`](evidence/040-depth/O2-modal.png) and [site-delete `#site-delete`](evidence/040-depth/O42.png) use dimming to keep the underlying site recognizable and a raised panel to isolate the decision. In contrast, [P-I.8 base `#logout`, view 6-12](evidence/040-depth/I53.png) is an in-page review with Cancel focused. A modal treatment there would misrepresent the page structure.

## Original review boundary

The subsequent [full review](040-partA-rendered-report.md) extends this initial comparison to all 242 entries. Its priorities supersede the initial sequence below.

The CTO reviewed the linked examples for the CEO’s additional direction. This is a targeted visual assessment within Session 040. A capture inventory alone cannot establish full state-by-state review, keyboard containment, live recalculation, cross-viewport behavior or customer outcomes. Part C should test D04–D06 first because they affect editing and data actions, then D01, D03 and D07. Leave D02 until the workflow checks pass. No product changes, scoring changes or acceptance decisions were made.
