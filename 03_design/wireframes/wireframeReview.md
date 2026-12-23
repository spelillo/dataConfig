# Wireframe Review — Future Task

Master task list for auditing wireframes with the installed skill set. Each task names the skill(s) to invoke, the artifact(s) in scope, the stage folder where the work belongs, and the acceptance criteria. Do not run the audit now; this is the plan for execution.

## Stage layout reference

| Folder # | Stage | Role in this plan |
|---|---|---|
| 01_product | Product | Requirements, ICP, P-numbers that wireframes must satisfy |
| 02_research | Research | User flows, customer journey inventory, findings that inform structure |
| 03_design | Design | Wireframes, prototypes, design systems, user flows — audit happens here |
| 04_development_planning | Dev Planning | Implementation architecture, tech scaffolding |
| 05_development | Development | Build, frontend components |
| 06_quality | Quality | QA, testing, regression |
| 06a_remediation | Remediation | Fixes from QA findings |
| 07_delivery | Delivery | Ship, release |
| 08_growth | Growth | Post-launch metrics, optimization |

Wireframes live in `03_design/wireframes` (WF-005 through WF-040+). The audit covers desktop individual (WF-005–WF-037) and organization (WF-038–WF-040) wireframes plus the shared static prototype planned in `032-individual-wireframe-plan.md`.

---

## Part A — Five core skills for the wireframe audit (Stage 03)

### Task A.1 — Hillclimb scaffold (meta-skill, wraps every round)

**Skill:** `hillclimb`

**When:** Before any scoring. Run once per wireframe group (individual desktop, organization desktop, prototype) as the outer quality loop.

**How:**
1. Frame the artifact: `Artifact` = WF-0xx.md/.html/.png + medium; `Job` = the one screen task the wireframe must let a reader complete; `Reader` = CEO, specialist reviewer, or future developer on device/time/context; `Settled` = approved P-numbers, user-flow direction, design-system constraints that no lens may change.
2. Set stakes using the four signals (reach, consequence, permanence, lifespan) → tier T1–T3 → target score, max rounds, judge requirement.
3. Build and freeze the scorecard: Purpose lens (P1–P5) + the candidate lenses below (ux-heuristics, design-everyday-things, steve-jobs-design-review, refactoring-ui). Project design system outranks skills. Extract Quick Diagnostic rows from each lens.
4. Baseline: render/operate each wireframe (open .html, view .png, read .md), score every row with evidence (quote, location, screenshot), snapshot.
5. Climb: rank failing rows → one root-cause move per round → re-score → keep or revert → log.
6. Plateau escape per tier (T1 stop / T2 one structural move / T3 restart with 2–3 variants).
7. Stop at target met, budget spent, plateau after escape, or owner-needed.
8. Report in the T2/T3 format with score, judge read, open rows, rounds log.

**Artifacts in scope:** All wireframes under audit; one scorecard per wireframe group.

**Stage:** 03_design

**Acceptance:** Scorecard frozen before baseline; every verdict cites rendered evidence; stop reason named; open rows listed with owner.

---

### Task A.2 — UX heuristics audit

**Skill:** `ux-heuristics`

**When:** After hillclimb frames the artifact; as the primary usability lens on every wireframe screen. Use before visual polish.

**How:**
1. Load the skill; take its Quick Diagnostic (11 yes/no rows) and Nielsen's 10 heuristics + Krug's laws as the row set.
2. Apply per wireframe screen:
   - Trunk Test: page title, current section, major sections, options, hierarchy position, search.
   - Visibility of system status: loading, success, empty, error states shown.
   - Match system/real world: labels use user language (e.g., "Sites" not "Workspaces").
   - User control and freedom: cancel/exit, undo, back never breaks.
   - Consistency: one term per concept; logo top-left, navigation stable.
   - Error prevention: constrained inputs, defaults, unsaved-changes warnings.
   - Recognition over recall: breadcrumbs, recent items, decoded dropdowns.
   - Aesthetic/minimalist: one primary CTA per page; every element earns its place.
   - Error messages: what happened + how to fix, no blame, preserve input.
   - Help/documentation: contextual, task-focused.
   - Dark patterns: forced continuity, roach motel, confirmshaming, hidden costs.
