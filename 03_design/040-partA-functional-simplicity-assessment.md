# Session 040 Part A — Functional Simplicity Assessment

**PROJECT:** dataConfig  
**STAGE:** 03 — Design / Prototypes  
**SESSION:** 040 · Part A — V9 Independent Holistic Design Assessment  
**DATE:** 2026-12-26  
**REPOSITORY:** https://github.com/spelillo/dataConfig  
**BRANCH:** main  
**REFERENCE:** `040-pre-doc.md` (Okular-inspired design direction)  
**DELIVERABLE:** 6 of 10 — Functional Simplicity assessment

---

## Current Part A result

**Assessment complete. Acceptance withheld.** The [rendered A.1–A.5 report](040-partA-rendered-report.md) supersedes the earlier source-only conclusions below. All [94 individual](040-partA-I.md) and [148 organization](040-partA-O.md) entries received visual review. See [browser validation](040-partA-validation.md), [entry evidence](evidence/040-validation/README.md) and [independent QA](040-partA-independent-QA.md).

**Attention follows the decision.** Keep scope, current outcome and recovery together. A false status in a quiet breadcrumb can outweigh accurate body content. Compare I77 and O131 before adjusting emphasis. Keep menu elevation and dialog dimming. Use restrained grouping for persistent work. The entry reviews extend D01–D07 to both complete registries.

## Earlier targeted review

[Purposeful depth findings and acceptance tests](040-partA-depth.md) · [Screenshot index](evidence/040-depth/README.md)

**Read the workflow first.** On the [personal dashboard](evidence/040-depth/I14.png), a customer returning to a draft has to scan past four totals to reach Resume. On the [Workbench](evidence/040-depth/O74-preview.png), the customer needs to connect the changed inputs to their illustrative output before continuing. Give each decision a clear place in the reading order. Preserve the quiet shell, navy #162456 and current customer controls.

Apply this direction across surface, information and action hierarchy, purposeful elevation, functional composition and restraint. Use the linked acceptance tests under A.1–A.5. No additional skill or score applies.


---

## Original assessment record


## 1. Purpose

