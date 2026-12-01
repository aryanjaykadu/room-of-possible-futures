import {Button} from "UIKit.lspkg/Scripts/Components/Button/Button"
import {addContentToElement} from "UIKit.lspkg/Scripts/Components/Content/ElementContentFactory"
import {TextAlignment} from "UIKit.lspkg/Scripts/Components/Content/ElementContent"
import {FlexItem} from "UIKit.lspkg/Scripts/Components/Layout2D/Flex/FlexItem"
import {FlexLayout} from "UIKit.lspkg/Scripts/Components/Layout2D/Flex/FlexLayout"
import {FlexAlign, FlexDirection, FlexJustify} from "UIKit.lspkg/Scripts/Components/Layout2D/Flex/FlexTypes"
import {System3} from "UIKit.lspkg/Scripts/Themes/System-3.0/System3"
import {ThemeService} from "UIKit.lspkg/Scripts/Themes/ThemeService"
import {RoundedRectangle} from "UIKit.lspkg/Scripts/Visuals/RoundedRectangle/RoundedRectangle"
import {createChildSceneObjectWithParentLayer} from "UIKit.lspkg/Scripts/Utility/SceneUtilities"

const FOCAL_CM = 110
const PANEL_WIDTH_CM = 34
const PANEL_HEIGHT_CM = 34
const CONTENT_WIDTH_CM = 32
const WHITE = new vec4(1, 1, 1, 1)
type ChoiceName = "Calm" | "Connection" | "Curiosity"

const REFLECTIONS: Record<ChoiceName, string> = {
  Calm: "Let your shoulders soften.\nTake one easy breath at your own pace.\nThere is no rush to do anything else.",
  Connection: "Think of someone who makes life feel a little warmer.\nIf it feels right, send them a kind note.\nA small hello can be enough.",
  Curiosity: "Notice one small thing around you.\nA color, a sound, a shape.\nLet it be interesting for a moment."
}

function child(parent: SceneObject, name: string, zOffset = 0): SceneObject {
  const object = createChildSceneObjectWithParentLayer(name, parent)
  if (zOffset !== 0) {
    const p = object.getTransform().getLocalPosition()
    object.getTransform().setLocalPosition(new vec3(p.x, p.y, zOffset))
  }
  return object
}

function findCameraInTree(parent: SceneObject): SceneObject | null {
  if (parent.getComponent("Component.Camera") !== null) return parent
  const count = parent.getChildrenCount()
  for (let i = 0; i < count; i++) {
    const found = findCameraInTree(parent.getChild(i))
    if (found !== null) return found
  }
  return null
}

function findCameraObject(): SceneObject | null {
  const count = global.scene.getRootObjectsCount()
  for (let i = 0; i < count; i++) {
    const found = findCameraInTree(global.scene.getRootObject(i))
    if (found !== null) return found
  }
  return null
}


function addFlexItem(object: SceneObject, width: number, height: number): FlexItem {
  const item = object.createComponent(FlexItem.getTypeName()) as FlexItem
  item.overrideWidth = width
  item.overrideHeight = height
  item.flexGrow = 0
  item.flexShrink = 0
  return item
}

function addText(parent: SceneObject, name: string, copy: string, fontSize: number,
    width: number, height: number): Text {
  const object = child(parent, name, 0.12)
  addFlexItem(object, width, height)

  const text = object.createComponent("Component.Text") as Text
  text.text = copy
  text.size = fontSize
  text.weight = fontSize >= 46 ? 700 : 500
  text.depthTest = true
  text.layoutRect = Rect.create(-width / 2, width / 2, -height / 2, height / 2)
  text.horizontalAlignment = HorizontalAlignment.Center
  text.verticalAlignment = VerticalAlignment.Center
  text.horizontalOverflow = HorizontalOverflow.Wrap
  text.textFill.mode = TextFillMode.Solid
  text.textFill.color = WHITE
  return text
}

function addButton(parent: SceneObject, name: string, label: string, width: number,
    height: number, callback: () => void, style: string): SceneObject {
  const object = child(parent, `${name} Button`, 0.2)
  addFlexItem(object, width, height)

  const button = object.createComponent(Button.getTypeName()) as Button
  button.size = new vec3(width, height, 1)
  button.setVariant({theme: "System 3.0", shape: "Capsule", style})
  addContentToElement(object, {
    text: label,
    textAlignment: TextAlignment.Center,
    textSize: 42,
    sizeOverride: new vec2(width, height)
  })
  button.initialize()
  button.onTriggerUp.add(callback)
  return object
}

function makeLayout(parent: SceneObject, name: string, width: number, height: number,
    direction: FlexDirection, gap: number): FlexLayout {
  const object = child(parent, name, 0.1)
  const layout = object.createComponent(FlexLayout.getTypeName()) as FlexLayout
  layout.onInitialized.add(() => {
    layout.width = width
    layout.height = height
    layout.direction = direction
    if (direction === FlexDirection.Row) layout.columnGap = gap
    else layout.rowGap = gap
    layout.justifyContent = FlexJustify.Center
    layout.alignItems = FlexAlign.Center
  })
  return layout
}

