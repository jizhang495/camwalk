import type Rapier from '@dimforge/rapier3d-compat'
import type { BicycleState, Pose } from '@camwalk/shared'
import { axisHeight, halfHeight, radius } from './motor'
import { clearLanding, probeFloor } from './navigation'
import { streetClear } from './streetPlan'

type Point = Pick<Pose, 'x' | 'y' | 'z'>
const upright = { x: 0, y: 0, z: 0, w: 1 }
// The parked rigid body remains in Rapier's queries for the step in which
// it is hidden. Ignore it as soon as the rider takes the bicycle.
const active = (collider: Rapier.Collider) => collider.parent()?.isEnabled() !== false

// The walker motor still handles the rider's capsule and ground contact.
// Cover the leading wheel up to this step's endpoint, above kerb height.
// A turn in place or a landing needs room at both ends of the frame.
export function bicycleClearPath(
  world: Rapier.World,
  rapier: typeof Rapier,
  player: Rapier.RigidBody,
  at: Point,
  yaw: number,
  distance: number
) {
  const reach = 0.88 + Math.abs(distance)
  const offset = Math.sign(distance) * reach * 0.5
  return !world.intersectionWithShape(
    { x: at.x - offset * Math.sin(yaw), y: at.y + 0.72, z: at.z - offset * Math.cos(yaw) },
    { x: 0, y: Math.sin(yaw / 2), z: 0, w: Math.cos(yaw / 2) },
    new rapier.Cuboid(0.18, 0.42, distance ? reach * 0.5 : reach),
    undefined,
    undefined,
    undefined,
    player,
    active
  )
}

// After testing the standing capsule for a Blink or mount, check that
// neither wheel would hang over a ledge or land in the river.
export function bicycleFits(
  world: Rapier.World,
  rapier: typeof Rapier,
  player: Rapier.RigidBody,
  at: Point,
  yaw: number
) {
  if (!bicycleClearPath(world, rapier, player, at, yaw, 0)) return false
  for (const hub of [-0.536, 0.536]) {
    const x = at.x + hub * Math.sin(yaw)
    const z = at.z + hub * Math.cos(yaw)
    if (!streetClear(x, z, 0.18, false, at.y)) return false
    const floor = probeFloor(world, rapier, x, z, at.y)
    if (!floor || Math.abs(floor.y - at.y) > 0.35) return false
  }
  return true
}

// Local offsets from the frame. A bicycle pushed against a wall may have
// to be pulled out a little to leave room for the rider. When getting off,
// leave at least the parked collider's width plus the walking radius.
const mountOffsets = [
  [0, 0],
  [0.4, 0],
  [-0.4, 0],
  [0.8, 0],
  [-0.8, 0],
  [0, 0.8],
  [0, -0.8],
]
const dismountOffsets = [
  [-0.72, 0],
  [0.72, 0],
  [-0.72, 0.6],
  [0.72, 0.6],
  [-0.72, -0.6],
  [0.72, -0.6],
  [0, 1.25],
  [0, -1.25],
]

function transfer(
  world: Rapier.World,
  rapier: typeof Rapier,
  player: Rapier.RigidBody,
  from: Point,
  yaw: number,
  mount: boolean
): Point | undefined {
  const c = Math.cos(yaw)
  const s = Math.sin(yaw)
  const body = new rapier.Capsule(halfHeight, radius + 0.01)
  for (const [side, along] of mount ? mountOffsets : dismountOffsets) {
    const x = from.x + side * c + along * s
    const z = from.z - side * s + along * c
    if (!clearLanding([x, z], undefined, from.y)) continue
    const floor = probeFloor(world, rapier, x, z, from.y)
    if (!floor || Math.abs(floor.y - from.y) > 0.4) continue
    const y = floor.y + 0.02 + body.radius * (1 / floor.normal.y - 1)
    const centre = { x, y: y + axisHeight, z }
    if (world.intersectionWithShape(centre, upright, body, undefined, undefined, undefined, player, active))
      continue
    // A free endpoint alone would let the rider step through a thin wall.
    if (
      (side || along) &&
      world.castShape(
        { x: from.x, y: from.y + axisHeight, z: from.z },
        upright,
        { x: x - from.x, y: y - from.y, z: z - from.z },
        new rapier.Capsule(0.32, 0.2),
        0,
        1,
        false,
        undefined,
        undefined,
        undefined,
        player,
        active
      )
    )
      continue
    const point = { x, y, z }
    if (!mount || bicycleFits(world, rapier, player, point, yaw)) return point
  }
}

export function mountPoint(
  world: Rapier.World,
  rapier: typeof Rapier,
  player: Rapier.RigidBody,
  bike: BicycleState
) {
  return transfer(world, rapier, player, bike, bike.yaw, true)
}

export function dismountPoint(
  world: Rapier.World,
  rapier: typeof Rapier,
  player: Rapier.RigidBody,
  pose: Pose
) {
  return transfer(world, rapier, player, pose, pose.bodyYaw ?? pose.yaw, false)
}
