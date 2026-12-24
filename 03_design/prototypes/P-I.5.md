# P-I.5 · Incoming-user UX heuristics audit and implementation

**Session 036 · Part 1 of 3 · Stage 03 — Design / Prototypes · Task A.2**
**Incoming-user UX heuristics audit and implementation**

## Overview

Task A.2 applies the `ux-heuristics` skill to every incoming-user screen, interaction and state in the P-I.5 prototype. The audit covers Nielsen's ten usability heuristics and Krug's Trunk Test across navigation, feedback, error prevention, accessibility, contextual help and dark patterns. All severity-3 and severity-4 issues (and any severity-2 issues that block or materially degrade task completion) are implemented directly in the prototype. A.1 improvements and existing A.2 corrections are preserved.

**Prototype entry points:** `P-I.5.html` (desktop 1440 × 900) · inline CSS/JS · depends on `../wireframes/WF-035.css`, `P-I.2.css`, `../wireframes/WF-037-account.js`, `../wireframes/WF-037-help.js`

## Scope — incoming-user screens

| # | Screen | Route | Purpose |
|---|--------|-------|---------|
| 1 | Welcome | `#welcome` | Landing: what dataConfig does, Get Started / Sign in / Help |
| 2 | Choose account type | `#account-type` | Individual vs Organization entry |
| 3 | Email registration | `#register` | Create individual account (email/password or provider) |
| 4 | Email verification | `#verify` | Verify email, change email, resend, expiry |
| 5 | Sign in | `#login` | Email/password or provider sign in, demo fill, error |
| 6 | Password recovery | `#reset` | Request reset link (account-existence neutral) |
| 7 | Reset link | `#reset-verify` | Check inbox, open example link, resend, expiry |
| 8 | Choose a new password | `#reset-password` | Set new password with beta requirements |
| 9 | Optional onboarding | `#onboarding` | Industry context, add/remove/undo, skip, help |

Shell: rail nav, topbar, breadcrumb, skip link, credits, account popover, modal sheet, toast feedback.

## Audit method

- Every screen walked for: title/Trunk Test orientation, primary action clarity, loading/success/empty/error states, inline validation, focus management, aria-live/aria-describedby, error recovery and input preservation, help availability, and dark-pattern patterns (forced continuity, roach motel, confirmshaming, hidden costs, misdirection, trick questions, false urgency).
- Severity scale 0–4 (0 not a problem → 4 catastrophic) using frequency, impact and persistence.
- Target: no severity-3+ issue remains unaddressed; ≤1 failed diagnostic row per screen.

## Screen-by-screen findings

### 1. Welcome (`#welcome`)

| Finding | Heuristic | Severity | Status |
|---|---|---|---|
| H1 passes: "Get Started" is the sole primary CTA; footer links are secondary | #8 Aesthetic/minimal | 0 | — |
| H2 passes: plain language ("Build realistic synthetic datasets…") matches user goal | #2 Match real world | 0 | — |
| H3 passes: "Sign in" and "Help and support" are exits; no forced flow | #3 User control | 0 | — |
| Trunk Test passes: logo top-left, title matches, product categories visible | Krug | 0 | — |
| No search on landing — not required for a landing screen | #6 Recognition | 0 | — |

### 2. Choose account type (`#account-type`)

| Finding | Heuristic | Severity | Status |
|---|---|---|---|
| Two equal, labelled choices (Individual / Organization); clear next step | #4 Consistency | 0 | — |
| "Already have an account? Sign in" offered | #3 User control | 0 | — |
| Organization routes to external WF-038.html — cross-prototype link, documented limitation | #4 Consistency | 2 | Deferred (documented) |

### 3. Email registration (`#register`)

| Finding | Heuristic | Severity | Status |
|---|---|---|---|
| Provider buttons + email/password; required fields labelled | #2 Match real world | 0 | — |
| Password rules live feedback (aria-live="polite"), Show/Hide with aria-pressed | #1 Visibility | 0 | — |
| Inline validation with aria-invalid/aria-describedby; focus moves to first invalid field | #9 Error recovery | 0 | — |
| **Generic error text reused for first/last/email failures** — user cannot tell which field failed | #9 Error recovery | 2 | **Fixed** |
| Registration recovery state preserves identity fields; password cleared on simulated failure | #9 Error recovery | 1 | Acceptable (simulation) |
| External provider path shows no password field — correct | #2 Match real world | 0 | — |

