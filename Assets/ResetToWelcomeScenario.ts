import {DefaultLeafInteractor} from "Leaf.lspkg/Interactors/interactor/DefaultLeafInteractor"
import {Scenario} from "Leaf.lspkg/Scenarios/scenario/Scenario"
import {assertWelcome, choose, CURIOSITY_COPY, interactable, waitForUI} from "./RoomOfPossibleFuturesLeafScenarios"
import {sleep} from "Leaf.lspkg/Utils/common/Utils"

@component
export class ResetToWelcomeScenario extends Scenario {
  async run(): Promise<void> {
    await waitForUI()
    assertWelcome()
    await choose("Curiosity Button", CURIOSITY_COPY)
    const interactor = new DefaultLeafInteractor()
    await interactor.trigger(interactable("Return Action"))
    await sleep(1000)
    assertWelcome()
  }
}
