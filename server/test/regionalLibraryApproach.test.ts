import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { isCentre, region } from '../../client/src/geo/region'
import { distance, walkingRoute } from '../../client/src/geo/walkingRoute'
import { Kit } from '../../client/src/three/kit'
import { placeGuards } from '../../client/src/three/regional/places'
import libraryApproach from '../../client/src/three/regional/places/libraryApproach'
import memorialGarden from '../../client/src/three/regional/places/memorialGarden'
import approachPlan, {
  cars as libraryCars,
  posts,
} from '../../client/src/three/regional/places/plans/libraryApproach'
import kingsPlan from '../../client/src/three/regional/places/plans/kingsGarden'
import gardenPlan, { cars as clareCars } from '../../client/src/three/regional/places/plans/memorialGarden'
import { roadSection } from '../../client/src/three/regional/roadSection'
import { nearest, occupies, roadWidth, streetClear } from '../../client/src/three/streetPlan'
import { walkHeight } from '../../client/src/three/walkHeight'

const plans = { approachPlan, gardenPlan, kingsPlan }
const box = (points: Vec2[], margin: number) => {
  const xs = points.map(([x]) => x),
    zs = points.map(([, z]) => z)
  return [
    Math.min(...xs) - margin,
    Math.min(...zs) - margin,
    Math.max(...xs) + margin,
    Math.max(...zs) + margin,
  ]
}
const meets = (a: number[], b: number[]) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3]
const inBounds = (points: Vec2[]) =>
  Object.values(plans).some(({ bounds: [x, z, u, v] }) => meets([x, z, u, v], box(points, 0)))

test('The drive of the library and the garden of Clare stay within the budget of a place', () => {
  class Meter extends Kit {
    drawn = 0
    private count(values: number[], n: number) {
      assert.ok(values.every(Number.isFinite))
      this.drawn += n
    }
    override tri(...args: Parameters<Kit['tri']>) {
      this.count(args.slice(0, 3).flat() as number[], 1)
      return super.tri(...args)
    }
    override stamp(...args: Parameters<Kit['stamp']>) {
      this.count(args[1].elements, args[0].attributes.position.count / 3)
      return super.stamp(...args)
    }
    override box(...args: Parameters<Kit['box']>) {
      this.count(args.slice(0, 6) as number[], 12)
      assert.ok(Math.min(...(args.slice(3, 6) as number[])) > 0)
      return super.box(...args)
    }
    override cyl(...args: Parameters<Kit['cyl']>) {
      this.count(args.slice(0, 6) as number[], 48)
      return super.cyl(...args)
    }
  }
  for (const place of [libraryApproach, memorialGarden]) {
    const k = new Meter()
    for (const _ of place.paint(k));
    assert.ok(k.drawn > 5000 && k.drawn < 80000, k.drawn + ' faces')
  }
})

test('Trees and cars stand on open ground outside the central map', () => {
  for (const { trees } of Object.values(plans))
    for (const [x, z] of trees) {
      assert.ok(!isCentre(x, z), 'Tree in the centre at ' + [x, z])
      for (const b of region.buildings)
        if (meets([x, z, x, z], box(b.points, 1)))
          assert.ok(!occupies(x, z, b), b.id + ' has a tree at ' + [x, z])
      for (const f of region.roads) {
        if (!f.tags.highway || !meets([x, z, x, z], box(f.points, 6))) continue
        const gap = Math.min(...f.points.slice(1).map((b, i) => Math.sqrt(nearest(x, z, f.points[i], b))))
        assert.ok(gap > 0.9, 'Tree on ' + f.id + ' at ' + [x, z])
      }
    }
  for (const { centre } of [...libraryCars, ...clareCars])
    for (const b of region.buildings)
      if (meets([...centre, ...centre], box(b.points, 1)))
        assert.ok(!occupies(...centre, b, 1), 'Car in ' + b.id + ' at ' + centre)
  const others = placeGuards.filter(({ id }) => !id.startsWith('libraryApproach-post-'))
  for (const [x, z] of posts) {
    assert.ok(!streetClear(x, z, 0), 'Walkers pass through the post at ' + [x, z])
    const other = others.find((g) => meets([x, z, x, z], box(g.points, 1)) && occupies(x, z, g, 0.05))
    assert.equal(other?.id, undefined, 'Post in a hedge or a tree at ' + [x, z])
  }
})

test('Every mapped path through the three places stays open', () => {
  const guards = placeGuards
    .map((g) => box(g.points, 2))
    .filter(([x, z, u, v]) =>
      inBounds([
        [x, z],
        [u, v],
      ])
    )
  const blocked: string[] = []
  for (const f of region.roads) {
    if (f.tags.tunnel === 'yes' || !inBounds(f.points)) continue
    const half = roadWidth(f) / 2
    for (let i = 0; i < f.points.length - 1; i++) {
      const section = roadSection(f, i)
      for (let s = 0.5; s < section.d; s += 1) {
        const across = [0, 0.3, -0.3, 0.6, -0.6, 1, -1, half, -half].filter((r) => Math.abs(r) <= half)
        const spots = across.map((r) => section.point(s / section.d, r, 0))
        const [[x, , z]] = spots
        if (!guards.some((g) => meets(g, [x, z, x, z]))) continue
        if (spots.some(([u, , v]) => streetClear(u, v, 0.3, false, walkHeight(u, v)))) continue
        if (region.buildings.some((b) => meets([x, z, x, z], box(b.points, 1)) && occupies(x, z, b, 0.3)))
          continue
        blocked.push(f.id + ' at ' + x.toFixed(1) + ', ' + z.toFixed(1))
      }
    }
  }
  assert.deepEqual(blocked, [])
})

test('Direct walks lead from West Road and the garden to the door, the car park and the hostel', () => {
  const walks: [string, Vec2, Vec2][] = [
    ['West Road to the steps', [-594.4, 128], [-608, -119]],
    ['West Road to the south door path', [-594.4, 60], [-622, -6]],
    ['Drive to Garden Hostel', [-596, -30], [-583, -2]],
    ['Queen’s Road to the arch', [-446, -122.6], [-474.8, -123.1]],
    ['Arch to the service drive', [-474.8, -118], [-531, -70.8]],
  ]
  for (const [name, a, b] of walks) {
    const route = walkingRoute(a, b)
    const long = route.slice(1).reduce((sum, p, i) => sum + distance(route[i], p), 0)
    assert.ok(route.length && long < distance(a, b) * 1.6 + 15, name + ' takes ' + long.toFixed())
  }
})
