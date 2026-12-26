import { test } from 'node:test'
import assert from 'node:assert/strict'
import { region } from '../../../client/src/geo/region'
import { distance, walkingRoute } from '../../../client/src/geo/walkingRoute'
import { hall } from '../../../client/src/three/regional/places/plans/stAndrewsBend'
import { streetClear } from '../../../client/src/three/streetPlan'

test('The walk to St Andrew’s Hall reaches the turn under the canopy from both directions', () => {
  const [a, b, door] = region.roads.find((r) => r.id === 'w114457684')!.points
  // The last point is on the annexe door. Stop a step in front of it.
  for (const [from, to] of [
    [a, b],
    [b, hall(10.7, 10.8)],
  ]) {
    for (let i = 0; i <= 100; i++) {
      const x = from[0] + ((to[0] - from[0]) * i) / 100
      const z = from[1] + ((to[1] - from[1]) * i) / 100
      assert.ok(streetClear(x, z, 0.35), 'Blocked approach at ' + [x, z])
    }
  }
  for (const p of [door, hall(11, 9.1), hall(9.59, 11.168), hall(14.618, 11.168)]) {
    assert.ok(!streetClear(...p, 0.04), 'Missing door or post at ' + p)
  }
  const turn = hall(10.7, 10.72)
  for (const [from, to] of [
    [a, turn],
    [turn, a],
  ]) {
    const route = walkingRoute(from, to)
    assert.ok(route.length > 1 && distance(route.at(-1)!, to) < 1.2)
    const length = route.slice(1).reduce((sum, p, i) => sum + distance(route[i], p), 0)
    assert.ok(length < distance(from, to) + 3, 'Detour of ' + length + ' m')
  }
})
