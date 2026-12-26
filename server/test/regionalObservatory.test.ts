import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../client/src/geo/region'
import { distance, walkingRoute } from '../../client/src/geo/walkingRoute'
import { axisHeight, radius } from '../../client/src/three/motor'
import { headroom } from '../../client/src/three/regional/estatePlan'
import { blockPlans } from '../../client/src/three/regional/homeBlockPlan'
import { streetClear } from '../../client/src/three/streetPlan'
import { walkHeight } from '../../client/src/three/walkHeight'

test('The mapped steps pass under the Corfield–Kavli bridge in both directions', () => {
  const steps = region.roads.find((way) => way.id === 'w137226467')!
  const bridge = blockPlans.get('w77049143')!
  assert.ok(bridge.under.some((opening) => opening.through))
  // Use the original stair centre line, independent of where the building
  // kit places the opening. A near miss at the Hoyle jamb blocks the walk.
  const [south, north] = steps.points
  const length = distance(south, north)
  const n = Math.ceil(length / 0.05)
  for (let i = 0; i <= n; i++) {
    const x = south[0] + ((north[0] - south[0]) * i) / n
    const z = south[1] + ((north[1] - south[1]) * i) / n
    const y = walkHeight(x, z)
    assert.ok(streetClear(x, z, radius, false, y), 'Steps obstructed at ' + [x, z])
    assert.ok(bridge.datum + headroom - y > 2 * axisHeight, 'Low bridge at ' + [x, z])
  }
  for (const [a, b] of [
    [south, north],
    [north, south],
  ]) {
    const route = walkingRoute(a, b)
    assert.ok(route.length && distance(route.at(-1)!, b) < 1)
    const walked = route.reduce((sum, p, j) => sum + distance(j ? route[j - 1] : a, p), 0)
    assert.ok(walked < length + 2, 'Detour around the bridge from ' + a)
  }
})
