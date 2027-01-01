import assert from 'node:assert/strict'
import { test } from 'node:test'
import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../client/src/geo'
import { distance, walkingRoute } from '../../client/src/geo/walkingRoute'
import { radius } from '../../client/src/three/motor'
import { abbeyFloors } from '../../client/src/three/regional/places/plans/abbeyChestertonBridge'
import { nearest, regionalCrossing, streetClear } from '../../client/src/three/streetPlan'
import { walkHeight } from '../../client/src/three/walkHeight'

test('Abbey–Chesterton carries walkers on both sides above two open riverside paths', () => {
  for (const side of [-1, 1]) {
    const x = 2683.9 + side * 1.84,
      z = -1804.9 + side * 0.64
    assert.ok(regionalCrossing(x, z, 0))
    const deck = walkHeight(x, z)
    assert.ok(deck > 3.5 && streetClear(x, z, radius, false, deck))
  }
  for (const [x, z] of [
    [2677.94, -1787.8],
    [2689.1, -1819.95],
  ]) {
    const ground = terrainHeight(x, z)
    const below = walkHeight(x, z, ground)
    assert.ok(Math.abs(below - ground) < 0.1)
    assert.ok(walkHeight(x, z) - below > 2.55)
    assert.ok(streetClear(x, z, radius, false, below))
  }
})

test('The jetty rail stops walkers at river level but leaves the bridge footway clear', () => {
  const x = 2679.04,
    z = -1788.55
  const deck = walkHeight(x, z)
  const below = walkHeight(x, z, terrainHeight(x, z))
  assert.ok(deck - below > 2.55)
  assert.ok(streetClear(x, z, radius, false, deck))
  assert.ok(!streetClear(x, z, radius, false, below))
})

const guards = abbeyFloors.flatMap(({ corners: [a, b, c, d], rails }) =>
  [
    [a, d],
    [b, c],
  ]
    .filter((_, i) => rails & (1 << i))
    .map(([p, q]) => ({
      start: [p[0], p[2]] as Vec2,
      end: [q[0], q[2]] as Vec2,
      low: Math.min(p[1], q[1]),
    }))
)

// A clear destination does not guarantee a clear guide. In particular, a
// straight segment through the hairpin can cut the handrail midway along it.
function follow(start: Vec2, end: Vec2, upper: boolean) {
  const feet = (p: Vec2) => (upper ? walkHeight(...p) : terrainHeight(...p))
  let y = feet(start),
    highest = y
  const path = walkingRoute(start, end, y, feet(end))
  assert.ok(path.length > 1)
  assert.ok(distance(path.at(-1)!, end) < 1.25)
  if (!upper) {
    // A missing lower connection sent the guide up the entire ramp and
    // back down the stairs for a 16 m trip underneath the bridge.
    const length = path.slice(1).reduce((d, p, i) => d + distance(path[i], p), 0)
    assert.ok(length < distance(start, end) * 1.35, 'Unnecessary detour along a river path')
  }
  for (let i = 1; i < path.length; i++) {
    const a = path[i - 1],
      b = path[i]
    const n = Math.ceil(distance(a, b) / 0.12)
    for (let j = 1; j <= n; j++) {
      const x = a[0] + ((b[0] - a[0]) * j) / n
      const z = a[1] + ((b[1] - a[1]) * j) / n
      const floor = walkHeight(x, z, y)
      assert.ok(Math.abs(floor - y) < 0.15, 'Unexpected level change at ' + [x, z])
      assert.ok(streetClear(x, z, radius, false, floor))
      for (const guard of guards) {
        if (floor + 1.7 < guard.low) continue
        assert.ok(nearest(x, z, guard.start, guard.end) > radius ** 2, 'Guide runs into a railing at ' + [x, z])
      }
      highest = Math.max(highest, floor)
      y = floor
    }
  }
  assert.ok(upper ? highest > 3.8 : highest < 1.65)
}

test('The guide stays on the selected level across and below the Chisholm Trail in both directions', () => {
  const trips: [Vec2, Vec2, boolean][] = [
    [[2670.85, -1766.22], [2706.7, -1854.5], true],
    [[2678.6, -1772.3], [2701.5, -1834.6], true],
    [[2681.5, -1818.8], [2697, -1821.15], false],
    [[2668, -1787.55], [2682.5, -1786.2], false],
    [[2625.6, -1771.9], [2683.2, -1785.9], false],
    [[2683.2, -1785.9], [2711, -1783.15], false],
    [[2694.1, -1776.9], [2678.71, -1746.34], false],
  ]
  for (const [a, b, upper] of trips) {
    follow(a, b, upper)
    follow(b, a, upper)
  }
})
