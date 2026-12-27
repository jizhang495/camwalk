import type { Pose } from '@camwalk/shared'
import type { Excerpt } from '../../audio/marketSound'
import { direction } from '../../audio/places'
import { sampleRate } from '../../audio/synthesis'
import { gameVolume } from '../../audio/volume'
import { arcadeFloor, hallLocal, hallPoint } from '../arcadePlan'
import { cabinAt } from './decks'
import { jlBounds, jlHeights } from './jlPlan'
import { inLibrary, libraryCeiling, libraryDoor, libraryFloor, libraryHeights } from './libraryPlan'
import { shopAt } from './retailPlan'
import type { Visitor } from './visitor'

// Estimated from the relative volumes and finishes. Stock and shelving
// scatter the first reflections and absorb the high end of a shoe strike.
const hall = { air: 440, level: 0.019, street: 0.06, wet: 0.16, bounce: 0.65, cutoff: 3800, sole: 0.022 }
const store = { air: 370, level: 0.017, street: 0.03, wet: 0.1, bounce: 0.44, cutoff: 2500, sole: 0.017 }
const shop = { air: 310, level: 0.015, street: 0.02, wet: 0.055, bounce: 0.28, cutoff: 1650, sole: 0.013 }
const car = { air: 440, level: 0.019, street: 0.01, wet: 0.035, bounce: 0.14, cutoff: 2100, sole: 0 }
const foyer = { air: 280, level: 0.012, street: 0.012, wet: 0.04, bounce: 0.2, cutoff: 1350, sole: 0.009 }
const reading = { air: 240, level: 0.008, street: 0.004, wet: 0.018, bounce: 0.1, cutoff: 950, sole: 0.006 }

// Called only where arcadeCover has found an occupied deck or lift.
function room(p: Pose, x: number, s: number) {
  if (cabinAt(p.x, p.z, p.y)) return car
  const y = p.y - arcadeFloor
  // The library steps back on each level and overhangs the shops below.
  if (y >= libraryFloor - 0.2 && y < libraryCeiling) {
    const level = y >= libraryHeights[2] - 0.2 ? 3 : y >= libraryHeights[1] - 0.2 ? 2 : 1
    if (inLibrary(x, s, level))
      return level === 1 && (x - libraryDoor.x) ** 2 + (s - libraryDoor.s) ** 2 < 5 ** 2 ? foyer : reading
  }
  if (
    x >= jlBounds.left &&
    x <= jlBounds.right &&
    s >= jlBounds.near &&
    s <= jlBounds.far &&
    y >= jlHeights[0] - 1 &&
    y <= jlHeights.at(-1)! + 3
  )
    return store
  return shopAt(p.x, p.z, p.y) ? shop : hall
}

// Fixed paths avoid pitch sweeps on a change of room. Each trip loses
// treble and energy. The two returns have different lengths and polarity
// so the bell doesn't ring out as a train of equally spaced echoes.
function reflections(ctx: AudioContext, master: GainNode) {
  const input = ctx.createGain()
  const wet = ctx.createGain()
  wet.gain.value = 0
  wet.connect(master)
  const paths = [-1, 1].map((side) => {
    const delay = ctx.createDelay(0.05)
    delay.delayTime.value = side < 0 ? 0.022 : 0.037
    const wall = ctx.createBiquadFilter()
    wall.type = 'lowpass'
    wall.Q.value = -4
    const pan = ctx.createStereoPanner()
    pan.pan.value = side * 0.64
    const back = ctx.createGain()
    back.gain.value = 0
    input.connect(delay).connect(wall).connect(pan).connect(wet)
    wall.connect(back).connect(delay)
    return { side, wall, back }
  })
  return {
    input,
    tune(place: typeof hall, cover: number) {
      const now = ctx.currentTime
      wet.gain.setTargetAtTime(place.wet * cover, now, 0.14)
      for (const { side, wall, back } of paths) {
        wall.frequency.setTargetAtTime(place.cutoff, now, 0.18)
        back.gain.setTargetAtTime(side * place.bounce, now, 0.16)
      }
    },
    disconnect() {
      input.disconnect()
      for (const { back } of paths) back.disconnect()
      wet.disconnect()
    },
  }
}

// A soft heel and toe, then a separate double rustle of fabric. One
// short mono buffer per walk, generated only on the first audible cue.
function details(ctx: AudioContext) {
  const buffer = ctx.createBuffer(1, Math.round(sampleRate * 0.76), sampleRate)
  const data = buffer.getChannelData(0)
  let low = 0,
    high = 0
  for (let i = 0; i < data.length; i++) {
    const t = i / sampleRate
    const noise = 2 * Math.random() - 1
    low += 0.08 * (noise - low)
    high += 0.42 * (noise - high)
    if (t < 0.24) {
      const heel = Math.min(1, t * 300) * Math.exp(-44 * t)
      const toe = Math.max(0, 1 - Math.abs(t - 0.105) / 0.071)
      data[i] = heel * (0.32 * Math.sin(2 * Math.PI * 118 * t) + low) + toe * toe * 0.42 * high
    } else {
      const fold = Math.max(0, 1 - Math.abs(t - 0.39) / 0.14) + Math.max(0, 0.7 - Math.abs(t - 0.61) / 0.2)
      data[i] = fold * fold * (high - low)
    }
  }
  return {
    step: { buffer, offset: 0, duration: 0.24 },
    rustle: { buffer, offset: 0.24, duration: 0.52 },
  }
}

