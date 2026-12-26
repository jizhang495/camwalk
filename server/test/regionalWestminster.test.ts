import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import college from '../../client/src/three/blocks/w147987669'
import { Kit } from '../../client/src/three/kit'
import {
  eastWall,
  gatePiers,
  northWall,
  obelisk,
  onCollege,
  onGate,
  poundGate,
  westWall,
} from '../../client/src/three/regional/westminsterPlan'
import { besideWall, streetClear } from '../../client/src/three/streetPlan'
import { roadWidth } from '../../client/src/three/roadPlan'

const site = region.buildings.find((f) => f.id === college.id)!
const between = ([a, b]: Vec2, [c, d]: Vec2, t: number): Vec2 => [a + (c - a) * t, b + (d - b) * t]
function distance([x, z]: Vec2, [a, b]: Vec2, [c, d]: Vec2) {
  const u = c - a,
    v = d - b,
    t = Math.max(0, Math.min(1, ((x - a) * u + (z - b) * v) / (u * u + v * v)))
  return Math.hypot(x - a - t * u, z - b - t * v)
}

test('Westminster College is finite and under the budget of a landmark', () => {
  for (const scope of ['building', 'district'] as const) {
    const k = new Kit(scope)
    let triangles = 0
    const finite = (...n: number[]) => assert.ok(n.every(Number.isFinite))
    const { tri, box, cyl, rod, ball } = k
    k.tri = (...a) => {
      triangles++
      finite(...a[0], ...a[1], ...a[2])
      tri.apply(k, a)
    }
    k.box = (...a) => {
      triangles += 12
      finite(...(a.slice(0, 6) as number[]))
      assert.ok(Math.min(a[3], a[4], a[5]) > 0, 'a box without size: ' + a.join(' '))
      box.apply(k, a)
    }
    k.cyl = (...a) => {
      triangles += 4 * (a[7] ?? 12)
      finite(...(a.slice(0, 6) as number[]))
      assert.ok(a[5] > 0)
      cyl.apply(k, a)
    }
    k.rod = (...a) => {
      triangles += 4 * (a[8] ?? 8)
      finite(...(a.slice(0, 7) as number[]))
      rod.apply(k, a)
    }
    k.ball = (...a) => {
      triangles += 80
      finite(...(a.slice(0, 6) as number[]))
      ball.apply(k, a)
    }
    assert.equal(college.mass!(k, site), true)
    // The gates, the walls, the cars and the planting add to the building in the street.
    assert.ok(
      triangles > 10_000 && triangles < (scope === 'building' ? 60_000 : 110_000),
      scope + ': ' + triangles
    )
    console.log(scope, triangles)
  }
})

test('The gates of the college stand open and its walls leave the mapped ways free', () => {
  const [x, z] = college.view
  assert.ok(streetClear(x, z, 0.45))
  // Straight through the main gates and through the one on Pound Hill.
  for (let v = -3.4; v <= 3; v += 0.2)
    for (const u of [-1.4, 0, 1.4]) assert.ok(streetClear(...onGate(u, v), 0.3), `gate at ${u} ${v}`)
  assert.ok(streetClear(...between(...poundGate, 0.5), 0.5))
  // Piers, walls and the obelisk are solid.
  for (const u of gatePiers) assert.ok(besideWall(onGate(u, 0)))
  assert.ok(besideWall(obelisk))
  for (const line of [eastWall, northWall, westWall])
    for (let i = 1; i < line.length; i++) assert.ok(besideWall(between(line[i - 1], line[i], 0.5)))
  const ways = region.roads.filter((f) =>
    f.points.some(([a, b]) => a > -445 && a < -285 && b > -800 && b < -665)
  )
  assert.ok(ways.length > 8)
  for (const line of [eastWall, northWall, westWall])
    for (let i = 1; i < line.length; i++)
      for (let t = 0; t <= 1; t += 0.05) {
        const p = between(line[i - 1], line[i], t)
        for (const { id, points, tags } of ways) {
          // Public streets keep their footway as well.
          const half = /^(primary|residential)$/.test(tags.highway)
            ? roadWidth({ id, points, tags }) / 2 + (tags.highway === 'primary' ? 1.88 : 1.48)
            : 0.8
          for (let j = 1; j < points.length; j++) {
            const d = distance(p, points[j - 1], points[j])
            assert.ok(d > half, `wall at ${p} is ${d.toFixed(2)} m from ${id}`)
          }
        }
      }
})

test('The recesses, the bays and the buttresses of the college are as solid as they are drawn', () => {
  // Two recesses on the side to Pound Hill, which the map leaves out.
  for (const v of [-0.3, -10.7]) assert.ok(streetClear(...onCollege(45.2, v), 0.45), 'recess at ' + v)
  for (const [u, v] of [
    [43.8, -0.3],
    [46.6, 5],
    [46.6, -6],
    [0.7, 1.5],
    [-5.8, 8.6],
    [-4.5, 6],
    [13.4, 0.2],
    [-17.5, -18.5],
  ])
    assert.ok(!streetClear(...onCollege(u, v), 0.1), `open at ${u} ${v}`)
  // The front door stays within reach between its columns.
  assert.ok(streetClear(...onCollege(14.6, 0.8), 0.33))
})
