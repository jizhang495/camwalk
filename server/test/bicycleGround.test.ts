import assert from 'node:assert/strict'
import { test } from 'node:test'
import R from '@dimforge/rapier3d-compat'
import { bicycleHomes, blinkRange, spawn } from '@camwalk/shared'
import { bicycleClearPath, bicycleFits, dismountPoint, mountPoint } from '../../client/src/three/bicycleGround'
import { rideBicycle } from '../../client/src/three/bicycleRide'
import { castTarget } from '../../client/src/three/groundWalk'
import { axisHeight, halfHeight, radius } from '../../client/src/three/motor'
import { walkHeight } from '../../client/src/three/walkHeight'
import { capsule, land, motor, openCity, player, world } from './walkWorld'

openCity()

test('Every loose bicycle leaves its stand and has space to set the rider down', () => {
  for (const [id, home] of bicycleHomes.entries()) {
    const { x, z, yaw } = home
    const y = walkHeight(x, z) + 0.02
    const bicycle = world.createRigidBody(
      R.RigidBodyDesc.dynamic()
        .setTranslation(x, y, z)
        .setRotation({
          x: 0,
          y: Math.sin(yaw / 2),
          z: 0,
          w: Math.cos(yaw / 2),
        })
    )
    world.createCollider(R.ColliderDesc.cuboid(0.177, 0.51, 0.842).setTranslation(0, 0.51, 0), bicycle)
    world.step()
    try {
      bicycle.setEnabled(false)
      const mount = mountPoint(world, R, player, { ...home, id, y })
      assert.ok(mount, 'No mount at stand ' + id)
      assert.ok(Math.hypot(mount.x - x, mount.z - z) < 1.25)
      assert.ok(bicycleClearPath(world, R, player, mount, yaw, 0.1), 'Cannot ride out of stand ' + id)
      const point = dismountPoint(world, R, player, { ...spawn('parade', 0), ...mount, bodyYaw: yaw })
      assert.ok(point, 'Cannot dismount at stand ' + id)
      bicycle.setTranslation(mount, true)
      bicycle.setEnabled(true)
      world.step()
      assert.equal(
        world.intersectionWithShape(
          { ...point, y: point.y + axisHeight },
          { x: 0, y: 0, z: 0, w: 1 },
          new R.Capsule(halfHeight, radius),
          undefined,
          undefined,
          undefined,
          player
        ),
        null,
        'Dismount must clear the parked bike at stand ' + id
      )
    } finally {
      world.removeRigidBody(bicycle)
      world.step()
    }
  }
})

test('Pedalling away from the first rack follows the bicycle even when looking back, then Blink clears both wheels', () => {
  const { x, z, yaw } = bicycleHomes[0]
  const start = mountPoint(world, R, player, { id: 0, x, z, yaw, y: walkHeight(x, z) })
  assert.ok(start)
  const p = { ...spawn('parade', 0), ...start, bodyYaw: yaw, bike: { id: 0, speed: 0, lean: 0 } }
  motor.place(player, p)
  world.step()
  for (let i = 0; i < 60; i++) {
    rideBicycle(world, R, motor, player, capsule, p, 1, 0, 4, false, false)
    world.step()
  }
  assert.ok(p.z > z + 2 && p.bike.speed > 4)
  const end = castTarget('blink', world, R, p, [-Math.sin(yaw), -Math.cos(yaw)], blinkRange, player, (at) =>
    bicycleFits(world, R, player, at, yaw)
  )
  assert.ok(end && end.z > p.z + 5)
  Object.assign(p, end)
  motor.place(player, p)
  world.step()
  assert.ok(dismountPoint(world, R, player, p))
})

test('A mounted Blink backs away from a wall where the rider would fit but the front wheel would not', () => {
  const { p } = land([5.45, -10])
  const wall = world.createCollider(
    R.ColliderDesc.cuboid(0.5, 1, 0.05).setTranslation(p.x, p.y + 1, p.z - blinkRange - 0.7)
  )
  try {
    world.step()
    const walk = castTarget('blink', world, R, p, [0, -1], blinkRange, player)
    assert.ok(walk && walk.z === p.z - blinkRange)
    const ride = castTarget('blink', world, R, p, [0, -1], blinkRange, player, (at) =>
      bicycleFits(world, R, player, at, 0)
    )
    assert.ok(ride && ride.z > walk.z + 0.2 && ride.z < walk.z + 0.4)
  } finally {
    world.removeCollider(wall, true)
    world.step()
  }
})

test('Wheel clearance rejects a wall beyond the rider, allows backing out and clears a kerb', () => {
  const { p } = land([5.45, -10])
  const obstacle = world.createCollider(
    R.ColliderDesc.cuboid(0.5, 0.5, 0.03).setTranslation(p.x, p.y + 0.5, p.z - 0.82)
  )
  try {
    world.step()
    assert.ok(!bicycleFits(world, R, player, p, 0))
    assert.ok(!bicycleClearPath(world, R, player, p, 0, 0.12))
    assert.ok(bicycleClearPath(world, R, player, p, 0, -0.06))
    obstacle.setTranslation({ x: p.x, y: p.y - 0.4, z: p.z - 0.82 })
    world.step()
    assert.ok(bicycleClearPath(world, R, player, p, 0, 0.12))
  } finally {
    world.removeCollider(obstacle, true)
    world.step()
  }
})

test('A rider in a narrow passage can dismount only if there is a reachable side', () => {
  const { p } = land([5.45, -10])
  p.bodyYaw = 0
  const walls = world.createRigidBody(R.RigidBodyDesc.fixed().setTranslation(p.x, p.y, p.z))
  try {
    for (const side of [-1, 1])
      world.createCollider(R.ColliderDesc.cuboid(0.015, 1, 1.5).setTranslation(side * 0.36, 1, 0), walls)
    world.step()
    const end = dismountPoint(world, R, player, p)
    assert.ok(end && Math.abs(end.z - p.z) > 1.16)
    for (const side of [-1, 1])
      world.createCollider(R.ColliderDesc.cuboid(1, 1, 0.015).setTranslation(0, 1, side * 0.9), walls)
    world.step()
    assert.equal(dismountPoint(world, R, player, p), undefined)
  } finally {
    world.removeRigidBody(walls)
    world.step()
  }
})
