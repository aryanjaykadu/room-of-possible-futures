import {DefaultLeafInteractor} from "Leaf.lspkg/Interactors/interactor/DefaultLeafInteractor"
import {Scenario} from "Leaf.lspkg/Scenarios/scenario/Scenario"
import {expect} from "Leaf.lspkg/Utils/common/Expect"
import {findSceneObjectByName, sleep} from "Leaf.lspkg/Utils/common/Utils"
import {assertWelcome, choose, CONNECTION_COPY, interactable, waitForUI} from "./RoomOfPossibleFuturesLeafScenarios"

/**
 * Connection's spatial moment: releasing the warm light sends it up and away with sparks,
 * leaves the reflection in place, and keeps Back available.
 */
@component
export class ReleaseLightScenario extends Scenario {
  async run(): Promise<void> {
    await waitForUI()
    assertWelcome()
    await choose("Connection Button", CONNECTION_COPY)

    const light = findSceneObjectByName("Connection Light")
    if (!light) throw new Error('Scene object "Connection Light" not found')
    const restingY = light.getTransform().getLocalPosition().y

    const interactor = new DefaultLeafInteractor()
    await interactor.trigger(interactable("Release Light Button"))
    await sleep(800)

    expect(light.getTransform().getLocalPosition().y > restingY + 5).toBe(true)
    const spark = findSceneObjectByName("Light Spark 0")
    if (!spark) throw new Error('Scene object "Light Spark 0" not found')
    expect(spark.enabled).toBe(true)
    expect(findSceneObjectByName("Return Action")!.enabled).toBe(true)
  }
}
