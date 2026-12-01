# Room of Possible Futures

A short, optional Spectacles reflection. Choose Calm, Connection, or Curiosity to see a distinct reflection and an optional next step. “A possibility, never a prediction.”

## Project

Open `project.esproj` in Lens Studio 5.25 or later. The Lens uses a world-space UIKit panel with three choice buttons, a return button, and a visible privacy note. The choice flow is held in runtime UI state only; the code contains no storage API use. No network, login, analytics, microphone, or camera-processing flow is part of this experience.

## Verification

- Lens Studio TypeScript compile completed after the final script changes; the collected log had no Lens errors. One non-blocking CursorVisual batching warning was observed.
- Interactive Preview showed the panel and all three choice/return cycles. A six-action rapid sequence returned to the welcome state.
- Restarting Preview showed the welcome state. A source scan found no storage APIs.
- Six LEAF scenarios are authored and registered in the Preview runtime. The LEAF panel lists no scenarios, and its runner rejected the registered ID before scenario execution. Automated LEAF results are therefore **not run**.

See `devpost/verification-checklist.md` and `devpost/leaf-scenarios.md` for exact status and remaining checks. Device comfort and on-device behavior have not been verified.

## Local repository

This repository is intended for the Lens project and submission materials. `.gitignore` excludes editor caches, Support, local preferences, MCP configuration, and signing keys. Public GitHub repository: https://github.com/aryanjaykadu/room-of-possible-futures. The local `master` branch is pushed and tracks `origin/master`.

