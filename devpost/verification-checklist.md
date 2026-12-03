# Build and submission verification

## Observed checks (latest pass: 2026-12-03, after the premium polish)

- [x] Lens Studio 5.25.0.26111423 had the project open; target is Specs.
- [x] `CalmMomentFlow.ts` and the LEAF scenario files compiled after the final changes (`RecompileTypeScriptTool`: succeeded).
- [x] Collected Lens startup logs showed no Lens errors. Remaining warnings come from packages, not project code: UIKit `TextMeasurement.js` reports the deprecated `capitilizationOverride` API, and `SceneMaterialBatcher` reports that CursorVisual batching retries were exhausted, so the visual stays unbatched.
- [x] Preview showed the polished world-space panel 110 cm in front of the camera: accent eyebrow title, divider, welcome text, three choice buttons, and the privacy note. Back was hidden on welcome.
- [x] Calm displayed its matching reflection with a soft blue accent. The choices hid, and Back appeared in its own slot below the reflection. Back restored welcome with the teal accent.
- [x] Connection displayed its matching reflection with a warm rose accent; Back restored the welcome state.
- [x] Curiosity displayed its matching reflection with an amber accent; Back restored the welcome state.
- [x] The privacy note remained visible on welcome and on reflection states.
- [x] A six-action sequence (Curiosity, Back, Calm, Back, Connection, Back; 1 s apart) completed and ended at welcome. All button scales read back as 1 afterwards.
- [x] Preview restart from the Calm reflection state displayed welcome.
- [x] Reflection text read back at full opacity and scale 1 after each transition. Mid-transition frames were not captured, because tool latency exceeds the 0.38 s fade.
- [x] Hover events fire on the buttons in Preview; temporary debug logging during development showed `hoverEnter` and `hoverExit`. The hover scale itself was not captured mid-hover.
- [x] Source search found no storage, network, microphone, camera or location API use in `Assets/*.ts`.
- [x] All six LEAF scenarios executed and passed in Preview, before and after the polish. See `leaf-scenarios.md`.
- [ ] Spectacles hardware legibility, comfort, hand interaction, and whether the input-settle window feels natural.
- [x] Public GitHub repository created and pushed: https://github.com/aryanjaykadu/room-of-possible-futures
- [ ] Usable public demo video: **not recorded**. A prior capture test was of the wrong window and is not suitable.
- [ ] Devpost submission: **not submitted**. The official Round 2 FAQ says old projects cannot be entered; this is a continuation of a pre-existing project.

## Bugs found and fixed in this pass

1. **Back overlapped the reflection text.** The flex column skipped Back during discovery because it was disabled at build time, so Back sat at the panel centre, on top of the text. The fix rescans the column and lays it out synchronously on every state change. Verified by screenshot.
2. **Accidental selection after Back.** Choice buttons appear where Back was just pinched. In Preview, the simulated hand produced stray presses on the newly shown button about 70–90 ms and about 0.6 s after the state change, which selected Connection right after Back. The fix counts a press only if it starts at least 0.8 s after a state change. The Calm → Back sequence that reproduced the bug now ends on welcome.

## Uncertainties

Lens Studio Preview interaction is observed; real device interaction is not. On the additive Specs display, the dark card renders mostly transparent, so text contrast against bright rooms needs a hardware check. Package/HDR provenance is not independently confirmed.

## Release status

The Lens project and portfolio documentation are prepared, and the public repository is live. This pre-existing project is not eligible for the current round under its published FAQ. LEAF Preview checks pass; hardware behaviour is unverified, package/HDR provenance is uncertain, and no usable video was recorded.
