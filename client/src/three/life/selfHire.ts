import { clamp, type Pose, type PuntPose } from '@camwalk/shared'
import { millBerth, millGate } from './millBerth'
import { overlapsGuide } from './puntSpace'
import { canFloat, puntClearance } from './puntWater'
import { reportStreetSound } from './sources'

export type VisitingPunts = Set<{ current: Pose }>

export function berthBusy(visitors: VisitingPunts) {
  for (const visitor of visitors) {
    const other = visitor.current.punt
    if (other && (other.x - millBerth.x) ** 2 + (other.z - millBerth.z) ** 2 < 7.5 ** 2) return true
  }
  return false
}

type Hull = Pick<PuntPose, 'x' | 'z' | 'yaw'>
const starboard = (p: Pose, b: Hull) => (p.x - b.x) * Math.cos(b.yaw) - (p.z - b.z) * Math.sin(b.yaw)
const aft = (p: Pose, b: Hull) => (p.x - b.x) * Math.sin(b.yaw) + (p.z - b.z) * Math.cos(b.yaw)

const moored = (b: Hull) => b.x === millBerth.x && b.z === millBerth.z
const bowFirst = (b: Hull) => Math.cos(b.yaw - millBerth.yaw) < 0

// Bring the last few feet alongside when the player lets go of the pole.
// Accept either end first, but only in the open slot opposite the gate.
function canMoor(b: Hull) {
  return (
    Math.abs(Math.cos(b.yaw - millBerth.yaw)) > 0.91 && Math.hypot(b.x - millBerth.x, b.z - millBerth.z) < 1.6
  )
}

function stand(p: Pose, boat: Hull, x: number, z: number) {
  p.x = boat.x + x * Math.cos(boat.yaw) + z * Math.sin(boat.yaw)
  p.z = boat.z - x * Math.sin(boat.yaw) + z * Math.cos(boat.yaw)
  const deck = clamp(Math.max(z - 1.8, -z - 2.6) / 0.38, 0, 1)
  const landing = clamp((Math.abs(z) - 3.55) / 0.45, 0, 1)
  p.y = 0.115 + 0.285 * deck - (0.4 - millGate.height) * landing
}

export function puntMode(p: Pose) {
  const b = p.punt
  if (!b) return
  if (b.control) return canMoor(b) && !moored(b) ? 'moor' : 'helm'
  if (aft(p, b) >= 2 && aft(p, b) <= 3.75) return moored(b) && !bowFirst(b) ? 'berth' : 'till'
  return moored(b) && bowFirst(b) ? 'bow' : 'deck'
}

export type PuntMode = ReturnType<typeof puntMode>

export function togglePunt(p: Pose) {
  const b = p.punt
  if (!b) return
  if (b.control) {
    if (canMoor(b)) {
      const yaw = millBerth.yaw - (bowFirst(b) ? Math.PI : 0)
      p.yaw += Math.atan2(Math.sin(yaw - b.yaw), Math.cos(yaw - b.yaw))
      Object.assign(b, millBerth, { yaw, speed: 0 })
    }
    b.control = false
    b.drive = b.steer = b.phase = b.stroke = b.low = 0
  } else {
    if (aft(p, b) < 2 || aft(p, b) > 3.75) return
    p.yaw = b.yaw
    p.pitch = -0.21
    b.control = true
  }
  stand(p, b, 0.27, 2.86)
  p.bodyYaw = b.yaw
}

function clear(x: number, z: number, yaw: number) {
  return canFloat(x, z, yaw) && !overlapsGuide(x, z, yaw)
}