@component
export class CalmMomentFlow extends BaseScriptComponent {
  private prompt!: Text
  private choices!: SceneObject
  private reset!: SceneObject

  onAwake(): void {
    ThemeService.getInstance().setTheme(System3)
    this.createEvent("OnStartEvent").bind(() => this.buildInterface())
  }

  private buildInterface(): void {
    const cameraObject = findCameraObject()
    const host = cameraObject ?? this.getSceneObject()
    if (cameraObject === null) {
      print("Room of Possible Futures: camera not found; using scene root placement.")
    }

    const panel = child(host, "Possible Futures Panel")
    panel.getTransform().setLocalPosition(new vec3(0, -8, -FOCAL_CM))
    panel.createComponent("Component.Canvas")

    const backdropObject = child(panel, "Backdrop Card", 0.05)
    const backdrop = backdropObject.createComponent(RoundedRectangle.getTypeName()) as RoundedRectangle
    backdrop.size = new vec2(PANEL_WIDTH_CM + 2, PANEL_HEIGHT_CM + 2)
    backdrop.cornerRadius = 1.5
    backdrop.backgroundColor = new vec4(0.16, 0.2, 0.25, 0.92)
    backdrop.opacity = 0.9
    backdrop.border = true
    backdrop.borderSize = 0.05
    backdrop.borderColor = new vec4(0.42, 0.6, 0.68, 1)
    backdrop.initialize()

    const contentRoot = child(panel, "Reflection Layout", 0.1)
    const column = contentRoot.createComponent(FlexLayout.getTypeName()) as FlexLayout
    column.onInitialized.add(() => {
      column.width = PANEL_WIDTH_CM
      column.height = PANEL_HEIGHT_CM
      column.direction = FlexDirection.Column
      column.rowGap = 0.5
      column.justifyContent = FlexJustify.Center
      column.alignItems = FlexAlign.Center
    })

    const titleObject = child(contentRoot, "Title Row", 0.1)
    addFlexItem(titleObject, CONTENT_WIDTH_CM, 3.5)
    const title = titleObject.createComponent("Component.Text") as Text
    title.text = "ROOM OF POSSIBLE FUTURES"
    title.size = 40
    title.weight = 700
    title.depthTest = true
    title.layoutRect = Rect.create(-CONTENT_WIDTH_CM / 2, CONTENT_WIDTH_CM / 2, -1.75, 1.75)
    title.horizontalAlignment = HorizontalAlignment.Center
    title.verticalAlignment = VerticalAlignment.Center
    title.horizontalOverflow = HorizontalOverflow.Wrap
    title.textFill.mode = TextFillMode.Solid
    title.textFill.color = WHITE

    this.prompt = addText(contentRoot, "Reflection Text", this.welcomeCopy(), 39, CONTENT_WIDTH_CM, 14)
    this.choices = child(contentRoot, "Direction Choices", 0.1)
    addFlexItem(this.choices, CONTENT_WIDTH_CM, 4.5)
    const choiceLayout = this.choices.createComponent(FlexLayout.getTypeName()) as FlexLayout
    choiceLayout.onInitialized.add(() => {
      choiceLayout.width = CONTENT_WIDTH_CM
      choiceLayout.height = 4.5
      choiceLayout.direction = FlexDirection.Row
      choiceLayout.columnGap = 1
      choiceLayout.justifyContent = FlexJustify.Center
      choiceLayout.alignItems = FlexAlign.Center
    })
    addButton(this.choices, "Calm", "Calm", 8.5, 4.5, () => this.showReflection("Calm"), "Prism")
    addButton(this.choices, "Connection", "Connection", 10, 4.5, () => this.showReflection("Connection"), "Prism")
    addButton(this.choices, "Curiosity", "Curiosity", 8.5, 4.5, () => this.showReflection("Curiosity"), "Prism")
    choiceLayout.refreshChildren()

    this.reset = child(contentRoot, "Return Action", 0.1)
    addFlexItem(this.reset, 16, 4.5)
    const resetButton = this.reset.createComponent(Button.getTypeName()) as Button
    resetButton.size = new vec3(16, 4.5, 1)
    resetButton.setVariant({theme: "System 3.0", shape: "Capsule", style: "Secondary"})
    addContentToElement(this.reset, {
      text: "Back / start over",
      textAlignment: TextAlignment.Center,
      textSize: 40,
      sizeOverride: new vec2(16, 4.5)
    })
    resetButton.initialize()
    resetButton.onTriggerUp.add(() => this.showWelcome())
    this.reset.enabled = false

    addText(contentRoot, "Privacy Note", "Optional. Nothing is scored or saved.", 32, CONTENT_WIDTH_CM, 3.5)
    column.refreshChildren()
  }

  private welcomeCopy(): string {
    return "Choose a direction for this moment.\n\nCalm, Connection, or Curiosity.\nA possibility, never a prediction."
  }

  private showReflection(name: ChoiceName): void {
    this.prompt.text = `${name.toUpperCase()}\n\n${REFLECTIONS[name]}`
    this.choices.enabled = false
    this.reset.enabled = true
  }

  private showWelcome(): void {
    this.prompt.text = this.welcomeCopy()
    this.choices.enabled = true
    this.reset.enabled = false
  }
}
