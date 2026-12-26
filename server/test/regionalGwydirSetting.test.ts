import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { distance, walkingRoute } from '../../client/src/geo/walkingRoute'
import { Kit } from '../../client/src/three/kit'
import life from '../../client/src/three/regional/places/gwydirLife'
import street from '../../client/src/three/regional/places/gwydirStreet'
import yards from '../../client/src/three/regional/places/gwydirYards'
import lifePlan, { bikes, bins, cars } from '../../client/src/three/regional/places/plans/gwydirLife'
import streetPlan from '../../client/src/three/regional/places/plans/gwydirStreet'
import yardPlan, { cars as yardCars, walls } from '../../client/src/three/regional/places/plans/gwydirYards'
import { roadSection } from '../../client/src/three/regional/roadSection'
import { nearest, occupies, roadWidth, streetClear } from '../../client/src/three/streetPlan'

const ways = new Map(region.roads.map((f) => [f.id, f]))
const way = ways.get('w3128387')!
const near = (f: { points: Vec2[] }, x: number, z: number, r: number) =>
  f.points.some((b, i) => i > 0 && nearest(x, z, f.points[i - 1], b) < r ** 2)

test('The ground of each place stays within its bounds and is light', () => {
  for (const [name, place, { bounds }] of [
    ['gwydirLife', life, lifePlan],
    ['gwydirStreet', street, streetPlan],
    ['gwydirYards', yards, yardPlan],
  ] as const) {
    const k = new Kit()
    let faces = 0
    const { tri, box, cyl, rod } = k
    k.tri = (...args) => {
      assert.ok(args.slice(0, 3).flat().every(Number.isFinite), name)
      assert.doesNotMatch(args[3], /NaN|undefined/)
      faces++
      return tri.apply(k, args)
    }
    k.box = (...args) => {
      assert.ok(Math.min(args[3], args[4], args[5]) > 0, name)
      faces += 12
      return box.apply(k, args)
    }
    k.cyl = (...args) => ((faces += 48), cyl.apply(k, args))
    k.rod = (...args) => ((faces += 24), rod.apply(k, args))
    for (const _ of place.paint!(k) ?? []) continue
    assert.ok(faces > 1000 && faces < 90000, name + ' has ' + faces)
    assert.ok(bounds[0] < bounds[2] && bounds[1] < bounds[3])
  }
})

test('Cars of Gwydir Street stand at the drawn kerb and leave the lane open', () => {
  const count = way.points.length - 1
  for (const { at, towards } of cars) {
    const i = Array.from({ length: count }, (_, i) => i).sort(
      (a, b) =>
        nearest(...at, way.points[a], way.points[a + 1]) - nearest(...at, way.points[b], way.points[b + 1])
    )[0]
    const { point, half, d } = roadSection(way, i)
    const [[x, , z], [u, , v]] = [point(0, half, 0), point(1, half, 0)]
    const [dx, dz] = [(u - x) / d, (v - z) / d]
    // Metres from the middle of the car to the kerb, and to the far side of the road.
    const off = Math.abs((at[0] - x) * dz - (at[1] - z) * dx)
    assert.ok(off > 0.9 && off < 1.5, at.map((n) => n.toFixed(1)) + ' is ' + off.toFixed(2))
    assert.ok(2 * half - off - 0.91 > 2.1, at + ' leaves ' + (2 * half - off - 0.91).toFixed(2))
    assert.ok(Math.abs(towards[0] * dx + towards[1] * dz) > 0.98, at.join())
  }
  for (const [i, a] of cars.entries())
    for (const b of cars.slice(0, i)) assert.ok(distance(a.at, b.at) > 4.6, a.at + ' and ' + b.at)
})

test('Bins, bicycles and cars stand outside the homes and leave the pavements open', () => {
  const homes = region.buildings.filter((f) =>
    f.points.some(([x, z]) => x > 1405 && x < 1535 && z > -70 && z < 295)
  )
  const things: Vec2[] = [
    ...bins.map(([x, z]): Vec2 => [x, z]),
    ...bikes.map(([x, z]): Vec2 => [x, z]),
    ...[...cars, ...yardCars].map(({ at }) => at),
  ]
  for (const [x, z] of things) {
    for (const f of homes) assert.ok(!occupies(x, z, f, 0.05), f.id + ' at ' + [x, z])
    assert.ok(!streetClear(x, z, 0.1), [x, z].join())
  }
  // Someone gets past each bin of the street, or past the low wall in front of it.
  for (const [x, z] of bins.slice(0, -2)) {
    const legs = way.points.slice(1).map((b, i) => [way.points[i], b] as const)
    const [[ax, az], [bx, bz]] = legs.sort((a, b) => nearest(x, z, ...a) - nearest(x, z, ...b))[0]
    const d = distance([ax, az], [bx, bz]) * Math.sign((x - ax) * (bz - az) - (z - az) * (bx - ax))
    const [dx, dz] = [(az - bz) / d, (bx - ax) / d]
    const open = [0.8, 1, 1.2, 1.4, 1.6, 1.8].some((r) => streetClear(x + dx * r, z + dz * r, 0.4))
    assert.ok(open, 'closed at the bin ' + [x, z])
  }
})

test('Trees and the cemetery wall leave buildings, streets and paths open', () => {
  const roads = region.roads.filter((f) =>
    f.points.some(([x, z]) => x > 1395 && x < 1545 && z > -70 && z < 300)
  )
  for (const [x, z] of yardPlan.trees) {
    for (const f of region.buildings) assert.ok(!occupies(x, z, f), 'tree in ' + f.id + ' at ' + [x, z])
    for (const f of roads)
      assert.ok(!near(f, x, z, roadWidth(f) / 2 + 0.3), 'tree on ' + f.id + ' at ' + [x, z])
  }
  for (const id of ['w134387798', 'w1307614558', 'w1517430621', 'w10864907', 'w3987049', 'w3987050']) {
    const { points } = ways.get(id)!
    const route = walkingRoute(points[0], points.at(-1)!)
    const long = (line: Vec2[]) => line.slice(1).reduce((sum, b, i) => sum + distance(line[i], b), 0)
    assert.ok(route.length && long(route) < long(points) * 1.35 + 12, id)
  }
  assert.equal(walls.length, 3)
})
