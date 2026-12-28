import type Rapier from '@dimforge/rapier3d-compat'
import type { BicycleState, Pose } from '@camwalk/shared'
import type { pedestrian } from './motor'
import { bicycleClearPath } from './bicycleGround'
import { pedal } from './bicycleMotion'

// Proximity is enough to offer the ride. Test between the walker and the
// handlebars, above the rack, so a wall or shop window still blocks use.
export function canReachBicycle(world: Rapier.World, R: typeof Rapier, p: Pose, bike: BicycleState) {
  const ray = new R.Ray(
    { x: p.x, y: p.y + 1.3, z: p.z },
    { x: bike.x - p.x, y: bike.y - p.y - 0.23, z: bike.z - p.z }
  )
  const fixed = R.QueryFilterFlags.ONLY_FIXED | R.QueryFilterFlags.EXCLUDE_SENSORS
  return !world.castRay(ray, 1, true, fixed)
}

export function rideBicycle(
  world: Rapier.World,
  R: typeof Rapier,
  motor: ReturnType<typeof pedestrian>,
  player: Rapier.RigidBody,
  capsule: Rapier.Collider,
  p: Pose,
  forward: number,
  right: number,
  walkingSpeed: number,
  fast: boolean,
  paused: boolean
) {
  const bike = p.bike!
  const dt = world.timestep
  let heading = p.bodyYaw ?? p.yaw
  if (paused) bike.speed = bike.lean = 0
  const turn = pedal(bike, forward, right, walkingSpeed, fast, dt)
  if (turn && bicycleClearPath(world, R, player, p, heading + turn, 0)) {
    heading += turn
    // Keep any deliberate look to the side relative to the handlebars.
    p.yaw += turn
  }
  if (bike.speed && !bicycleClearPath(world, R, player, p, heading, bike.speed * dt)) bike.speed = 0
  const x = -Math.sin(heading)
  const z = -Math.cos(heading)
  const beforeX = p.x
  const beforeZ = p.z
  motor.move(player, capsule, p, x * bike.speed, z * bike.speed, false)
  // Contact with a wall or kerb must not turn the handlebars. Drop momentum
  // if the standing capsule couldn't advance in the requested direction.
  p.bodyYaw = Math.atan2(-x, -z)
  const advance = (p.x - beforeX) * x + (p.z - beforeZ) * z
  if (Math.abs(advance) < Math.abs(bike.speed * dt) * 0.2) bike.speed = 0
}
