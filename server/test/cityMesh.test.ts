import assert from 'node:assert/strict'
import { test } from 'node:test'
import R from '@dimforge/rapier3d-compat'
import { ShapeUtils, Vector2 } from 'three'
import { cityCollision, collisionTrimesh } from '../../client/src/three/CitySurface'
import { overhead } from '../../client/src/three/regional/openings'

test('The fixed city mesh can be inspected after the physics world is released', async () => {
  await R.init()
  const surface = cityCollision()
  function inspect() {
    const world = new R.World({ x: 0, y: -20, z: 0 })
    try {
      const body = world.createRigidBody(R.RigidBodyDesc.fixed())
      surface.attach(world, R, body)
      world.step()
      assert.ok(world.castRay(new R.Ray({ x: 0, y: 100, z: 0 }, { x: 0, y: -1, z: 0 }), 150, true))
      const shape = body.collider(0).shape
      assert.ok(shape instanceof R.TriMesh)
      return shape
    } finally {
      world.free()
    }
  }

  const a = inspect()
  // Queries use WASM. A JS inspector can access either writable field first.
  assert.ok(Object.getOwnPropertyDescriptor(a, 'vertices')?.get)
  assert.ok(Object.getOwnPropertyDescriptor(a, 'indices')?.get)
  const expected = collisionTrimesh([])
  const indices = a.indices
  const vertices = a.vertices
  assert.deepEqual(indices, expected.indices)
  assert.deepEqual(vertices, expected.vertices)
  assert.equal(a.indices, indices)
  assert.equal(a.vertices, vertices)
  const b = inspect()
  const replacement = new Float32Array([1, 2, 3])
  b.vertices = replacement
  assert.equal(b.vertices, replacement)
  assert.deepEqual(b.indices, indices)
})

test('Storeys over open ground close all their area, whatever their number of corners', async () => {
  await R.init()
  const world = new R.World({ x: 0, y: -20, z: 0 })
  try {
    cityCollision().attach(world, R)
    world.step()
    assert.ok(overhead.some((o) => o.roof.length !== 4))
    for (const { roof, low } of overhead)
      for (const corners of ShapeUtils.triangulateShape(
        roof.map(([x, z]) => new Vector2(x, z)),
        []
      )) {
        const [x, z] = [0, 1].map((axis) => corners.reduce((sum, i) => sum + roof[i][axis] / 3, 0))
        const hit = world.castRay(new R.Ray({ x, y: low - 0.02, z }, { x: 0, y: 1, z: 0 }), 0.05, true)
        assert.ok(hit, `no ceiling ${low.toFixed(2)} m up at ${x.toFixed(1)}, ${z.toFixed(1)}`)
      }
  } finally {
    world.free()
  }
})
