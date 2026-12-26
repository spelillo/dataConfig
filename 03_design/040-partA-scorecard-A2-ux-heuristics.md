# Session 040 Part A — Design Skill Scorecard A.2: UX Heuristics

**PROJECT:** dataConfig  
**STAGE:** 03 — Design / Prototypes  
**SESSION:** 040 · Part A — V9 Independent Holistic Design Assessment  
**DATE:** 2026-12-26  
**REPOSITORY:** https://github.com/spelillo/dataConfig  
**BRANCH:** main  
**SKILL:** A.2 — UX Heuristics (`SKILLS/ux-heuristics/SKILL.md`)  
**TARGET:** P-I.8 (V8, 94 states / 9 groups / 41 routes) and P-O.8 (V8, 148 states / 11 groups / 64 routes)  
**DELIVERABLE:** 4 of 10 — Scorecard A.2

---

## Current Part A result

**Assessment complete. Acceptance withheld.** The [rendered A.1–A.5 report](040-partA-rendered-report.md) supersedes the earlier source-only conclusions below. All [94 individual](040-partA-I.md) and [148 organization](040-partA-O.md) entries received visual review. See [browser validation](040-partA-validation.md), [entry evidence](evidence/040-validation/README.md) and [independent QA](040-partA-independent-QA.md).

## Earlier source assessment

## 1. Original skill requirement

The UX Heuristics skill evaluates interface usability using Krug's Three Laws, the Trunk Test, and Nielsen's 10 Usability Heuristics.

**Scoring:** Start at 10 and subtract per failed diagnostic row weighted by the worst severity it triggers (catastrophic/major rows cost ~2, minor/cosmetic ~1). Bands: **9-10** = no severity-3+ issues and ≤1 failed diagnostic row; **6-8** = some major issues or several failed rows; **3-5** = a catastrophic issue or many failed rows; **≤2** = core tasks blocked.

**Nielsen's 10 heuristics:** (1) Visibility of system status, (2) Match between system and real world, (3) User control and freedom, (4) Consistency and standards, (5) Error prevention, (6) Recognition rather than recall, (7) Flexibility and efficiency of use, (8) Aesthetic and minimalist design, (9) Help users recognize/diagnose/recover from errors, (10) Help and documentation.

**Quick Diagnostic (10 rows):**
1. Can I tell what site/page this is immediately?
2. Is the main action obvious?
3. Is the navigation clear?
4. Can I find the search?
5. Does the system show what's happening?
6. Are error messages helpful?
7. Can users undo or go back?
8. Does it work without hover?
9. Are all interactive elements labeled?
10. Does anything make me stop and think "huh?"

**Severity scale:** 0 = not a problem, 1 = cosmetic, 2 = minor, 3 = major, 4 = catastrophic.

---

## 2. Scorecard (source-level only — no rendered evidence)

| # | Quick Diagnostic question | Verdict | Evidence (source-level) | Confidence |
|---|---|---|---|---|
| 1 | Can I tell what site/page this is immediately? | Not verified | `#crumb` breadcrumb, `#topbar` logo, page titles in `document.title` — present in source but not rendered | Low |
| 2 | Is the main action obvious? | Not verified | `.primary` buttons present in source; no rendered hierarchy verification | Low |
| 3 | Is the navigation clear? | Not verified | `#rail` sidebar, `#topbar`, `aria-current="page"` — present in source but not rendered | Low |
| 4 | Can I find the search? | Not verified | `ux-state-search` input present in source; not rendered | Low |
| 5 | Does the system show what's happening? | Not verified | `toast()` function, `.notice`, `.loading-state`, `.error-state` classes present; not rendered | Low |
| 6 | Are error messages helpful? | Not verified | Error association/clearing logic present; validation messages in source; not rendered | Low |
| 7 | Can users undo or go back? | Not verified | Back links present; discard modal logic present; not rendered | Low |
| 8 | Does it work without hover? | Not verified | `:focus-visible` focus ring present; no hover-only critical info in source; not rendered | Low |
| 9 | Are all interactive elements labeled? | Not verified | `aria-label`, `aria-labelledby`, `aria-describedby` present; not rendered | Low |
| 10 | Does anything make me stop and think "huh?" | Not verified | No rendered review performed | Low |

---

## 3. Nielsen's 10 heuristics (source-level observation only)

