# Session 040 Part A · Rendered validation

**Decision.** The desktop baseline is reproducible. All registered entries were inspected. Keyboard reachability passes on entry, while accessible naming and recovery need correction. See the [state ledger](evidence/040-validation/README.md), [visual reviews for individuals](040-partA-I.md) and [organizations](040-partA-O.md), and [independent QA](040-partA-independent-QA.md).

| Chrome 159.0.8154.113 | P-I.8 | P-O.8 |
|---|---:|---:|
| Registry links and component captures | 94 | 148 |
| Native accessibility nodes exposed | 8,218 | 16,957 |
| Eligible tab stops reached forward and backward | 1,166 | 2,322 |
| Entries flagged for label mismatch | 67 | 133 |
| Flagged label instances | 71 | 265 |
| axe passing text contrast nodes | 2,300 | 4,428 |
| Page exceptions or console errors on HTTP sweep | 0 | 0 |

## V9-01, V9-03 and V9-20 · Scope and semantics

Each [full-page entry](evidence/040-depth/README.md) now has a main-region or dialog capture, exact query and hash, rendered heading, Playwright ARIA snapshot and Chrome accessibility tree. All URLs matched. Chrome exposed a main region or active dialog in every case. The 11 entries with modal isolation correctly excluded background main content from the tree. No unnamed exposed button, link, textbox, checkbox, combo box, radio or dialog was found. Repeated or inconsistent names still matter. For example, [O62](evidence/040-depth/O62.png) has three Continue actions with different destinations.

**AV1 · severity 2 · shared shell.** The [ledger](evidence/040-validation/README.md) identifies every affected ID and links its screenshot. In [I0](evidence/040-depth/I0.png) and [O0](evidence/040-depth/O0.png), Alex M. becomes Alex Morgan account menu. Across 200 entries the visible abbreviation differs from the spoken prefix. In 132 organization entries, My organizations drops the displayed organization and role. Four personal credit controls interleave extra words or change notation. These 336 automated flags include repeated instances and semantically similar wording. Speech matching is the risk. Preserve the visible label in order at the start of the accessible name, retain scope and consequence as description and recheck the affected entries. Accept when visible-label commands select the intended control and its context remains intelligible. Applies to A.1 task recognition, A.2 consistency, A.3 signifiers, A.4 clarity and A.5 label hierarchy. Consolidate with IA5.

## V9-05 · Keyboard

The real Tab sequence ran to wraparound, followed by reverse traversal. Eligible controls were visible, enabled, nonnegative-tab-index links, buttons, inputs, textareas, selects and summaries within the active modal or page. Focused stops matched focus-visible and had a 3 px solid outline on forward traversal. A separate keyboard run opened 199 account popovers and the O2 cancellation dialog using Enter. Tab entered or stayed within each layer. Escape closed all 200 and restored the trigger. O2 initially focused Keep running. [O100](040-partA-independent-QA.md) shows why a successful focus return alone cannot certify recovery.

For the isolated replay, each fresh fixture received a focused key press at the matching control index. 3,485 of 3,488 targets produced a trusted click, input, beforeinput or change event. [Three follow-ups](evidence/040-validation/recheck.json) resolved the remaining keydown-only cases. Enter opened the O64 file chooser without selecting a file. Repeated O cycled both O72 cardinality choices. O48 has only a placeholder because no destination is eligible. Its focused selector accepted keys without changing value, as expected. Preserve the adjacent explanation and disabled Review copy. These are entry checks, separate from end-to-end workflow acceptance.

## V9-19 · Type and contrast

The computed scale uses 36 px Cal Sans headings on 241 entries, with 44 px on [I26](evidence/040-depth/I26.png). Common Inter settings are 14/21 px controls, 14/24.5 px prose and 13/17.55 px secondary text. Times New Roman is reserved for the 34 px wordmark in the observed shell. Computed font stacks describe CSS selection and do not establish which font drew every glyph. Small 11–12 px labels deserve magnification checks.

The lowest reported passing text pair was 4.62:1, 12 px #6b7280 on #f9fafb in [I14](evidence/040-depth/I14.png). No automated AA text failures. The 19 incomplete symbol checks across I28, I30, I33, I34 and I38 were resolved separately using [computed styles](evidence/040-qa/styles.txt). The Microsoft glyph measured 14.77:1 and checklist circles 7.55:1 against white. The result covers evaluated text at rest. Disabled controls, non-text graphics and dynamic interaction colors require their own checks.

## V9-21 · Width observations

**AV2 · severity 2 for narrow use.** Every document measured 1,200 px wide at 320, 375, 414, 768 and 1,024 px. At 1,440 px none overflowed the page. See the [shared minimum width](wireframes/WF-035.css) and per-entry widths in the records. This can hide a right-side primary action when zoomed. Preserve desktop-first P-276. Test a compact rail and wrapping action groups before redesigning tables. Accept on supported widths when the next action and recovery remain visible without page-level horizontal scrolling, with wide data grids scrolling locally. A.1 task access, A.2 efficiency, A.3 discoverability, A.4 focus and A.5 composition apply. The browser measurements do not establish physical device support or expand approved product scope.

## Reproduction and limits

Use Node with Playwright 1.62.1, axe-core 4.14.1 and installed Chrome. From the repository root run the four files below in order in a disposable checkout. They regenerate evidence. No prototype files are written.

1. [Browser sweep](validation/040-browser.cjs) serves local files on an ephemeral loopback port. This avoids stylesheet XHR errors caused by axe on file URLs during the preliminary run. [Individual](evidence/040-validation/I.json) and [organization](evidence/040-validation/O.json) records include control indices, initial focus, both tab trails, style counts, contrast details and widths.
2. [Native tree and keyboard layers](validation/040-ax.cjs) uses local file URLs and Chrome DevTools Accessibility.getFullAXTree. [Individual](evidence/040-validation/I-AX.json) and [organization](evidence/040-validation/O-AX.json) records preserve exposed roles, names and selected properties.
3. [Isolated key replay](validation/040-keys.cjs) aligns each [result](evidence/040-validation/keys.json) by state and zero-based control index. It blocks external HTTP requests and downloads. UI events are evidence of input handling only. The [independent QA report](040-partA-independent-QA.md) tests outcomes separately.

4. [Focused exceptions](validation/040-recheck.cjs) repeats the native chooser and select checks.

Both original Session 039 source validators passed again, 29 individual and 25 organization checks. Browser and source results apply to the unchanged V8 baseline at `259335d`. They do not grant acceptance.
