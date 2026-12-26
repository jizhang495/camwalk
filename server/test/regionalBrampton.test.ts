import assert from 'node:assert/strict'
import test from 'node:test'
import { region } from '../../client/src/geo/region'
import { bramptonAxis, bramptonBeds, bramptonEdges, bramptonWay } from '../../client/src/three/regional/bramptonEdges'
import { homePaths } from '../../client/src/three/regional/homePlan'
import { parkedCars } from '../../client/src/three/regional/parkingPlan'
import { nearest, streetClear } from '../../client/src/three/streetPlan'

const road = region.roads.find((f) => f.id === bramptonWay)!

test('The tree beds of Brampton Road leave room for walkers and for the front paths', () => {
  assert.deepEqual(road.points.slice(0, bramptonAxis.length), bramptonAxis)
  for (const { centre, segment, side, trees } of bramptonBeds) {
    const [x, z] = centre
    assert.equal(streetClear(x, z, 0.33), false, 'open bed at ' + centre)
    for (const { at } of trees) assert.equal(streetClear(...at, 0.33), false, 'open tree at ' + at)
    // Between the bed and the garden wall.
    const [a, b] = [road.points[segment], road.points[segment + 1]]
    const d = Math.hypot(b[0] - a[0], b[1] - a[1])
    const behind = side * 1.25
    const [u, v] = [x - ((b[1] - a[1]) / d) * behind, z + ((b[0] - a[0]) / d) * behind]
    assert.ok(streetClear(u, v, 0.46), 'narrow footway at ' + [u, v])
  }
  for (const { at } of bramptonBeds.flatMap((bed) => bed.trees)) {
    const [x, z] = at
    for (const path of homePaths({ west: x - 9, east: x + 9, north: z - 9, south: z + 9 }))
      for (let i = 1; i < path.length; i++)
        assert.ok(nearest(x, z, path[i - 1], path[i]) > 0.8 ** 2, 'on a front path at ' + at)
  }
})

test('The cars of Brampton Road stand clear of its beds and of every front path', () => {
  const cars = parkedCars.filter((car) => car.way === bramptonWay)
  assert.ok(cars.length > 12)
  for (const { centre } of cars) {
    const [x, z] = centre
    for (const path of homePaths({ west: x - 9, east: x + 9, north: z - 9, south: z + 9 }))
      for (const [u, v] of path) assert.ok(Math.hypot(u - x, v - z) > 1.9, 'car on a path at ' + centre)
  }
  assert.ok(bramptonEdges.every((edge) => edge.id.startsWith(bramptonWay)))
})

test('Both footways and the lane between the parked cars stay open', () => {
  for (let i = 0; i < road.points.length - 1; i++) {
    const [[x, z], [u, v]] = [road.points[i], road.points[i + 1]]
    const d = Math.hypot(u - x, v - z),
      dx = (u - x) / d,
      dz = (v - z) / d
    const open = (along: number, out: number, room: number) =>
      streetClear(x + dx * along - dz * out, z + dz * along + dx * out, room)
    for (let s = 0; s < d; s += 0.5) {
      assert.ok(open(s, 0, 0.77), 'carriageway at ' + [i, s])
      for (const side of [-1, 1])
        assert.ok(
          [1.25, 1.05, 1.68].some((off) => open(s, side * (2.95 + off), 0.46)),
          'footway at ' + [i, s, side]
        )
    }
  }
})
