# LEAF scenarios: Room of Possible Futures

## Authored scenarios

The project registers these six Preview scenarios:

| ID | Purpose | Asset |
|---|---|---|
| `room-of-possible-futures-welcome` | Check title, welcome copy, three choices, privacy note, and hidden Back | `Assets/WelcomeStateScenario.ts` |
| `room-of-possible-futures-calm` | Choose Calm and check matching reflection, hidden choices, visible Back | `Assets/CalmReflectionScenario.ts` |
| `room-of-possible-futures-connection` | Choose Connection and check matching reflection | `Assets/ConnectionReflectionScenario.ts` |
| `room-of-possible-futures-curiosity` | Choose Curiosity and check matching reflection | `Assets/CuriosityReflectionScenario.ts` |
| `room-of-possible-futures-reset` | Return from reflection to welcome | `Assets/ResetToWelcomeScenario.ts` |
| `room-of-possible-futures-no-persistence` | Restart and check initial welcome state | `Assets/NoPersistenceScenario.ts` |

Shared helpers/copy are in `Assets/RoomOfPossibleFuturesLeafScenarios.ts`; the index is `Assets/LeafIndex.ts`.

## Runner result

**Not run.** Runtime logs directly showed all six IDs registered by the Preview scenario manager. The LEAF tool's `list_leaf_scenarios` returned `scenarios: []` for target `preview`. A run attempt for `room-of-possible-futures-welcome` stopped before scenario execution with: `Scenario or Ensemble "room-of-possible-futures-welcome" is not registered in the available scenario list. Available: (none).` No scenario body executed, so no automated pass/fail result is claimed.

## Manual Preview coverage

Manual interaction checks observed the three choice/return cycles, privacy note, rapid six-action sequence, and restart-to-welcome. These are documented separately in `verification-checklist.md`; they are not LEAF execution results.
