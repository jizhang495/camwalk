import { clamp, type Pose } from '@camwalk/shared'
import {
  arcadeYaw,
  doorApproach,
  doorHalf,
  doorHalfDepth,
  doorLocal,
  doorPoint,
  doorScreenWidth,
  doorSide,
  doorSwingDepth,
  lobbyWidth,
} from '../arcadePlan'
import { clearance, radius } from '../motor'
import { walkHeight } from '../walkHeight'

const cos = Math.cos(arcadeYaw),
  sin = Math.sin(arcadeYaw)
const lead = radius + 2 * clearance
const brakingTime = 0.18

// Aim through the opening the walker is already approaching. There is a
// fixed glass screen on each side of the main pair. Never steer across one.
function lane(u: number, approach: number, slope: number) {
  const projected = u + slope * approach
  const x = Math.abs(projected)
  const flank = doorHalf + doorScreenWidth
  // Interpolated walkers cut the corner on an oblique approach. Leave
  // extra room for that turn unless already between the open leaves.
  const margin = Math.min(2 * radius, lead + approach, radius + 0.14 + lead * Math.abs(slope))
  if (x < doorHalf - 0.1) return clamp(projected, margin - doorHalf, doorHalf - margin)
  if (x > flank + 0.1 && x < doorSide - 0.1)
    return Math.sign(projected) * clamp(x, flank + margin, doorSide - margin)
}

// Local to the pilot. Supply a few ordinary walking velocities through
// the doors, leaving Rapier, camera aim and transmitted poses in charge.
export function arcadeCrossing() {
  let guide: { side: number; aim: number; pace: number; budget: number } | undefined
  function cancel() {
    guide = undefined
  }
  function step(p: Pose, dx: number, dz: number, forward: number, strafe: number, dt: number) {
    const held = forward >= 0.4
    if (!guide && (!held || Math.abs(p.x - doorPoint[0]) > 6 || Math.abs(p.z - doorPoint[1]) > 6)) return
    // On an angled approach a deliberate sidestep can still point
    // through the opening. Yield to it, allowing a small stick offset.
    if (Math.abs(strafe) > 0.2 || forward < 0) return cancel()
    const [u, v] = doorLocal(p.x, p.z)
    const side = guide?.side ?? Math.sign(v)
    const gap = side * v
    const stop = side > 0 ? 1.32 : doorSwingDepth + 0.5
    const remaining = gap + stop
    if (
      gap > (side > 0 ? doorApproach.street : doorApproach.hall) ||
      remaining <= 0.012 ||
      Math.abs(p.y - walkHeight(p.x, p.z)) > 0.09
    )
      return cancel()
    const toward = -side * (dx * sin + dz * cos)
    const effort = Math.hypot(dx, dz)
    const approach = Math.max(0, gap - (side > 0 ? doorSwingDepth : doorHalfDepth))
    if (!guide) {
      // Require forward travel aligned with a gap. Looking through the
      // glass, edging sideways or passing on the pavement cannot engage it.
      if (Math.abs(u) > lobbyWidth || effort === 0 || toward < 0.86 * effort) return
      const aim = lane(u, approach, (dx * cos - dz * sin) / toward)
      if (aim === undefined) return
      // Limit a blocked crossing by distance so changing sprint speed
      // midway never expires a valid crossing. Allow for diagonal travel.
      guide = { side, aim, pace: effort, budget: remaining + Math.abs(aim - u) + 0.85 }
    } else if (effort > 0.15 && (forward === 0 || toward < 0.8 * effort)) return cancel()

    // Line up a capsule radius before the leading corner. A close start
    // can require stepping sideways first. As the lane clears, increase
    // the forward component and ease back onto the door axis.
    const across = guide.aim - u
    const ahead = Math.max(0, approach - lead, lead - Math.abs(across))
    const length = Math.hypot(across, ahead)
    if (held) guide.pace = effort
    let speed = guide.pace
    if (!held && ahead > 0) {
      // Only brake on release. A held stride can pass the handover point.
      const distance = (remaining * length) / ahead
      speed = Math.min(speed, Math.sqrt((2 * speed * distance) / brakingTime), distance / dt)
    }
    guide.budget -= speed * dt
    if (guide.budget < 0) return cancel()
    const scale = speed / length
    return { x: scale * (across * cos - side * ahead * sin), z: scale * (-across * sin - side * ahead * cos) }
  }
  return { step, cancel }
}
