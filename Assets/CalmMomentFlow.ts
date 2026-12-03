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
import {FUTURE_COLORS, PossibleFuturesLights} from "./PossibleFuturesLights"

// Layout (centimeters). The panel sits 110 cm in front of the camera, slightly below eye level.
const FOCAL_CM = 110
const PANEL_DROP_CM = -8
const PANEL_WIDTH_CM = 34
const PANEL_HEIGHT_CM = 31
const CONTENT_WIDTH_CM = 30
const BUTTON_HEIGHT_CM = 5

// Palette: calm, high-contrast light text on a deep, slightly translucent card.
const TEXT_PRIMARY = new vec4(0.97, 0.97, 0.98, 1)
const TEXT_MUTED = new vec4(0.82, 0.86, 0.89, 1)
const CARD_COLOR = new vec4(0.08, 0.11, 0.15, 0.94)
const WELCOME_ACCENT = new vec4(0.56, 0.8, 0.84, 1)

type ChoiceName = "Calm" | "Connection" | "Curiosity"

const ACCENTS: Record<ChoiceName, vec4> = FUTURE_COLORS

const REFLECTIONS: Record<ChoiceName, string> = {
  Calm: "Let your shoulders soften.\nTake one easy breath at your own pace.\nThere is no rush to do anything else.",
  Connection: "Think of someone who makes life feel a little warmer.\nIf it feels right, send them a kind note.\nA small hello can be enough.",
  Curiosity: "Notice one small thing around you.\nA color, a sound, a shape.\nLet it be interesting for a moment."
}

const WELCOME_COPY =
  "Choose a direction for this moment.\n\nCalm, Connection, or Curiosity.\nA possibility, never a prediction."

// Motion timings (seconds). Short and soft so state changes read clearly without drawing attention.
const ENTRANCE_S = 0.6
const STATE_FADE_S = 0.38
const ACCENT_FADE_S = 0.45
const HOVER_S = 0.14
const HOVER_SCALE = 1.045
const PRESS_SCALE = 0.97
// A press must begin at least this long after a state change to count. After Back, a choice button
// appears where the hand just pinched; without this, a lingering hand can select it by accident.
const INPUT_SETTLE_S = 0.8

function easeOutCubic(t: number): number {
  const u = 1 - t
  return 1 - u * u * u
}

function mixColor(a: vec4, b: vec4, t: number): vec4 {
  return new vec4(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t, a.z + (b.z - a.z) * t, a.w + (b.w - a.w) * t)
}

function withAlpha(color: vec4, alpha: number): vec4 {
  return new vec4(color.x, color.y, color.z, alpha)
}

/** A single running animation; `apply` receives eased progress in [0, 1]. */
interface Tween {
  key: string
  elapsed: number
  duration: number
  apply: (t: number) => void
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

function addText(parent: SceneObject, name: string, copy: string, fontSize: number, weight: number,
    color: vec4, width: number, height: number): Text {
  const object = child(parent, name, 0.12)
  addFlexItem(object, width, height)

  const text = object.createComponent("Component.Text") as Text
  text.text = copy
  text.size = fontSize
  text.weight = weight
  text.depthTest = true
  text.layoutRect = Rect.create(-width / 2, width / 2, -height / 2, height / 2)
  text.horizontalAlignment = HorizontalAlignment.Center
  text.verticalAlignment = VerticalAlignment.Center
  text.horizontalOverflow = HorizontalOverflow.Wrap
  text.textFill.mode = TextFillMode.Solid
  text.textFill.color = color
  return text
}

function addRowLayout(object: SceneObject, width: number, height: number, gap: number): FlexLayout {
  const layout = object.createComponent(FlexLayout.getTypeName()) as FlexLayout
  layout.onInitialized.add(() => {
    layout.width = width
    layout.height = height
    layout.direction = FlexDirection.Row
    layout.columnGap = gap
    layout.justifyContent = FlexJustify.Center
    layout.alignItems = FlexAlign.Center
  })
  return layout
}

@component
export class CalmMomentFlow extends BaseScriptComponent {
  private prompt!: Text
  private promptObject!: SceneObject
  private eyebrow!: Text
  private divider!: RoundedRectangle
  private backdrop!: RoundedRectangle
  private panel!: SceneObject
  private choices!: SceneObject
  private reset!: SceneObject
  private actions!: SceneObject
  private actionsLayout!: FlexLayout
  private release!: SceneObject
  private lights!: PossibleFuturesLights
  private column!: FlexLayout
  private accent: vec4 = WELCOME_ACCENT
  private tweens: Tween[] = []
  private stateChangedAt = -1

  onAwake(): void {
    ThemeService.getInstance().setTheme(System3)
    this.createEvent("OnStartEvent").bind(() => this.buildInterface())
    this.createEvent("UpdateEvent").bind(() => {
      const dt = getDeltaTime()
      this.stepTweens(dt)
      this.lights?.update(dt)
    })
  }