Functional Simplicity is a cross-cutting design lens (not a sixth design skill) evaluating whether dataConfig feels like mature, intuitive, human-designed productivity software rather than a generic AI-generated SaaS application. Reference: Okular (https://okular.kde.org/).

Assessed using source inspection only. Rendered verification is blocked (no browser available).

---

## 2. Assessment dimensions

| Dimension | Source-level observation | Can verify? | Status | Deficiency |
|---|---|---|---|---|
| Product-first presentation | `dataConfig` branding (navy #162456) prominent in shell; no generic SaaS template markers evident | Partial | Source OK, rendered unverified | Rendered brand consistency |
| Conventional software controls | Native `<button>`, `<input>`, `<select>`, `<textarea>`, `<dialog>`; skip link; standard patterns | Partial | Source OK, rendered unverified | Rendered control behavior |
| Predictable navigation | Stable `#rail` sidebar, `#topbar`, breadcrumb with `aria-current`; hash-based routing | Partial | Source OK, rendered unverified | Rendered navigation consistency |
| Natural typography and hierarchy | Cal Sans headings, Inter body; three text levels (ink/600/400); labels de-emphasized, values emphasized | Partial | Source OK, rendered unverified | Rendered typography under loaded fonts |
| Professional data tables | `table` with border-collapse, line borders, ink-400 uppercase headers, 13px font, 14px cell padding | Partial | Source OK, rendered unverified | Rendered table density and scannability |
| Functional information density | Constrained 65ch text width; spacing scale 4–64px; panels with shadow-sm; no obvious waste | Partial | Source OK, rendered unverified | Rendered density assessment |
| Concise, factual, human copy | Some factual copy present; prototype-only disclaimers retained (U2); "Verification wireframe" text present | Partial | Source OK, rendered unverified | Production copy pass (U2) |
| Restrained colors, borders, shadows, rounding | Three text levels; brand accent only; transparent-dark shadows; 10px radius; line borders (#e5e7eb) | Partial | Source OK, rendered unverified | Rendered color/shadow/restraint |
| Content-first layouts | `.stack`/`.panel` layouts; `.max-w-prose` (65ch) constraint; no obvious card overload | Partial | Source OK, rendered unverified | Rendered layout assessment |
| Removal of unnecessary chrome | SVG icon system (functional, not decorative); badges minimal; notice system restrained | Partial | Source OK, rendered unverified | Rendered chrome assessment |

---

## 3. What aligns with Functional Simplicity (source-level)

1. **Navy brand (#162456)** retained per P-278 — restrained, professional accent color.
2. **Three text levels** (ink #111827, ink-600 #4b5563, ink-400 #6b7280) — clear hierarchy without color reliance.
3. **Transparent-dark shadows** — no opaque gray shadows; elevation by purpose (panels sm, dialogs xl).
4. **10px border radius** — restrained corner rounding.
5. **Line borders** (#e5e7eb) — subtle, non-decorative.
6. **Labels de-emphasized** (text-sm, 600, ink-600, uppercase) — labels support data, don't compete.
7. **Text width constrained** (65ch) — readable line length.
8. **Spacing scale** (4/8/16/24/32/48/64) — consistent, deliberate spacing.
9. **Native controls** — buttons, inputs, dialogs, skip link — conventional software patterns.
10. **No obvious decorative chrome** — SVG icons are functional; badges are minimal; notices are semantic.

---

## 4. What does not yet meet Functional Simplicity (source-level concerns)

| Concern | Evidence | Severity | Disposition |
|---|---|---|---|
| Prototype-only disclaimers retained | "This is a wireframe outcome. No actual account was closed." (P-I.8-account.js); "Verification wireframe" (P-I.8.html); "Demo only" + demo credentials (P-I.8.html login) | 2 | U2 (production copy) — CEO decision; not silently resolved |
| "Demo only" disclosure banner | Login page shows demo email/password in a notice box | 1 | Prototype affordance; production copy pass needed |
| Steps-to-value unknown | U1 is an open CEO decision; not measured in source | — | U1 — CEO decision needed |
| Notification placement undecided | U3/P-277 open; internal note removed but placement not decided | 2 | U3/P-277 — CEO decision needed |
| No 404 surface | Unknown hash routes fall back to Welcome/Sites | 1 | Documented as back-of-fence finding; not a blocker |

---

## 5. What must NOT be removed (necessary feedback/accessibility/permissions)

Per instructions, do not recommend removing elements that provide necessary feedback, accessibility, permissions, warnings or workflow guidance:

- `.notice` / `.notice.error` / `.notice.success` — necessary feedback
- `:focus-visible` focus ring (3px var(--brand)) — necessary accessibility
- `[aria-invalid]` error border/shadow — necessary form validation
- `aria-current="page"` — necessary orientation
- `skip` link — necessary keyboard accessibility
- `role="status"` feedback div — necessary screen-reader feedback
- `:disabled{opacity:0.55;cursor:not-allowed}` — necessary control state
- Error association/clearing logic — necessary form recovery
- Notification access-sensitive behavior (notifications-revoked, scopedHidden) — necessary permissions (V9-25)

---

## 6. Overall Functional Simplicity assessment

**Source-level:** The A.5 visual foundation aligns well with the Okular-inspired Functional Simplicity direction. Restrained colors, natural typography hierarchy, conventional controls, constrained text width, and consistent spacing are all present at the source level.

**Rendered:** Cannot be assessed. No browser available to verify that restraint and simplicity are actually achieved in the browser. Computed contrast, typography under loaded fonts, shadow perception, and actual visual density cannot be measured.

**Score:** Not assigned (insufficient evidence for rendered assessment).

---

## 7. Recommended improvements (prioritized)

### Essential corrections (block acceptance if not resolved)

None identified at source level that block acceptance. All source-level foundations align with Functional Simplicity.

### Optional visual refinements (Part B candidates)

1. **Production copy pass (U2):** Replace prototype-only disclaimers and "Demo only" banner with factual, human copy.
2. **Notification placement (U3/P-277):** Resolve with CEO decision; implement in rendered state.
3. **Steps-to-value (U1):** CEO decision on whether flows can be reduced to ≤3 steps.
4. **Rendered verification:** All dimensions above require browser rendering to confirm.

---

## 8. Attribution

Direct CoS execution; no subagents, no executive/worker assignments, no independent review, no model switches, no fabricated approvals. Self-authored; requires independent review and CEO acceptance before acceptance.
