import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { distance, walkingRoute } from '../../client/src/geo/walkingRoute'
import { planFrame } from '../../client/src/three/regional/boathousePlan'
import { places } from '../../client/src/three/regional/places'
import { nearest, occupies, streetClear } from '../../client/src/three/streetPlan'

// Gardens, yards and street scene round Pretoria Road, Trafalgar Road and the
// boathouses. Their walls close plots which were open lawn before.
const names = ['pretoriaGardens', 'hamiltonRoad', 'trafalgarYards', 'boathouseBank', 'mitchamsCorner']
const way = (id: string) => region.roads.find((f) => f.id === id)!
const length = (line: Vec2[]) => line.slice(1).reduce((sum, b, i) => sum + distance(line[i], b), 0)

test('Lanes, passages and the river path lead through between the new walls', () => {
  for (const id of [
    'w587485537', // from Ferry Path to Pretoria Road
    'w54511889', // between the sheds
    'w45827329', // behind the shops
    'w3994637', // Boathouse Court
    'w3994640', // Ferry Path
    'w1131980872', // round Lady Margaret
    'w26151136', // before the boathouses
    'w25722051', // steps at the end of Ferry Path
    'w179632966', // car park of the hotel
    'w126946630', // before the tall terrace
    'w1184645141', // garden of the Old Spring
  ]) {
    const { points } = way(id),
      route = walkingRoute(points[0], points.at(-1)!)
    assert.ok(route.length, id + ' has no route')
    assert.ok(length(route) < length(points) * 1.35 + 12, id + ' takes a detour of ' + length(route).toFixed())
  }
})

test('Boats come out of their doors onto an open hard', () => {
  // Metres along each front, beside the spiral stair of Queens'.
  for (const [front, from, to] of [
    ['queens', 5, 16],
    ['queens', 21, 34],
    ['margaret', 3, 21],
    ['caius', 1, 10],
  ] as const) {
    const at = planFrame(front)
    for (let u = from; u <= to; u++)
      for (const v of [-0.8, -1.6, -2.6])
        assert.ok(streetClear(...at(u, v), 0.4), [front, 'is closed at', u, v].join(' '))
  }
})

test('Cars, sheds and trees stand on their own ground', () => {
  for (const name of names) {
    const { solids = [], trees = [], ways = [] } = places.get(name)!
    for (const [id, ring] of solids) {
      const middle: Vec2 = [(ring[0][0] + ring[2][0]) / 2, (ring[0][1] + ring[2][1]) / 2]
      // Low rooms and sheds can lean on a house, but nothing stands inside one.
      if (!id.startsWith('shed'))
        for (const b of region.buildings)
          if (distance(middle, b.points[0]) < 100)
            assert.ok(!occupies(...middle, b), name + ' ' + id + ' in ' + b.id)
    }
    for (const [x, z] of trees)
      for (const id of ways) {
        const { points } = way(id)
        const gap = Math.min(...points.slice(1).map((b, i) => Math.sqrt(nearest(x, z, points[i], b))))
        assert.ok(gap > 0.6, name + ' has a tree on ' + id)
      }
  }
})
