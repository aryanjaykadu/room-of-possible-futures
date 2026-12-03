import {RoundedRectangle} from "UIKit.lspkg/Scripts/Visuals/RoundedRectangle/RoundedRectangle"
import {RoundedRectBlendMode} from "UIKit.lspkg/Scripts/Visuals/RoundedRectangle/RoundedRectangleTypes"
import {createChildSceneObjectWithParentLayer} from "UIKit.lspkg/Scripts/Utility/SceneUtilities"

/**
 * "Three lights": the spatial layer of Room of Possible Futures.
 *
 * Three soft lights float in the room above the reflection card, one per possible future.
 * Choosing a direction draws its light forward into a short ambient moment:
 *  - Calm: one light that slowly swells and settles, with a ring that widens and fades.
 *  - Connection: a warm light that can be released; it drifts up and away with a few sparks,
 *    then a new one gently appears. Nothing is sent anywhere.
 *  - Curiosity: the light opens into motes that wander through the space; one at a time brightens.
 *
 * Every element is a camera-facing disc with a radial gradient (no textures, no assets), so it reads
 * as light on the additive Specs display. Motion is spring-smoothed toward targets so any state change
 * can interrupt any other without snapping.
 */

export type FutureName = "Calm" | "Connection" | "Curiosity"
type Mode = "Welcome" | FutureName

export const FUTURE_COLORS: Record<FutureName, vec4> = {
  Calm: new vec4(0.58, 0.76, 0.95, 1),
  Connection: new vec4(0.98, 0.66, 0.6, 1),
  Curiosity: new vec4(0.98, 0.82, 0.5, 1)
}
const FUTURES: FutureName[] = ["Calm", "Connection", "Curiosity"]

// Stage: above and beyond the 110 cm card, so the lights sit in the room behind it.
const STAGE_POSITION = new vec3(0, 17, -150)
const WELCOME_SPACING_CM = 15
const WELCOME_SIZE_CM = 6.5
const FOCUS_SIZE_CM = 11
const MOTE_COUNT = 9
const SPARK_COUNT = 6
const BREATH_PERIOD_S = 10
const SPOTLIGHT_PERIOD_S = 3.2
const RELEASE_RESPAWN_S = 2.6
const GRADIENT_END = 4.6
const FOLLOW_RATE = 3.2 // higher = snappier smoothing toward targets

function smoothing(rate: number, dt: number): number {
  return 1 - Math.exp(-rate * dt)
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t
}

function lerpVec(a: vec3, b: vec3, t: number): vec3 {
  return new vec3(lerp(a.x, b.x, t), lerp(a.y, b.y, t), lerp(a.z, b.z, t))
}

/** One glowing disc (core + soft halo) with smoothed position, size and opacity. */
class Glow {
  readonly object: SceneObject
  private readonly transform: Transform
  private readonly core: RoundedRectangle
  private readonly halo: RoundedRectangle
  position: vec3
  targetPosition: vec3
  size: number
  targetSize: number
  opacity = 0
  targetOpacity = 0
  rate = FOLLOW_RATE
  readonly phase: number

  constructor(parent: SceneObject, name: string, color: vec4, position: vec3, size: number, phase: number) {
    this.object = createChildSceneObjectWithParentLayer(name, parent)
    this.transform = this.object.getTransform()
    this.position = position
    this.targetPosition = position
    this.size = size
    this.targetSize = size
    this.phase = phase
    this.halo = Glow.disc(this.object, `${name} Halo`, color, 2.4, 0.32, 0)
    this.core = Glow.disc(this.object, `${name} Core`, color, 1, 1, 0.02)
    this.apply(vec3.zero(), 1, 1)
  }

