import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { distance, walkingRoute } from '../../client/src/geo/walkingRoute'
import { lamps, walls } from '../../client/src/three/regional/places/plans/gwydirWest'
import { occupies, streetClear } from '../../client/src/three/streetPlan'
import { walkHeight } from '../../client/src/three/walkHeight'

const clear = ([x, z]: Vec2, r = 0.3) => streetClear(x, z, r, false, walkHeight(x, z))
const length = (line: Vec2[]) => line.slice(1).reduce((sum, b, i) => sum + distance(line[i], b), 0)

test('The lamps of Gwydir Street stand outside the houses and leave the pavement open', () => {
  for (const {
    at: [x, z],
    out,
    free,
  } of lamps) {
    const name = 'the lamp at ' + x + ', ' + z
    assert.ok(!region.buildings.some((b) => occupies(x, z, b)), name + ' stands in a house')
    assert.equal(clear([x, z], 0), !!free, name)
    // A walker passes on the side of the road.
    const past = [-1.2, -0.6, 0, 0.6, 1.2].map(
      (s): Vec2 => [x + out[0] * 0.55 - out[1] * s, z + out[1] * 0.55 + out[0] * s]
    )
    assert.ok(
      past.every((p) => clear(p)),
      name + ' blocks the pavement'
    )
  }
})

test('The passages of Gwydir Street lead to the yards and the garden wall is solid', () => {
  // Under the arches beside Nos. 37 and 59, and through the cart passage of 74.
  for (const [street, yard] of [
    [
      [1487.4, 61],
      [1478.5, 62.9],
    ],
    [
      [1491.4, 112.8],
      [1480.6, 113],
    ],
    [
      [1497.4, 143.3],
      [1508.6, 143.2],
    ],
  ] satisfies [Vec2, Vec2][]) {
    const route = walkingRoute(street, yard)
    assert.ok(route.length && length(route) < distance(street, yard) + 4, 'no way through at ' + street)
  }
  // The passage of 45 ends in a small yard behind walls.
  for (let x = 1480; x < 1492; x += 0.25) assert.ok(clear([x, 85.35], 0.33), 'the passage of 45 at ' + x)
  assert.ok(clear([1480.5, 82.5]) && !clear([1478.4, 83]) && !clear([1480, 86.2]))
  for (const [a, b] of walls)
    for (const t of [0.1, 0.5, 0.9])
      assert.ok(!clear([a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])], 0), 'a gap in the wall')
})