  // ---------- Construction ----------

  private buildInterface(): void {
    const cameraObject = findCameraObject()
    const host = cameraObject ?? this.getSceneObject()
    if (cameraObject === null) {
      print("Room of Possible Futures: camera not found; using scene root placement.")
    }

    this.panel = child(host, "Possible Futures Panel")
    this.panel.getTransform().setLocalPosition(new vec3(0, PANEL_DROP_CM, -FOCAL_CM))
    this.panel.createComponent("Component.Canvas")

    const backdropObject = child(this.panel, "Backdrop Card", 0.05)
    this.backdrop = backdropObject.createComponent(RoundedRectangle.getTypeName()) as RoundedRectangle
    this.backdrop.size = new vec2(PANEL_WIDTH_CM, PANEL_HEIGHT_CM)
    this.backdrop.cornerRadius = 2.2
    this.backdrop.backgroundColor = CARD_COLOR
    this.backdrop.border = true
    this.backdrop.borderSize = 0.09
    this.backdrop.borderColor = withAlpha(WELCOME_ACCENT, 0.7)
    this.backdrop.initialize()

    const contentRoot = child(this.panel, "Reflection Layout", 0.1)
    const column = contentRoot.createComponent(FlexLayout.getTypeName()) as FlexLayout
    this.column = column
    column.onInitialized.add(() => {
      column.width = CONTENT_WIDTH_CM
      column.height = PANEL_HEIGHT_CM - 3
      column.direction = FlexDirection.Column
      column.rowGap = 0.9
      column.justifyContent = FlexJustify.Center
      column.alignItems = FlexAlign.Center
    })

    // Eyebrow title: small, tracked-feeling caps in the accent colour; the prompt carries the weight.
    this.eyebrow = addText(contentRoot, "Title Row", "ROOM OF POSSIBLE FUTURES", 36, 700, WELCOME_ACCENT,
      CONTENT_WIDTH_CM, 2.8)

    const dividerObject = child(contentRoot, "Title Divider", 0.1)
    addFlexItem(dividerObject, 6, 0.16)
    this.divider = dividerObject.createComponent(RoundedRectangle.getTypeName()) as RoundedRectangle
    this.divider.size = new vec2(6, 0.16)
    this.divider.cornerRadius = 0.08
    this.divider.backgroundColor = withAlpha(WELCOME_ACCENT, 0.85)
    this.divider.initialize()

    this.prompt = addText(contentRoot, "Reflection Text", WELCOME_COPY, 46, 500, TEXT_PRIMARY,
      CONTENT_WIDTH_CM, 12.5)
    this.promptObject = this.prompt.getSceneObject()

    this.choices = child(contentRoot, "Direction Choices", 0.1)
    addFlexItem(this.choices, CONTENT_WIDTH_CM, BUTTON_HEIGHT_CM + 0.6)
    const choiceLayout = addRowLayout(this.choices, CONTENT_WIDTH_CM, BUTTON_HEIGHT_CM + 0.6, 1.0)
    this.addButton(this.choices, "Calm Button", "Calm", 8.4, "Prism", () => this.showReflection("Calm"))
    this.addButton(this.choices, "Connection Button", "Connection", 10.6, "Prism",
      () => this.showReflection("Connection"))
    this.addButton(this.choices, "Curiosity Button", "Curiosity", 8.4, "Prism",
      () => this.showReflection("Curiosity"))
    choiceLayout.refreshChildren()

    // Reflection actions share one row: Back always, plus "Release a little light" on Connection.
    this.actions = child(contentRoot, "Reflection Actions", 0.1)
    addFlexItem(this.actions, CONTENT_WIDTH_CM, BUTTON_HEIGHT_CM + 0.6)
    this.actionsLayout = addRowLayout(this.actions, CONTENT_WIDTH_CM, BUTTON_HEIGHT_CM + 0.6, 1.0)
    this.release = this.addButton(this.actions, "Release Light Button", "Release a little light", 14.5, "Prism",
      () => this.lights.releaseLight())
    this.reset = this.addButton(this.actions, "Return Action", "Back / start over", 13, "Secondary",
      () => this.showWelcome())
    this.actionsLayout.refreshChildren()
    this.actions.enabled = false
    this.reset.enabled = false
    this.release.enabled = false

    addText(contentRoot, "Privacy Note", "Optional. Nothing is scored or saved.", 32, 500, TEXT_MUTED,
      CONTENT_WIDTH_CM, 2.8)
    column.refreshChildren()

    this.lights = new PossibleFuturesLights(host)
    this.playEntrance()
  }

