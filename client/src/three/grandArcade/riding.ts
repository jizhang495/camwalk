import type { RigidBody } from '@dimforge/rapier3d-compat'
import type { Pose } from '@camwalk/shared'
import { arcadeFloor, hallLocal, hallYaw } from '../arcadePlan'
import { axisHeight, clearance, radius } from '../motor'
import { escalators } from './decks'
import {
  escalatorBelt,
  escalatorHeight,
  escalatorLocal,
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
export function restingFeet(belt: Belt, facing: number) {
  const { pair, speed, along } = belt
  const sole = along - 0.055 * Math.cos(hallYaw + pair.yaw - facing)
  const centre = treadCentre(pair, speed, sole)
  const offset = (centre - sole) / speed
  return { x: belt.x * offset, y: arcadeFloor + treadHeight(pair, centre), z: belt.z * offset }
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
