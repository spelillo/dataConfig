# Wireframe Review — Audit Task Plan

Wireframes are complete (WF-005 through WF-040 in `03_design/wireframes`). The next step is to audit them. This file names the skill to invoke, what to search for in each wireframe, what to fix, the stage folder, and acceptance criteria.

## Stage layout reference

| Folder # | Stage | Role |
|---|---|---|
| 01_product | Product | Requirements, P-numbers wireframes must satisfy |
| 02_research | Research | User flows, customer journey inventory |
| 03_design | Design | Wireframes — audit happens here (now) |
| 04_development_planning | Dev Planning | Implementation architecture, font/loading/iOS specs |
| 05_development | Development | Build frontend components, native iOS, interactions |
| 06_quality | Quality | Interaction QA, visual polish, validation experiments |
| 06a_remediation | Remediation | Fixes from QA findings |
| 07_delivery | Delivery | Ship, release |
| 08_growth | Growth | Post-launch metrics, optimization |

---

## Part A — Five core skills for the wireframe audit (Stage 03, run now)

Wireframes are finished; the audit is the immediate next step before Stage 04.

### Task A.1 — Hillclimb scaffold (meta-skill, wraps every round)

**Skill:** `hillclimb`

**When:** Before scoring any wireframe group. Run once per group (individual desktop WF-005–WF-037, organization desktop WF-038–WF-040, shared static prototype).

**What to search for:**
- Frames missing: no explicit Artifact/Job/Reader/Settled four-lines for a wireframe group.
- No frozen scorecard before scoring (rows drift toward what already passes).
- Baseline scored without rendered evidence (no quote, location, screenshot, or measurement).
- No snapshot taken at baseline or after kept rounds (regression cannot be undone).
- Two rounds in a row without a kept gain and no plateau escape attempted.
- Stop reason not named; open rows not listed with owner.

**What to fix:**
- Write the four-line frame and set stakes (reach/consequence/permanence/lifespan → tier T1–T3 → target, max rounds, judge).
- Build and freeze the scorecard: Purpose lens (P1–P5) + ux-heuristics, design-everyday-things, steve-jobs-design-review, refactoring-ui rows. Project design system outranks skills.
- Score every row with evidence from the rendered wireframe (.html/.png/.md). Snapshot baseline.
- Climb: rank failing rows (blockers first, then root causes, then weakest lens, then cheapest), one root-cause move per round, re-score, keep or revert, log.
- Plateau escape per tier: T1 stop / T2 one structural move / T3 restart with 2–3 variants.
- Stop at target met, budget spent, plateau after escape, or owner-needed. Report score, judge read, open rows, rounds log.

**Artifacts in scope:** All wireframes under audit; one scorecard per wireframe group.

**Stage:** 03_design

**Acceptance:** Scorecard frozen before baseline; every verdict cites rendered evidence; stop reason named; open rows listed with what they need and from whom.

---

### Task A.2 — UX heuristics audit

**Skill:** `ux-heuristics`

**When:** As the primary usability lens on every wireframe screen, immediately after hillclimb frames the group.

**What to search for (per screen):**
- Trunk Test failures: no page title matching the link clicked, no "you are here" indicator, missing major sections, no search, user can't tell where they are in hierarchy.
- Visibility of system status missing: no loading, success, empty, or error states shown for any action.
- Jargon labels: internal terms instead of user language (e.g., "Workspaces" not "Sites", "Persist" not "Save").
- No user control/freedom: no cancel/exit, no undo, back button breaks or is hijacked.
- Inconsistency: same concept named differently ("Projects" vs "Workspaces"), logo not top-left, navigation moves between pages.
- No error prevention: free-text inputs where date pickers/constrained inputs belong, no defaults, no unsaved-changes warnings.
- Recognition over recall failures: no breadcrumbs, no recent items, dropdowns with encoded values users must memorize.
- Multiple primary CTAs or elements competing for attention (violates aesthetic/minimalist).
- Error messages that blame the user, don't say how to fix, or don't preserve input.
- No contextual help/tooltips; help not task-focused.
- Dark patterns: forced continuity (hard to cancel), roach motel (easy in, hard out), confirmshaming, hidden costs.

