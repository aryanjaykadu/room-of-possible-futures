import {Scenario} from "Leaf.lspkg/Scenarios/scenario/Scenario"
import {assertWelcome, waitForUI} from "./RoomOfPossibleFuturesLeafScenarios"

/**
 * Each ordinary LEAF Preview run starts with a lens reset. This asserts that a
 * fresh start has no prior choice and that the optional privacy note is visible.
 */
@component
export class NoPersistenceScenario extends Scenario {
  async run(): Promise<void> {
    await waitForUI()
    assertWelcome()
  }
}