| # | Heuristic | Source-level observation | Can verify? | Status |
|---|---|---|---|---|
| 1 | Visibility of system status | toast(), .notice, .loading-state, .error-state classes present | No | Source OK, rendered unverified |
| 2 | Match between system and real world | Plain language labels ("Sign in", "Save", "Download ZIP"); demo credentials shown | No | Source OK, rendered unverified |
| 3 | User control and freedom | Back links, discard confirmation, cancel buttons present | No | Source OK, rendered unverified |
| 4 | Consistency and standards | Shared foundation variables; same component rules in both prototypes | No | Source OK, rendered unverified |
| 5 | Error prevention | `aria-invalid`, disabled states, input validation present | No | Source OK, rendered unverified |
| 6 | Recognition rather than recall | Breadcrumb, search, recent items, decoded values present | No | Source OK, rendered unverified |
| 7 | Flexibility and efficiency of use | Keyboard shortcuts not evident; no command palette | No | Cannot assess from source |
| 8 | Aesthetic and minimalist design | A.5 foundation applied; no obvious decorative chrome | No | Source OK, rendered unverified |
| 9 | Help users recognize/diagnose/recover from errors | Error messages with fix direction present; recovery paths present | No | Source OK, rendered unverified |
| 10 | Help and documentation | Help routes registered; help search present | No | Source OK, rendered unverified |

---

## 4. Affected prototype and state

| Prototype | Version | States | Groups | Routes | Scoreable? |
|---|---|---|---|---|---|
| P-I.8 | V8 | 94 | 9 | 41 | No (no rendered evidence) |
| P-O.8 | V8 | 148 | 11 | 64 | No (no rendered evidence) |

No individual state was rendered. No severity-rated issue list exists from rendered inspection.

---

## 5. Observed evidence

Source-level evidence only:

- Skip-to-main-content link present (`<a class="skip" href="#app">`)
- Native `<dialog>` used for modals
- `:focus-visible` focus ring (3px `var(--brand)`, `outline-offset`)
- `aria-current="page"` on breadcrumb and account destinations
- `ux-state-search` search function with filter and status
- Error association/clearing logic (`associateError`, `clearVisibleError`, `removeErrorRef`)
- Validation messages present on forms
- Demo credentials shown on login ("Demo only")
- `data-destination` wiring for navigation
- `MutationObserver` for help surface primary-button management (A.4)

No rendered verification of Trunk Test, visibility of system status, error prevention, recognition over recall, or aesthetic/minimalist design.

---

## 6. Assessment and score

**Score:** Not assigned (insufficient evidence).

Per the UX Heuristics skill, scoring requires rating every issue on the severity scale and subtracting from 10. No rendered inspection was performed, so no severity-rated issue list exists. Source shows heuristic-appropriate structures but rendered behavior cannot be verified.

**Deficiency:** V9-30 (incomplete heuristic documentation for certain screens, Workbench steps and edge states) and V9-31 (historical audit statements requiring reconciliation) remain unaddressed.

---

## 7. Identified deficiency

| ID | Deficiency | Severity | Evidence |
|---|---|---|---|
| V9-30 | Incomplete individual heuristic documentation for certain screens, Workbench steps and edge states | 2 | No rendered heuristic documentation exists; deferred from Session 036 |
| V9-31 | Historical audit statements requiring reconciliation with final corrections | 1 | No historical audit statements available; deferred from Session 036 |

---

## 8. Recommended improvement

Complete V9-30 and V9-31 in Part B:
1. Render all 242 states in a real browser
2. Run the 10-row Quick Diagnostic on each state
3. Rate every issue on the 0–4 severity scale (weighing frequency, impact, persistence)
4. Fix all severity-3 (major) and 4 (catastrophic) issues; severity-0/1 can be deferred
5. Re-score to 10/10 target per screen: no severity-3+ issue, ≤1 failed diagnostic row
6. Reconcile historical audit statements (V9-31) preserving history

---

## 9. Acceptance criteria

- Every screen scored 0–10
- Severity-rated issue list with fixes
- No severity-3+ issue unaddressed without CEO sign-off
- ≤1 failed diagnostic row per screen at target

---

## 10. Confidence and limitations

**Confidence:** Low. No rendered evidence exists. Source-level structures are present but cannot verify actual usability.

**Limitations:**
- No browser available → no rendered views → no heuristic can be verified
- No severity-rated issue list from rendered inspection
- No independent usability review performed
- V9-30/V9-31 historical records not available for reconciliation

---

## 11. Comparison with historical audits

Session 036 (A.2) closed with source corrections only. Browser rendering, formal usability scoring, and heuristic documentation completion were deferred to V9. No rendered heuristic audit exists in the repository.

---

## 12. Attribution

Direct CoS execution; no subagents, no executive/worker assignments, no independent review, no model switches, no fabricated approvals. Self-authored; requires independent review and CEO acceptance before acceptance.
