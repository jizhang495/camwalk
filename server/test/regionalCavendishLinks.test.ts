import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { distance, walkingRoute } from '../../client/src/geo/walkingRoute'
import { axisHeight, radius } from '../../client/src/three/motor'
import { headroom } from '../../client/src/three/regional/estatePlan'
import { blockPlans } from '../../client/src/three/regional/homeBlockPlan'
import { streetClear } from '../../client/src/three/streetPlan'
import { walkHeight } from '../../client/src/three/walkHeight'

// The Link Building w14473604 has an elevated arm at each end. Start
// beyond the jambs so a closed mouth cannot pass by snapping to the path.
test('Both crossways under the Cavendish Link stay open in both directions', () => {
  const ceiling = blockPlans.get('w14473604')!.datum + headroom
  const beyond = (a: Vec2, b: Vec2): Vec2 => [a[0] * 1.33 - b[0] * 0.33, a[1] * 1.33 - b[1] * 0.33]
  for (const id of ['w164365672', 'w164365668']) {
    const [a, b] = region.roads.find((f) => f.id === id)!.points
    for (let i = 0; i <= 100; i++) {
      const x = a[0] + ((b[0] - a[0]) * i) / 100
      const z = a[1] + ((b[1] - a[1]) * i) / 100
      const y = walkHeight(x, z)
      assert.ok(streetClear(x, z, radius, false, y), id + ' at ' + [x, z])
      assert.ok(ceiling - y > 2 * axisHeight, id + ' low ceiling at ' + [x, z])
    }
    const start = beyond(a, b)
    const end = beyond(b, a)
    for (const [from, to] of [
      [start, end],
      [end, start],
    ]) {
      const route = walkingRoute(from, to)
      assert.ok(route.length && distance(route.at(-1)!, to) < 1, id + ' does not reach the far side')
      const walked = route.reduce((sum, p, i) => sum + distance(i ? route[i - 1] : from, p), 0)
      assert.ok(walked < distance(from, to) + 1, id + ' detours around the building')
    }
  }
})
