import {Scenario} from "Leaf.lspkg/Scenarios/scenario/Scenario"
import {assertWelcome, CALM_COPY, choose, waitForUI} from "./RoomOfPossibleFuturesLeafScenarios"

@component
export class CalmReflectionScenario extends Scenario {
  async run(): Promise<void> {
    await waitForUI()
    assertWelcome()
    await choose("Calm Button", CALM_COPY)
  }
}
