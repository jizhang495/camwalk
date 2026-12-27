import assert from 'node:assert/strict'
import { test } from 'node:test'
import R from '@dimforge/rapier3d-compat'
import { arcadeFloor, hallLocal, hallPoint } from '../../client/src/three/arcadePlan'
import { arcadeHeight, arcadeLevelClear, arcadeSurfaces } from '../../client/src/three/grandArcade/collision'
import {
  inLibrary,
  libraryDoor,
  libraryFloor,
  libraryHeights,
  libraryLift,
} from '../../client/src/three/grandArcade/libraryPlan'
import { liftDepth, liftPoint } from '../../client/src/three/grandArcade/liftPlan'
import { rise } from '../../client/src/three/grandArcade/plan'

test('A library floor does not replace the shops or the passage underneath', () => {
  // Fisher Square passage, Holland & Barrett and the low end over F.Hinds.
  for (const [x, s, floors] of [
    [97, 116, 3],
    [106.175, 116, 3],
    [140.4, 115, 2],
  ]) {
    const p = hallPoint(x, s)
    const ground = arcadeFloor + rise(x, s)
    assert.ok(Math.abs(arcadeHeight(...p)! - ground) < 0.001)
    assert.ok(Math.abs(arcadeHeight(...p, ground)! - ground) < 0.001)
    for (const [i, h] of libraryHeights.entries()) {
      const y = arcadeFloor + h
      if (i >= floors) {
        assert.equal(arcadeHeight(...p, y), undefined)
        assert.equal(arcadeLevelClear(...p, 0.33, y), false)
      } else assert.ok(Math.abs(arcadeHeight(...p, y)! - y) < 0.001, 'floor ' + (i + 1) + ' at ' + p)
    }
  }
})

test('The library entrance and shaft stay clear of fixed walls and slabs', async (t) => {
  await R.init()
  const world = new R.World({ x: 0, y: -20, z: 0 })
  t.after(() => world.free())
  const vertices: number[] = []
  arcadeSurfaces(
    () => {},
    (a, b, high, low, top = high, base = low) => {
      const [x, z] = a,
        [u, v] = b
      // Check the actual sides above the shops and Fisher Square soffit.
      // None of their uprights should protrude into the reading rooms.
      const floor = arcadeFloor + libraryFloor
      if (Math.max(low, base) < floor - 0.15 && Math.min(high, top) > floor) {
        for (const k of [0, 0.25, 0.5, 0.75, 1]) {
          const p = hallLocal(x + k * (u - x), z + k * (v - z))
          assert.ok(!inLibrary(...p, 1, -0.01), 'wall through library at ' + p)
        }
      }
      vertices.push(x, low, z, u, base, v, u, top, v, x, low, z, u, top, v, x, high, z)
    },
    (a, b, c) => vertices.push(...a, ...b, ...c),
    () => {}
  )
  const indices = Uint32Array.from({ length: vertices.length / 3 }, (_, i) => i)
  world.createCollider(R.ColliderDesc.trimesh(Float32Array.from(vertices), indices))
  world.step()

  const { x, s, head, width } = libraryDoor
  const inside = hallPoint(x, s + 0.25)
  function across(offset: number, h: number) {
    const [a, b] = hallPoint(x + offset, s - 0.25)
    const [c, d] = hallPoint(x + offset, s + 0.25)
    const origin = { x: a, y: arcadeFloor + libraryFloor + h, z: b }
    return world.castRay(new R.Ray(origin, { x: c - a, y: 0, z: d - b }), 1, true)
  }
  for (const side of [-1, 1]) {
    assert.equal(across(side * (width / 2 - 0.01), head - 0.01), null)
    assert.ok(across(side * (width / 2 + 0.01), 1.6))
  }
  assert.ok(across(0, head + 0.01))
  assert.ok(arcadeLevelClear(...inside, 0.33, arcadeFloor + libraryFloor))

  const centre = hallPoint(...liftPoint(libraryLift, 0, -liftDepth / 2))
  // The shaft starts upstairs. Leave the ground to the city polygons.
  assert.equal(arcadeLevelClear(...centre, 0.33, arcadeFloor), undefined)
  assert.equal(arcadeLevelClear(...centre, 0.33), undefined)
  for (const h of libraryLift.stops) {
    const y = arcadeFloor + h
    assert.equal(arcadeHeight(...centre, y), undefined)
    assert.equal(arcadeLevelClear(...centre, 0.33, y), false)
    const ray = new R.Ray({ x: centre[0], y: y + 0.2, z: centre[1] }, { x: 0, y: -1, z: 0 })
    assert.equal(world.castRay(ray, 0.25, true), null, 'static floor through lift at ' + h)
  }
})
