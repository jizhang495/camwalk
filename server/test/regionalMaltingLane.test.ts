import assert from 'node:assert/strict'
import test from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import {
  bay,
  beforeLoft,
  eastDoor,
  eastFront,
  gateway,
  loftLong,
  maltingLaneRings,
  northFront,
  porch,
  row,
  rowPoint,
} from '../../client/src/three/regional/maltingLanePlan'
import { frameOf } from '../../client/src/three/regional/solidSpans'
import { streetClear } from '../../client/src/three/streetPlan'

const clear = ([x, z]: Vec2) => streetClear(x, z, 0.33)
const way = (id: string) => region.roads.find((r) => r.id === id)!.points

test('the lane, the drive and Church Rate Walk stay open between the new walls', () => {
  for (const [id, from, to] of [
    ['w3997939', -340, -309],
    ['w989055314', -386, -343],
    ['w1023982438', -385, -381],
    ['w3997837', -396, -386.5],
  ] as const) {
    const points = way(id)
    for (let i = 1; i < points.length; i++) {
      const [a, b] = [points[i - 1], points[i]],
        n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.3)
      for (let j = 0; j <= n; j++) {
        const p: Vec2 = [a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n]
        if (p[0] > from && p[0] < to) assert(clear(p), `${id} is closed at ${p}`)
      }
    }
  }
})

test('the strip before the Loft and the garden gates let a walker reach the doors', () => {
  // Garage, oak door and black doors, then the porch from the lane.
  for (const d of [3.7, 6.35, 8.6, 10.5])
    for (const out of [0.45, 1, 1.7]) assert(clear(beforeLoft(d, out)), `Loft ${d}, ${out}`)
  for (const out of [0.5, 1, 1.5, 2]) assert(clear(beforeLoft(porch.d + 0.8, out)), 'porch ' + out)
  for (const d of [-0.5, 0, 0.5, 1.2, 2.2]) {
    // No. 2, then the passage door beside it.
    assert(clear(rowPoint(17.75, -d)), 'gate ' + d)
    if (d < 1) assert(clear(rowPoint(16.4, -d)), 'passage ' + d)
  }
})

test('drawn walls, bays, posts and steps are solid', () => {
  const north = frameOf(...northFront),
    east = frameOf(...eastFront),
    gate = frameOf(...gateway)
  for (const p of [
    beforeLoft(5, -0.2),
    beforeLoft(loftLong - 0.2, 1.7),
    beforeLoft(porch.d, porch.out),
    beforeLoft(16, 1.45),
    north(0, bay.out - 0.05),
    east(eastDoor.x, eastDoor.out - 0.1),
    gate(0, -0.1),
    rowPoint(8, 0.05),
    rowPoint(14, row.front + 0.1),
    rowPoint(14, -1.25),
    [-364, 511.2] as Vec2,
    [-389, 529.1] as Vec2,
  ])
    assert(!clear(p), 'open at ' + p)
})

test('walking outlines keep the corners of the map', () => {
  for (const [id, ring] of maltingLaneRings) {
    const mapped = region.buildings.find((b) => b.id === id)!.points
    const shared = mapped.filter(([x, z]) => ring.some(([u, v]) => Math.hypot(x - u, z - v) < 0.05))
    assert(shared.length >= mapped.length - 1, id)
  }
})
