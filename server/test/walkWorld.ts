import assert from 'node:assert/strict'
import { after, before } from 'node:test'
import R from '@dimforge/rapier3d-compat'
import { spawn } from '@camwalk/shared'
import type { Vec2 } from '../../client/src/geo'
import { distance } from '../../client/src/geo/walkingRoute'
import { halfHeight, pedestrian, radius } from '../../client/src/three/motor'
import { followRoute, safeLanding } from '../../client/src/three/navigation'
import { streetClear } from '../../client/src/three/streetPlan'
import { walkHeight } from '../../client/src/three/walkHeight'
import { attachWalkSurfaces } from '../../tools/verification/walkSurfaces.mjs'

// One solid city and one walker for a test file. The longest walks have files
// of their own, so that several processors can share them.
export let world: R.World, player: R.RigidBody, capsule: R.Collider, motor: ReturnType<typeof pedestrian>

/** Call once at the top of a test file. */
export function openCity() {
  before(async () => {
    await R.init()
    world = new R.World({ x: 0, y: -20, z: 0 })
    attachWalkSurfaces(world)
    player = world.createRigidBody(R.RigidBodyDesc.kinematicPositionBased())
    capsule = world.createCollider(R.ColliderDesc.capsule(halfHeight, radius), player)
    motor = pedestrian(world)
    world.step()
  })
  after(() => {
    motor?.dispose()
    world?.free()
  })
}

export function land(point: Vec2, referenceY?: number) {
  const to = safeLanding(world, R, player, point, referenceY)
  assert.ok(to, 'No landing near ' + point)
  const p = { ...spawn('parade', 0), x: to.x, y: to.y, z: to.z }
  motor.place(player, p)
  world.step()
  for (let i = 0; i < 30; i++) {
    motor.move(player, capsule, p, 0, 0, false)
    world.step()
    assert.ok(
      p.y >= walkHeight(p.x, p.z, referenceY) - 0.03 && Math.abs(p.y - to.y) < 0.1,
      'Missed ground at ' + JSON.stringify(p)
    )
  }
  assert.ok(streetClear(p.x, p.z))
  return { p, snapped: to.snapped }
}

/** Lands, follows the planned route on foot and stays on the ground all the way. */
export function assertGuidedWalk(
  start: Vec2,
  end: Vec2,
  speed: number,
  label: string,
  fromY?: number,
  toY?: number,
  path?: Vec2[]
) {
  const { p } = land(start, fromY)
  const guide = followRoute(p, end, toY, path)
  const upcoming = [...guide.waypoints()]
  const last = upcoming.at(-1)!
  assert.ok(distance([last[0], last[1]], end) < 1.5)
  assert.deepEqual([...guide.waypoints()], upcoming)
  const { yaw, pitch } = p
  const maxSteps = Math.max(12500, Math.ceil((distance(start, end) * 2.2) / (speed * world.timestep)))
  for (let i = 0; ; i++) {
    assert.ok(i < maxSteps, label)
    const move = guide.step(p, speed, world.timestep)
    assert.equal(p.yaw, yaw)
    assert.equal(p.pitch, pitch)
    if (typeof move === 'string') {
      assert.equal(move, 'arrived', label + ' at ' + JSON.stringify(p))
      assert.ok(distance([p.x, p.z], end) < 1.5, label)
      return p
    }
    assert.ok(Math.hypot(move.x, move.z) <= speed + 0.001)
    motor.move(player, capsule, p, move.x, move.z, false)
    world.step()
    const dy = p.y - walkHeight(p.x, p.z, p.y)
    assert.ok(dy >= -0.032 && dy < 0.2, label + ' off ground by ' + dy + ' at ' + JSON.stringify(p))
  }
}
