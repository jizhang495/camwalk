import assert from 'node:assert/strict'
import { test } from 'node:test'
import R from '@dimforge/rapier3d-compat'
import { Vector3 } from 'three'
import type { Vec2 } from '../../client/src/geo'
import { arcadeFloor, hallPoint } from '../../client/src/three/arcadePlan'
import { cameraRadius, sweepCamera } from '../../client/src/three/cameraArm'
import { arcadeSeats } from '../../client/src/three/grandArcade/arcadeSeats'
import { arcadeSurfaces } from '../../client/src/three/grandArcade/collision'
import {
  costaAisle,
  costaHatch,
  courtFixtures,
  escalator,
  terrace,
} from '../../client/src/three/grandArcade/courtFixtures'
import { escalatorPoint } from '../../client/src/three/grandArcade/escalators'
import { shopWalkers } from '../../client/src/three/grandArcade/shopWalkers'
import { gravity, halfHeight, pedestrian, radius, standingEyeHeight } from '../../client/src/three/motor'
import { regionalFurniture, streetClear } from '../../client/src/three/streetPlan'
import { walkHeight } from '../../client/src/three/walkHeight'

const local = (x: number, z: number) => escalatorPoint(escalator, terrace.x + x, terrace.z + z)
const seats = arcadeSeats.filter((v) => v.section === 'court')

// The ground floor and flights are part of the arcade mesh. The chairs
// and screens join it separately as street furniture in CitySurface.
function court(world: R.World) {
  const points: number[] = []
  function wall([x, z]: Vec2, [u, v]: Vec2, high: number, low: number, top = high, base = low) {
    points.push(x, low, z, u, base, v, u, top, v, x, low, z, u, top, v, x, high, z)
  }
  arcadeSurfaces(
    () => {},
    wall,
    (a, b, c) => points.push(...a, ...b, ...c),
    () => {}
  )
  const ids = new Set(courtFixtures.map((f) => f.id))
  for (const { id, points: ring, height } of regionalFurniture) {
    if (!ids.has(id)) continue
    const [a, , c] = ring
    const y = walkHeight((a[0] + c[0]) / 2, (a[1] + c[1]) / 2)
    ring.forEach((p, i) => wall(p, ring[(i + 1) % 4], y + height, y - 0.25))
    for (const i of [3, 2, 1, 3, 1, 0]) points.push(ring[i][0], y + height, ring[i][1])
  }
  const faces = Uint32Array.from({ length: points.length / 3 }, (_, i) => i)
  world.createCollider(R.ColliderDesc.trimesh(Float32Array.from(points), faces))
}

test('Walk through the Costa terrace to the hatch and return by the opening between the tables', async (t) => {
  await R.init()
  const world = new R.World({ x: 0, y: gravity, z: 0 })
  court(world)
  const motor = pedestrian(world)
  const body = world.createRigidBody(R.RigidBodyDesc.kinematicPositionBased())
  const capsule = world.createCollider(R.ColliderDesc.capsule(halfHeight, radius), body)
  t.after(() => {
    motor.dispose()
    world.free()
  })
  function walk(path: Vec2[]) {
    const [x, z] = hallPoint(...path[0])
    const p = { x, z, y: arcadeFloor, yaw: 0, pitch: 0 }
    motor.place(body, p)
    world.step()
    for (const target of path.slice(1)) {
      const [u, v] = hallPoint(...target)
      const dx = u - p.x,
        dz = v - p.z
      const ticks = Math.ceil(Math.hypot(dx, dz) / (4 * world.timestep))
      const duration = ticks * world.timestep
      for (let i = 0; i < ticks; i++) {
        motor.move(body, capsule, p, dx / duration, dz / duration, false)
        world.step()
        assert.ok(Math.abs(p.y - arcadeFloor) < 0.03, 'left the paving')
        assert.ok(streetClear(p.x, p.z, radius, false, p.y), 'walk and map disagree')
      }
      assert.ok(Math.hypot(p.x - u, p.z - v) < 0.035, 'obstruction on approach to ' + target)
    }
  }
  walk([...costaAisle, local(0, 3.98), local(0, 0), costaAisle[0]])
  // Leave a few cm between the shoulder and either end post.
  for (const side of [-1, 1]) {
    walk([local(-3, side * 0.51), local(2.86, side * 0.51)])
    walk([local(side * 0.36, 0), local(side * 0.36, 3.98)])
  }
  const ball = new R.Ball(cameraRadius)
  function sweep(from: Vec2, to: Vec2, height: number) {
    const [x, z] = hallPoint(...from)
    const [u, v] = hallPoint(...to)
    const eye = new Vector3(x, arcadeFloor + height, z)
    return sweepCamera(world, R, eye, new Vector3(u - x, 0, v - z), ball, body)
  }
  // A low chase camera can pass between the openings, yet still catches
  // actual furniture and the escalator wall behind the counter.
  assert.equal(sweep(local(-3, 0), local(2.86, 0), 0.59), 1)
  assert.equal(sweep(local(0, 0), local(0, 3.98), 0.59), 1)
  assert.ok(sweep(costaHatch, escalatorPoint(escalator, -1, 1.975), 0.8) < 0.6)
  for (const { x, z, chairs, guest } of terrace.tables) {
    const outside = local(Math.sign(x) * 3, z)
    assert.ok(sweep(outside, local(x, z), 0.8) < 0.55, 'missing side rail')
    assert.ok(sweep(local(0, z), local(x, z), 0.55) < 0.8, 'missing table')
    assert.equal(sweep(local(0, z), outside, standingEyeHeight), 1)
    for (const chair of chairs)
      assert.equal(streetClear(...hallPoint(...local(chair.x, chair.z)), 0.1, false, arcadeFloor), false)
    assert.ok(sweep(local(0, guest.z), local(guest.x, guest.z), 1.18) < 1, 'occupied chair')
  }
})

test('Costa visitors fit their chairs and stay clear of the aisles and passing shoppers', () => {
  assert.deepEqual(seats.map((s) => s.action).sort(), ['coffee', 'coffee', 'phone', 'read'])
  for (const table of terrace.tables) {
    const chair = table.chairs.find((c) => !c.armchair)!
    const [x, s] = local(chair.x, chair.z)
    const visitor = seats.find((v) => Math.hypot(v.x - x, v.s - s) < 0.1)
    assert.ok(visitor && visitor.seat === 0.5045)
    const [u, t] = local(table.x, table.z)
    const facing = (u - visitor.x) * Math.sin(visitor.yaw) - (t - visitor.s) * Math.cos(visitor.yaw)
    assert.ok(facing > 0.42, 'visitor turned away from the table')
    // In the seated pose the toes extend 14.8 cm past the ankle.
    // Check each sole against the wide bronze foot of the pedestal.
    const across = (u - visitor.x) * Math.cos(visitor.yaw) + (t - visitor.s) * Math.sin(visitor.yaw)
    for (const side of [-1, 1]) {
      const dx = Math.abs(across - 0.105 * side) - 0.059
      const dz = facing - (0.29 + 0.012 * side + 0.148)
      assert.ok(Math.hypot(Math.max(0, dx), Math.max(0, dz)) > 0.201, 'shoe intersects table base')
    }
  }
  const walk = shopWalkers()
  for (let i = 0; i < 440; i++) {
    for (const v of walk(i / 2)) {
      if (v.section !== 'court' || v.base > 1) continue
      for (const seat of seats) assert.ok(Math.hypot(v.x - seat.x, v.s - seat.s) > 0.76)
    }
  }
})
