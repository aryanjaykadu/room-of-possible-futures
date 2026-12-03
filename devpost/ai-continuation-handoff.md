# Continuation handoff

## Project

- Project root: this directory (`project.esproj`), Room of Possible Futures.
- Lens Studio: 5.25.0.26111423; Specs target.
- Experience: optional reflections through Calm, Connection, or Curiosity, with a visible way back to welcome.
- Experience framing: "A possibility, never a prediction."
- Privacy: choices are not stored; no login, analytics, network, microphone, or camera processing is used by the Lens flow.

## Current build (2026-12-03)

- `Assets/CalmMomentFlow.ts` is attached to the `Calm Moment Flow` ScriptComponent and builds the whole panel at runtime.
- The camera-relative UIKit panel sits 110 cm from the camera and 8 cm below eye line, at 34 x 31 cm. It holds an accent eyebrow title, a divider, the reflection text, three choice buttons, the Back button and a muted privacy note. See `design-brief.md` for the type scale, palette, motion and input-settle details.
- `Assets/PossibleFuturesLights.ts` (a plain class, created by `CalmMomentFlow` and updated each frame) builds the "three lights" layer under the camera at (0, 17, −150). The Release button calls `releaseLight()`. Object names `Connection Light`, `Light Spark 0..5`, `Calm Ring` and `Curiosity Mote 0..8` are used by the `release-light` scenario or are useful for inspection.
- Reflection actions live in a `Reflection Actions` row holding `Release Light Button` (Connection only) and `Return Action`. Both the row and `Return Action` itself are enabled and disabled on each state change, because LEAF checks `Return Action.enabled`.
- State changes rescan and synchronously lay out the flex column; otherwise a button enabled later is not positioned. Presses that start within 0.8 s of a state change are ignored.
- Object names `Reflection Text`, `Direction Choices`, `Calm Button`, `Connection Button`, `Curiosity Button`, `Return Action` and `Privacy Note` are used by the LEAF scenarios. Keep them stable.
- The last compile succeeded, and startup logs show no Lens errors; the only warnings come from packages (listed in `verification-checklist.md`).
- Interactive Preview verified welcome, all three choice/return cycles, the privacy note, a six-action sequence and restart to welcome.
- All 7 LEAF scenarios run and pass in Preview; see `leaf-scenarios.md`. The earlier empty scenario list did not recur in a fresh MCP session, and no code change was needed.
- Do not hand-edit `project.esproj` or use filesystem writes for Lens Studio scene or asset files; use Lens Studio MCP. Script `.ts` files can be edited directly and recompiled with `RecompileTypeScriptTool`.

## Remaining work

0. Submission steps for the author are in `hackathon-submission-checklist.md`: test on hardware, record the voiceover for the rendered video in `video/` (see `video/voiceover-script.md`), push, and submit. The Lens name and icon are set.
1. Check the experience on Spectacles hardware for legibility on the additive display, comfort, hover and press feedback, and whether the 0.8 s input settle feels natural. Optionally run LEAF with `onDevice: true`. Current evidence is from Lens Studio Preview only.
2. Confirm asset/package usage rights from authoritative package sources; provenance was not independently confirmed.
3. Optional: replace the Preview demo in `video/` with Spectacles footage. The author has confirmed eligibility for Learn AR with SPECS; re-check the FAQ before submitting. Repository: https://github.com/aryanjaykadu/room-of-possible-futures.

## Safety and handling constraints

Keep copy optional and non-prescriptive. Do not add health claims or personal data collection. Never read, request, create, or commit `spk_debug_key.pem`, tokens, `.mcp.json`, or `.codex/config.toml`. Never write to `Cache/` or commit `Support/`. Never mark a test as passed unless its execution was observed.