3. Severity-rate each issue (0 cosmetic → 4 catastrophic) weighing frequency, impact, persistence.
4. Output per screen: score 0–10, highest-severity issues, specific fixes to reach 10/10.

**Artifacts in scope:** WF-005–WF-040, all states (empty, loading, success, error) per screen.

**Stage:** 03_design

**Acceptance:** Every screen scored; severity-rated issue list with fixes; no severity-3+ issue left unaddressed without CEO sign-off.

---

### Task A.3 — Design of Everyday Things audit

**Skill:** `design-everyday-things`

**When:** Same round as ux-heuristics; focuses on discoverability and intuitiveness rather than heuristic severity. Use when asking "can a new user figure this out without instructions?"

**How:**
1. Apply the seven principles per wireframe:
   - Discoverability (10-second rule): new user can tell what to do.
   - Affordances: buttons look pressable, fields look editable, scroll areas show scrollability.
   - Signifiers: icons have labels; color/position communicate status; hover states.
   - Mappings: controls near what they affect; layout mirrors content; direction matches expectation.
   - Constraints: input validation, disabled states, forced sequence + undo.
   - Feedback: immediate (<0.1s), informative, non-intrusive; progress bars for long ops.
   - Conceptual models: user model matches design model via system image.
2. Classify errors (slips vs. mistakes); apply error prevention/recovery (undo, clear messages, preserve work).
3. Walk the Seven Stages of Action for core flows (goal → compare).
4. Quick Diagnostic (5 rows): discoverability, evaluation, error recovery, mapping, constraints.

**Artifacts in scope:** Core user flows across WF-005–WF-040 (invite, create, settings, dashboard, datasets, sites).

**Stage:** 03_design

**Acceptance:** 5-row diagnostic passed; both gulfs narrowed; error message checklist complete for every error state.

---

### Task A.4 — Steve Jobs design review

**Skill:** `steve-jobs-design-review`

**When:** After usability and discoverability issues are scored; as the focus/simplicity and end-to-end experience gate. Use before handing wireframes to Stage 04.

**How:**
1. State the One Thing each wireframe must do in one sentence.
2. Experience each wireframe cold as a customer (no walkthrough).
3. Audit against principles 1–6:
   - Simplicity: steps-to-value ≤3 to core value; subtract before adding.
   - Focus: what is this product deliberately bad at? kill-for-every-add.
   - Design is how it works: review slowest moment, failure states, offline, empty.
   - Own the whole experience: discovery → first run → daily use → failure → support → offboarding.
   - Demo or it doesn't exist: review working HTML/prototype, not slides.
   - Taste/back of the fence: audit empty states, error copy, 404, settings, emails to homepage standard.
4. Binary verdict: INSANELY GREAT or NOT DONE (score X/10 via 7-row Quick Diagnostic).
5. Output format: Verdict / The One Thing / Keeps its promise / Cut list / Fix list / Back of the fence.

**Artifacts in scope:** WF-035–WF-040 (final desktop + organization), plus representative individual screens.

**Stage:** 03_design

**Acceptance:** Binary verdict issued; cut list and fix list ranked; unseen surfaces audited; CEO/decider owns verdict.

---

### Task A.5 — Refactoring UI audit

**Skill:** `refactoring-ui`

**When:** After structure/usability are sound; as the visual-hierarchy and layout lens. Use when wireframes include spacing, typography weight, color intent, depth, composition. Skip for pure low-fidelity block wireframes with no visual decisions.

**How:**
1. Apply seven principles per screen:
   - Visual hierarchy: size/weight/color levers; labels de-emphasized vs. values; one primary CTA.
   - Spacing & sizing: constrained scale 4/8/16/24/32/48/64; group spacing > within-group spacing; text ≤65ch.
   - Typography: modular scale; headings tight (1.0–1.25), body relaxed (1.5–1.75); two fonts max.
   - Color: systematic shades; grayscale-first; contrast 4.5:1 body / 3:1 large.
   - Depth & shadows: shadow scale matched to elevation; not overused.
   - Images & icons: consistent stroke, object-fit, overlays on text-over-image.
   - Layout & composition: left-align default; asymmetry with intention; no centered everything.
