# Build and submission verification

## Observed checks

- [x] Lens Studio 5.25.0.26111423 had the project open; target is Specs.
- [x] `CalmMomentFlow.ts` compiled after the final changes.
- [x] Collected Lens log showed no Lens errors. One non-blocking warning reported CursorVisual batching retries exhausted; visual stayed unbatched.
- [x] Preview showed the world-space panel, title, welcome text, all three buttons, and privacy note; Back was hidden on welcome.
- [x] Calm displayed its matching reflection; choices hid and Back appeared; Back restored the welcome state.
- [x] Connection displayed its matching reflection; Back restored the welcome state.
- [x] Curiosity displayed its matching reflection; Back restored the welcome state.
- [x] Privacy note remained visible on welcome and reflection states.
- [x] A rapid six-action choice/return sequence completed and ended at welcome.
- [x] Preview restart displayed welcome.
- [x] Source search found no storage API use in `CalmMomentFlow.ts`.
- [x] Six LEAF scenarios were authored and runtime registration logs showed all six IDs.
- [ ] LEAF scenarios executed: **not run**. The LEAF panel returned an empty list although runtime logs showed registrations; its runner rejected the welcome ID as unavailable before execution. See `leaf-scenarios.md`.
- [ ] Spectacles hardware legibility, comfort, and hand interaction.
- [ ] Public demo video, hosted repository, and Devpost submission.

## Current blocker and uncertainties

The LEAF discovery/runner path does not surface scenario IDs registered in Preview runtime. No LEAF scenario body was executed, so there are no automated pass results. Lens Studio Preview interaction is observed; real device interaction is not. Package/HDR provenance is not independently confirmed.

## Release status

Local project and Devpost documentation are prepared. This is not ready to submit until LEAF runner discovery is resolved or accurately disclosed in the entry, hardware checks are considered, and the public video/repository URLs and Devpost entry are completed.
