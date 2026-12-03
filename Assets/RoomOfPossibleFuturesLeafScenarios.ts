import {DefaultLeafInteractor} from "Leaf.lspkg/Interactors/interactor/DefaultLeafInteractor"
import {Interactable} from "InteractionKit.lspkg/Components/Interaction/Interactable/Interactable"
import {findInteractableByName} from "Leaf.lspkg/Interactors/InteractableUtils"
import {expect} from "Leaf.lspkg/Utils/common/Expect"
import {findSceneObjectByName, sleep} from "Leaf.lspkg/Utils/common/Utils"

const WELCOME_COPY =
  "Choose a direction for this moment.\n\nCalm, Connection, or Curiosity.\nA possibility, never a prediction."
export const CALM_COPY =
  "CALM\n\nLet your shoulders soften.\nTake one easy breath at your own pace.\nThere is no rush to do anything else."
export const CONNECTION_COPY =
  "CONNECTION\n\nThink of someone who makes life feel a little warmer.\nIf it feels right, send them a kind note.\nA small hello can be enough."
export const CURIOSITY_COPY =
  "CURIOSITY\n\nNotice one small thing around you.\nA color, a sound, a shape.\nLet it be interesting for a moment."

function sceneObject(name: string): SceneObject {
  const object = findSceneObjectByName(name)
  if (!object) throw new Error(`Scene object "${name}" not found`)
  return object
}

function promptText(): string {
  const component = sceneObject("Reflection Text").getComponent("Component.Text") as Text
  if (!component) throw new Error("Reflection Text has no Text component")
  return component.text
}

export async function waitForUI(): Promise<void> {
  await sleep(1500)
}

export function assertWelcome(): void {
  expect(promptText()).toBe(WELCOME_COPY)
  expect(sceneObject("Direction Choices").enabled).toBe(true)
  expect(sceneObject("Return Action").enabled).toBe(false)
  expect(sceneObject("Privacy Note").enabled).toBe(true)
}

export function interactable(name: string): Interactable {
  const target = findInteractableByName(name)
  if (!target) throw new Error(`Interactable "${name}" not found`)
  return target
}

export async function choose(name: string, expectedCopy: string): Promise<void> {
  const interactor = new DefaultLeafInteractor()
  await interactor.trigger(interactable(name))
  // Longer than CalmMomentFlow's INPUT_SETTLE_S, so the next press in a scenario counts.
  await sleep(1000)
  expect(promptText()).toBe(expectedCopy)
  expect(sceneObject("Direction Choices").enabled).toBe(false)
  expect(sceneObject("Return Action").enabled).toBe(true)
  expect(sceneObject("Privacy Note").enabled).toBe(true)
}
