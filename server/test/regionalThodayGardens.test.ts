import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { at, paths, slabs } from '../../client/src/three/regional/places/plans/schoolGarden'
import { plots, shrubs as north } from '../../client/src/three/regional/places/plans/thodayGardensNorth'
import { shrubs as south } from '../../client/src/three/regional/places/plans/thodayGardensSouth'
import { markers } from '../../client/src/three/regional/places/plans/thodaySouth'
import { hoops, millFront, pillars } from '../../client/src/three/regional/thodayCornersPlan'
import { before } from '../../client/src/three/regional/sturtonCornersPlan'
import { streetClear } from '../../client/src/three/streetPlan'

/** Points along a line, about `step` metres apart. */
function* walk(a: Vec2, b: Vec2, step = 0.25): Generator<Vec2> {
  const n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / step))
  for (let i = 0; i <= n; i++) yield [a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n]
}

test('The garden fences, tall shrubs, marker posts and bicycles of Thoday Street stop a walker', () => {
  for (const [name, line] of plots)
    for (let i = 2; i < line.length; i += 2)
      assert.equal(streetClear((line[i - 2] + line[i]) / 2, (line[i - 1] + line[i + 1]) / 2, 0.33), false, name)
  for (const [x, z, high] of [...north, ...south])
    if (high > 1.2) assert.equal(streetClear(x, z, 0.33), false, `shrub ${x},${z}`)
  for (const p of markers) assert.equal(streetClear(...p, 0.33), false)
  for (const [x, z] of [...hoops, ...pillars.map((p) => p.at)])
    assert.equal(streetClear(...before(millFront, [x, z]), 0.33), false, `stock ${x},${z}`)
})

test('The paths to Ross Street stay open between the gardens', () => {
  for (const id of ['w152277741', 'w151748339', 'w220401881']) {
    const { points } = region.roads.find((r) => r.id === id)!
    for (let i = 1; i < points.length; i++)
      for (const [x, z] of walk(points[i - 1], points[i])) {
        // A walker keeps to either side of the mapped line where a wall stands close to it.
        const [dx, dz] = [points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]],
          d = Math.hypot(dx, dz)
        assert.ok(
          [0, 0.2, -0.2, 0.4, -0.4, 0.6, -0.6].some((o) =>
            streetClear(x - (dz / d) * o, z + (dx / d) * o, 0.33)
          ),
          `${id} ${x.toFixed(1)},${z.toFixed(1)}`
        )
      }
  }
})

test('Every path of the court at School Court leads up to its doors', () => {
  const inside = ([[u0, u1], [v0, v1]]: (typeof paths)[number], u: number, v: number) =>
    u > u0 - 0.15 && u < u1 + 0.15 && v > v0 - 0.15 && v < v1 + 0.15
  for (const [i, [[u0, u1], [v0, v1]]] of paths.entries()) {
    const long = u1 - u0 > v1 - v0,
      [u, v] = [(u0 + u1) / 2, (v0 + v1) / 2]
    const [a, b]: Vec2[] = long
      ? [
          [u0 + 0.4, v],
          [u1 - 0.4, v],
        ]
      : [
          [u, v0 + 0.4],
          [u, v1 - 0.4],
        ]
    for (const [x, z] of walk(at(...a), at(...b))) assert.ok(streetClear(x, z, 0.33), `path ${i} ${x},${z}`)
  }
  for (const [[u0, u1], [v0, v1]] of slabs) {
    const [u, v] = [(u0 + u1) / 2, (v0 + v1) / 2]
    assert.ok(
      paths.some((p) =>
        [
          [u0, v],
          [u1, v],
          [u, v0],
          [u, v1],
        ].some(([a, b]) => inside(p, a, b))
      ),
      `slab ${u},${v} lies away from the paths`
    )
  }
})