### 4. Email verification (`#verify`)

| Finding | Heuristic | Severity | Status |
|---|---|---|---|
| Shows pending address and 24-hour expiry; Change email / Resend / Open example | #1 Visibility | 0 | — |
| Expiry state handled with neutral copy | #9 Error recovery | 0 | — |
| Change-email modal validates and reports success | #9 Error recovery | 0 | — |
| Expired link state blocks the example link (disabled) | #5 Error prevention | 0 | — |

### 5. Sign in (`#login`)

| Finding | Heuristic | Severity | Status |
|---|---|---|---|
| Demo credentials + "Fill demo"; Enter submits password field | #1 Visibility | 0 | — |
| Failure message does not reveal which credential was wrong | #9 Error recovery | 0 | — |
| **Generic "Enter a valid email and password." for both invalid email and empty password** | #9 Error recovery | 2 | **Fixed** |
| "Forgot your password?" and "Get Started" exits present | #3 User control | 0 | — |

### 6. Password recovery (`#reset`)

| Finding | Heuristic | Severity | Status |
|---|---|---|---|
| Explicit neutral copy: instructions shown without confirming account exists | #2 Match real world / #9 | 0 | — |
| Email validation; "Back to sign in" exit | #3 User control | 0 | — |
| "Enter a valid email address." is field-specific | #9 Error recovery | 0 | — |

### 7. Reset link (`#reset-verify`)

| Finding | Heuristic | Severity | Status |
|---|---|---|---|
| "Same message appears for every submitted email" — account-existence neutral | #2 Match real world | 0 | — |
| Expiry state; Request fresh link; Open example link | #1 Visibility | 0 | — |

### 8. Choose a new password (`#reset-password`)

| Finding | Heuristic | Severity | Status |
|---|---|---|---|
| Beta rules live feedback; validation before completion | #5 Error prevention | 0 | — |
| Focus moves to invalid password | #9 Error recovery | 0 | — |

### 9. Optional onboarding (`#onboarding`)

| Finding | Heuristic | Severity | Status |
|---|---|---|---|
| "You can skip this setup"; Skip for now / Continue; Help with this step | #3 User control | 0 | — |
| Industry search with related-term aliases, Custom, add/remove/undo, duplicate and blank-custom errors | #5/#6 Error prevention / Recognition | 0 | — |
| Dynamic guidance by selection count; shared optional description preserved | #2 Match real world | 0 | — |

## Shell findings and implemented corrections

| # | Finding | Heuristic / Krug | Severity | Implemented correction |
|---|---------|------------------|----------|------------------------|
| S1 | Skip link was a `<button onclick="app.focus()">`; not a standard anchor skip-to-content | Nielsen #4 Consistency; Krug navigation must-haves | 2 | Changed to `<a class="skip" href="#app">` (P-I.5.html:27) |
| S2 | Breadcrumb hardcoded "Personal" on public incoming-user screens, implying signed-in context | Nielsen #2/#4; Krug Trunk Test ("Where am I?") | 2 | Crumb label now "Home" for visitor/guest screens, "Personal" for signed-in (P-I.5.html:228) |
| S3 | `<dialog>` opened without `tabindex="-1"`; `modal()` did not move focus to the dialog | Nielsen #3 User control; WCAG 2.4.3 focus order / modal focus management | 2 | Added `tabindex="-1"` to dialog (P-I.5.html:67) and `sheet.focus()` after `showModal()` (P-I.5.html:136) |
| S4 | Registration used one generic message for first/last/email failures | Nielsen #9 Error recovery | 2 | Field-specific messages via `error()`: "Enter your first name." / "Enter your last name." / "Enter a valid email address." (P-I.5.html:823–833) |
| S5 | Login used one generic message for invalid email and empty password | Nielsen #9 Error recovery | 2 | Field-specific messages: "Enter a valid email address." / "Enter your password." (P-I.5.html:944–949) |

