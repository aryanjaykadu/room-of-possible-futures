import {Scenario} from "Leaf.lspkg/Scenarios/scenario/Scenario"
import {assertWelcome, choose, CONNECTION_COPY, waitForUI} from "./RoomOfPossibleFuturesLeafScenarios"

@component
export class ConnectionReflectionScenario extends Scenario {
  async run(): Promise<void> {
    await waitForUI()
    assertWelcome()
    await choose("Connection Button", CONNECTION_COPY)
  }
}
