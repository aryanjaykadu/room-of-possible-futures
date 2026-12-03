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
- [x] All six original LEAF scenarios passed in Preview before and after the polish. After the "three lights" layer was added, all seven (including the new `release-light`) passed. See `leaf-scenarios.md`.
- [x] Three lights layer (`PossibleFuturesLights.ts`):
  - On welcome, three soft lights (blue, rose, amber) float above the card.
  - Calm moves its light to centre. Its scale was sampled at 9.25, then 9.65, about 4 s apart, while the ring grew from 10.2 to 22.3 cm.
  - Connection moves its light to centre. *Release a little light* sent it from y 0 to y 24.8 and z 4 to −37 within about 0.6 s, with sparks enabled, and a new light reappeared afterwards.
  - Curiosity opens into nine wandering motes, positioned above the card.
  - Back returns all three lights. Screenshots are in `devpost/screenshots/`.
- [ ] Lens icon: Lens Studio's icon generator returned a connection error, probably because no one is signed in. Not set.
- [ ] Spectacles hardware legibility, comfort, hand interaction, and whether the input-settle window feels natural.
- [x] Public GitHub repository created and pushed: https://github.com/aryanjaykadu/room-of-possible-futures
- [x] Demo video: real-time recording of the Lens Studio Preview panel, edited to 74 s at 1080p with burned-in captions (`video/`). Captions were spot-checked against the footage at 15, 39.5, 55 and 71 s and match the states shown. Silent; not yet uploaded.
- [ ] Devpost submission: **not submitted yet**. The author has confirmed eligibility; see `hackathon-submission-checklist.md` for the remaining steps.

## Bugs found and fixed in this pass

1. **Back overlapped the reflection text.** The flex column skipped Back during discovery because it was disabled at build time, so Back sat at the panel centre, on top of the text. The fix rescans the column and lays it out synchronously on every state change. Verified by screenshot.
2. **Accidental selection after Back.** Choice buttons appear where Back was just pinched. In Preview, the simulated hand produced stray presses on the newly shown button about 70–90 ms and about 0.6 s after the state change, which selected Connection right after Back. The fix counts a press only if it starts at least 0.8 s after a state change. The Calm → Back sequence that reproduced the bug now ends on welcome.

## Uncertainties

Lens Studio Preview interaction is observed; real device interaction is not. On the additive Specs display, the dark card renders mostly transparent, so text contrast against bright rooms needs a hardware check. Package/HDR provenance is not independently confirmed.

## Release status

The Lens and the submission materials are prepared, and the public repository is live (new commits still need pushing). 7/7 LEAF Preview checks pass; hardware behaviour is unverified, package/HDR provenance is uncertain, and the demo video is rendered but still needs the author's voiceover and upload.
