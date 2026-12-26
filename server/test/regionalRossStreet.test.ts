import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import * as fork from '../../client/src/three/regional/places/plans/rossFork'
import * as south from '../../client/src/three/regional/places/plans/rossSouth'
import * as street from '../../client/src/three/regional/places/plans/rossStreet'
import { stationOn } from '../../client/src/three/regional/rossRoad'
import { backAt, kerbAt, type Edge } from '../../client/src/three/regional/sturtonEdges'
import { streetClear } from '../../client/src/three/streetPlan'

const centre = (bed: Vec2[]): Vec2 => [
  bed.reduce((sum, p) => sum + p[0], 0) / bed.length,
  bed.reduce((sum, p) => sum + p[1], 0) / bed.length,
]
/** Walks a line and names the first place where nobody of this radius can pass. */
function closed(on: (s: number, r: number) => Vec2, from: number, to: number, across: (s: number) => number[], room: number) {
  for (let s = from; s <= to; s += 0.25)
    if (!across(s).some((r) => streetClear(...on(s, r), room))) return s.toFixed(2)
}
const pavement = (edge: Edge, side: -1 | 1) => (s: number) =>
  [0.3, 0.4, 0.5, 0.6, 0.7].map((t) => side * (kerbAt(edge, s) + t * (backAt(edge, s) - kerbAt(edge, s))))

test('The planted beds of Ross Street leave a lane and both pavements', () => {
  for (const bed of [south.bed, south.island, street.bed, ...fork.beds])
    assert.equal(streetClear(...centre(bed), 0.05), false)
  for (const at of [...south.trees.map((t) => t.at), street.tree.at, ...south.bollards, ...fork.posts])
    assert.equal(streetClear(...at, 0.05), false)
  // The pavement behind each bed, and the lane beside it.
  assert.equal(closed(south.on, 186, 196.5, pavement(south.west, -1), 0.33), undefined)
  assert.equal(closed(street.on, 6, 16, pavement(street.east, 1), 0.33), undefined)
  assert.equal(closed(south.on, 186, 198, () => [0.4, 1.2, 2], 0.77), undefined)
  assert.equal(closed(street.on, 6, 16, () => [-1.4, -0.7, 0], 0.77), undefined)
})

test('Mapped ways stay open past the islands, the fences and the pierced wall', () => {
  for (const [id, room] of [
    ['w4678149', 0.33],
    ['w53195546', 0.33],
    ['w1042941022', 0.33],
    ['w3959595', 0.77],
    ['w3959596', 0.77],
    ['w151748339', 0.33],
    ['w152277741', 0.33],
    ['w220401881', 0.33],
  ] as const) {
    const { points } = region.roads.find((f) => f.id === id)!
    points.slice(1).forEach(([u, v], i) => {
      const [x, z] = points[i],
        d = Math.hypot(u - x, v - z)
      for (let t = 0; t <= d; t += 0.3) {
        const [a, b] = [(u - x) / d, (v - z) / d]
        const free = [0, 0.3, -0.3, 0.6, -0.6].some((r) => streetClear(x + a * t - b * r, z + b * t + a * r, room))
        assert.ok(free, `${id} at ${(x + a * t).toFixed(1)}, ${(z + b * t).toFixed(1)}`)
      }
    })
  }
})

test('Fences and the wall beside 62 stop a walker, and its front door stays in reach', () => {
  for (const [name, [a, b]] of street.fences)
    for (const t of [0.2, 0.5, 0.8])
      assert.equal(streetClear(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, 0.05), false, name)
  const [a, b] = south.screen
  assert.equal(streetClear((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0.05), false)
  // The path beside the south end of the wall, from the pavement to the front.
  for (let r = 4.4; r < 6; r += 0.2) assert.ok(streetClear(...south.on(194.4, r), 0.33), r.toFixed(1))
  const door = stationOn('w143755562', south.on(194.4, 5))!
  assert.ok(Math.abs(door.s - 194.4) < 0.01 && Math.abs(door.r - 5) < 0.01)
})