  private addButton(parent: SceneObject, objectName: string, label: string, width: number, style: string,
      callback: () => void): SceneObject {
    const object = child(parent, objectName, 0.2)
    addFlexItem(object, width, BUTTON_HEIGHT_CM)

    const button = object.createComponent(Button.getTypeName()) as Button
    button.size = new vec3(width, BUTTON_HEIGHT_CM, 1)
    button.setVariant({theme: "System 3.0", shape: "Capsule", style})
    addContentToElement(object, {
      text: label,
      textAlignment: TextAlignment.Center,
      textSize: 44,
      sizeOverride: new vec2(width, BUTTON_HEIGHT_CM)
    })
    button.initialize()

    // Gentle physical feedback on top of the theme's own hover/press styling.
    const transform = object.getTransform()
    const key = `scale:${objectName}`
    const scaleTo = (target: number) => {
      const from = transform.getLocalScale().x
      this.startTween(key, HOVER_S, (t) => {
        const s = from + (target - from) * t
        transform.setLocalScale(new vec3(s, s, 1))
      })
    }
    let pressCounts = false
    button.onHoverEnter.add(() => scaleTo(HOVER_SCALE))
    button.onHoverExit.add(() => scaleTo(1))
    button.onTriggerDown.add(() => {
      pressCounts = getTime() - this.stateChangedAt >= INPUT_SETTLE_S
      scaleTo(PRESS_SCALE)
    })
    button.onTriggerUp.add(() => {
      // Reset immediately: the button may be hidden by the callback before a tween could finish.
      this.cancelTween(key)
      transform.setLocalScale(vec3.one())
      if (!pressCounts) return
      pressCounts = false
      callback()
    })
    button.onTriggerCanceled.add(() => scaleTo(1))
    button.onTriggerEndOutside.add(() => scaleTo(1))
    return object
  }

  // ---------- State ----------

  private showReflection(name: ChoiceName): void {
    // State switches immediately (keeps interaction responsive and testable); the visuals ease in.
    this.prompt.text = `${name.toUpperCase()}\n\n${REFLECTIONS[name]}`
    this.choices.enabled = false
    this.actions.enabled = true
    this.reset.enabled = true
    this.release.enabled = name === "Connection"
    this.relayout()
    this.playStateChange(ACCENTS[name])
    this.lights.showFuture(name)
  }

  private showWelcome(): void {
    this.prompt.text = WELCOME_COPY
    this.choices.enabled = true
    this.actions.enabled = false
    this.reset.enabled = false
    this.release.enabled = false
    this.relayout()
    this.playStateChange(WELCOME_ACCENT)
    this.lights.showWelcome()
  }

  /** The column only lays out enabled children, so rescan and lay out in the same frame. */
  private relayout(): void {
    this.stateChangedAt = getTime()
    this.actionsLayout.refreshChildren()
    this.actionsLayout.forceLayout()
    this.column.refreshChildren()
    this.column.forceLayout()
  }

  // ---------- Motion ----------

  private playEntrance(): void {
    const transform = this.panel.getTransform()
    const rest = transform.getLocalPosition()
    transform.setLocalScale(new vec3(0.96, 0.96, 1))
    this.setPromptAlpha(0)
    this.startTween("entrance", ENTRANCE_S, (t) => {
      const s = 0.96 + 0.04 * t
      transform.setLocalScale(new vec3(s, s, 1))
      transform.setLocalPosition(new vec3(rest.x, rest.y - 0.8 * (1 - t), rest.z))
      this.setPromptAlpha(t)
    })
  }

  private playStateChange(targetAccent: vec4): void {
    const promptTransform = this.promptObject.getTransform()
    this.setPromptAlpha(0)
    this.startTween("prompt", STATE_FADE_S, (t) => {
      this.setPromptAlpha(t)
      const s = 0.97 + 0.03 * t
      promptTransform.setLocalScale(new vec3(s, s, 1))
    })

    const fromAccent = this.accent
    this.accent = targetAccent
    this.startTween("accent", ACCENT_FADE_S, (t) => {
      const c = mixColor(fromAccent, targetAccent, t)
      this.eyebrow.textFill.color = c
      this.divider.backgroundColor = withAlpha(c, 0.85)
      this.backdrop.borderColor = withAlpha(c, 0.7)
    })
  }

  private setPromptAlpha(alpha: number): void {
    this.prompt.textFill.color = withAlpha(TEXT_PRIMARY, alpha)
  }

  private startTween(key: string, duration: number, apply: (t: number) => void): void {
    this.cancelTween(key)
    apply(0)
    this.tweens.push({key, elapsed: 0, duration, apply})
  }

  private cancelTween(key: string): void {
    this.tweens = this.tweens.filter((tween) => tween.key !== key)
  }

  private stepTweens(dt: number): void {
    if (this.tweens.length === 0) return
    const finished: Tween[] = []
    for (const tween of this.tweens) {
      tween.elapsed += dt
      const t = Math.min(tween.elapsed / tween.duration, 1)
      tween.apply(easeOutCubic(t))
      if (t >= 1) finished.push(tween)
    }
    if (finished.length > 0) this.tweens = this.tweens.filter((tween) => finished.indexOf(tween) < 0)
  }
}