function stroke(p: Pose, b: PuntPose, push: number, turn: number, dt: number) {
  // A tap completes a stroke. Only the planted part adds thrust. During
  // recovery the punt coasts, and steering trails the pole like a rudder.
  const drive = Math.abs(push) > 0.12 ? Math.sign(push) : 0
  if (drive && (!b.drive || b.drive !== drive)) {
    b.drive = drive
    b.phase = b.stroke = 0
  }
  if (b.drive) {
    b.phase += dt / 2.1
    if (b.phase >= 1) {
      b.phase = b.stroke = 0
      b.drive = 0
    } else if (b.phase < 0.53) {
      const effort = Math.sin((Math.PI * b.phase) / 0.53)
      b.speed += (b.drive > 0 ? 2.55 : -1.97) * effort * dt
    }
  }
  b.steer += (clamp(turn, -1, 1) - b.steer) * (1 - Math.exp(-10 * dt))
  if (Math.abs(b.steer) < 0.001) b.steer = 0
  if (!b.steer) return
  const delta = -0.74 * b.steer * dt
  if (clear(b.x, b.z, b.yaw + delta)) {
    b.yaw += delta
    p.yaw += delta
  }
}

// Fixed-step local deck movement. Rapier owns the shore and bridge decks,
// never the hull. Only the open gate can hand a walker between the two.
export function updatePunt(
  p: Pose,
  dx: number,
  dz: number,
  push: number,
  turn: number,
  dt: number,
  visitors?: VisitingPunts
) {
  let b = p.punt
  const boarding = !b
  if (!b) {
    if ((!dx && !dz) || Math.abs(p.z - millBerth.z) > 5 || Math.abs(p.x - millBerth.x) > 5) return
    const z = aft(p, millBerth)
    if (
      z < 3.7 ||
      z > 4.23 ||
      Math.abs(starboard(p, millBerth)) > 0.59 ||
      Math.abs(p.y - millGate.height) > 0.18 ||
      dx * Math.sin(millBerth.yaw) + dz * Math.cos(millBerth.yaw) >= -0.05 ||
      (visitors && berthBusy(visitors))
    )
      return
    b = p.punt = { ...millBerth, id: 0, control: false, phase: 0, stroke: 0, drive: 0, steer: 0, speed: 0, low: 0 }
  }
  const c = Math.cos(b.yaw),
    s = Math.sin(b.yaw)
  let x = starboard(p, b),
    z = aft(p, b)
  if (b.control) stroke(p, b, push, turn, dt)
  else {
    const step = dt * Math.min(1, 1.95 / Math.hypot(dx, dz))
    const end = moored(b) ? (bowFirst(b) ? -1 : 1) : 0
    const next = clamp(z + (dx * s + dz * c) * step, end < 0 ? -4.25 : -3.38, end > 0 ? 4.25 : 3.38)
    const width = next > 2 || next < -2.8 ? 0.44 : 0.23
    const side = clamp(x + (dx * c - dz * s) * step, -width, width)
    if (Math.hypot(side - x, next - z) > 0.0001) p.bodyYaw = b.yaw + Math.atan2(x - side, z - next)
    x = side
    z = next
    if (end * z >= 4.24) {
      stand(p, b, x, z)
      p.punt = undefined
      return 'landed'
    }
  }
  if (b.speed) {
    b.speed *= Math.exp(-(b.control ? 0.22 + Math.abs(b.speed) * 0.135 : 1.9) * dt)
    const distance = Math.abs(b.speed) < 0.015 ? 0 : b.speed * dt
    const nx = b.x - distance * Math.sin(b.yaw),
      nz = b.z - distance * Math.cos(b.yaw)
    if (distance && clear(nx, nz, b.yaw)) {
      b.x = nx
      b.z = nz
      if (b.drive) b.stroke += Math.abs(distance)
      reportStreetSound('punt', b.x, b.z, Math.abs(b.speed))
    } else b.speed = 0
  }
  if (b.control) {
    stand(p, b, 0.27, 2.86)
    p.bodyYaw = b.yaw
    const under = puntClearance(p.x, p.z, 3) < Infinity
    b.low = clamp(b.low + (under ? dt : -dt) * 2.7, 0, 1)
  } else stand(p, b, x, z)
  return boarding ? 'boarded' : 'aboard'
}
