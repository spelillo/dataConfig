# Session 037 Part 3A — P-O.6 Design of Everyday Things (Finalized)

## Part 3A completion status
Complete. IR-O01 resolved at source level.

## Files modified
- 03_design/prototypes/P-O.6-workbench.js (new V6 module; wb040Terminate finalized)
- 03_design/prototypes/P-O.6.html (references V6 module)
- 03_design/prototypes/P-O.6.md
- 03_design/prototypes/037-part3a-checkpoint.md

## Validation performed
- node --check P-O.6-workbench.js → pass
- HTML script reference → P-O.6-workbench.js
- Termination hook defined; call sites in switch-run completion/cancellation
- Idempotency: repeated completion/cancellation guarded by terminatedRun/terminatedStatus
- Invalid status returns null without modifying state
- No partial dataset on cancellation
- Separate runs unaffected (terminatedRun keyed to runNumber)

## Outstanding V9 checks
- Browser/rendered verification deferred.

## Remaining independent review findings
- IR-O02..IR-O09 (Part 3B).

## Next task
- Part 3B.