  /** A unit-size circle with a radial gradient from a bright centre to a transparent edge. */
  private static disc(parent: SceneObject, name: string, color: vec4, scale: number, alpha: number,
      z: number): RoundedRectangle {
    const object = createChildSceneObjectWithParentLayer(name, parent)
    object.getTransform().setLocalPosition(new vec3(0, 0, z))
    object.getTransform().setLocalScale(new vec3(scale, scale, 1))
    const rect = object.createComponent(RoundedRectangle.getTypeName()) as RoundedRectangle
    rect.size = new vec2(1, 1)
    rect.cornerRadius = 0.5
    rect.backgroundColor = new vec4(color.x, color.y, color.z, 0)
    rect.blendMode = RoundedRectBlendMode.Normal
    rect.initialize()
    rect.gradient = true
    rect.setBackgroundGradient({
      enabled: true,
      type: "Radial",
      start: new vec2(0, 0),
      end: new vec2(GRADIENT_END, 0),
      stop0: {enabled: true, percent: 0, color: new vec4(
        lerp(color.x, 1, 0.55), lerp(color.y, 1, 0.55), lerp(color.z, 1, 0.55), alpha)},
      stop1: {enabled: true, percent: 0.35, color: new vec4(color.x, color.y, color.z, alpha * 0.75)},
      stop2: {enabled: true, percent: 1, color: new vec4(color.x, color.y, color.z, 0)}
    })
    return rect
  }

  step(dt: number): void {
    const k = smoothing(this.rate, dt)
    this.position = lerpVec(this.position, this.targetPosition, k)
    this.size = lerp(this.size, this.targetSize, k)
    this.opacity = lerp(this.opacity, this.targetOpacity, k)
  }

  /** Writes the smoothed state plus a procedural offset/size/opacity factor to the scene. */
  apply(offset: vec3, sizeFactor: number, opacityFactor: number): void {
    const s = Math.max(this.size * sizeFactor, 0.001)
    this.transform.setLocalPosition(this.position.add(offset))
    this.transform.setLocalScale(new vec3(s, s, 1))
    const alpha = Math.max(0, Math.min(1, this.opacity * opacityFactor))
    this.core.opacity = alpha
    this.halo.opacity = alpha
    const visible = alpha > 0.003
    if (this.object.enabled !== visible) this.object.enabled = visible
  }

  snapTo(position: vec3, size: number, opacity: number): void {
    this.position = position
    this.targetPosition = position
    this.size = size
    this.targetSize = size
    this.opacity = opacity
    this.targetOpacity = opacity
  }
}

/** A thin ring that widens and fades with the Calm light. */
class Ring {
  readonly object: SceneObject
  private readonly rect: RoundedRectangle
  opacity = 0
  targetOpacity = 0

  constructor(parent: SceneObject, color: vec4) {
    this.object = createChildSceneObjectWithParentLayer("Calm Ring", parent)
    this.rect = this.object.createComponent(RoundedRectangle.getTypeName()) as RoundedRectangle
    this.rect.size = new vec2(1, 1)
    this.rect.cornerRadius = 0.5
    this.rect.backgroundColor = new vec4(color.x, color.y, color.z, 0)
    this.rect.blendMode = RoundedRectBlendMode.Normal
    this.rect.border = true
    this.rect.borderSize = 0.012
    this.rect.borderColor = new vec4(color.x, color.y, color.z, 0.8)
    this.rect.initialize()
    this.object.enabled = false
  }

  apply(size: number, alpha: number): void {
    this.object.getTransform().setLocalScale(new vec3(size, size, 1))
    this.rect.opacity = alpha
    const visible = alpha > 0.003
    if (this.object.enabled !== visible) this.object.enabled = visible
  }
}

export class PossibleFuturesLights {
  readonly stage: SceneObject
  private readonly primaries: Record<FutureName, Glow>
  private readonly motes: Glow[] = []
  private readonly sparks: Glow[] = []
  private readonly ring: Ring
  private mode: Mode = "Welcome"
  private modeTime = 0
  private time = 0
  private releaseTime = -1
  private spotlight = 0

