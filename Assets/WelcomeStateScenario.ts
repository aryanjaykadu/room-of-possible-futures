import {Scenario} from "Leaf.lspkg/Scenarios/scenario/Scenario"
import {assertWelcome, waitForUI} from "./RoomOfPossibleFuturesLeafScenarios"

@component
export class WelcomeStateScenario extends Scenario {
  async run(): Promise<void> {
    await waitForUI()
    assertWelcome()
  }
}
