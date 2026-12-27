import assert from 'node:assert/strict'
import { test } from 'node:test'
import R from '@dimforge/rapier3d-compat'
import { Raycaster, Texture, TextureLoader, Vector3 } from 'three'
import { arcadeFloor, hallLocal, hallPoint, hallYaw } from '../../client/src/three/arcadePlan'
import { arcadeHeight, arcadeLevelClear, arcadeSurfaces } from '../../client/src/three/grandArcade/collision'
import { libraryHeights, libraryStair } from '../../client/src/three/grandArcade/libraryPlan'
import { libraryStairs } from '../../client/src/three/grandArcade/libraryStairs'
import { build, disposeGroup } from '../../client/src/three/kit'
import { gravity, halfHeight, pedestrian, radius } from '../../client/src/three/motor'

const { left, right, near, far } = libraryStair
const centre = (near + far) / 2
const lane = (far - near) / 4
const middle = (left + right) / 2

test('Library stairs meet both floors and the half-landing with clear headroom on both sides', (t) => {
  t.mock.method(TextureLoader.prototype, 'load', () => new Texture())
  const model = build(libraryStairs)
  t.after(() => disposeGroup(model))
  model.updateMatrixWorld()
  const ray = new Raycaster(new Vector3(), new Vector3(0, -1, 0), 0, 2.2)
  for (let i = 1; i < libraryHeights.length; i++) {
    const low = arcadeFloor + libraryHeights[i - 1]
    const high = arcadeFloor + libraryHeights[i]
    for (const side of [-1, 1]) {
      const s = centre + side * lane
      let feet = low
      for (let j = -5; j <= 95; j++) {
        const x = left + ((right - left) * j) / 90
        const point = hallPoint(x, s)
        const label = 'flight ' + i + ' at ' + [x, s]
        const y = arcadeHeight(...point, feet)
        assert.ok(y !== undefined && y >= feet - 0.001 && y < feet + 0.055, 'discontinuity on ' + label)
        assert.equal(arcadeLevelClear(...point, radius, y), true, 'obstruction on ' + label)
        if (x <= left) assert.ok(Math.abs(y - low) < 0.001, 'start of ' + label)
        if (x >= right) assert.ok(Math.abs(y - high) < 0.001, 'end of ' + label)
        if (Math.abs(x - middle) <= 0.75)
          assert.ok(Math.abs(y - (low + high) / 2) < 0.001, 'landing of ' + label)
        feet = y
        if (x <= left || x >= right) continue
        // From above a standing head the first visible surface must be
        // a tread within half a riser of the smooth walking surface.
        ray.ray.origin.set(x, y - arcadeFloor + 2.1, -s)
        const hit = ray.intersectObject(model)[0]
        assert.ok(hit && Math.abs(hit.distance - 2.1) < 0.082, 'tread or headroom on ' + label)
      }
    }
  }
})

test('Library stair rails guard the centre, both sides and the unused ends of the well', () => {
  function blocked(x: number, s: number, height: number) {
    assert.equal(
      arcadeLevelClear(...hallPoint(x, s), radius, arcadeFloor + height),
      false,
      [x, s, height].join()
    )
  }
  for (const y of libraryHeights) {
    blocked(middle, near - 0.1, y)
    blocked(middle, far + 0.05, y)
  }
  for (let i = 1; i < libraryHeights.length; i++) {
    const y = (libraryHeights[i - 1] + libraryHeights[i]) / 2
    for (const s of [near + 0.2, centre, far - 0.2]) blocked(middle, s, y)
  }
  for (const s of [centre - lane, centre + lane]) {
    blocked(right + 0.1, s, libraryHeights[0])
    blocked(left - 0.1, s, libraryHeights[2])
  }
})

test('Walk and sprint both ways along both lanes of the stacked library stairs', async (t) => {
  await R.init()
  const world = new R.World({ x: 0, y: gravity, z: 0 })
  const points: number[] = []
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
  t.after(() => {
    motor.dispose()
    world.free()
  })
  for (let i = 1; i < libraryHeights.length; i++) {
    for (const s of [centre - lane, centre + lane]) {
      for (const speed of [4, 12.8]) {
        const [x, z] = hallPoint(left - 0.6, s)
        const low = arcadeFloor + libraryHeights[i - 1]
        const high = arcadeFloor + libraryHeights[i]
        const p = { x, z, y: low, yaw: hallYaw, pitch: 0 }
        motor.place(body, p)
        world.step()
        for (const dir of [1, -1]) {
          const target = dir === 1 ? right + 0.6 : left - 0.6
          const label = 'flight ' + i + ' lane ' + s + ' speed ' + dir * speed
          for (let tick = 0; ; tick++) {
            const [u, v] = hallLocal(p.x, p.z)
            if ((target - u) * dir < 0.06) break
            assert.ok(tick < 250 && Math.abs(v - s) < 0.08, 'blocked or deflected on ' + label)
            motor.move(
              body,
              capsule,
              p,
              dir * speed * Math.cos(hallYaw),
              -dir * speed * Math.sin(hallYaw),
              false
            )
            world.step()
            const y = arcadeHeight(p.x, p.z, p.y)
            assert.ok(y !== undefined && p.y > y - 0.035 && p.y < y + 0.13, 'lost footing on ' + label)
          }
          assert.ok(Math.abs(p.y - (dir === 1 ? high : low)) < 0.035, 'wrong floor after ' + label)
        }
      }
    }
  }
})
