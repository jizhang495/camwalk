import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { arcadePoint, hallLocal } from '../../client/src/three/arcadePlan'
import { jlStreetEntrances, jlStreetPoint } from '../../client/src/three/grandArcade/jlStreetPlan'
import { rectangle } from '../../client/src/three/grandArcade/levels'
import { libraryAreas, libraryHead, libraryLevels } from '../../client/src/three/grandArcade/libraryPlan'
import { church, fisher, north, petty } from '../../client/src/three/grandArcade/plan'
import { shops } from '../../client/src/three/grandArcade/retailPlan'
import { shopPoint } from '../../client/src/three/grandArcade/retailTypes'
import { arcadeRoofs } from '../../client/src/three/grandArcade/shelter'

// The shader uses a box with an optional cut along the street frontage.
// Each is convex, so containing all four corners protects the entire room.
function covered(points: Vec2[], height = 0) {
  for (const { top, spans } of Object.values(arcadeRoofs)) {
    if (height >= top) continue
    for (const { x, s, w, d, face } of spans) {
      const inside = ([u, v]: Vec2) =>
        Math.abs(u - x) <= w &&
        Math.abs(v - s) <= d &&
        (!face || (u - face.x) * face.dx + (v - face.s) * face.ds >= 0)
      if (points.every(inside)) return true
    }
  }
  return false
}

test('Each shop and its open doorway fit under one roof with room for a rain streak', () => {
  for (const shop of shops) {
    const half = shop.width / 2 + 0.25
    const { door, opening, depth, base, height } = shop
    const points: Vec2[] = rectangle(-half, half, -0.25, depth + 0.25)
    for (const side of [-1, 1]) points.push([door + (side * opening) / 2, -0.4])
    assert.ok(
      covered(
        points.map(([u, d]) => shopPoint(shop, u, d)),
        base + height + 0.25
      ),
      shop.id
    )
  }
})

test('Library cover follows the stepped roof above Fisher Square and Petty Cury', () => {
  for (const level of libraryLevels) {
    for (const { left, right, near, far } of libraryAreas(level)) {
      // Include the 28 mm offset between the two ends of a falling drop.
      const points = rectangle(left - 0.03, right + 0.03, near - 0.03, far + 0.03)
      assert.ok(covered(points, libraryHead(level) - 0.001), 'Level ' + level + ' at ' + points[0])
    }
  }
  const eaves: Vec2[] = [
    [145, 120],
    [110, 125],
    [90, 124],
    [86, 126],
  ]
  for (const point of eaves) assert.ok(!covered([point], libraryHead(2) + 0.05), 'Low eaves at ' + point)
  assert.ok(!covered([[93.23, 128.16]], 6), 'Fisher Square canopy')
})

test('Mall roofs stop at the street and leave both sides of Fisher Square exposed', () => {
  function checkEdge(points: Vec2[], index: number) {
    const [x, s] = points[index]
    const [u, v] = points[index + 1]
    const length = Math.hypot(u - x, v - s)
    for (const t of [0.1, 0.5, 0.9]) {
      const at = (d: number): Vec2 => [
        x + t * (u - x) + (d * (v - s)) / length,
        s + t * (v - s) + (d * (x - u)) / length,
      ]
      assert.ok(covered([at(0.2)]), 'Rain inside ' + at(0.2))
      assert.ok(!covered([at(-0.2)]), 'Roof beyond ' + at(-0.2))
    }
  }
  checkEdge(church, 2)
  checkEdge(petty, 2)
  checkEdge(fisher, 3)
  checkEdge(north, 3)
  const outside: Vec2[] = [[88, 132], [92, 130], hallLocal(...arcadePoint(0, 0.5))]
  for (const entry of jlStreetEntrances) outside.push(jlStreetPoint(entry, 0, 0.5))
  for (const point of outside) assert.ok(!covered([point]), 'Roof above ' + point)
})
