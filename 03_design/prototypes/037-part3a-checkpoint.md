# Session 037 Part 3A — P-O.6 Design of Everyday Things

## Work completed
- Created V6-specific Workbench module `P-O.6-workbench.js` (copied from `P-O.1-workbench.js`, preserved predecessor).
- Implemented `window.wb040Terminate(status)` for generation termination and state synchronization.
- Updated `P-O.6.html` to reference `P-O.6-workbench.js`.
- Resolved IR-O01 (provisional severity 3).

## Current references
- Prototype: `P-O.6.html`
- Module: `P-O.6-workbench.js`
- Predecessor (unchanged): `P-O.1-workbench.js`

## Files modified
- `03_design/prototypes/P-O.6-workbench.js` (new)
- `03_design/prototypes/P-O.6.html`
- `03_design/prototypes/P-O.6.md`

## Validation
- `node --check P-O.6-workbench.js` → pass
- HTML script reference updated to V6 module
- Termination hook defined and called from switch-run completion/cancellation

## Remaining IR findings
- IR-O02..IR-O09 (not attempted, strict scope)

## Recommended next task
- Part 3B: remaining independent review findings.

## Blockers
- None. Browser/runtime verification deferred to V9.
