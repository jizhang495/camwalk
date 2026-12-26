import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { distance, walkingRoute } from '../../client/src/geo/walkingRoute'
import { Kit } from '../../client/src/three/kit'
import { edge, offsetAt, type ParkedCar } from '../../client/src/three/regional/laidStreet'
import {
  backs,
  earl,
  emmanuel,
  kerbs,
  parker,
  pavements,
  victoria,
} from '../../client/src/three/regional/parkerStreets'
import type { Place } from '../../client/src/three/regional/placePainters'
import { places } from '../../client/src/three/regional/places'
import * as earlGardens from '../../client/src/three/regional/places/plans/earlGardens'
import * as earlPlan from '../../client/src/three/regional/places/plans/earlStreet'
import * as roadPlan from '../../client/src/three/regional/places/plans/emmanuelRoad'
import * as parkerPlan from '../../client/src/three/regional/places/plans/parkerStreet'
import * as victoriaGardens from '../../client/src/three/regional/places/plans/victoriaGardens'
import * as victoriaPlan from '../../client/src/three/regional/places/plans/victoriaStreet'
import { nearest, occupies, streetClear } from '../../client/src/three/streetPlan'
import { walkHeight } from '../../client/src/three/walkHeight'

const names = ['emmanuelRoad', 'earlStreet', 'victoriaStreet', 'parkerStreet', 'earlGardens', 'victoriaGardens']
const free = (x: number, z: number, r: number) => streetClear(x, z, r, false, walkHeight(x, z))

test('The ground of each street stays within its bounds and is light', async () => {
  for (const name of names) {
    const { default: place }: { default: Place } = await import(
      `../../client/src/three/regional/places/${name}.ts`
    )
    const k = new Kit()
    let faces = 0
    const box: [number, number, number, number] = [Infinity, Infinity, -Infinity, -Infinity]
    const { tri, box: cube, cyl, rod } = k
    const frames: number[] = []
    k.at = function (this: Kit, ...args: Parameters<Kit['at']>) {
      frames.push(0)
      try {
        return Kit.prototype.at.apply(this, args)
      } finally {
        frames.pop()
      }
    }
    k.tri = (...args) => {
      assert.ok(args.slice(0, 3).flat().every(Number.isFinite), name)
      assert.doesNotMatch(args[3], /NaN|undefined/)
      if (!frames.length)
        for (const [x, , z] of args.slice(0, 3) as [number, number, number][]) {
          box[0] = Math.min(box[0], x)
          box[1] = Math.min(box[1], z)
          box[2] = Math.max(box[2], x)
          box[3] = Math.max(box[3], z)
        }
      faces++
      return tri.apply(k, args)
    }
    k.box = (...args) => {
      assert.ok(Math.min(args[3], args[4], args[5]) > 0, name)
      faces += 12
      return cube.apply(k, args)
    }
    k.cyl = (...args) => ((faces += 48), cyl.apply(k, args))
    k.rod = (...args) => ((faces += 24), rod.apply(k, args))
    for (const _ of place.paint!(k) ?? []) continue
    const { bounds } = places.get(name)!
    if (process.env.SHOW)
      console.log(
        name,
        faces,
        box.map((v) => +v.toFixed(1)),
        bounds
      )
    assert.ok(faces > 1000 && faces < 90000, name + ' has ' + faces)
    for (const [i, s] of [1, 1, -1, -1].entries())
      assert.ok((box[i] - bounds![i]) * s >= -0.05, name + ' leaves its bounds at ' + box[i].toFixed(1))
  }
})

