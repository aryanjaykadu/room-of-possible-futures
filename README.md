# Room of Possible Futures

A short, optional Spectacles Lens. Three soft lights float in your room, one each for Calm, Connection and Curiosity. Choose one and it comes forward into a small spatial moment, beside a short reflection. "A possibility, never a prediction."

![Welcome: three lights above the reflection card](devpost/screenshots/01-welcome-three-lights.png)

## Experience

- **Calm:** a blue light swells and settles slowly, with a ring that widens into the room.
- **Connection:** a warm light you can *release*; it drifts up and away with sparks, then a new one appears. Nothing is sent.
- **Curiosity:** the light opens into motes that wander around you; one at a time brightens.
- **Back / start over** returns the lights to their places. The privacy note is always visible.

## Project

Open `project.esproj` in Lens Studio 5.25 or later (Specs target).

- `Assets/CalmMomentFlow.ts` builds the UIKit reflection card, 110 cm from the viewer, and drives the state.
- `Assets/PossibleFuturesLights.ts` builds the "three lights" spatial layer from radial-gradient discs. It needs no texture, mesh or audio assets.
- `Assets/*Scenario*.ts` and `Assets/LeafIndex.ts` hold the 7 LEAF scenarios.

Choices are held in runtime state only. The code uses no storage, network, login, analytics, microphone, camera or location APIs.

## Verification (Lens Studio Preview, 2026-12-03)

- Compiles; startup logs show no Lens errors (only package warnings).
- 7/7 LEAF scenarios pass in Preview; see `devpost/leaf-scenarios.md`.
- Manual walkthrough of every state, the Release interaction, a six-action sequence and restart; see `devpost/verification-checklist.md`.
- Not yet verified on Spectacles hardware.

## Submission materials

`devpost/`: submission copy, demo script, submission checklist, design brief, screenshots.

## Repository

Public: https://github.com/aryanjaykadu/room-of-possible-futures. `.gitignore` excludes editor caches, Support, local preferences, MCP configuration and signing keys.
