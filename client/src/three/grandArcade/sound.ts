import type { Pose } from '@camwalk/shared'
import type { Excerpt } from '../../audio/marketSound'
import { sampleRate } from '../../audio/synthesis'
import { gameVolume } from '../../audio/volume'
import { arcadeFloor, doorLocal, doorPoint, hallLocal, hallPoint, lobbyWidth } from '../arcadePlan'
import { nearest } from '../roadPlan'
import { arcadeHeight } from './collision'
import { shafts } from './decks'
import { jlStreetEntrances, jlStreetPoint, jlStreetRing, type JlStreetEntrance } from './jlStreetPlan'
import { liftDepth, liftLocal, liftWidth } from './liftPlan'
import { church, fisher, north, petty } from './plan'

const [x, z] = doorPoint
const door = { x, z, y: arcadeFloor, radius: 12 }
const storeDoors = jlStreetEntrances.map((entry) => {
  const [x, z] = hallPoint(...jlStreetPoint(entry, 0, entry.doorZ))
  const [a, b] = jlStreetRing(entry)
  return { id: entry.id, x, z, y: arcadeFloor + entry.base, radius: 12, a, b }
})

const fade = (t: number) => t * t * (3 - 2 * t)

// The car moves independently of the static slabs. Keep the room tone
// through the sill and between stops, including below ground.
const cabins = shafts.map((lift) => ({ lift, at: hallPoint(lift.x, lift.s) }))
function inCabin(p: Pose) {
  for (const { lift, at } of cabins) {
    if (Math.abs(p.x - at[0]) > 2.1 || Math.abs(p.z - at[1]) > 2.1) continue
    const y = p.y - arcadeFloor
    if (y < lift.stops[0] - 1 || y > lift.stops.at(-1)! + 3) continue
    const [u, v] = liftLocal(lift, ...hallLocal(p.x, p.z))
    if (Math.abs(u) <= liftWidth / 2 && v >= -liftDepth && v <= 0.1) return true
  }
  return false
}

// The glazed lobby extends onto the street flags. Keep its original
// transition from three metres outside the doors to three metres inside.
export function arcadeCover(p: Pose) {
  if (Math.abs(p.x - x) < 5 && Math.abs(p.z - z) < 5) {
    const [across, depth] = doorLocal(p.x, p.z)
    if (Math.abs(across) <= lobbyWidth && Math.abs(depth) < 3)
      return p.y < arcadeFloor - 1 || p.y > arcadeFloor + 3 ? 0 : fade(0.5 - depth / 6)
  }
  // Follow the listener's own deck. Only ground-level passages have
  // street openings, with a four-metre fade from the pavement inwards.
  const floor = arcadeHeight(p.x, p.z, p.y)
  // The floor query can pick the underside of an overlapping escalator
  // within standing height of the ground. Both surfaces are sheltered.
  if (floor === undefined || p.y < floor - 1.8 || p.y > floor + 3) return inCabin(p) ? 1 : 0
  if (Math.abs(floor - arcadeFloor) > 3) return 1
  const [u, s] = hallLocal(p.x, p.z)
  for (const { a, b } of storeDoors) {
    const d = nearest(u, s, a, b)
    if (d >= 16) continue
    // The apron extends 45 cm into the street. Only fade on the store side.
    if ((u - a[0]) * (b[1] - a[1]) > (s - a[1]) * (b[0] - a[0])) return 0
    return fade(Math.sqrt(d) / 4)
  }
  const distance2 = Math.min(
    nearest(u, s, north[3], north[4]),
    nearest(u, s, fisher[3], fisher[4]),
    nearest(u, s, church[2], church[3]),
    nearest(u, s, petty[2], petty[3])
  )
  return distance2 >= 16 ? 1 : fade(Math.sqrt(distance2) / 4)
}

// A geared drive under the rush of air, then the rubber stop seating.
// Both directions share one short mono sample. Only closing plays its tail.
function mechanism(ctx: AudioContext, seconds: number) {
  const duration = seconds + 0.08
  const buffer = ctx.createBuffer(1, Math.ceil(sampleRate * duration), sampleRate)
  const data = buffer.getChannelData(0)
  let phase = 0,
    air = 0
  for (let i = 0; i < data.length; i++) {
    const t = i / sampleRate
    air += 0.17 * (2 * Math.random() - 1 - air)
    if (t < seconds) {
      const ramp = Math.min(1, t / 0.12, (seconds - t) / 0.17)
      const speed = ramp * ramp * (3 - 2 * ramp)
      phase += (2 * Math.PI * (118 + speed * 86)) / sampleRate
      data[i] = speed * (air + 0.145 * Math.sin(phase) + 0.047 * Math.sin(phase * 3.08))
    } else {
      const age = t - seconds
      const tap = Math.min(1, age * 400) * Math.exp(-90 * age)
      data[i] = tap * (0.54 * Math.sin(2 * Math.PI * 302 * age) + air)
    }
  }
  return { open: { buffer, offset: 0, duration: seconds }, close: { buffer, offset: 0, duration } }
}

type Play = (clip: Excerpt, level: number, site: typeof door) => AudioBufferSourceNode | undefined
let swing: ((site: typeof door, opening: boolean, seconds: number) => void) | undefined

// Only the active walk listens. Never queue a sound while muted or loading.
function report(site: typeof door, opening: boolean, seconds: number) {
  try {
    swing?.(site, opening, seconds)
  } catch (error) {
    // A disconnected audio device must never interrupt a crossing.
    console.warn('Could not play Grand Arcade doors', error)
  }
}

export function reportArcadeDoor(opening: boolean, seconds: number) {
  report(door, opening, seconds)
}

export function reportJohnLewisDoor(opening: boolean, seconds: number, id: JlStreetEntrance['id']) {
  const site = storeDoors.find((entry) => entry.id === id)
  if (site) report(site, opening, seconds)
}

export function listenToArcadeDoor(
  ctx: AudioContext,
  listener: { current: Pose },
  play: Play,
  cancel: (source: AudioBufferSourceNode) => void
) {
  let sample: ReturnType<typeof mechanism> | undefined
  const motors = new Map<typeof door, AudioBufferSourceNode>()
  function stop() {
    motors.forEach(cancel)
    motors.clear()
  }
  function move(site: typeof door, opening: boolean, seconds: number) {
    // A second player can operate another entrance during this stroke.
    const previous = motors.get(site)
    if (previous) {
      cancel(previous)
      motors.delete(site)
    }
    const p = listener.current
    if (document.hidden || ctx.state !== 'running' || !gameVolume.audible()) return
    if (Math.abs(p.y - site.y) > 3 || Math.hypot(p.x - site.x, p.z - site.z) >= site.radius || seconds < 0.04)
      return
    // A short reversal should not evict the normal full-length stroke.
    const clip = sample?.open.duration === seconds ? sample : mechanism(ctx, seconds)
    if (!sample || seconds > sample.open.duration) sample = clip
    const motor = play(opening ? clip.open : clip.close, 0.026, site)
    if (motor) motors.set(site, motor)
  }
  swing = move
  return {
    stop,
    dispose() {
      stop()
      if (swing === move) swing = undefined
    },
  }
}