2. Quick Diagnostic (8 rows): blur test, grayscale test, white space, de-emphasized labels, consistent scale, constrained width, contrast, appropriate shadows.

**Artifacts in scope:** Wireframes with visual hierarchy decisions (WF-035 workbench, WF-036 sites, WF-040 final), design-system tokens in `03_design/design-systems`.

**Stage:** 03_design

**Acceptance:** 8-row diagnostic score; grayscale/blur hierarchy verified; spacing on scale; contrast WCAG AA.

---

## Part B — Five supporting skills for future stages

### Task B.1 — Web typography

**Skill:** `web-typography`

**When:** Stage 04_development_planning (font selection/loading spec) and Stage 05_development (implementation). Trigger when choosing typefaces, setting line height/measure, or optimizing font loading for wireframes that move to code.

**How:** Body ≥16px; measure ≤75ch (65ch optimal); line-height 1.4+ body; clear level contrast; font payload <200KB; fallbacks set; survives 200% zoom; links visually distinct; no orphans.

**Stage:** 04 (spec) → 05 (build)

---

### Task B.2 — iOS HIG design

**Skill:** `ios-hig-design`

**When:** Stage 04_development_planning if a native iOS companion app is planned; Stage 05_development for SwiftUI/UIKit build. Trigger when building tab bars, navigation stacks, sheets, modals, or adapting to safe areas/Dynamic Type/Dark Mode.

**How:** Safe areas respected; 44×44pt touch targets; semantic colors + Dark Mode; Dynamic Type scaling; VoiceOver labels; native gestures/haptics; SF Symbols; standard navigation patterns (no hamburger).

**Stage:** 04 (spec) → 05 (build). Only if iOS native scope is approved.

---

### Task B.3 — Microinteractions

**Skill:** `microinteractions`

**When:** Stage 05_development (interaction build) and Stage 06_quality (interaction QA). Trigger when designing button feedback, loading states, toggle design, form validation, or any element needing immediate feedback.

**How:** 8-row diagnostic: discoverable trigger, trigger state visible, simple predictable rules, immediate feedback (<100ms), feedback scaled to significance, interaction evolves over time, no unnecessary modes, first-time usable without help.

**Stage:** 05 → 06

---

### Task B.4 — Top design

**Skill:** `top-design`

**When:** Stage 07_delivery (pre-launch polish) or Stage 08_growth (brand experience refresh). Trigger when elevating a landing page or key screen to award-winning visual/motion quality. Not for wireframe structure.

**How:** 0–10 rubric across typography (25%), composition (25%), motion (20%), color/atmosphere (15%), details/craft (15). Seven pillars: typography as architecture, layout/composition, motion, color, scroll-based design, performance/loading, micro-interactions.

**Stage:** 07 → 08 (optional, post-wireframe)

---

### Task B.5 — Lean UX

**Skill:** `lean-ux`

**When:** Stage 02_research (before wireframes) to declare assumptions/hypotheses, and Stage 08_growth (post-launch) to validate behavior change. Trigger when reducing design-documentation overhead or running fast usability experiments.

**How:** 8-row diagnostic: assumptions declared, testable hypothesis, lowest-fidelity experiment, whole-team design, research every sprint, outcomes not outputs, UX in Agile dual-track, recently invalidated hypothesis on record.

**Stage:** 02 (pre-wireframe) → 08 (post-launch validation)

---

## Execution order summary

1. **Stage 02** (optional pre-work): Lean UX — declare assumptions/hypotheses that wireframes must test.
2. **Stage 03** (this folder): Hillclimb scaffold + ux-heuristics + design-everyday-things + refactoring-ui + steve-jobs-design-review → scored, fixed, binary-verdict wireframes ready for Stage 04.
3. **Stage 04**: Web typography spec; iOS HIG spec (if native app approved).
4. **Stage 05**: Web typography build; iOS HIG build; microinteractions build.
5. **Stage 06**: Microinteractions QA.
6. **Stage 07**: Top design polish (optional).
7. **Stage 08**: Lean UX validation of outcomes.

All audit output artifacts live in `03_design/wireframes/`; reference the skill files at `SKILLS/<name>/SKILL.md` and their `references/` subfolder for row-level detail.