**What to fix:**
- Severity-rate each issue (0 cosmetic → 4 catastrophic) weighing frequency, impact, persistence.
- Fix all severity-3 (major) and 4 (catastrophic) issues immediately; severity-0/1 can be deferred.
- Re-score to 10/10 target per screen: no severity-3+ issue, ≤1 failed diagnostic row.

**Artifacts in scope:** WF-005–WF-040, all states (empty, loading, success, error) per screen.

**Stage:** 03_design

**Acceptance:** Every screen scored 0–10; severity-rated issue list with fixes; no severity-3+ issue unaddressed without CEO sign-off.

---

### Task A.3 — Design of Everyday Things audit

**Skill:** `design-everyday-things`

**When:** Same round as ux-heuristics; focuses on discoverability and intuitiveness ("can a new user figure this out without instructions?").

**What to search for (per screen):**
- Discoverability: new user can't tell what to do within 10 seconds; "the manual explains it" anti-pattern.
- Affordances: buttons that don't look pressable, fields without borders/placeholders, scroll areas without scroll indicators.
- Signifiers: icons without labels, color/position not communicating status, no hover/active states.
- Mappings: controls far from what they affect, layout doesn't mirror content, direction violates expectation (scroll down ≠ content moves up).
- Constraints: no input validation, no disabled states for unavailable options, no forced sequence + undo.
- Feedback: no response within 0.1s to direct manipulation, no progress bar/spinner for long operations, unclear error feedback.
- Conceptual model mismatch: user's mental model of how it works diverges from system image (user expects X, system does Y).
- Errors: slips (wrong action on right target) and mistakes (wrong intention executed correctly) not prevented or recovered.

**What to fix:**
- Add signifiers, improve affordances, narrow Gulf of Execution ("How do I do what I want?") and Gulf of Evaluation ("What happened?").
- Apply error prevention (constraints, undo, sensible defaults) and recovery (clear messages, never erase work, partial saves).
- Error message checklist: says what went wrong in human language, says how to fix, doesn't blame user, preserves work, provides alternative path.
- Walk core flows through the Seven Stages of Action (goal → compare) to find where users get stuck.

**Artifacts in scope:** Core flows across WF-005–WF-040 (invite, create, settings, dashboard, datasets, sites).

**Stage:** 03_design

**Acceptance:** Quick Diagnostic (5 rows: discoverability, evaluation, error recovery, mapping, constraints) passed; both gulfs narrowed; error message checklist complete for every error state.

---

### Task A.4 — Steve Jobs design review

**Skill:** `steve-jobs-design-review`

**When:** After usability/discoverability issues are scored; as the focus/simplicity and end-to-end experience gate before Stage 04.

**What to search for (per screen/group):**
- No One Thing: can't state what the wireframe must do in one sentence.
- Steps-to-value > 3: new user reaches core value in more than 3 steps.
- Not experienced cold: reviewer was walked through instead of using it as a customer.
- No working demo: reviewing static slides/Figma instead of the rendered HTML/prototype on the real device.
- Nothing removed this cycle: roadmap is accreting, not focusing (no cut list).
- Back of the fence is plywood: error, empty, edge states and unseen surfaces (404, settings, emails) don't match hero-screen quality.
- Simplicity not conquered: elements added rather than subtracted; preferences used instead of opinionated defaults.

**What to fix:**
- Binary verdict: INSANELY GREAT or NOT DONE (score X/10 via 7-row Quick Diagnostic).
- Output format: Verdict / The One Thing / Keeps its promise? / Cut list / Fix list / Back of the fence.
- Cut what doesn't serve the One Thing; add a kill-for-every-add rule to the roadmap.
- Audit and fix unseen surfaces (empty/error/settings/email states) to homepage standard.
- Review on the target device at real data scale; demo derby for competing nav/layout models.

**Artifacts in scope:** WF-035–WF-040 (final desktop + organization), plus representative individual screens.

**Stage:** 03_design

**Acceptance:** Binary verdict issued; cut list and fix list ranked; unseen surfaces audited; CEO/decider owns verdict.

---

### Task A.5 — Refactoring UI audit

**Skill:** `refactoring-ui`

**When:** After structure/usability are sound; as the visual-hierarchy and layout lens. Applies to wireframes with spacing, typography-weight, color-intent, depth, or composition decisions. Skip for pure low-fidelity block wireframes with no visual decisions.

