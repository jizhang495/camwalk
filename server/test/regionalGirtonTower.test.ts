import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../client/src/geo/region'
import { distance, walkingRoute } from '../../client/src/geo/walkingRoute'
import { axisHeight, radius } from '../../client/src/three/motor'
import { headroom } from '../../client/src/three/regional/estatePlan'
import { blockPlans } from '../../client/src/three/regional/homeBlockPlan'
import { occupies, streetClear } from '../../client/src/three/streetPlan'
import { walkHeight } from '../../client/src/three/walkHeight'

test('Tower Drive passes between two solid piers at Girton College', () => {
  const way = region.roads.find((way) => way.id === 'w889221195')!
  const [a, b] = way.points
  const { site, datum } = blockPlans.get('w155223719')!
  const length = distance(a, b)
  const dx = (b[0] - a[0]) / length
  const dz = (b[1] - a[1]) / length
  // Check both jambs as well as the centre. The mapped drive is slightly
  // diagonal inside the 4.6 m vault, so test a metre either side of its axis.
  for (let s = 0; s < length; s += 0.1) {
    for (const offset of [-1, 0, 1]) {
      const x = a[0] + s * dx - offset * dz
      const z = a[1] + s * dz + offset * dx
      const feet = walkHeight(x, z)
      assert.ok(streetClear(x, z, radius, false, feet), 'obstruction at ' + [x, z])
      assert.ok(datum + headroom - feet > 2 * axisHeight, 'low ceiling at ' + [x, z])
    }
  }
  for (const side of [-3, 3]) assert.ok(occupies(a[0] + 5 * dx - side * dz, a[1] + 5 * dz + side * dx, site))
  for (const [start, end] of [
    [a, b],
    [b, a],
  ]) {
    const route = walkingRoute(start, end)
    assert.ok(route.length && distance(route.at(-1)!, end) < 1.5)
    assert.ok(route.reduce((sum, p, i) => sum + distance(i ? route[i - 1] : start, p), 0) < 2 * length)
  }
})
