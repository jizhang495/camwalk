import assert from 'node:assert/strict'
import { test } from 'node:test'
import R from '@dimforge/rapier3d-compat'
import { ShapeUtils, Vector2 } from 'three'
import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../client/src/geo'
import { cityCollision, collisionTrimesh } from '../../client/src/three/CitySurface'
import { foundationLevel } from '../../client/src/three/foundations'
import { deck, deckPosts, flatsAt, portLevel } from '../../client/src/three/regional/castleRowPlan'
import { headroom, openGround } from '../../client/src/three/regional/estatePlan'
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
    const bent = [...openGround].flatMap(([f, { ceilings }]) =>
      ceilings.filter((r) => r.length !== 4).map((roof) => ({ roof, low: foundationLevel(f) + headroom }))
    )
    assert.ok(bent.length, 'the way beside the Mitre has five corners')
    for (const { roof, low } of [...overhead, ...bent])
      // A point near each corner, since a gap can miss the middles of all triangles.
      for (const corners of ShapeUtils.triangulateShape(
        roof.map(([x, z]) => new Vector2(x, z)),
        []
      ))
        for (const near of corners) {
          const [x, z] = [0, 1].map((axis) =>
            corners.reduce((sum, i) => sum + roof[i][axis] * (i === near ? 0.8 : 0.1), 0)
          )
          const hit = world.castRay(new R.Ray({ x, y: low - 0.02, z }, { x: 0, y: 1, z: 0 }), 0.05, true)
          assert.ok(hit, `no ceiling ${low.toFixed(2)} m up at ${x.toFixed(1)}, ${z.toFixed(1)}`)
        }
    // The posts of the deck on Castle Row stop a walker below it and on it.
    for (const u of deckPosts) {
      const [x, z]: Vec2 = flatsAt(u, deck.out + 0.06),
        [a, b]: Vec2 = flatsAt(u, deck.out - 0.5),
        way = { x: (x - a) / 0.56, y: 0, z: (z - b) / 0.56 },
        floor = portLevel() + deck.level
      for (const y of [terrainHeight(x, z) + 0.4, (terrainHeight(x, z) + floor) / 2, floor - 0.35, floor + 1.4])
        assert.ok(
          world.castRay(new R.Ray({ x: a, y, z: b }, way), 0.55, true),
          `post at ${u}, ${y.toFixed(2)} m`
        )
    }
  } finally {
    world.free()
  }
})
