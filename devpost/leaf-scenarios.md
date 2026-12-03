# LEAF scenarios: Room of Possible Futures

## Authored scenarios

The project registers these seven Preview scenarios:

| ID | Purpose | Asset |
|---|---|---|
| `room-of-possible-futures-welcome` | Check title, welcome copy, three choices, privacy note, and hidden Back | `Assets/WelcomeStateScenario.ts` |
| `room-of-possible-futures-calm` | Choose Calm and check matching reflection, hidden choices, visible Back | `Assets/CalmReflectionScenario.ts` |
| `room-of-possible-futures-connection` | Choose Connection and check matching reflection | `Assets/ConnectionReflectionScenario.ts` |
| `room-of-possible-futures-curiosity` | Choose Curiosity and check matching reflection | `Assets/CuriosityReflectionScenario.ts` |
| `room-of-possible-futures-reset` | Return from reflection to welcome | `Assets/ResetToWelcomeScenario.ts` |
| `room-of-possible-futures-no-persistence` | Restart and check initial welcome state | `Assets/NoPersistenceScenario.ts` |
| `room-of-possible-futures-release-light` | Choose Connection, release the light, and check that it rose more than 5 cm, a spark is visible, and Back stays available | `Assets/ReleaseLightScenario.ts` |

Shared helpers/copy are in `Assets/RoomOfPossibleFuturesLeafScenarios.ts`; the index is `Assets/LeafIndex.ts`. After each simulated press the helpers wait 1000 ms, longer than the Lens's 0.8 s input-settle window (see `design-brief.md`), so the next press in a scenario counts.

## Discovery issue (resolved without code changes)

An earlier session saw `list_leaf_scenarios` return `scenarios: []` for target `preview`, and the runner rejected `room-of-possible-futures-welcome` as unavailable, although runtime logs showed all six registrations. On 2026-12-03, in a fresh Lens Studio MCP session, `leaf_status` reported the plugin installed, panel open and LEAF package present, and `list_leaf_scenarios` (preview) returned all six IDs. No change to the index, scenarios or `LEAF Plugin Bridge` scene object was needed: all three were already committed. The exact cause of the earlier empty list was not isolated. The likely cause is a stale panel-to-preview bridge connection in that earlier session. The LEAF plugin log now reports `Loaded 6 scenario(s) from preview.` If the list is empty again, open the LEAF panel and refresh the preview before running.

## Runner results (observed 2026-12-03, Lens Studio 5.25.0.26111423, target `preview`)

Each run returned `status: succeeded`, and the LEAF plugin log showed `Scenario <id> completed successfully.` in Preview 1.

| ID | Run 1: before polish | Run 2: after polish and input-settle change | Run 3: after the "three lights" layer |
|---|---|---|---|
| `room-of-possible-futures-welcome` | Pass | Pass | Pass |
| `room-of-possible-futures-calm` | Pass | Pass | Pass |
| `room-of-possible-futures-connection` | Pass | Pass | Pass |
| `room-of-possible-futures-curiosity` | Pass | Pass | Pass |
| `room-of-possible-futures-reset` | Pass | Pass | Pass |
| `room-of-possible-futures-no-persistence` | Pass | Pass | Pass |
| `room-of-possible-futures-release-light` | not yet authored | not yet authored | Pass |

No scenario failed. The scenarios were not run on device (`onDevice: true`), because no Spectacles were paired.

## Manual Preview coverage

Manual interaction checks are documented separately in `verification-checklist.md`; they are not LEAF execution results.
