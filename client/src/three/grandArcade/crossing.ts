import { clamp, type Pose } from '@camwalk/shared'
import {
  arcadeYaw,
  doorApproach,
  doorGuard,
  doorHalf,
  doorHalfDepth,
  doorLocal,
  doorPoint,
  doorSide,
  lobbyWidth,
} from '../arcadePlan'
import { radius } from '../motor'
import { walkHeight } from '../walkHeight'

const cos = Math.cos(arcadeYaw),
  sin = Math.sin(arcadeYaw)
const maxSteer = 0.6

// Aim through the opening the walker is already approaching. There is a
// fixed glass screen on each side of the main pair. Never steer across one.
function lane(u: number) {
  const x = Math.abs(u)
  const flank = doorHalf + doorGuard.width
  const margin = radius + 0.14
  if (x < doorHalf - 0.1) return clamp(u, margin - doorHalf, doorHalf - margin)
  if (x > flank + 0.1 && x < doorSide - 0.1) return Math.sign(u) * clamp(x, flank + margin, doorSide - margin)
}

// Local to the pilot. Supply a few ordinary walking velocities through
// the doors, leaving Rapier, camera aim and transmitted poses in charge.
export function arcadeCrossing() {
  let guide: { side: number; aim: number; pace: number; start: number; time: number } | undefined
  function cancel() {
    guide = undefined
  }
  function step(p: Pose, dx: number, dz: number, forward: number, speed: number, dt: number) {
    if (!guide && (forward < 0.4 || Math.abs(p.x - doorPoint[0]) > 6 || Math.abs(p.z - doorPoint[1]) > 6))
      return
    const [u, v] = doorLocal(p.x, p.z)
    const side = guide?.side ?? Math.sign(v)
    const gap = side * v
    const stop = side > 0 ? 1.32 : doorGuard.depth + 0.5
    const remaining = gap + stop
    if (
      gap > (side > 0 ? doorApproach.street : doorApproach.hall) ||
      remaining <= 0.012 ||
      Math.abs(p.y - walkHeight(p.x, p.z)) > 0.09
    )
      return cancel()
    const toward = -side * (dx * sin + dz * cos)
    const effort = Math.hypot(dx, dz)
    const approach = Math.max(0, gap - (side > 0 ? doorGuard.depth : doorHalfDepth))
    if (!guide) {
      // Require forward travel aligned with a gap. Looking through the
      // glass, edging sideways or passing on the pavement cannot engage it.
      if (Math.abs(u) > lobbyWidth || effort === 0 || toward < 0.86 * effort) return
      const aim = lane(u + ((dx * cos - dz * sin) * approach) / toward)
      if (aim === undefined) return
      guide = { side, aim, pace: Math.min(4, speed), start: remaining, time: 0 }
    } else if (effort > 0.15 && (forward <= 0 || toward < 0.8 * effort)) return cancel()

    // Key/stick release completes the step. Respect slower walking
    // settings, easing a sprint into the crossing and back out if held.
    const { pace, aim, start } = guide
    guide.time += dt
    // A diagonal walk is longer than its projection onto the door axis.
    if (guide.time > (start * Math.hypot(1, maxSteer)) / pace + 0.85) return cancel()
    const blend = Math.min(1, guide.time / 0.16, remaining / 0.65)
    const velocity =
      effort > 0.15 ? pace * blend + effort * (1 - blend) : Math.min(pace, Math.sqrt(40 * remaining))
    const steer = clamp((aim - u) / Math.max(0.38, approach - radius), -maxSteer, maxSteer)
    const along = Math.min(remaining / dt, velocity / Math.hypot(1, steer))
    return { x: along * (steer * cos - side * sin), z: along * (-steer * sin - side * cos) }
  }
  return { step, cancel }
}
