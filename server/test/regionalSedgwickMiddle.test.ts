import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { distance, walkingRoute } from '../../client/src/geo/walkingRoute'
import { Kit, terrain } from '../../client/src/three/kit'
import { homePlans, toWorld } from '../../client/src/three/regional/homePlan'
import place from '../../client/src/three/regional/places/sedgwickMiddle'
import plan, {
  bed,
  cars,
  east,
  fronts,
  gates,
  kerbAt,
  onto,
  south,
  street,
  west,
} from '../../client/src/three/regional/places/plans/sedgwickMiddle'
import { roadSection } from '../../client/src/three/regional/roadSection'
import study from '../../client/src/three/regional/streets/w43868212'
import { nearest, roadWidth, streetClear } from '../../client/src/three/streetPlan'
import { walkHeight } from '../../client/src/three/walkHeight'

const homes = study.homes.flatMap((row) => row.homes.flatMap(([id]) => homePlans.get(id)!))
const ways = new Map(region.roads.map((f) => [f.id, f]))
/** Metres along a line and to its right. */
const along =
  (line: typeof street) =>
  ([x, z]: Vec2): Vec2 => {
    const [a, b] = [line(0, 0), line(1, 0)],
      [dx, dz] = [b[0] - a[0], b[1] - a[1]]
    return [(x - a[0]) * dx + (z - a[1]) * dz, (z - a[1]) * dx - (x - a[0]) * dz]
  }

test('The homes of Sedgwick Street stand at the back of its pavements', () => {
  assert.equal(homes.length, 35)
  for (const home of homes)
    for (const u of [0.15, home.wide - 0.15]) {
      const front = toWorld(home.frame, [u, 0]) as Vec2
      const [s, r] = along(street)(front)
      if (s < 90) {
        const width = Math.abs(r) - kerbAt(r > 0 ? west : east, s)
        assert.ok(width > 1.05 && width < 2.8, `${home.id} has ${width.toFixed(2)} m of pavement`)
      } else {
        // 42 to 56 stand behind the usual kerb, with tarmac up to their walls.
        const [t, q] = along(south)(front)
        const i = fronts.findIndex((p) => p[0] >= t)
        assert.ok(
          i > 0 && Math.max(fronts[i - 1][1], fronts[i][1]) + q > -0.02,
          home.id + ' stands off its pavement'
        )
      }
    }
})

test('Cars keep to one side of the doors and leave a lane', () => {
  for (const { centre, scale } of cars) {
    const [s, r] = along(street)(centre),
      side = Math.sign(r),
      edge = side > 0 ? west : east
    assert.ok(Math.abs(Math.abs(r) + 0.905 - kerbAt(edge, s) - onto) < 0.05)
    assert.ok(Math.abs(r) - 0.905 + kerbAt(side > 0 ? east : west, s) > 2.6, 'no lane at ' + s.toFixed(0))
    for (const home of homes) {
      if (home.options.doorStyle === 'none') continue
      const [t, q] = along(street)(toWorld(home.frame, [home.door, 0]) as Vec2)
      if (Math.sign(q) === side)
        assert.ok(Math.abs(t - s) > 2.2 * scale + 0.4, `${home.id} opens behind a car at ${s.toFixed(1)} m`)
    }
  }
})

test('Gates close the gaps between the homes', () => {
  const rings = region.buildings.filter((b) =>
    b.points.some(([x, z]) => x > 1880 && x < 1940 && z > 424 && z < 562)
  )
  for (const [name, ...ends] of gates)
    for (const [x, z] of ends.slice(0, 2) as Vec2[]) {
      const gap = Math.min(
        ...rings.flatMap(({ points: p }) => p.map((a, i) => Math.sqrt(nearest(x, z, a, p[(i + 1) % p.length]))))
      )
      assert.ok(gap < 0.25, `${name} leaves ${gap.toFixed(2)} m open`)
    }
})

test('Every street and the lane for cycles at the junction stay open', () => {
  assert.ok(bed.r[1] < 2.75)
  for (const id of [
    'w43868212',
    'w4678144',
    'w4678152',
    'w1065938232',
    'w143755563',
    'w53195535',
    'w3959584',
  ]) {
    const f = ways.get(id)!,
      half = roadWidth(f) / 2
    let long = 0
    for (let i = 0; i < f.points.length - 1; i++) {
      const section = roadSection(f, i)
      long += section.d
      for (let s = 0.5; s < section.d; s++) {
        const spots = [0, 0.3, -0.3, 0.6, -0.6, 1, -1]
          .filter((r) => Math.abs(r) <= half)
          .map((r) => section.point(s / section.d, r, 0))
        assert.ok(
          spots.some(([x, , z]) => streetClear(x, z, 0.3, false, walkHeight(x, z))),
          `${id} is blocked at ${s} m of part ${i}`
        )
      }
    }
    const route = walkingRoute(f.points[0], f.points.at(-1)!)
    const walked = route.slice(1).reduce((sum, b, i) => sum + distance(route[i], b), 0)
    assert.ok(route.length && walked < long * 1.35 + 12, `${id}: ${walked.toFixed()} m for ${long.toFixed()} m`)
  }
})

test('The ground is finite, light and inside its bounds', () => {
  let count = 0
  const [l, b, r, f] = plan.bounds
  class Meter extends Kit {
    override tri(...args: Parameters<Kit['tri']>) {
      count++
      for (const p of args.slice(0, 3) as [number, number, number][]) assert.ok(p.every(Number.isFinite))
      return super.tri(...args)
    }
  }
  const k = new Meter()
  for (const _ of place.paint!(k) ?? []);
  for (const id of plan.ways)
    terrain(k, () => {
      const way = ways.get(id)!
      for (let i = 0; i < way.points.length - 1; i++) place.ribbon!(k, way, i, roadSection(way, i))
    })
  assert.ok(count > 1000 && count < 60000, count + ' triangles')
  for (const [name, line] of [...plan.walls, ...plan.solids] as unknown as [string, Vec2[]][])
    for (const [x, z] of line) assert.ok(x > l && x < r && z > b && z < f, name + ' stands outside')
})
