import type { RigidBody } from '@dimforge/rapier3d-compat'
import type { Pose } from '@camwalk/shared'
import { arcadeFloor, hallLocal, hallYaw } from '../arcadePlan'
import { axisHeight, clearance, radius } from '../motor'
import { escalators } from './decks'
import {
  escalatorBelt,
  escalatorHeight,
  escalatorLocal,
  escalatorTime,
  treadCentre,
  treadHeight,
  type Escalator,
} from './escalators'

// Apply the belt velocity only to a supported foot. Guide steering,
// steering across the landing and camera look stay in the usual frame.
export function movingStep(p: Pose) {
  if (p.x < 140 || p.x > 401 || p.z < -144 || p.z > 90) return
  const [x, s] = hallLocal(p.x, p.z)
  for (const pair of escalators) {
    if (Math.abs(x - pair.x) > 8 || Math.abs(s - pair.s) > 8) continue
    const [u, z] = escalatorLocal(pair, x, s)
    const speed = escalatorBelt(pair, u, z)
    if (!speed || Math.abs(p.y - arcadeFloor - escalatorHeight(pair, z)) > 0.14) continue
    const yaw = hallYaw + pair.yaw
    return { pair, u, along: z, speed, x: Math.sin(yaw) * speed, z: Math.cos(yaw) * speed }
  }
}

type Belt = NonNullable<ReturnType<typeof movingStep>>

// The boot sole is 55 mm in front of the ankle. If a rider stops at a
// nosing, the soles can be over the next step even when the hips appear
// aligned. Rest both shoes in the middle of the nearest tread.
function sole({ along, pair }: Belt, facing: number) {
  return along - 0.055 * Math.cos(hallYaw + pair.yaw - facing)
}

export function restingFeet(belt: Belt, facing: number, held?: number) {
  const foot = sole(belt, facing)
  const centre = held ?? treadCentre(belt.pair, belt.speed, foot)
  const offset = (centre - foot) / belt.speed
  return { x: belt.x * offset, y: arcadeFloor + treadHeight(belt.pair, centre), z: belt.z * offset }
}

// The capsule touches the incline a little uphill of its centre. Use
// the offset parallel line until that contact reaches the top corner,
// then the arc of the end of the capsule until it rests on the flat.
function support(e: Escalator, along: number) {
  const t = along - e.run / 2
  const r = radius + clearance
  const slope = e.rise / e.run
  const length = Math.hypot(1, slope)
  if (t >= 0) return e.rise
  if (t > (-r * slope) / length) return e.rise + Math.sqrt(r * r - t * t) - r
  return Math.max(0, (t + e.run) * slope + r * (length - 1))
}

// A visitor's interpolated position can straddle a nosing on successive
// frames. Follow one tread visually while the observed rider stays still
// relative to the belt. Never feed the correction back into their pose.
export function visitingFeet() {
  let anchor: { belt: Belt; time: number; centre: number; settled: boolean } | undefined
  return (belt: Belt | undefined, y: number, facing: number) => {
    if (!belt || y > arcadeFloor + belt.pair.base + support(belt.pair, belt.along) + 0.055) {
      anchor = undefined
      return
    }
    const { pair, speed, u, along } = belt
    const time = escalatorTime()
    if (anchor && anchor.belt.pair === pair && anchor.belt.speed === speed) {
      const elapsed = time - anchor.time
      const travel = speed * elapsed
      // Measure accumulated movement. Even a quick walk covers very
      // little in a single frame at high frame rates.
      if (Math.abs(u - anchor.belt.u) < 0.025 && Math.abs(along - anchor.belt.along - travel) < 0.08) {
        const centre = anchor.centre + travel
        if (!anchor.settled) {
          if (elapsed < 0.1) return
          // The visitor is still interpolating the last walking packet
          // when boarding. Measure from the settled pose on this tread.
          anchor = { belt, time, centre, settled: true }
        }
        return restingFeet(belt, facing, centre)
      }
    }
    anchor = { belt, time, centre: treadCentre(pair, speed, sole(belt, facing), time), settled: false }
  }
}

// Only an idle, supported rider moves with the tread. The two guards
// bound a clear straight lane up to the fixed comb. Keep the pose in
// double precision rather than accumulating the body's float32 rounding.
export function rideStep(body: RigidBody, p: Pose, belt: Belt, dt: number) {
  const { pair, along, speed } = belt
  p.x += belt.x * dt
  p.z += belt.z * dt
  p.y = arcadeFloor + pair.base + support(pair, along + speed * dt)
  body.setNextKinematicTranslation({ x: p.x, y: p.y + axisHeight, z: p.z })
}