  constructor(host: SceneObject) {
    this.stage = createChildSceneObjectWithParentLayer("Possible Futures Lights", host)
    this.stage.getTransform().setLocalPosition(STAGE_POSITION)

    this.primaries = {
      Calm: new Glow(this.stage, "Calm Light", FUTURE_COLORS.Calm, this.welcomeSlot(0), WELCOME_SIZE_CM, 0),
      Connection: new Glow(this.stage, "Connection Light", FUTURE_COLORS.Connection, this.welcomeSlot(1),
        WELCOME_SIZE_CM, 2.1),
      Curiosity: new Glow(this.stage, "Curiosity Light", FUTURE_COLORS.Curiosity, this.welcomeSlot(2),
        WELCOME_SIZE_CM, 4.2)
    }
    for (let i = 0; i < MOTE_COUNT; i++) {
      this.motes.push(new Glow(this.stage, `Curiosity Mote ${i}`, FUTURE_COLORS.Curiosity, vec3.zero(), 1.6,
        i * 1.618))
    }
    for (let i = 0; i < SPARK_COUNT; i++) {
      this.sparks.push(new Glow(this.stage, `Light Spark ${i}`, FUTURE_COLORS.Connection, vec3.zero(), 1.2,
        i * 2.39))
    }
    this.ring = new Ring(this.stage, FUTURE_COLORS.Calm)

    // Lights rise gently into place on start.
    FUTURES.forEach((name, i) => {
      const glow = this.primaries[name]
      glow.snapTo(this.welcomeSlot(i).add(new vec3(0, -3, 0)), WELCOME_SIZE_CM * 0.6, 0)
      glow.rate = 1.6
    })
    this.showWelcome()
  }

  get isReleasing(): boolean {
    return this.releaseTime >= 0
  }

  showWelcome(): void {
    this.enter("Welcome")
    FUTURES.forEach((name, i) => {
      const glow = this.primaries[name]
      glow.targetPosition = this.welcomeSlot(i)
      glow.targetSize = WELCOME_SIZE_CM
      glow.targetOpacity = 0.9
    })
    this.motes.forEach((mote) => (mote.targetOpacity = 0))
    this.sparks.forEach((spark) => (spark.targetOpacity = 0))
  }

  showFuture(name: FutureName): void {
    this.enter(name)
    FUTURES.forEach((other, i) => {
      const glow = this.primaries[other]
      if (other === name) {
        glow.targetPosition = new vec3(0, 0, 4)
        glow.targetSize = FOCUS_SIZE_CM
        glow.targetOpacity = name === "Curiosity" ? 0.35 : 1
      } else {
        // The other futures step aside and fade; they are still there to come back to.
        glow.targetPosition = this.welcomeSlot(i).add(new vec3((i - 1) * 8, 2, -12))
        glow.targetSize = WELCOME_SIZE_CM * 0.6
        glow.targetOpacity = 0
      }
    })

    if (name === "Curiosity") {
      const origin = new vec3(0, 0, 4)
      this.motes.forEach((mote, i) => {
        mote.snapTo(origin, 0.5, 0)
        mote.rate = 1.4
        mote.targetPosition = this.moteHome(i)
        mote.targetSize = 1.8
        mote.targetOpacity = 0.7
      })
      this.spotlight = 0
    } else {
      this.motes.forEach((mote) => (mote.targetOpacity = 0))
    }
    if (name !== "Connection") this.sparks.forEach((spark) => (spark.targetOpacity = 0))
  }

  /** Connection only: let the warm light drift up and away, then gently offer a new one. */
  releaseLight(): void {
    if (this.mode !== "Connection" || this.isReleasing) return
    const glow = this.primaries.Connection
    this.releaseTime = this.time
    glow.rate = 0.9
    glow.targetPosition = new vec3(4, 30, -45)
    glow.targetSize = FOCUS_SIZE_CM * 0.4
    glow.targetOpacity = 0

    this.sparks.forEach((spark, i) => {
      const angle = (i / SPARK_COUNT) * Math.PI * 2 + 0.4
      spark.snapTo(glow.position, 1.4, 0.95)
      spark.rate = 0.8 + 0.15 * i
      spark.targetPosition = glow.position.add(new vec3(Math.cos(angle) * 9, 12 + Math.sin(angle) * 6 + i * 2,
        -10 - i * 3))
      spark.targetSize = 0.4
      spark.targetOpacity = 0
    })
  }