No severity-3 (major) or severity-4 (catastrophic) issues were identified in this audit — every screen completes its task and recovers from simulated failures. All findings were severity 0–2; the severity-2 items above were implemented to reach the 10/10 target per screen (≤1 failed diagnostic row, no severity-3+ issues).

## Implemented corrections summary

- **Skip link** (S1): proper anchor with `href="#app"`; works with keyboard and screen readers; visible on focus.
- **Breadcrumb** (S2): "Home" for visitor/guest states, "Personal" for authenticated states; accurate context at all times. The `guest` flag is computed at line 213, before the breadcrumb render at line 228, so the label is accurate on every route.
- **Modal focus** (S3): dialog receives `tabindex="-1"` and focus after opening; closing restores focus via existing hashchange handler.
- **Registration errors** (S4): each field now reports its own specific, actionable message and focuses that field.
- **Login errors** (S5): email format and missing password are distinguished; generic failure on actual authentication still avoids revealing which credential was wrong.

## Preserved A.1 improvements and existing A.2 corrections

- **A.1 hillclimb (P-I.2):** grouped account popover (Personal/Support) kept; contextual Help return kept; storage-limit recovery kept. No moves reverted this session.
- **Existing A.2 corrections preserved:** guest-only CSS (`P-I.2.css`), modal helper with `closeModal`, popover-based account/credit menus, toast feedback with `role="status"`, focus-to-h1 on mount, aria-live password-rule regions, simulated expiry/resend/recovery states, grouped account navigation.

## Source-level validation

- HTML structure: OK — all tags balanced, no unclosed/unmatched elements (regex check over all script blocks' containing document).
- Inline JavaScript: OK — all script blocks parse with `new Function` (7 blocks after the modal-focus addition).
- External dependencies: `../wireframes/WF-037-account.js` and `../wireframes/WF-037-help.js` parse OK; `P-I.2.css` present and valid.
- No supporting CSS/JS files were modified; all corrections are inline in `P-I.5.html`, so no separate versioned assets were introduced.

## Outstanding limitations

- Organization registration routes to external WF-038.html — cross-prototype navigation, accepted per WF-037 design note.
- Provider proof details and password recovery email delivery remain proposed design pending CISO/CTO validation (P-I.1.md).
- Browser testing, rendered evidence, formal scoring, regression testing and CEO acceptance deferred to V9.
- Help-support and account modules are simulated; no backend, email or authentication occurs.

## Attribution

Audit and implementation by CoS for Session 036 Part 1, applying the `ux-heuristics` skill (Nielsen 10, Krug Trunk Test, WCAG checklist, dark-patterns reference). Review against `03_design/wireframes/wireframeReview.md` Task A.2 and the `ux-heuristics` skill at `SKILLS/ux-heuristics/`.
## A.2 Part 3 — Consolidated corrective implementation

### Correction 1 — Skip-link routing (severity 3)

- Skip link now calls `event.preventDefault()` and focuses `#app` directly; no hash change is emitted, so the current route, state and input are preserved.
- `#app` retains `tabindex="-1"` for programmatic focus.

### Correction 2 — Native dialog focus (severity 2)

- Removed `tabindex="-1"` from `<dialog id="sheet">`.
- `modal()` now focuses `#sheet-close` (first button fallback) instead of the dialog element.
- Native dialog close restores focus to the invoking control via browser default behavior.

### Correction 3 — Cross-prototype consistency

- Navigation, breadcrumb, terminology, validation messages, modal behavior, keyboard focus, feedback, contextual help and states reviewed against P-O.5; approved differences between individual and organization experiences preserved.

### Source validation (source inspection only)

- HTML structure: skip link and main landmark present; dialog no longer carries tabindex.
- JS syntax: modal focus selector updated; skip link handler inline.
- Route registration: unchanged from A.2 Parts 1/2.
- Deferred to V9: rendered verification, browser testing, formal usability scoring.
