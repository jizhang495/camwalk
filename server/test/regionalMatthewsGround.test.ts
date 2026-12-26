import assert from 'node:assert/strict'
import { test } from 'node:test'
import * as T from 'three'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { walkingRoute } from '../../client/src/geo/walkingRoute'
import { Kit } from '../../client/src/three/kit'
import { places } from '../../client/src/three/regional/places'
import courts from '../../client/src/three/regional/places/matthewsCourts'
import lawn from '../../client/src/three/regional/places/matthewsLawn'
import loop from '../../client/src/three/regional/places/matthewsLoop'
import * as courtPlan from '../../client/src/three/regional/places/plans/matthewsCourts'
import * as lawnPlan from '../../client/src/three/regional/places/plans/matthewsLawn'
import * as loopPlan from '../../client/src/three/regional/places/plans/matthewsLoop'
import { roadWidth } from '../../client/src/three/roadPlan'
import { crossesWall, streetClear } from '../../client/src/three/streetPlan'

const painters = { matthewsLawn: lawn, matthewsCourts: courts, matthewsLoop: loop }
const ways = new Map(region.roads.map((f) => [f.id, f]))
const apart = ([x, z]: Vec2, [u, v]: Vec2) => Math.hypot(x - u, z - v)
function from([x, z]: Vec2, a: Vec2, b: Vec2) {
  const [dx, dz] = [b[0] - a[0], b[1] - a[1]]
  const t = Math.min(1, Math.max(0, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz)))
  return Math.hypot(x - a[0] - dx * t, z - a[1] - dz * t)
}

test('The ground of St Matthew’s Gardens is finite, light and inside its bounds', (t) => {
  t.mock.method(T.TextureLoader.prototype, 'load', () => new T.Texture())
  for (const [name, { paint }] of Object.entries(painters)) {
    const k = new Kit()
    for (const _ of paint(k)) continue
    const group = k.finish()
    let faces = 0
    group.traverse((o) => {
      if (!(o instanceof T.Mesh)) return
      const { index, attributes } = o.geometry as T.BufferGeometry
      assert.ok(attributes.position.array.every(Number.isFinite), name)
      faces += ((index?.count ?? attributes.position.count) / 3) * (o instanceof T.InstancedMesh ? o.count : 1)
    })
    assert.ok(faces < 60_000, `${name} draws ${faces} triangles`)
    const { min, max } = new T.Box3().setFromObject(group),
      [left, back, right, forward] = places.get(name)!.bounds!
    const gaps = [min.x - left, min.z - back, right - max.x, forward - max.z]
    assert.ok(
      gaps.every((gap) => gap >= 0 && gap < 4),
      `${name} covers ${[min.x, min.z, max.x, max.z].map((v) => v.toFixed(1)).join(', ')}`
    )
  }
})

test('The beds and play areas leave each path and the doors in the courts open', () => {
  const paths = region.roads.filter(({ id }) =>
    /^w8841493(0[89]|1[0-9]|2[0-2])$|^w884149(267|268|291|292)$/.test(id)
  )
  assert.equal(paths.length, 18)
  for (const { points, id, tags } of paths)
    for (const [x, z, wide] of [...lawnPlan.plants, ...courtPlan.plants])
      points.slice(1).forEach((b, i) => {
        const gap = from([x, z], points[i], b) - roadWidth({ id, tags } as (typeof paths)[number]) / 2
        assert.ok(gap > wide * 0.3, `Plant at ${x}, ${z} on ${id}`)
      })
  const from1: Vec2 = [1622, -291.9]
  for (const [name, to] of [
    ['north court', [1658.1, -360.6]],
    ['south court', [1692.9, -259.6]],
    ['28 to 52', [1663.3, -344.9]],
    ['112 to 136', [1687.4, -275.6]],
    ['lawn', [1675, -310]],
    ['passage to Rope Walk', [1758, -229.7]],
    ['ramp', [1639.9, -327.5]],
    ['stair', [1648.9, -278.3]],
  ] as [string, Vec2][]) {
    const route = walkingRoute(from1, to)
    assert.ok(route.length > 1, name + ' has no route')
    assert.ok(apart(route.at(-1)!, to) < 1.6, `${name}: ends ${apart(route.at(-1)!, to).toFixed(1)} m short`)
  }
})

test('What stands on the lawn, in the courts and at the kerb stops a walker', () => {
  for (const [x, z, , high] of [...lawnPlan.plants, ...courtPlan.plants])
    if (high > 0.9) assert.ok(!streetClear(x, z), `Plant at ${x}, ${z}`)
  for (const at of [...lawnPlan.bollards, ...loopPlan.bollards, ...courtPlan.bins])
    assert.ok(!streetClear(...at))
  for (const { at } of [...loopPlan.cycles, ...loopPlan.bins]) assert.ok(!streetClear(...at))
  for (const [at] of [courtPlan.slide, ...courtPlan.benches, ...courtPlan.rockers, lawnPlan.bench])
    assert.ok(!streetClear(...at), at.join())
  // Between the two seats of the swings there is room to walk, at their poles there is not.
  const [[x, z], yaw] = courtPlan.swings
  assert.ok(streetClear(x, z))
  for (const s of [-2.3, 2.3]) assert.ok(!streetClear(x + s * Math.cos(yaw), z - s * Math.sin(yaw)))
  // Nobody walks into a stair, from any side.
  for (const [a, b, c, d] of lawnPlan.wells) {
    const middle: Vec2 = [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2]
    for (const [p, q] of [
      [a, b],
      [b, c],
      [c, d],
      [d, a],
    ]) {
      const side: Vec2 = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
      const out: Vec2 = [side[0] * 2 - middle[0], side[1] * 2 - middle[1]]
      assert.ok(crossesWall(out, middle) || !streetClear(...side), side.join())
    }
  }
})

test('The footways of the loop road stay wide enough beside cycles and bollards', () => {
  const { points } = ways.get('w884149320')!
  for (const at of [...loopPlan.cycles.map((c) => c.at), ...loopPlan.bollards.slice(0, 5)]) {
    const gap = Math.min(...points.slice(1).map((b, i) => from(at, points[i], b)))
    // The footway runs from 2.95 to 4.65 m from the axis.
    assert.ok(gap < 3.4 || gap > 3.95, `${at} stands in the middle of the footway, ${gap.toFixed(2)}`)
  }
})
