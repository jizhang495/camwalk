import assert from 'node:assert/strict'
import { test } from 'node:test'
import { spawn, terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../client/src/geo'
import { arrivalMessage, onPinLevel } from '../../client/src/geo/arrival'
import { region } from '../../client/src/geo/region'
import { distance, walkingOptions, walkingRoute } from '../../client/src/geo/walkingRoute'
import { clearance, radius, sameLevel } from '../../client/src/three/motor'
import { followRoute } from '../../client/src/three/navigation'
import { streetClear } from '../../client/src/three/streetPlan'
import { walkHeight } from '../../client/src/three/walkHeight'

const [junction, carPark] = region.roads.find((w) => w.id === 'w1217506774')!.points
const ground = (p: Vec2) => walkHeight(...p, terrainHeight(...p))
const length = (path: Vec2[]) => path.slice(1).reduce((sum, p, i) => sum + distance(path[i], p), 0)
const name = 'Dropped pin'

test('Map, preflight and guide agree on the service aisle under Carter Bridge', () => {
  for (const [a, b] of [
    [junction, carPark],
    [carPark, junction],
  ]) {
    const feet = ground(a)
    const path = walkingRoute(a, b, feet)
    assert.deepEqual(walkingRoute(a, b), path)
    assert.deepEqual(walkingRoute(a, b, feet, ground(b)), path)
    assert.deepEqual(walkingOptions(a, { name, pos: b }, feet).path, path)
    const pose = { ...spawn('parade', 0), x: a[0], y: feet, z: a[1] }
    assert.deepEqual([...followRoute(pose, b).waypoints()], path.slice(1))
    assert.ok(path.length > 1 && length(path) < distance(a, b) + 4)
    const [x, z] = path.at(-1)!
    assert.ok(distance([x, z], b) < 1.2)
    let y = feet
    for (let i = 1; i < path.length; i++) {
      const [p, q] = [path[i - 1], path[i]]
      const n = Math.max(1, Math.ceil(distance(p, q) / 0.05))
      for (let j = 0; j <= n; j++) {
        const u = p[0] + ((q[0] - p[0]) * j) / n
        const v = p[1] + ((q[1] - p[1]) * j) / n
        y = walkHeight(u, v, y)
        assert.ok(Math.abs(y - terrainHeight(u, v)) < 0.3)
        assert.ok(streetClear(u, v, radius + clearance, false, y))
      }
    }
    assert.ok(onPinLevel(y, b))
    assert.equal(arrivalMessage({ x, y, z }, b, name), 'Arrived at your pin')
  }
})

test('A selected deck, or a pin on its centreline, still uses the bridge approach', () => {
  const centre: Vec2 = [1406.34, 888.24]
  assert.ok(!onPinLevel(ground(centre), centre))
  for (const pin of [junction, centre]) {
    const high = walkHeight(...pin)
    assert.ok(!sameLevel(high, ground(pin)))
    assert.ok(onPinLevel(high, pin))
    const out = walkingRoute(carPark, pin, ground(carPark), high)
    const back = walkingRoute(pin, carPark, high, ground(carPark))
    assert.ok(length(out) > distance(carPark, pin) + 4 && length(back) > distance(pin, carPark) + 4)
    assert.deepEqual(walkingRoute(pin, carPark, high), back)
    if (pin === centre) {
      assert.deepEqual(walkingRoute(carPark, pin, ground(carPark)), out)
      assert.deepEqual(walkingRoute(pin, carPark), back)
    }
  }
  assert.deepEqual(
    walkingRoute(centre, junction, walkHeight(...centre)),
    walkingRoute(centre, junction, walkHeight(...centre), walkHeight(...junction))
  )
})
