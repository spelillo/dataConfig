# Session 040 Part A — Design Skill Scorecard A.5: Refactoring UI

**PROJECT:** dataConfig  
**STAGE:** 03 — Design / Prototypes  
**SESSION:** 040 · Part A — V9 Independent Holistic Design Assessment  
**DATE:** 2026-12-26  
**REPOSITORY:** https://github.com/spelillo/dataConfig  
**BRANCH:** main  
**SKILL:** A.5 — Refactoring UI (`SKILLS/refactoring-ui/SKILL.md`)  
**TARGET:** P-I.8 (V8, 94 states / 9 groups / 41 routes) and P-O.8 (V8, 148 states / 11 groups / 64 routes)  
**DELIVERABLE:** 4 of 10 — Scorecard A.5

---

## Current Part A result

**Assessment complete. Acceptance withheld.** The [rendered A.1–A.5 report](040-partA-rendered-report.md) supersedes the earlier source-only conclusions below. All [94 individual](040-partA-I.md) and [148 organization](040-partA-O.md) entries received visual review. See [browser validation](040-partA-validation.md), [entry evidence](evidence/040-validation/README.md) and [independent QA](040-partA-independent-QA.md).

## Earlier source assessment

## 1. Original skill requirement

The Refactoring UI skill audits and fixes visual hierarchy, spacing, color, and depth in web UIs. Core principle: *"Design in grayscale first. Add color last."*

**Scoring:** Score = round(satisfied / 8 × 10). 8 Quick Diagnostic rows. Bands: **10** = all 8 pass; **9** = exactly 1 gap; **6-8** = 2-3 gaps; **≤5** = 4+ gaps.

**Seven principles:** Visual Hierarchy, Spacing & Sizing, Typography, Color, Depth & Shadows, Images & Icons, Layout & Composition.

**Quick Diagnostic (8 rows):**
1. Does hierarchy read when squinting (blur test)?
2. Does it work in grayscale?
3. Is there enough white space?
4. Are labels de-emphasized vs. values?
5. Does spacing follow a consistent scale?
6. Is text width constrained?
7. Do colors have sufficient contrast?
8. Are shadows appropriate for elevation?

---

## 2. Scorecard (source-level vs. rendered)

| # | Quick Diagnostic question | Source-level verdict | Rendered verdict | Evidence |
|---|---|---|---|---|
| 1 | Does hierarchy read when squinting? | Corrected (source) | Not verified | Brand primary; Cal Sans headings; values emphasized; labels de-emphasized — source only |
| 2 | Does it work in grayscale? | Corrected (source) | Not verified | Size/weight/spacing carry hierarchy; color as accent — source only |
| 3 | Is there enough white space? | Corrected (source) | Not verified | Spacing scale 4/8/16/24/32/48/64; normalized gaps — source only |
| 4 | Are labels de-emphasized vs. values? | Corrected (source) | Not verified | label/dt: text-sm, 600, ink-600, uppercase; values base/medium ink — source only |
| 5 | Does spacing follow a consistent scale? | Corrected (source) | Not verified | `.p-*`/`.gap-*`/`.mt-*`/`.mb-*` utilities; inline margins replaced — source only |
| 6 | Is text width constrained? | Corrected (source) | Not verified | body paragraphs constrained to 65ch — source only |
| 7 | Do colors have sufficient contrast? | Corrected (source) | Not verified | ink-600 #4b5563 (~7:1 on white); ink #111827; ink-400 #6b7280 — source values, not computed |
| 8 | Are shadows appropriate for elevation? | Corrected (source) | Not verified | shadow scale sm/xl transparent-dark; panels sm, dialogs xl — source only |

---

## 3. Affected prototype and state

| Prototype | Version | States | Groups | Routes | Source-level score | Rendered score |
|---|---|---|---|---|---|---|
| P-I.8 | V8 | 94 | 9 | 41 | 10/10 (8/8 rows corrected) | Not assigned |
| P-O.8 | V8 | 148 | 11 | 64 | 10/10 (8/8 rows corrected) | Not assigned |

---

## 4. Observed evidence

Source-level evidence only:

**P-I.8 (F1–F8 implemented):**
- F1: Replaced 12-line unused-variable A.5 baseline with applied foundation
- F2: Enforced spacing scale (`.p-*`/`.gap-*`/`.mt-*`/`.mb-*`; arbitrary margins replaced)
- F3: De-emphasized labels vs. values (global `label`/`dt` treatment)
- F4: Constrained text width to 65ch (body paragraphs in content containers)
- F5: Fixed contrast to WCAG AA (ink/ink-600/ink-400 levels)
- F6: Established elevation shadow scale (panels shadow-sm, dialogs shadow-xl, transparent-dark)
- F7: Button hierarchy (brand-filled primary replaces near-black)
- F8: Input focus ring and error state (brand focus ring; error border/shadow)

