# Continuation handoff

## Project

- Project root: this directory (`project.esproj`), Room of Possible Futures.
- Lens Studio: 5.25.0.26111423; Specs target.
- Experience: optional reflections through Calm, Connection, or Curiosity, with a visible way back to welcome.
- Experience framing: “A possibility, never a prediction.”
- Privacy: choices are not stored; no login, analytics, network, microphone, or camera processing is used by the Lens flow.

## Current build

- `Assets/CalmMomentFlow.ts` is attached to the `Calm Moment Flow` ScriptComponent.
- Camera-relative UIKit panel is positioned 110 cm from the camera; it has a muted backing card, three choice buttons, reflection content, return button, and visible privacy note.
- The title is created directly. Layout and button dimensions were adjusted after Preview inspection.
- Final compile completed. Collected Lens log had no Lens errors and one non-blocking CursorVisual batching warning.
- Interactive Preview verified all three choice/return cycles, the privacy note, and a six-action rapid sequence. Restart returned to welcome.
- Six LEAF scenario classes and an index are authored. Runtime logs showed all six registrations. The LEAF panel/runner does not expose them: list is empty and the runner rejected the welcome ID before execution. LEAF scenarios are **not run**.
- Project save was observed as successful after scene wiring. Do not hand-edit `project.esproj` or use filesystem writes for Lens Studio scene/assets; use Lens Studio MCP.

## Remaining work

1. Resolve why the LEAF panel cannot see Preview-registered scenarios, then run each scenario and update its exact result. Do not mark any automated test as passed unless its execution is observed.
2. If available, check the experience on Spectacles hardware for legibility and comfort; current evidence is from Lens Studio Preview only.
3. Confirm asset/package usage rights from authoritative package sources; provenance was not independently confirmed.
4. Record a public Preview video under three minutes, add the YouTube URL and existing repository URL to Devpost, and submit before the deadline. Repository: https://github.com/aryanjaykadu/room-of-possible-futures.

## Safety and handling constraints

Keep copy optional and non-prescriptive. Do not add health claims or personal data collection. Never read, request, create, or commit `spk_debug_key.pem`, tokens, `.mcp.json`, or `.codex/config.toml`. Never write to `Cache/` or commit `Support/`.

