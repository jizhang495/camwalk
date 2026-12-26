import assert from 'node:assert/strict'
import test from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { homePlans, homeSolids, toWorld } from '../../client/src/three/regional/homePlan'
import { parkedCars } from '../../client/src/three/regional/parkingPlan'
import plan, { pillarBox } from '../../client/src/three/regional/places/plans/suezHobart'
import hobartRoad from '../../client/src/three/regional/streets/w4196804'
import { kerbPosts } from '../../client/src/three/regional/vergePlan'
import { nearest } from '../../client/src/three/roadPlan'
import { streetClear } from '../../client/src/three/streetPlan'
import { walkHeight } from '../../client/src/three/walkHeight'

// The council rows of Hobart Road and of Suez Road south of the junction were fitted to a
// survey that stands up to 5 m from the map. Gardens, trees, cars and posts were placed by hand.
const ids = new Set(hobartRoad.homes.flatMap(({ homes }) => homes.map(([id]) => id as string)))
const homes = homePlans
  .near({ west: 2030, east: 2290, north: 1040, south: 1230 })
  .filter(({ id }) => ids.has(id.split('-')[0]))
const open = ([x, z]: Vec2, radius: number) => streetClear(x, z, radius, false, walkHeight(x, z))

/** Shortest distance from a point to an outline. Zero inside it. */
function gap([x, z]: Vec2, ring: readonly Vec2[]) {
  let inside = false
  const edges = ring.map((a, i): [Vec2, Vec2] => [a, ring[(i + 1) % ring.length]])
  for (const [[ax, az], [bx, bz]] of edges)
    if (az > z !== bz > z && x < ((bx - ax) * (z - az)) / (bz - az) + ax) inside = !inside
  return inside ? 0 : Math.sqrt(Math.min(...edges.map(([a, b]) => nearest(x, z, a, b))))
}

test('Walkers can pass along both pavements of Hobart Road and up every path', () => {
  const blocked: string[] = []
  const [from, bend, to] = region.roads.find(({ id }) => id === 'w4196804')!.points
  const [first, second] = [Math.hypot(bend[0] - from[0], bend[1] - from[1]), 104]
  for (const [a, b, start, end] of [
    // The map lets the end walls of both terraces on Coleridge Road stand in the pavement.
    [from, bend, 22.5, first],
    [bend, to, 0, second],
  ] as [Vec2, Vec2, number, number][]) {
    const d = Math.hypot(b[0] - a[0], b[1] - a[1]),
      [dx, dz] = [(b[0] - a[0]) / d, (b[1] - a[1]) / d]
    for (const side of [-1, 1])
      for (let s = start; s < end; s += 0.4) {
        const p: Vec2 = [a[0] + dx * s - dz * side * 4.1, a[1] + dz * s + dx * side * 4.1]
        if (!open(p, 0.3)) blocked.push('pavement ' + p.map((v) => v.toFixed(1)))
      }
  }
  for (const { id, frame, door, garden } of homes) {
    // Each path starts at the gate and stops a step short of the front wall.
    const front = Math.max(...garden!.paving.flat().map(([, v]) => -v))
    for (let v = -front; v < -0.7; v += 0.3) {
      const p = toWorld(frame, [garden!.path?.at(-1)?.[0] ?? door, v])
      if (!open(p, 0.25)) blocked.push(id + ' ' + p.map((n) => n.toFixed(1)))
    }
  }
  assert.deepEqual(blocked, [])
})

test('Trees, cars and posts of Hobart Road keep clear of homes and drives', () => {
  const solids = homes.flatMap((home) => homeSolids(home)),
    ways = region.roads.filter(({ points }) =>
      points.some(([x, z]) => x > 1990 && x < 2320 && z > 1000 && z < 1270)
    )
  for (const [x, z] of plan.trees) {
    for (const { id, points } of ways)
      points.slice(1).forEach((b, i) => {
        const metres = Math.sqrt(nearest(x, z, points[i], b))
        assert.ok(metres > 3.3, 'Tree at ' + [x, z] + ' stands ' + metres.toFixed(1) + ' m from ' + id)
      })
    for (const { id, points } of region.buildings)
      if (Math.abs(points[0][0] - x) < 60 && Math.abs(points[0][1] - z) < 60)
        assert.ok(gap([x, z], points) > 0.5, 'Tree at ' + [x, z] + ' touches ' + id)
    for (const { id, points } of solids)
      if (!/hedge/.test(id)) assert.ok(gap([x, z], points) > 0.5, 'Tree at ' + [x, z] + ' touches ' + id)
  }
  const drives = homes.flatMap(({ id, frame, garden }) =>
    garden!.gates
      .filter(([a, b]) => b - a > 1.9)
      .map(([a, b]) => {
        const v = -Math.max(...garden!.paving.flat().map((p) => -p[1]))
        return { id, ends: [toWorld(frame, [a, v]), toWorld(frame, [b, v])] as [Vec2, Vec2] }
      })
  )
  assert.ok(drives.length > 15)
  const beside = ([x, z]: Vec2, [[ax, az], [bx, bz]]: [Vec2, Vec2]) => {
    const d = Math.hypot(bx - ax, bz - az),
      along = ((x - ax) * (bx - ax) + (z - az) * (bz - az)) / d,
      across = ((x - ax) * (bz - az) - (z - az) * (bx - ax)) / d
    return Math.abs(across) < 4 ? Math.max(-along, along - d) : Infinity
  }
  const here = ({ way }: { way: string }) => way === 'w4196804' || way === 'w4196806'
  for (const { id, ends } of drives) {
    for (const { centre } of parkedCars.filter(here))
      assert.ok(beside(centre, ends) > 2.2, 'Car at ' + centre + ' before the drive of ' + id)
    for (const { at } of kerbPosts.filter(here))
      assert.ok(beside(at, ends) > 0.3, 'Post at ' + at + ' before the drive of ' + id)
  }
})

test('The pillar box on the corner of Coleridge Road stops a walker and leaves the pavement open', () => {
  const [x, z] = pillarBox
  assert.ok(!open([x, z], 0.1))
  // The pavement of Coleridge Road runs past its slot and round the corner.
  for (let t = -6; t <= 3; t += 0.3) {
    const p: Vec2 = [x - 0.98 - 0.21 * t, z - 0.21 + 0.98 * t]
    assert.ok(open(p, 0.35), 'Blocked at ' + p)
  }
})