test('Both pavements of every street can be walked', () => {
  const closed: string[] = []
  const sides = [
    ['Emmanuel Road east', emmanuel, kerbs.emmanuelEast, undefined, 46, 82],
    ['Emmanuel Road by 7 to 12', emmanuel, kerbs.emmanuelEast, undefined, 101, 139],
    ['Emmanuel Road by the church', emmanuel, kerbs.emmanuelEast, backs.church, 153, 188],
    ['Emmanuel Road west', emmanuel, kerbs.emmanuelWest, backs.park, 3, 188],
    ['Earl Street south', earl, kerbs.earlSouth, backs.earlSouth, 12, 129],
    ['Earl Street north', earl, kerbs.earlNorth, backs.earlNorth, 9, 129],
    ['Victoria Street south', victoria, kerbs.victoriaSouth, backs.victoriaSouth, 9, 128],
    ['Victoria Street north', victoria, kerbs.victoriaNorth, backs.victoriaNorth, 14, 119],
    ['Parker Street south', parker, kerbs.parkerSouth, backs.parkerSouth, 9, 120],
    ['Parker Street north', parker, kerbs.parkerNorth, backs.parkerNorth, 12, 120],
  ] as const
  for (const [name, street, kerb, back, from, to] of sides)
    for (let s = from; s <= to; s += 0.5) {
      const a = offsetAt(kerb, s),
        b = back ? offsetAt(back, s) : a + Math.sign(a) * 1.7
      // One step off the kerb is fair where a bin or a post narrows the flags.
      const open = [-0.45, -0.2, 0.05, 0.2, 0.35, 0.5, 0.65, 0.8].some((t) =>
        free(...street.at(s, a + (b - a) * t), 0.35)
      )
      if (!open) closed.push(name + ' ' + s)
    }
  assert.deepEqual(closed, [])
})

test('No pavement reaches across the mouth of a street', () => {
  const inside = (ring: Vec2[], [x, z]: Vec2) =>
    ring.reduce((odd, [a, b], i) => {
      const [c, d] = ring[(i + 1) % ring.length]
      return b > z !== d > z && x < a + ((z - b) / (d - b)) * (c - a) ? !odd : odd
    }, false)
  const streets = region.roads.filter(
    ({ tags, points }) =>
      /^(residential|unclassified|tertiary|secondary)$/.test(tags.highway) &&
      points.some(([x, z]) => x > 520 && x < 760 && z > -290 && z < 30)
  )
  assert.ok(streets.length > 8)
  for (const [name, list] of Object.entries(pavements))
    for (const { kerb, back } of list) {
      const ring: Vec2[] = [...kerb, ...back.slice().reverse()]
      for (const { id, points } of streets)
        points.slice(1).forEach(([u, v], i) => {
          const [x, z] = points[i],
            n = Math.ceil(Math.hypot(u - x, v - z) / 0.25)
          for (let j = 0; j <= n; j++) {
            const p: Vec2 = [x + ((u - x) * j) / n, z + ((v - z) * j) / n]
            assert.ok(!inside(ring, p), `${name} covers ${id} at ${p.map((c) => c.toFixed(1))}`)
          }
        })
    }
})

test('Parked cars stand inside the kerbs and leave one lane', () => {
  const rows: [typeof earl, ParkedCar[], typeof kerbs.earlNorth, typeof kerbs.earlSouth][] = [
    [earl, earlPlan.cars, kerbs.earlNorth, kerbs.earlSouth],
    [victoria, victoriaPlan.cars, kerbs.victoriaSouth, kerbs.victoriaNorth],
  ]
  for (const [street, cars, left, right] of rows) {
    const place = ({ at: [x, z] }: ParkedCar) => {
      let best = [Infinity, 0]
      for (let s = 0; s < street.long; s += 0.1) {
        const [u, v] = street.at(s, 0)
        best = Math.min(best[0], Math.hypot(u - x, v - z)) === best[0] ? best : [Math.hypot(u - x, v - z), s]
      }
      const [u, v] = street.at(best[1], 1),
        [p, q] = street.at(best[1], 0)
      return { s: best[1], r: (x - p) * (u - p) + (z - q) * (v - q) }
    }
    const all = cars.map(place)
    for (const { s, r } of all) {
      const [l, m] = [offsetAt(left, s), offsetAt(right, s)]
      assert.ok(r - 0.9 > l + 0.05 && r + 0.9 < m - 0.05, `kerb at ${s.toFixed(1)}`)
      const lane = Math.max(r - 0.9 - l, m - r - 0.9)
      assert.ok(lane > 2.7, `lane of ${lane.toFixed(2)} at ${s.toFixed(1)}`)
      for (const other of all)
        if (other.s !== s && Math.abs(other.s - s) < 7)
          assert.ok(
            Math.sign(other.r - r) === 0 || Math.abs(other.r - r) < 1.2 ? Math.abs(other.s - s) > 4.9 : false,
            `cars at ${s.toFixed(1)} and ${other.s.toFixed(1)}`
          )
    }
  }
})

