import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../../client/src/geo/region'
import { foundationLevel } from '../../../client/src/three/foundations'
import { placedFloors, placedWays } from '../../../client/src/three/regional/bridgeDecks'
import { headroom, openGround } from '../../../client/src/three/regional/estatePlan'
import { high, length, low, onRamp, robinsonFloors } from '../../../client/src/three/regional/robinsonDecks'
import { stEdmundsFloors } from '../../../client/src/three/regional/stEdmundsAccess'
import { occupies, streetClear } from '../../../client/src/three/streetPlan'
import { walkHeight } from '../../../client/src/three/walkHeight'

test('Churchill College passages open between solid jambs in all three groups of courts', () => {
  for (const id of ['r3185', 'r1999562', 'r3183']) {
    const site = region.buildings.find((b) => b.id === id)!
    const floor = openGround.get(site)
    assert.ok(floor?.walks.length, id)
    const underside = foundationLevel(site) + headroom
    for (const [i, [[x, z], [X, Z]]] of floor.walks.entries()) {
      const d = Math.hypot(X - x, Z - z)
      const nx = (z - Z) / d,
        nz = (X - x) / d
      const u = (x + X) / 2,
        v = (z + Z) / 2
      const half = Math.max(...floor.ceilings[i].map(([a, b]) => (a - u) * nx + (b - v) * nz))
      for (const offset of [half + 0.1, -half - 0.1])
        assert.ok(occupies(u + nx * offset, v + nz * offset, site), id + ' missing jamb ' + i)
      for (let j = 0; j <= 40; j++) {
        const a = x + ((X - x) * j) / 40,
          b = z + ((Z - z) * j) / 40
        const y = walkHeight(a, b)
        assert.ok(streetClear(a, b, 0.33, false, y) && underside - y > 2, id + ' passage ' + i)
      }
    }
  }
  // Two outer openings where the concrete covered walks meet the rooms.
  assert.ok(streetClear(-1034, -1021, 0.33))
  assert.ok(streetClear(-1027, -879, 0.33))
})

test('The Robinson ramp and St Edmund’s chapel flight keep their mapped ways and supporting landings', () => {
  const mapped = new Set(region.roads.map((way) => way.id))
  for (const [floors, id] of [
    [robinsonFloors, 'w106337100'],
    [stEdmundsFloors, 'w147318854'],
  ] as const) {
    const ways = new Set(floors.map((floor) => floor.way))
    assert.deepEqual(
      [...ways].filter((way) => mapped.has(way)),
      [id]
    )
    for (const floor of floors) {
      assert.ok(placedWays.has(floor.way), floor.way)
      assert.ok(placedFloors.includes(floor), floor.way)
    }
  }
})

test('Robinson College ramp rises from Grange Road to the gate between two brick parapets', () => {
  assert.ok(streetClear(-812, -42, 0.33))
  assert.ok(high > low + 1)
  for (let s = 0.5; s < length - 0.5; s += 0.5) {
    const point = onRamp(s, 0)
    const y = walkHeight(...point)
    assert.ok(Math.abs(y - (low + ((high - low) * s) / length)) < 0.01, 'ramp at ' + s)
    assert.ok(streetClear(...point, 0.33, false, y))
    for (const side of [-1, 1]) assert.ok(!streetClear(...onRamp(s, 1.47 * side), 0.1, false, y))
  }
  assert.ok(!streetClear(...onRamp(length + 0.5, 0), 0.33), 'no deck inside the gatehouse')
})
