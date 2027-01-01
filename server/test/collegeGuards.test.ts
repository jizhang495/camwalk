import assert from 'node:assert/strict'
import { test } from 'node:test'
import R from '@dimforge/rapier3d-compat'
import { spawn, terrainHeight } from '@camwalk/shared'
import { walkingRoute } from '../../client/src/geo/walkingRoute'
import { xuBench } from '../../client/src/geo/xuZhimo'
import { cityCollision, fountain } from '../../client/src/three/CitySurface'
import { walks } from '../../client/src/three/coveredWalks'
import { buildingLevel } from '../../client/src/three/foundations'
import { axisHeight, halfHeight, pedestrian, radius } from '../../client/src/three/motor'
import { streetClear } from '../../client/src/three/streetPlan'
import { walkHeight } from '../../client/src/three/walkHeight'

test('Jump guards and walkable surfaces', async (t) => {
  await R.init()
  const world = new R.World({ x: 0, y: -20, z: 0 })
  cityCollision().attach(world, R)
  const body = world.createRigidBody(R.RigidBodyDesc.kinematicPositionBased())
  const capsule = world.createCollider(R.ColliderDesc.capsule(halfHeight, radius), body)
  const motor = pedestrian(world)
  t.after(() => {
    motor.dispose()
    world.free()
  })
  world.step()

  // Midpoints and outward normals of the modelled leading edges.
  const steps = [
    [-76.846, 34.046, 0.098, 0.9952], // Wilkins Hall
    [-69.2, 7.128, -0.1019, -0.9948],
    [17.845, 123.863, -0.98, 0.1991], // Corpus gate
  ]
  await t.test('College steps and low walls stop walkers without catching the camera above them', () => {
    for (const [x, z, dx, dz] of steps) {
      assert.ok(!streetClear(x, z))
      assert.ok(streetClear(x, z, 0.12, true))
      const start = { x: x + dx * 0.62, y: walkHeight(x, z) + 0.35, z: z + dz * 0.62 }
      assert.ok(streetClear(start.x, start.z))
      const ray = new R.Ray(start, { x: -dx, y: 0, z: -dz })
      const hit = world.castRay(ray, 0.8, true)
      assert.ok(hit && Math.abs(hit.timeOfImpact - 0.62) < 0.02)
      assert.equal(world.castRay(ray, 0.8, true, R.QueryFilterFlags.EXCLUDE_SENSORS), null)
    }
    // Look into the chapel lawn across the midpoint of St John's low
    // wall. Only a jump guard should be present above the coping.
    const x = 44.28,
      z = -460.66
    const y = walkHeight(x, z)
    const direction = { x: -0.88885, y: 0, z: -0.45822 }
    const ray = new R.Ray({ x: x - direction.x, y: y + 1.13, z: z - direction.z }, direction)
    const guard = world.castRay(ray, 1.4, true)
    assert.ok(guard && Math.abs(guard.timeOfImpact - 1) < 0.02)
    assert.equal(world.castRay(ray, 1.4, true, R.QueryFilterFlags.EXCLUDE_SENSORS), null)
    ray.origin.y = y + 0.45
    const stone = world.castRay(ray, 1.4, true, R.QueryFilterFlags.EXCLUDE_SENSORS)
    assert.ok(stone && Math.abs(stone.timeOfImpact - 1) < 0.02)

    // The low sill at A is still reachable, as is the enclosed path
    // alongside the stepped door at the other side of this wing.
    assert.ok(!streetClear(-25.056, 6.514))
    assert.ok(streetClear(-23.97, 6.12, 0.36))
    const approach = walkingRoute([-24.56, 0.06], [-23.97, 6.12]).at(-1)!
    assert.ok(Math.hypot(approach[0] + 23.97, approach[1] - 6.12) < 0.2)
    assert.ok(walkingRoute([-28.33, 22.2], [-23.3, 21.75]).length > 1)
    assert.ok(walkingRoute([-23.3, 21.75], [-28.33, 22.2]).length > 1)
  })

  function jump(x: number, z: number, vx = 0, vz = 0, { held = true, lift = 0 } = {}) {
    // Use the lower level where the railway passes under Mill Road.
    const p = { ...spawn('parade', 0), x, z, y: walkHeight(x, z, terrainHeight(x, z)) + lift }
    motor.place(body, p)
    world.step()
    const path = []
    for (let i = -12; i < 90; i++) {
      const moving = i >= 0 && i < 50
      motor.move(body, capsule, p, moving ? vx : 0, moving ? vz : 0, i === 0 && 'variable', held)
      world.step()
      if (i >= 0) path.push({ x: p.x, y: p.y, z: p.z })
    }
    return path
  }

  await t.test('A held jump cannot cross closed steps, college fences or railway fences', () => {
    // Start 2.9 m along the outward normal so the capsule arrives near the apex.
    for (const [x, z, dx, dz] of [
      ...steps,
      [44.28, -460.66, 0.88885, 0.45822], // St John’s chapel lawn
      [-251.6005, 37.1565, 0.9722, 0.234], // Xu memorial garden
      // Same jump site projected onto the surveyed railway fence from
      // [1365.3, 1116.5] to [1291.4, 1284.7], 11 cm west of the old line.
      [1332.8506, 1190.3563, -0.91553, -0.40225],
      [1628.0569, 601.998, 0.904, 0.429], // fence join under Mill Road
    ]) {
      const path = jump(x + 2.9 * dx, z + 2.9 * dz, -7.3 * dx, -7.3 * dz)
      const gap = Math.min(...path.map((p) => (p.x - x) * dx + (p.z - z) * dz))
      assert.ok(gap > 0.3 && gap < 0.4, 'Fence clearance ' + gap + ' at ' + [x, z])
      const peak = Math.max(...path.map((p) => p.y))
      assert.ok(peak > path[0].y + 1.1, 'Missed jump at ' + [x, z])
    }
  })

  await t.test('Jumping from a cycle stand cannot clear the Hobson Street wall', () => {
    // Settle on the 79.5 cm stand in Christ’s cycle court, facing w147488083.
    const path = jump(284.2767, -282.8062, -3.95, 0.629, { lift: 0.82 })
    const peak = Math.max(...path.map((p) => p.y))
    assert.ok(peak > walkHeight(284.2767, -282.8062) + 1.9)
    assert.ok(path.every((p) => p.x > 282.8))
  })

  await t.test('The McGrath and Waterstones passages stop the capsule at the soffit', () => {
    for (const id of ['w157588872', 'w135595983']) {
      const { mouth, exit, clearance } = walks[id]
      const path = jump((mouth[0] + exit[0]) / 2, (mouth[1] + exit[1]) / 2)
      const peak = Math.max(...path.map((p) => p.y))
      assert.ok(peak > path[0].y + 0.7, id)
      assert.ok(peak + 2 * axisHeight <= buildingLevel(id) + clearance + 0.01, id)
    }
  })

  await t.test('Both a tap and a hold clear the garden bench and land back on the path', () => {
    const [x, z] = xuBench
    for (const held of [false, true]) {
      const end = jump(x - 2.9, z, 7.3, 0, { held }).at(-1)!
      assert.ok(end.x > x + 1 && Math.abs(end.y - walkHeight(end.x, end.z)) < 0.04)
    }
  })

  await t.test('A held jump cannot land inside the market fountain', () => {
    const [x, z] = fountain
    const rim = walkHeight(x, z) + 1.36
    for (const p of jump(x + 4.85, z, -7.3))
      assert.ok(Math.hypot(p.x - x, p.z - z) > 1.8 || p.y >= rim - 0.03, 'Fell into the market fountain')
  })
})