**P-O.8 (O1–O8 implemented):**
- O1: Added applied A.5 visual foundation (was entirely absent in P-O.7)
- O2: Reconciled brand to navy #162456
- O3: Fixed contrast to WCAG AA (ink-400 #6b7280 for labels/headers)
- O4: Fixed invalid `calc(100%-80px)` → `calc(100% - 80px)`
- O5: Enforced spacing scale (replaced arbitrary 18px/12px margins)
- O6: De-emphasized labels vs. values (global + context-specific overrides)
- O7: Established elevation shadow scale
- O8: Context overrides for `.acct040`/`.help040` (equal-specificity vs P-O.1-account.css)

**Validator results:**
- `validate-039.js` (P-I.8): 34/34 A.5 correction tokens present; 29/29 total passed
- `validate-039-part2.js` (P-O.8): 38/38 A.5 correction tokens present; 25/25 total passed

**Justified exceptions (component-internal, not on scale):** button padding 9px 13px/min-height 39px; notice padding 13px 16px/radius 9px; input padding 10px 12px/min-height 42px; badge padding 4px 9px/radius 6px; dialog padding 25px; prototype-specific surface padding values (documented in `039-part3-reconciliation.md`).

---

## 5. Assessment and score

**Source-level score: 10/10** (8/8 Quick Diagnostic rows corrected in both prototypes).

**Rendered score: Not assigned (insufficient evidence).**

Per the Refactoring UI skill, source-level verdict is explicitly not acceptance evidence. Session 039 documentation states: *"This is a source-level verdict; rendered visual quality, contrast measurement under actual browser fonts, accessibility-tree and formal usability scoring remain deferred to V9."*

Rendered verification required but blocked:
- Contrast measured against computed styles under loaded fonts (Inter, Cal Sans from Google Fonts)
- Grayscale behavior under actual rendering
- Blur test (hierarchy reads when squinting)
- Shadow rendering and elevation perception
- Actual spacing scale rendering

**Deficiency:** V9-18 (A.5 rendered acceptance), V9-19 (computed contrast/typography verification), V9-20 (accessibility-tree inspection) remain unaddressed.

---

## 6. Identified deficiency

| ID | Deficiency | Severity | Evidence |
|---|---|---|---|
| V9-18 | A.5 Refactoring UI source implementation — rendered acceptance | 2 | No browser available; deferred from Session 039 |
| V9-19 | Computed contrast and typography verification | 2 | No browser; source values only; deferred from Session 039 |
| V9-20 | Accessibility-tree inspection | 2 | No browser; deferred from Session 039 |

---

## 7. Recommended improvement

Complete V9-18 through V9-20 in Part B:
1. Render all 242 states in a real browser with loaded fonts
2. Measure computed contrast (WCAG AA: 4.5:1 body / 3:1 large)
3. Verify typography scale against computed styles
4. Inspect accessibility tree for all interactive states
5. Verify ARIA attributes resolve correctly
6. Perform grayscale and blur tests on rendered output
7. Verify shadow rendering and elevation perception

---

## 8. Acceptance criteria

- All text meets WCAG AA contrast (4.5:1 body / 3:1 large)
- Typography matches source scale
- Accessibility tree matches source intent
- ARIA attributes resolve correctly
- Rendered acceptance of A.5 foundation (spacing, type, color, depth, components)

---

## 9. Confidence and limitations

**Confidence:** High on source-level completion (10/10, 8/8 rows corrected, validator-confirmed); Low on rendered quality (no evidence).

**Limitations:**
- No browser available → no rendered views → no computed contrast/typography measurement
- No accessibility-tree inspection
- No grayscale/blur test on rendered output
- No independent QA review of A.5 source corrections (V9-26)

---

## 10. Comparison with historical audits

Session 039 (A.5) closed with source implementation complete (V8). Source-level verdict 8/8 diagnostic rows corrected (10/10 system). Browser rendering, rendered acceptance, contrast/typography verification, accessibility-tree inspection, and independent QA were all deferred to V9. No rendered A.5 assessment exists in the repository.

---

## 11. Attribution

Direct CoS execution; no subagents, no executive/worker assignments, no independent review, no model switches, no fabricated approvals. Self-authored; requires independent review and CEO acceptance before acceptance.
