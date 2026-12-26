import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { recess } from '../../client/src/three/regional/hawkingPlan'
import {
  gardenWall,
  patches,
  settingSolids,
  settingTrees,
  yards,
} from '../../client/src/three/regional/sidgwickSetting'
import { streetClear } from '../../client/src/three/streetPlan'

const mid = (a: Vec2, b: Vec2, t: number): Vec2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]

test('The ground between the buildings of the Sidgwick Site is painted in convex pieces', () => {
  for (const { ring, part } of [...patches, ...yards]) {
    const turns = ring.map((b, i) => {
      const a = ring[(i + ring.length - 1) % ring.length],
        c = ring[(i + 1) % ring.length]
      return (b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0])
    })
    assert.ok(turns.every((t) => t > -0.05) || turns.every((t) => t < 0.05), part + ' ' + ring[0])
  }
})

test('The garden wall and the trunks stop a walker and leave every mapped way open', () => {
  gardenWall.line.slice(1).forEach((b, i) => {
    for (const t of [0.1, 0.35, 0.6, 0.9])
      assert.equal(streetClear(...mid(gardenWall.line[i], b, t), 0.33), false, 'wall ' + i)
  })
  for (const p of Object.values(settingTrees).flat()) assert.equal(streetClear(...p.at, 0.33), false)
  // Each way keeps 0.9 m on both sides of its middle.
  for (const way of region.roads)
    way.points.slice(1).forEach((b, i) => {
      const a = way.points[i],
        n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]))
      for (let j = 0; j <= n; j++) {
        const [x, z] = mid(a, b, j / n)
        for (const s of settingSolids) {
          if (Math.hypot(s.centre[0] - x, s.centre[1] - z) > 6) continue
          const near = s.points.some((p, k) => {
            const q = s.points[(k + 1) % s.points.length],
              [u, v] = [q[0] - p[0], q[1] - p[1]],
              t = Math.max(0, Math.min(1, ((x - p[0]) * u + (z - p[1]) * v) / (u * u + v * v)))
            return Math.hypot(p[0] + t * u - x, p[1] + t * v - z) < 0.9
          })
          assert.ok(!near, way.id + ' beside ' + s.id)
        }
      }
    })
})

test('Drawn walls and boughs stop a walker on the Sidgwick Site, and drawn openings let one in', () => {
  const at = ([a, b, c, d]: Vec2[], t: number): Vec2 => mid(mid(a, d, 0.5), mid(b, c, 0.5), t)
  // The recess with the door under the bay of the Stephen Hawking Building, up to its back wall.
  for (const t of [0.1, 0.5, 0.8]) assert.equal(streetClear(...at(recess, t), 0.33), true, 'recess ' + t)
  assert.equal(streetClear(...at(recess, 1.2), 0.33), false)
  for (const [name, x, z, clear] of [
    ['boughs of the conifer by the Faculty of Law', -574, 226.6, false],
    ['redwood by the bend of the Hawking Building', -535, 183.4, false],
    ['bed of the garden terrace', -527.1, 198.5, false],
    ['bay of the Marshall Library', -626.3, 297.2, false],
    ['slate pier in the covered way', -522.3, 321.1, false],
    ['bush by the car park', -566.6, 367.6, false],
    ['under the top steps of the flight', -610.2, 286.9, true],
    ['before the south wall of the Lady Mitchell Hall', -576.6, 376.75, true],
  ] as [string, number, number, boolean][])
    assert.equal(streetClear(x, z, clear ? 0.2 : 0.33), clear, name)
})
