import {Scenario} from "Leaf.lspkg/Scenarios/scenario/Scenario"
import {assertWelcome, choose, CURIOSITY_COPY, waitForUI} from "./RoomOfPossibleFuturesLeafScenarios"

@component
export class CuriosityReflectionScenario extends Scenario {
  async run(): Promise<void> {
    await waitForUI()
    assertWelcome()
    await choose("Curiosity Button", CURIOSITY_COPY)
  }
}
