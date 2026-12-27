import assert from 'node:assert/strict'
import { test } from 'node:test'
import R from '@dimforge/rapier3d-compat'
import { Vector3 } from 'three'
import { arcadeFloor, hallPoint, hallYaw } from '../../client/src/three/arcadePlan'
import { cameraRadius, sweepCamera } from '../../client/src/three/cameraArm'
import { arcadeHeight, arcadeLevelClear, arcadeSurfaces } from '../../client/src/three/grandArcade/collision'
import { shopBrowser, shopStaff } from '../../client/src/three/grandArcade/retailLayout'
import { shopAt, shops } from '../../client/src/three/grandArcade/retailPlan'
import { shopPoint, thresholdDepth } from '../../client/src/three/grandArcade/retailTypes'
import {
  axisHeight,
  gravity,
  halfHeight,
  pedestrian,
  radius,
  standingEyeHeight,
} from '../../client/src/three/motor'

test('Walk both ways past each arcade shop jamb and stand beside the stock', async (t) => {
  await R.init()
  const world = new R.World({ x: 0, y: gravity, z: 0 })
  const points: number[] = []
  // Include the real partitions, shop thresholds and fixtures without loading the city.
  arcadeSurfaces(
    (ring, y) => {
      for (const i of [0, 1, 2, 0, 2, 3]) points.push(ring[i][0], y, ring[i][1])
    },
    ([x, z], [u, v], high, low, top = high, base = low) => {
      points.push(x, low, z, u, base, v, u, top, v, x, low, z, u, top, v, x, high, z)
    },
    (a, b, c) => points.push(...a, ...b, ...c),
    () => {}
  )
  const indices = Uint32Array.from({ length: points.length / 3 }, (_, i) => i)
  world.createCollider(R.ColliderDesc.trimesh(Float32Array.from(points), indices))
  const motor = pedestrian(world)
  const body = world.createRigidBody(R.RigidBodyDesc.kinematicPositionBased())
  const capsule = world.createCollider(R.ColliderDesc.capsule(halfHeight, radius), body)
  const ball = new R.Ball(cameraRadius)
  t.after(() => {
    motor.dispose()
    world.free()
  })
  world.step()

  const speed = 4
  const ticks = Math.round(2 / (speed * world.timestep))
  assert.ok(shops.some(shopStaff) && shops.some(shopBrowser))
  for (const shop of shops) {
    const { id, door, opening } = shop
    const point = (u: number, d: number) => hallPoint(...shopPoint(shop, u, d))
    const y = arcadeFloor + shop.base
    const yaw = hallYaw + shop.yaw
    const dx = -speed * Math.sin(yaw)
    const dz = -speed * Math.cos(yaw)
    for (const side of [-1, 0, 1]) {
      const label = id + ' lane ' + side
      // Allow just 4 cm between the shoulder and the actual jamb, including
      // on the narrow, off-centre and cross-sloping Lion Yard entrances.
      const u = door + side * (opening / 2 - radius - 0.04)
      const floor = (d: number) => {
        const h = arcadeHeight(...point(u, d), y)
        assert.ok(h !== undefined, label)
        return h
      }
      assert.ok(Math.abs(floor(-0.001) - floor(0.001)) < 0.001, label + ' step at the door')
      assert.ok(Math.abs(floor(thresholdDepth) - y) < 0.001, label + ' unlevel shop floor')
      const [x, z] = point(u, -1)
      const p = { x, y: floor(-1), z, yaw, pitch: 0 }
      motor.place(body, p)
      world.step()
      for (const dir of [1, -1]) {
        const walk = label + (dir > 0 ? ' entry' : ' exit')
        for (let tick = 0; tick < ticks; tick++) {
          const last = p.y
          motor.move(body, capsule, p, dir * dx, dir * dz, false)
          world.step()
          const h = arcadeHeight(p.x, p.z, p.y)
          assert.ok(h !== undefined && Math.abs(h - p.y) < 0.035, walk + ' lost footing')
          assert.ok(Math.abs(last - p.y) < 0.035, walk + ' sudden rise or fall')
        }
        const [tx, tz] = point(u, dir)
        assert.ok(Math.hypot(p.x - tx, p.z - tz) < 0.05, walk + ' obstructed')
        assert.equal(shopAt(p.x, p.z, p.y)?.id, dir > 0 ? id : undefined, walk)
      }

      // Sweep a two-metre section of the chase arm through the opening
      // and into the fixed glass on each side.
      const at = door + side * (opening / 2 + 0.06)
      const [a, b] = point(at, -1)
      const [c, d] = point(at, 1)
      const eye = new Vector3(a, y + standingEyeHeight, b)
      const reach = sweepCamera(world, R, eye, new Vector3(c - a, 0.25, d - b), ball, body)
      assert.ok(side ? reach > 0 && reach < 0.6 : reach === 1, label + ' camera')
    }

    for (const [role, spot] of Object.entries({ staff: shopStaff(shop), browser: shopBrowser(shop) })) {
      if (!spot) continue
      const label = id + ' ' + role
      const [x, z] = point(spot.u, spot.d)
      const centre = { x, y: y + axisHeight, z }
      const fixed = R.QueryFilterFlags.ONLY_FIXED
      const floor = world.castRay(new R.Ray(centre, { x: 0, y: -1, z: 0 }), 1, true, fixed)
      assert.ok(floor && Math.abs(floor.timeOfImpact - axisHeight) < 0.001, label + ' unsupported')
      assert.equal(shopAt(x, z, y)?.id, id, label)
      assert.equal(arcadeLevelClear(x, z, radius, y), true, label)
      assert.equal(world.intersectionWithShape(centre, capsule.rotation(), capsule.shape, fixed), null, label)
    }
  }
})
