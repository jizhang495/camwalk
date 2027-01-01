import assert from 'node:assert/strict'
import { test } from 'node:test'
import { chisholmCut as cut, terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../client/src/geo'
import { distance, walkingRoute } from '../../client/src/geo/walkingRoute'
import { radius } from '../../client/src/three/motor'
import { newmarketFloors } from '../../client/src/three/regional/places/plans/newmarketUnderpass'
import { nearest, streetClear } from '../../client/src/three/streetPlan'
import { roadDeckHeight, walkHeight } from '../../client/src/three/walkHeight'

test('Newmarket Road spans the public trail with two distinct travel levels', () => {
  const lanes = new Set(['w4188083', 'w9678055'])
  for (const r of [-1.9, 0, 1.9])
    for (const s of [9, 15.5]) {
      const [x, z] = cut.point(s, r)
      const y = terrainHeight(x, z)
      assert.ok(cut.soffit - y > 2.7)
      assert.equal(walkHeight(x, z, y), y)
      assert.ok(streetClear(x, z, radius, false, y))
      const deck = roadDeckHeight(x, z, lanes)
      assert.ok(deck !== undefined && deck - y > 3)
      assert.equal(walkHeight(x, z), deck)
      assert.ok(streetClear(x, z, radius, false, deck))
    }
  for (const side of [-1, 1]) {
    const [x, z] = cut.point(12, side * 2.39)
    assert.ok(!streetClear(x, z, radius, false, terrainHeight(x, z)))
  }
})

const rails = newmarketFloors.flatMap(({ corners: [a, b, c, d], rails }) =>
  [
    [a, d],
    [b, c],
  ]
    .filter((_, i) => rails & (1 << i))
    .map(([p, q]) => ({
      a: [p[0], p[2]] as Vec2,
      b: [q[0], q[2]] as Vec2,
      bottom: Math.min(p[1], q[1]),
    }))
)

function follow(a: Vec2, b: Vec2) {
  let y = walkHeight(...a)
  const route = walkingRoute(a, b, y, walkHeight(...b))
  assert.ok(route.length > 1 && distance(route.at(-1)!, b) < 1.25)
  let length = 0
  for (let i = 1; i < route.length; i++) {
    const [x, z] = route[i - 1],
      [u, v] = route[i]
    const d = distance(route[i - 1], route[i]),
      n = Math.ceil(d / 0.1)
    length += d
    for (let j = 1; j <= n; j++) {
      const m = x + ((u - x) * j) / n,
        p = z + ((v - z) * j) / n
      const floor = walkHeight(m, p, y)
      assert.ok(Math.abs(floor - y) < 0.15, 'Changed level at ' + [m, p])
      assert.ok(streetClear(m, p, radius, false, floor), 'Blocked at ' + [m, p])
      for (const rail of rails) {
        if (floor + 1.7 < rail.bottom) continue
        assert.ok(nearest(m, p, rail.a, rail.b) > radius ** 2, 'Crossed rail at ' + [m, p])
      }
      y = floor
    }
  }
  assert.ok(length < distance(a, b) * 1.32, 'Detour at ' + a)
  assert.ok(Math.abs(y - walkHeight(...b)) < 0.25)
}

test('The trail bend, chapel stairs and both pavements work in both directions', () => {
  const trips: [Vec2, Vec2][] = [
    [
      [2434.8, -1082.8],
      [2400.73, -1036.6],
    ],
    [
      [2428, -1087.8],
      [2429.3, -1081.3],
    ],
    [
      [2396.5, -1077.4],
      [2438, -1068.55],
    ],
    [
      [2396, -1057.37],
      [2436, -1054.6],
    ],
  ]
  for (const [a, b] of trips) {
    follow(a, b)
    follow(b, a)
  }
})