test('Trees, fences and furniture leave the mapped paths and buildings open', () => {
  const near = region.buildings.filter((f) =>
    f.points.some(([x, z]) => x > 510 && x < 745 && z > -290 && z < 15)
  )
  const paths = region.roads.filter((f) => f.points.some(([x, z]) => x > 510 && x < 745 && z > -290 && z < 15))
  for (const { yards } of [earlGardens, victoriaGardens])
    for (const { line } of yards.fences)
      for (const [i, [u, v]] of line.slice(1).entries()) {
        const [x, z] = line[i],
          n = Math.ceil(Math.hypot(u - x, v - z) / 0.4)
        for (let j = 2; j <= n - 2; j++) {
          const p: Vec2 = [x + ((u - x) * j) / n, z + ((v - z) * j) / n]
          assert.ok(!near.some((f) => occupies(...p, f)), 'garden wall inside a home at ' + p)
          for (const f of paths)
            for (let m = 1; m < f.points.length; m++)
              assert.ok(nearest(...p, f.points[m - 1], f.points[m]) > 1.1 ** 2, `wall on ${f.id} at ${p}`)
        }
      }
  for (const [x, z] of [
    ...roadPlan.default.trees,
    ...earlGardens.default.trees,
    ...victoriaGardens.default.trees,
  ]) {
    assert.ok(!near.some((f) => occupies(x, z, f, 0.6)), 'tree at ' + [x, z])
    for (const f of paths)
      for (let i = 1; i < f.points.length; i++)
        assert.ok(nearest(x, z, f.points[i - 1], f.points[i]) > 1.2 ** 2, `tree on ${f.id} at ${[x, z]}`)
  }
  const things: Vec2[] = [
    ...[earlPlan, victoriaPlan, parkerPlan].flatMap(({ bins, bikes }) =>
      [...bins, ...bikes].map(({ at }) => at)
    ),
    ...roadPlan.bikes.map(({ at }) => at),
  ]
  for (const p of things) assert.ok(!near.some((f) => occupies(...p, f, 0.15)), 'inside a wall at ' + p)
})

test('Routes run through every street and past the island', () => {
  const long = (line: Vec2[]) => line.slice(1).reduce((sum, b, i) => sum + distance(line[i], b), 0)
  for (const [a, b] of [
    [emmanuel.at(6, 0), emmanuel.at(198, 0)],
    [emmanuel.at(90, 5), earl.at(135, 3)],
    [emmanuel.at(140, 5), victoria.at(4, 0)],
    [emmanuel.at(196, 0), parker.at(6, 0)],
    [emmanuel.at(100, 5), [621.9, -153.6]],
    [victoria.at(80, 0), [610.7, -80.9]],
  ] as [Vec2, Vec2][]) {
    const route = walkingRoute(a, b)
    assert.ok(route.length, 'no route from ' + a)
    assert.ok(long(route) < distance(a, b) * 1.6 + 25, `${long(route).toFixed(0)} m from ${a} to ${b}`)
  }
  assert.ok(edge(earl, kerbs.earlNorth, 10, 120).length > 10)
})
