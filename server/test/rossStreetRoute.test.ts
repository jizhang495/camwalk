import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { distance, walkingRoute } from '../../client/src/geo/walkingRoute'
import { on } from '../../client/src/three/regional/places/plans/rossStreet'
import { nearest, streetClear } from '../../client/src/three/streetPlan'

test('Ross Street routes stay on the street past the parked cars in both directions', () => {
  // A walker could pass the cars at Bill Briggs Court and the terrace to
  // the north, yet the route grid sent them around the block.
  const court: Vec2 = [2106, 502]
  const terrace: Vec2 = [2133.4, 434]
  const north = on(195, 0)
  const start = on(0, 0)
  const end = on(200, 0)
  for (const [from, to] of [
    [court, terrace],
    [terrace, court],
    [terrace, north],
    [north, terrace],
  ]) {
    const path = walkingRoute(from, to)
    assert.ok(path.length > 1)
    assert.ok(distance(path.at(-1)!, to) < 1.2)
    for (let i = 1; i < path.length; i++) {
      const a = path[i - 1],
        b = path[i]
      assert.ok(nearest(...b, start, end) < 4.5 ** 2, `left Ross Street at ${b}`)
      const steps = Math.max(1, Math.ceil(distance(a, b) / 0.2))
      for (let j = 0; j <= steps; j++) {
        const x = a[0] + ((b[0] - a[0]) * j) / steps
        const z = a[1] + ((b[1] - a[1]) * j) / steps
        assert.ok(streetClear(x, z), `blocked at ${x},${z}`)
      }
    }
  }
})
