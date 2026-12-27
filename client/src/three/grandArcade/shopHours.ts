import { arcadeFloor, hallPoint, hallYaw } from '../arcadePlan'
import type { StreetScene } from '../life/conditions'
import { jlEntrance, jlLintel, jlUpperEntrance } from './jlApproach'
import { first, second } from './levels'
import { shops } from './retailPlan'
import { shopPoint, shopThreshold, type Shop } from './retailTypes'
import type { Section } from './sightlines'

// x,s are on the shopfront. The sliding leaves sit just behind it,
// clear of the upper John Lewis security posts.
export const gateDepth = 0.1
export type ShopGate = Pick<Shop, 'id' | 'x' | 's' | 'yaw' | 'level' | 'base' | 'head' | 'opening'> & {
  room: Section
  pocket: number
  threshold?: [number, number]
}

function entrance(shop: Shop): ShopGate {
  const { id, yaw, level, base, head, opening, wing } = shop
  const [x, s] = shopPoint(shop, shop.door, 0)
  // UNIQLO spans three bays, but its leaves stop at the two inner piers.
  const space = Math.max(0, (shop.width - opening) / 2 - Math.abs(shop.door) - 0.18)
  const pocket = id === 'hall-uniqlo' ? Math.min(space, 0.65) : space
  return { id, x, s, yaw, level, base, head, opening, room: wing, pocket, threshold: shopThreshold(shop) }
}

// The two street entrances already have their own automatic doors.
function johnLewis(level: 0 | 1 | 2): ShopGate {
  const [[x, s], [u, v]] = level ? jlUpperEntrance : jlEntrance
  return {
    id: 'john-lewis-' + level,
    room: 'approaches',
    level,
    x: (x + u) / 2,
    s: (s + v) / 2,
    yaw: Math.atan2(v - s, u - x),
    base: [0, first, second][level],
    opening: Math.hypot(u - x, v - s),
    head: jlLintel[level],
    pocket: 0,
  }
}

export const shopGates: readonly ShopGate[] = [...shops.map(entrance), johnLewis(0), johnLewis(1), johnLewis(2)]

type Position = { x: number; y: number; z: number }
type Sample = { u: number; d: number; h: number; frame: number }
const openingTime = 0.48
const closingTime = 0.68

// The walking surface and arrivals remain independent of door animation
// so visitors using different local time settings can still walk together.
export function shopDoorMotion(
  gate: Pick<ShopGate, 'x' | 's' | 'yaw' | 'base' | 'head' | 'opening'>,
  {
    dayOpen = true,
    depth = gateDepth,
    report,
  }: {
    dayOpen?: boolean
    depth?: number
    report?: (opening: boolean, seconds: number) => void
  } = {}
) {
  const [x, z] = hallPoint(gate.x, gate.s)
  const floor = arcadeFloor + gate.base
  const cos = Math.cos(hallYaw + gate.yaw)
  const sin = Math.sin(hallYaw + gate.yaw)
  const half = gate.opening / 2 + 0.4
  const history = new WeakMap<object, Sample>()
  let motor: boolean | undefined
  let position = 0,
    hold = 0,
    frame = 0

  // A negative demand means idle. Zero starts a normal opening stroke.
  // A positive minimum protects a late mount, sprint, Blink or camera cut.
  function demand(key: object, p: Position, dt: number, camera = false) {
    const dx = p.x - x,
      dz = p.z - z,
      h = p.y - floor
    const inHeight = h >= -0.35 && h <= gate.head + 0.3
    if (Math.abs(dx) > half + 5 || Math.abs(dz) > half + 5 || (!camera && !inHeight)) return -1
    const u = dx * cos - dz * sin
    const d = -dx * sin - dz * cos - depth
    const distance = Math.abs(d)
    let required = Math.abs(u) <= half ? (1.5 - distance) / 0.85 : -1
    const last = history.get(key)
    if (last) {
      const stride = d - last.d
      if (last.frame === frame - 1 && stride && dt > 0 && dt < 0.4 && distance < 4.5) {
        // Project the actual stride onto the opening. Walking parallel
        // to a row of windows should not wake every door in the row.
        const ahead = -d / stride
        if (ahead >= -1 && ahead * dt < openingTime + 0.13 && Math.abs(u + (u - last.u) * ahead) <= half)
          required = Math.max(required, ahead <= 0 ? 1 : 0)
      }
      last.u = u
      last.d = d
      last.h = h
      last.frame = frame
    } else history.set(key, { u, d, h, frame })
    return inHeight ? required : -1
  }

  return (dt: number, camera: Position, { night, listener, walkers }: StreetScene) => {
    frame++
    if (dayOpen && !night) {
      if (motor !== undefined) report?.(true, 0)
      motor = undefined
      hold = 0
      position = 1
      return 1
    }
    let minimum = demand(camera, camera, dt, true)
    if (listener?.current) {
      minimum = Math.max(minimum, demand(listener, listener.current, dt))
      // A camera orbit can put the lens across the doors from the player
      // without either endpoint coming close to the leaves.
      const lens = history.get(camera),
        feet = history.get(listener)
      if (
        lens?.frame === frame &&
        feet?.frame === frame &&
        lens.d * feet.d < 0 &&
        Math.abs(feet.d - lens.d) < 4.5
      ) {
        const t = feet.d / (feet.d - lens.d)
        const h = (feet.h + 1.62) * (1 - t) + lens.h * t
        if (h >= -0.16 && h <= gate.head + 0.16 && Math.abs(feet.u + (lens.u - feet.u) * t) <= half) minimum = 1
      }
    }
    if (walkers && minimum < 1) {
      for (const visitor of walkers.values()) {
        if (visitor.current) minimum = Math.max(minimum, demand(visitor, visitor.current, dt))
        if (minimum >= 1) break
      }
    }
    const opening = minimum >= 0
    const held = opening ? dt : Math.min(hold, dt)
    hold = opening ? 1.05 : hold - held
    const before = position
    const stroke = Math.min(1, before + held / openingTime) - (dt - held) / closingTime
    position = Math.min(1, Math.max(0, stroke, minimum))
    if (report && position !== before) {
      // Play the remaining stroke on a reversal. A forced clearance can
      // snap straight to the end, cancelling any motor still playing.
      const forward = held === dt
      if (position === 0 || position === 1) {
        if (motor !== undefined && (motor !== forward || minimum > stroke)) report(forward, 0)
        motor = undefined
      } else if (forward !== motor) {
        const from = dt > 0.1 || minimum > stroke ? position : before
        if (frame > 1) report(forward, forward ? (1 - from) * openingTime : from * closingTime)
        motor = forward
      }
    }
    return position * position * (3 - 2 * position)
  }
}
