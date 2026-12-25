import assert from 'node:assert/strict'
import test from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { distance, walkingRoute } from '../../client/src/geo/walkingRoute'
import { Kit } from '../../client/src/three/kit'
import { homePlans, homeSolids } from '../../client/src/three/regional/homePlan'
import suezGardens from '../../client/src/three/regional/places/plans/suezGardens'
import junction from '../../client/src/three/regional/places/plans/suezJunction'
import barrier from '../../client/src/three/regional/places/suezJunction'
import suezRoad from '../../client/src/three/regional/streets/w4196805'
import { nearest } from '../../client/src/three/roadPlan'
import { streetClear } from '../../client/src/three/streetPlan'
import { walkHeight } from '../../client/src/three/walkHeight'

// The council rows of Suez Road have paths through three of their gaps and a lane behind
// the eastern gardens. Rooms, sheds and trees there were placed by hand.
const paths = ['w944575891', 'w941578418', 'w949422825', 'w941578416', 'w944575892'].map(
  (id) => region.roads.find((f) => f.id === id)!
)
const solids = suezRoad.homes.flatMap((row) =>
  row.homes.flatMap(([id]) => homePlans.get(id)!.flatMap((plan) => homeSolids(plan)))
)
const inside = ([x, z]: Vec2, ring: Vec2[]) =>
  ring.reduce((odd, [a, b], i) => {
    const [u, v] = ring[(i + 1) % ring.length]
    return b > z !== v > z && x < ((u - a) * (z - b)) / (v - b) + a ? !odd : odd
  }, false)
const gap = (at: Vec2, ring: Vec2[]) =>
  inside(at, ring)
    ? 0
    : Math.sqrt(Math.min(...ring.map((a, i) => nearest(...at, a, ring[(i + 1) % ring.length]))))

test('The paths between and behind the council rows of Suez Road stay open', () => {
  for (const { id, points } of paths)
    points.slice(1).forEach(([u, v], i) => {
      const [x, z] = points[i],
        steps = Math.ceil(Math.hypot(u - x, v - z) / 0.5)
      for (let n = 0; n <= steps; n++) {
        const at: Vec2 = [x + ((u - x) * n) / steps, z + ((v - z) * n) / steps]
        for (const solid of solids)
          assert.ok(gap(at, solid.points) > 0.55, solid.id + ' stands on ' + id + ' at ' + at)
        for (const [a, b] of suezGardens.trees)
          assert.ok(Math.hypot(a - at[0], b - at[1]) > 1.2, 'A tree stands on ' + id + ' at ' + at)
      }
    })
})

test('Trees in the gardens of Suez Road keep clear of houses, rooms and sheds', () => {
  for (const [x, z] of suezGardens.trees) {
    for (const { id, points } of region.buildings)
      if (Math.abs(points[0][0] - x) < 60 && Math.abs(points[0][1] - z) < 60)
        assert.ok(gap([x, z], points) > 1, 'Tree at ' + [x, z] + ' touches ' + id)
    for (const { id, points } of solids)
      if (!/hedge/.test(id)) assert.ok(gap([x, z], points) > 0.5, 'Tree at ' + [x, z] + ' touches ' + id)
  }
})

test('Walkers pass between the boards at the junction with Hobart Road', () => {
  const [from, to] = region.roads.find((f) => f.id === 'w4196809')!.points
  for (let t = 0; t <= 1; t += 0.05) {
    const [x, z]: Vec2 = [from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t]
    assert.ok(streetClear(x, z, 0.35, false, walkHeight(x, z)), 'Blocked at ' + [x, z])
  }
  // Both pavements of the corner, and the way itself, still lead through. The third goes
  // round a garden hedge, 15.1 m with the boards and without them.
  const crossings: [Vec2, Vec2, number][] = [
    [from, to, 16],
    [[2211, 1123], [2202.5, 1125.5], 14],
    [[2222, 1137.6], [2214, 1141.2], 17],
  ]
  for (const [a, b, most] of crossings) {
    const route = walkingRoute(a, b),
      metres = route.slice(1).reduce((sum, p, i) => sum + distance(route[i], p), 0)
    assert.ok(route.length && metres < most, a + ' to ' + b + ' takes ' + metres.toFixed(1) + ' m')
  }
})

test('The bounds of the junction hold everything painted there', () => {
  const [x0, z0, x1, z1] = junction.bounds,
    seen: Vec2[] = []
  class Reach extends Kit {
    override tri(...args: Parameters<Kit['tri']>) {
      for (const [x, y, z] of args.slice(0, 3) as [number, number, number][]) {
        assert.ok([x, y, z].every(Number.isFinite))
        if (Math.abs(x) > 1000) seen.push([x, z])
      }
      return super.tri(...args)
    }
  }
  for (const _ of barrier.paint(new Reach())) continue
  assert.ok(seen.length > 300)
  const [xs, zs] = [seen.map(([x]) => x), seen.map(([, z]) => z)]
  const spare = [Math.min(...xs) - x0, Math.min(...zs) - z0, x1 - Math.max(...xs), z1 - Math.max(...zs)]
  assert.ok(
    spare.every((gap) => gap >= 0 && gap < 4),
    'Spare ground: ' + spare.map((v) => v.toFixed(1))
  )
})