**What to search for (per screen):**
- Hierarchy doesn't read when squinting/blurred: elements competing, no clear primary/secondary contrast.
- Color as crutch: fails grayscale test; hierarchy collapses without color.
- Insufficient white space: too dense, groups not separated.
- Labels competing with values: labels as prominent as data.
- Arbitrary spacing: padding/margin values not on the 4/8/16/24/32/48/64 scale.
- Text width unconstrained: lines longer than 65ch (45–75 max), fatiguing readers.
- Contrast failures: body text below 4.5:1, large text below 3:1 on white.
- Shadows at wrong elevation: everything floats (nothing has depth) or shadow color opaque gray.

**What to fix:**
- Design in grayscale first; strengthen size/weight/spacing hierarchy before adding color.
- Apply constrained spacing scale; group spacing > within-group spacing.
- De-emphasize labels (smaller, lighter, uppercase-small); emphasize values.
- Constrain text to ~65ch (`max-w-prose`); headings tight line-height (1.0–1.25), body relaxed (1.5–1.75).
- Fix contrast to WCAG AA; match shadow scale to element purpose (sm buttons, lg dropdowns, xl modals).

**Artifacts in scope:** Wireframes with visual hierarchy decisions (WF-035 workbench, WF-036 sites, WF-040 final), design-system tokens in `03_design/design-systems`.

**Stage:** 03_design

**Acceptance:** Quick Diagnostic (8 rows) passed; grayscale/blur hierarchy verified; spacing on scale; contrast WCAG AA.

---

## Part B — Five supporting skills for Stages 04–06

Wireframe audit complete → hand off to development planning, build, and quality.

### Task B.1 — Web typography (Stage 04_development_planning → Stage 05_development)

**Skill:** `web-typography`

**Stage 04 — spec:** What to search for:
- No font-stack spec (which typeface for headings/body/UI, fallbacks).
- No line-height or measure spec (body <16px, lines >75ch, line-height <1.4).
- No font-loading strategy (FOUT/FOIT risk, no font-display swap, no preload, no subsetting).
- Font payload not budgeted (>200KB).
- No 200% zoom/survive-resize spec.
- Links not visually distinct.

**Stage 05 — build:** What to address:
- Implement font stack with system fallbacks; clamp() fluid typography.
- Body ≥16px, measure ≤65ch, line-height 1.5–1.7 body / 1.1–1.25 headings.
- Subset fonts, WOFF2, `font-display: swap`, preload critical fonts, payload <200KB.
- Test at actual sizes on real screens; survive 200% zoom; links color+underline distinct.

**Acceptance:** Typography spec written in Stage 04; implemented and verified in Stage 05.

---

### Task B.2 — iOS HIG design (Stage 05_development)

**Skill:** `ios-hig-design`

**Only if a native iOS companion app is approved.** What to search for:
- Hardcoded colors instead of semantic system colors (no Dark Mode adaptation).
- Touch targets under 44×44pt.
- Safe areas ignored (content behind notch/Dynamic Island/home indicator).
- No Dynamic Type scaling (hardcoded font sizes).
- No VoiceOver labels/values/hints on interactive elements.
- Non-native gestures/patterns (hamburger menus, top tabs, FABs).
- No standard haptics or reserved-gesture overrides.
- No SF Symbols; app-icon not squircle.

**What to address:**
- Rebuild with semantic colors/text styles, system controls, standard iOS navigation (tab bars, push/modal).
- 44pt minimum touch targets; respect safe areas; `.ignoresSafeArea()` only for backgrounds.
- Semantic text styles (`.title`, `.body`, `.caption`); test at largest Dynamic Type size.
- VoiceOver labels on all interactive elements; SF Symbols; standard gestures/haptics.
- Test on physical devices at smallest (SE) and largest (Pro Max) sizes; both Dark/Light modes.

**Acceptance:** iOS build passes Quick Diagnostic (safe areas, 44pt targets, Dark Mode, Dynamic Type, VoiceOver, native navigation).

---

### Task B.3 — Microinteractions (Stage 05_development → Stage 06_quality)

**Skill:** `microinteractions`