type Play = (clip: Excerpt, level: number, pan: number, pitch: number) => void

// The carpet takes the sharp edge off the heel and toe. Filter once
// when first needed, without adding a node to the live mixer.
function carpet(ctx: AudioContext, step: Excerpt) {
  const source = step.buffer.getChannelData(0)
  const buffer = ctx.createBuffer(1, Math.round(step.duration * sampleRate), sampleRate)
  const data = buffer.getChannelData(0)
  let low = 0
  for (let i = 0; i < data.length; i++) {
    low += 0.13 * (source[i] - low)
    data[i] = low
  }
  return { ...step, buffer }
}

export function arcadeAcoustics(ctx: AudioContext, master: GainNode) {
  let echo: ReturnType<typeof reflections> | undefined
  let sounds: ReturnType<typeof details> | undefined
  let muffled: Excerpt | undefined
  function footstep(here: typeof hall) {
    sounds ??= details(ctx)
    if (here === reading || here === foyer) return (muffled ??= carpet(ctx, sounds.step))
    return sounds.step
  }
  let place: typeof hall | undefined
  let covered = 0,
    last = 0,
    x = 0,
    y = 0,
    z = 0,
    stride = 0,
    side = 1
  // Keep just the closest passing shopper between mixer ticks. Copy the
  // contact phase because the renderer updates its poses in place.
  const near = { seed: -1, x: 0, s: 0, right: false, bag: false, distance2: 25 }
  let u = 0,
    s = 0,
    previous = -1,
    right = false,
    seen = 0,
    nextStep = 0,
    nextBag = 0,
    wasNight = false
  function shopper(v: Visitor, seed: number) {
    if (!place?.sole || Math.abs(v.base + arcadeFloor - y) > 0.72) return
    const distance2 = (v.x - u) ** 2 + (v.s - s) ** 2
    if (distance2 >= 25 || (near.seed !== seed && distance2 >= near.distance2)) return
    near.seed = seed
    near.x = v.x
    near.s = v.s
    near.distance2 = distance2
    near.right = (v.stride ?? 0) >= Math.PI
    near.bag = !!v.bag
  }
  function forgetShoppers() {
    previous = near.seed = -1
    near.distance2 = 25
    nextStep = nextBag = 0
  }
  function stop() {
    echo?.disconnect()
    echo = place = undefined
    covered = stride = 0
    forgetShoppers()
  }
  function update(p: Pose, cover: number, night: boolean, jumped: boolean, play: Play) {
    const now = ctx.currentTime
    if (jumped) stop()
    if (!cover) {
      if (place) {
        echo?.tune(place, 0)
        forgetShoppers()
      }
      if (echo && now - last > 0.85) stop()
      place = undefined
      return hall
    }
    if (!gameVolume.audible()) {
      stop()
      return hall
    }
    if (!place || x !== p.x || z !== p.z) [u, s] = hallLocal(p.x, p.z)
    const here = place && x === p.x && y === p.y && z === p.z ? place : room(p, u, s)
    if (here !== place || cover !== covered) {
      if (!echo && typeof ctx.createDelay === 'function') echo = reflections(ctx, master)
      echo?.tune(here, cover)
      covered = cover
    }
    const dt = now - last
    const distance = Math.hypot(p.x - x, p.z - z)
    if (place?.sole && here.sole && !p.seated && dt > 0 && dt < 0.25 && distance < 2) {
      // Keep the stride through shop openings. Follow horizontal travel
      // only, capping cadence and never catching up after a stall.
      stride += Math.min(distance / 1.2, dt * 2.55)
      if (stride >= 1) {
        stride -= 1
        side *= -1
        play(footstep(here), here.sole * cover, side * 0.09, 0.89 + Math.random() * 0.22)
      }
    } else stride = 0
    if (!place || night !== wasNight) {
      forgetShoppers()
      nextBag = now + 1.5
      wasNight = night
    }
    if (near.seed >= 0) {
      // A foot plants every half stride. Changing the nearest person,
      // stopping at a display or missing frames must not invent a step.
      if (here.sole && near.seed === previous && near.right !== right && now - seen < 0.25 && now >= nextStep) {
        const at = direction(p, ...hallPoint(near.x, near.s), 5)
        const bag = near.bag && !night && here !== reading && now >= nextBag
        const level = here.sole * cover * at.level * (bag ? 0.3 : 0.6)
        if (level > 0.0003) {
          sounds ??= details(ctx)
          play(bag ? sounds.rustle : footstep(here), level, at.pan, 0.9 + (near.seed % 9) * 0.02)
          nextStep = now + (bag ? 0.61 : 0.36)
          if (bag) nextBag = now + 8 + Math.random() * 7
        }
      }
      previous = near.seed
      right = near.right
      seen = now
      near.seed = -1
      near.distance2 = 25
    }
    place = here
    last = now
    x = p.x
    y = p.y
    z = p.z
    return here
  }
  return {
    update,
    shopper,
    stop,
    get send() {
      return place ? echo?.input : undefined
    },
  }
}
