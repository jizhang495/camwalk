import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import * as castle from '../../client/src/three/regional/places/plans/castleStreet'
import { yard } from '../../client/src/three/regional/places/plans/shellyGardens'
import { innAt } from '../../client/src/three/regional/castleInnPlan'
import { placeGuards } from '../../client/src/three/regional/places'
import { offset } from '../../client/src/three/regional/yardPlan'
import { streetClear } from '../../client/src/three/streetPlan'

const guards = placeGuards.filter(({ id }) => /^(castleStreet|shellyGardens|terraceGardens|magdaleneCripps)-/.test(id))
/** Inside a convex outline, whichever way it runs. */
const inside = (ring: Vec2[], [x, z]: Vec2) => {
  const sides = ring.map(([a, b], i) => {
    const [c, d] = ring[(i + 1) % ring.length]
    return (c - a) * (z - b) - (d - b) * (x - a)
  })
  return sides.every((s) => s >= 0) || sides.every((s) => s <= 0)
}
const closed = (at: Vec2) => guards.find(({ points }) => inside(points, at))?.id

test('The mapped ways round Castle Street and Shelly Row stay open', () => {
  const near = ([x, z]: Vec2) => x > -400 && x < -205 && z > -960 && z < -800
  for (const way of region.roads.filter((r) => r.points.some(near)))
    way.points.slice(1).forEach(([X, Z], i) => {
      const [x, z] = way.points[i],
        n = Math.ceil(Math.hypot(X - x, Z - z) / 0.3)
      for (let j = 0; j <= n; j++) {
        const at: Vec2 = [x + ((X - x) * j) / n, z + ((Z - z) * j) / n]
        for (const [a, b] of [[0, 0], [0.33, 0], [-0.33, 0], [0, 0.33], [0, -0.33]]) // prettier-ignore
          assert.equal(closed([at[0] + a, at[1] + b]), undefined, way.id + ' closed at ' + at)
      }
    })
})

test('The Castle Inn, the walls, cars and lamps stop a walker', () => {
  const things: Vec2[] = [
    innAt(5, -3),
    innAt(15, -5),
    ...castle.lamps.map(({ at }) => at),
    ...castle.bollards,
    ...castle.churchCars.map(({ at }) => at),
    ...castle.streetCars.map(({ at }) => at),
    ...castle.cycles.map(([at]) => at),
    [-287, -920.8],
    ...(yard.sheds ?? []).map(({ at }) => at),
  ]
  for (const at of things) assert.ok(closed(at), 'nothing solid at ' + at)
})

test('Both pavements of Castle Street leave a way past the furniture', () => {
  for (const side of [1, -1])
    for (let s = 2; s < 145; s += 0.5) {
      // The mouths of the side streets have no pavement
      const open = [3.4, 3.7, 4, 5, 5.5, 6, 6.5].some((r) => {
        const at = offset(castle.street, s, side * r)
        return !closed(at) && streetClear(at[0], at[1], 0.33)
      })
      assert.ok(open, (side > 0 ? 'west' : 'east') + ' closed at ' + s)
    }
})