**Stage 05 — build:** What to address:
- Implement triggers (manual/system) with distinct states (default, hover, active, disabled, loading).
- Define simple, predictable rules; match platform conventions.
- Immediate feedback (<100ms) scaled to event significance; visual primary, audio/haptic supplementary.
- Handle loops/modes: progressive reduction, visible current mode, no mode errors.

**Stage 06 — QA:** What to search for:
- No clear, discoverable trigger; trigger doesn't show current state.
- Rules not simple/predictable; users confused by outcome.
- Feedback delayed (>100ms) or doesn't match event significance.
- Interaction doesn't evolve over time (beginner hints still showing on 100th use).
- Unnecessary modes; same action gives different results in hidden states.
- First-time user needs help to figure it out.

**Acceptance:** 8-row diagnostic passed; every interactive element has immediate, scaled feedback; modes visible or removed.

---

### Task B.4 — Top design (Stage 06_quality)

**Skill:** `top-design`

**When:** Pre-delivery visual polish / quality gate. Not for wireframe structure; for elevating key screens to award-winning craft.

**What to search for:**
- Typography: default/system fonts (Inter, Roboto, Arial), uniform scale (<10:1 display-to-body), no dramatic contrast.
- Composition: centered everything, equal spacing, rigid grid, no asymmetry/tension.
- Motion: no animation or default/linear easing; everything animates at once; default browser scroll.
- Color: pure #000/#fff, random palette, no atmosphere/invented color.
- Details: default cursors, no hover states, no branded selection, no designed focus/loading/empty states.
- Performance: CLS not near zero, LCP over 2.5s, layout shift from fonts/images.

**What to address:**
- Apply 0–10 rubric across typography (25%), composition (25%), motion (20%), color/atmosphere (15%), details/craft (15).
- Premium typeface, 10:1+ scale contrast, custom cubic-bezier easing, staggered choreographed reveals, smooth scroll.
- Warm non-pure colors, signature accent used sparingly, asymmetric compositions with intention.
- Designed micro-details: branded `::selection`, visible focus states, custom loading/empty/404 states.
- Subset/preload fonts, WebP/AVIF images, GPU-only animations (transform/opacity), CLS ~0, LCP <2.5s.

**Acceptance:** Score 9–10 (exceptional/world-class) on the category rubric; CLS near zero; LCP under 2.5s.

---

### Task B.5 — Lean UX (Stage 06_quality)

**Skill:** `lean-ux`

**When:** Post-build validation. Replace assumptions with evidence before delivery.

**What to search for:**
- Assumptions not declared (business/user assumptions hidden in specs).
- No testable hypothesis (no persona/action/outcome/measurable signal).
- Experiment fidelity too high for the question (over-built before learning).
- Whole team not participating in design (designer-only, handoff waste).
- No research cadence (feedback not every sprint).
- Tracking outputs not outcomes (shipping features, not behavior change).
- UX not in Agile dual-track (discovery and delivery not staggered).
- No recently invalidated hypothesis on record (confirmation bias, not learning).

**What to address:**
- Run assumption-mapping workshop; write hypotheses in standard format pre-committed to success criteria.
- Use lowest-fidelity experiment that answers the question (paper prototype → smoke test → clickable prototype).
- Schedule Design Studio with whole team; establish weekly testing cadence.
- Define behavior-change outcome metrics per feature, not just output counts.
- Implement dual-track agile: discovery one sprint ahead of delivery; UX Definition of Done includes validated learning.
- Log experiments; celebrate and act on invalidated hypotheses (pivot or drop).

**Acceptance:** 8-row diagnostic passed; outcomes tracked per feature; at least one invalidated hypothesis acted on.

---

## Execution order

1. **Stage 03 (now):** hillclimb → ux-heuristics → design-everyday-things → steve-jobs-design-review → refactoring-ui. Produce scored, fixed, binary-verdict wireframes.
2. **Stage 04:** web-typography spec (fonts, loading, measure, line height, zoom).
3. **Stage 05:** web-typography build; iOS HIG build (if native app approved); microinteractions build.
4. **Stage 06:** microinteractions QA; top-design polish gate; lean-ux validation experiments.
5. **Stage 06a:** remediate QA findings; then Stage 07 delivery.

Reference skill files at `SKILLS/<name>/SKILL.md` and their `references/` subfolder for row-level detail.