  update(dt: number): void {
    this.time += dt
    this.modeTime += dt
    const t = this.time

    if (this.releaseTime >= 0 && t - this.releaseTime > RELEASE_RESPAWN_S) {
      this.releaseTime = -1
      const glow = this.primaries.Connection
      if (this.mode === "Connection") {
        glow.snapTo(new vec3(0, -4, 4), FOCUS_SIZE_CM * 0.5, 0)
        glow.rate = 1.2
        glow.targetPosition = new vec3(0, 0, 4)
        glow.targetSize = FOCUS_SIZE_CM
        glow.targetOpacity = 1
      }
    }

    // Primaries.
    FUTURES.forEach((name) => {
      const glow = this.primaries[name]
      if (glow.rate < FOLLOW_RATE && this.releaseTime < 0 && this.modeTime > 2.5) glow.rate = FOLLOW_RATE
      glow.step(dt)
      let offset = new vec3(0, 0, 0)
      let sizeFactor = 1
      let opacityFactor = 1
      if (this.mode === "Welcome") {
        offset = new vec3(0, 0.7 * Math.sin(t * 0.9 + glow.phase), 1.2 * Math.sin(t * 0.55 + glow.phase * 1.3))
        opacityFactor = 0.88 + 0.12 * Math.sin(t * 1.3 + glow.phase)
      } else if (name === this.mode) {
        if (name === "Calm") {
          sizeFactor = 0.84 + 0.16 * this.breath()
        } else if (name === "Connection") {
          offset = new vec3(0, 0.5 * Math.sin(t * 0.8), 0)
          sizeFactor = 0.96 + 0.04 * Math.sin(t * 1.6)
        } else {
          sizeFactor = 0.9 + 0.1 * Math.sin(t * 0.7)
        }
      }
      glow.apply(offset, sizeFactor, opacityFactor)
    })

    // Calm ring: widens over each breath and fades as it goes.
    if (this.mode === "Calm") {
      const u = (this.modeTime % BREATH_PERIOD_S) / BREATH_PERIOD_S
      const fadeIn = Math.min(this.modeTime / 1.5, 1)
      this.ring.apply(FOCUS_SIZE_CM * (0.9 + 1.4 * u), 0.55 * (1 - u) * fadeIn)
      this.ring.object.getTransform().setLocalPosition(this.primaries.Calm.position)
    } else {
      this.ring.apply(1, 0)
    }

    // Curiosity motes wander; one at a time is noticed.
    if (this.mode === "Curiosity") {
      const index = Math.floor(this.modeTime / SPOTLIGHT_PERIOD_S) % MOTE_COUNT
      if (index !== this.spotlight || this.modeTime < 0.05) {
        this.spotlight = index
      }
    }
    this.motes.forEach((mote, i) => {
      if (this.mode === "Curiosity" && this.modeTime > 2.5) mote.rate = FOLLOW_RATE * 0.5
      const noticed = this.mode === "Curiosity" && i === this.spotlight && this.modeTime > 1.2
      if (this.mode === "Curiosity") {
        mote.targetSize = noticed ? 3.2 : 1.8
        mote.targetOpacity = noticed ? 1 : 0.55
      }
      mote.step(dt)
      const p = mote.phase
      const offset = new vec3(
        2.6 * Math.sin(t * 0.31 + p),
        1.8 * Math.sin(t * 0.43 + p * 1.7),
        3.0 * Math.sin(t * 0.27 + p * 0.6))
      mote.apply(offset, 1, 0.85 + 0.15 * Math.sin(t * 2.1 + p * 3))
    })

    this.sparks.forEach((spark) => {
      spark.step(dt)
      spark.apply(vec3.zero(), 1, 1)
    })
  }

  private enter(mode: Mode): void {
    this.mode = mode
    this.modeTime = 0
    this.releaseTime = -1
    FUTURES.forEach((name) => {
      const glow = this.primaries[name]
      if (glow.rate < FOLLOW_RATE * 0.6) glow.rate = FOLLOW_RATE * 0.6
    })
  }

  /** 0..1, rising for 4 s and settling for 6 s: a slow, unhurried swell. */
  private breath(): number {
    const u = (this.modeTime % BREATH_PERIOD_S) / BREATH_PERIOD_S
    const rise = 0.4
    const x = u < rise ? u / rise : 1 - (u - rise) / (1 - rise)
    return 0.5 - 0.5 * Math.cos(Math.PI * x)
  }

  private welcomeSlot(index: number): vec3 {
    return new vec3((index - 1) * WELCOME_SPACING_CM, 0, 0)
  }

  private moteHome(index: number): vec3 {
    const angle = index * 2.399 // golden angle spreads the motes evenly
    const radius = 7 + (index % 3) * 5.5
    return new vec3(Math.cos(angle) * radius * 1.3, 3 + Math.sin(angle) * radius * 0.45, 4 - (index % 4) * 6)
  }
}
