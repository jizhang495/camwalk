import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { distance, walkingRoute } from '../../client/src/geo/walkingRoute'
import { Kit } from '../../client/src/three/kit'
import { homePlans, toWorld } from '../../client/src/three/regional/homePlan'
import painter from '../../client/src/three/regional/places/gisborneRoad'
import plan, {
  beside,
  fences,
  kerb,
  past,
  road,
  toFirst,
  wall,
} from '../../client/src/three/regional/places/plans/gisborneRoad'
import { verges } from '../../client/src/three/regional/vergePlan'
import { nearest, occupies, roadWidth, streetClear } from '../../client/src/three/streetPlan'

const street = region.roads.find((f) => f.id === 'w4196884')!
const long = (line: Vec2[]) => line.slice(1).reduce((sum, p, i) => sum + distance(line[i], p), 0)

test('The copied line of the road is the mapped one, and the painted ground fills its bounds', () => {
  assert.deepEqual(street.points, road)
  assert.equal(roadWidth(street) / 2, kerb)
  const seen = [Infinity, Infinity, -Infinity, -Infinity]
  let faces = 0
  class Survey extends Kit {
    // Only flat faces lie in map coordinates. They must look up.
    override tri(...args: Parameters<Kit['tri']>) {
      const [a, b, c, finish] = args
      faces++
      assert.ok([a, b, c].flat().every(Number.isFinite), finish)
      if (/^(grass|asphalt)/.test(finish))
        assert.ok(
          (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]) > 0,
          finish + ' looks down at ' + a.join()
        )
      return super.tri(...args)
    }
    override box(...args: Parameters<Kit['box']>) {
      faces += 12
      assert.ok(
        args.slice(3, 6).every((size) => (size as number) > 0.004),
        args.join()
      )
      return super.box(...args)
    }
  }
  const k = new Survey()
  for (const _ of painter.paint(k)) continue
  const first = toFirst.map(([s, right]) => beside(0, s, right))
  for (const line of [first, ...fences.map(([, line]) => line)])
    for (const [x, z] of line) {
      seen[0] = Math.min(seen[0], x)
      seen[1] = Math.min(seen[1], z)
      seen[2] = Math.max(seen[2], x)
      seen[3] = Math.max(seen[3], z)
    }
  const [west, north, , south] = plan.bounds
  assert.ok(seen[0] - west < 4 && seen[0] >= west && seen[1] - north < 4 && seen[1] >= north)
  assert.ok(south - seen[3] < 4 && south >= seen[3])
  assert.ok(faces < 25000, faces + ' faces')
})

test('Walls, boards and trees leave the mapped ways and the way to every front door open', () => {
  const [west, north, east, south] = plan.bounds
  const inside = ([x, z]: Vec2) => x > west - 5 && x < east + 5 && z > north - 5 && z < south + 5
  const close: string[] = []
  for (const f of region.roads)
    for (const [i, b] of f.points.slice(1).entries()) {
      const a = f.points[i],
        n = Math.ceil(distance(a, b))
      for (let j = 0; j < n; j++) {
        const p: Vec2 = [a[0] + ((b[0] - a[0]) * (j + 0.5)) / n, a[1] + ((b[1] - a[1]) * (j + 0.5)) / n]
        if (inside(p) && !streetClear(...p, 0.3) && !region.buildings.some((b) => occupies(...p, b, 0.3)))
          close.push(f.id + ' at ' + p)
      }
    }
  for (const [id, plans] of homePlans)
    for (const { way, garden, frame } of plans) {
      // Two porches stand up to 1.6 m before the front.
      if (way !== street || !garden?.path) continue
      const [from, to] = garden.path.map(([u, v]) => toWorld(frame, [u, Math.min(v, -2)]))
      const n = Math.ceil(distance(from, to) / 0.25)
      for (let i = 0; i <= n; i++) {
        const p: Vec2 = [from[0] + ((to[0] - from[0]) * i) / n, from[1] + ((to[1] - from[1]) * i) / n]
        if (!streetClear(...p, 0.3)) close.push('door of ' + id + ' at ' + p)
      }
    }
  assert.deepEqual(close, [])
  for (const [x, z] of plan.trees) {
    assert.ok(!region.buildings.some((b) => occupies(x, z, b)), 'tree in a house at ' + [x, z])
    for (const [i, b] of road.slice(1).entries()) assert.ok(nearest(x, z, road[i], b) > (kerb + 0.3) ** 2)
  }
  // The rowans stand in the grass.
  const rowans = plan.trees.filter(([, , , , genus]) => genus === 'Sorbus')
  for (const [x, z] of rowans)
    assert.ok(
      verges.some(({ way, segment, from, to }) => {
        if (way !== street.id) return false
        const [a, b] = [road[segment], road[segment + 1]]
        const along = ((x - a[0]) * (b[0] - a[0]) + (z - a[1]) * (b[1] - a[1])) / distance(a, b)
        return along > from + 0.3 && along < to - 0.3 && nearest(x, z, a, b) < (kerb + 1.3) ** 2
      }),
      'rowan at ' + [x, z]
    )
})

test('A walker passes the circle to the path and reaches the door of 28 through the gap in its wall', () => {
  const route = walkingRoute(past(-14, 0), past(12, 1.2))
  assert.ok(route.length > 1 && long(route) < 32, 'path ' + long(route))
  const [{ garden, frame }] = homePlans.get('w172791797')!
  const door = toWorld(frame, garden!.path![1])
  const home = walkingRoute(past(4, 0), door)
  assert.ok(home.length > 1 && long(home) < 24, 'door ' + long(home))
  for (const [a, b] of wall.runs)
    assert.ok(!streetClear((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0.1), 'the wall stops a walker')
})
