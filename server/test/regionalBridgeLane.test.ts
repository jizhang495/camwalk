import assert from 'node:assert/strict'
import test from 'node:test'
import * as T from 'three'
import { region } from '../../client/src/geo/region'
import cote from '../../client/src/three/blocks/w191541526'
import tavern from '../../client/src/three/blocks/w191541528'
import office from '../../client/src/three/blocks/w191541529'
import shop from '../../client/src/three/blocks/w191541522'
import no30bridge from '../../client/src/three/blocks/w191541523'
import cottages from '../../client/src/three/blocks/w1229099909'
import no31 from '../../client/src/three/blocks/w1229099908'
import no30 from '../../client/src/three/blocks/w1229099906'
import lodge from '../../client/src/three/blocks/w172412805'
import vicarage from '../../client/src/three/blocks/w217861585'
import { Kit } from '../../client/src/three/kit'
import { bridgeLaneOpen, canteen, canteenId, joints } from '../../client/src/three/regional/bridgeLanePlan'
import { laneMouth } from '../../client/src/three/regional/bridgeLaneStreet'
import { axes } from '../../client/src/three/regional/quaysidePlan'
import { occupies } from '../../client/src/three/streetPlan'
import { box, boxIndex } from './boxes'

const site = (id: string) => region.buildings.find((b) => b.id === id)!
// The five houses of Bridge Street share their joints, so their roofs are looked at together.
const row = [cote, tavern, office, shop, no30bridge],
  models = [...row, cottages, no31, no30, lodge, vicarage]

test('the covered way at 25–26 Bridge Street stays open between solid jambs', () => {
  const f = site(tavern.id),
    { solid, walks } = bridgeLaneOpen.get(f)!
  const [[a, b]] = walks
  for (let t = 0; t <= 1.0001; t += 0.05) {
    const [x, z] = [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]
    assert.ok(!occupies(x, z, f, 0.45), 'blocked at ' + t.toFixed(2))
  }
  for (const ring of solid) assert.ok(ring.length >= 4)
})

test('the open floor of No. 30 and the jetty of the Old Vicarage are open between solid walls', () => {
  const front = canteen(),
    shop = site(canteenId)
  for (const [x, d, r, blocked] of [
    [1.3, 0.6, 0.33, false],
    [3.7, 0.6, 0.33, false],
    [2.42, 0.02, 0, true],
    [2.6, 1.6, 0, true],
  ] as const)
    assert.equal(occupies(...front.map([x, d]), shop, r), blocked, 'No. 30 at ' + [x, d])
  const f = site(vicarage.id),
    [, , c, d] = f.points,
    lane = axes(c, d)
  assert.ok(!occupies(...lane.map([4, 0.05]), f, 0.3))
  assert.ok(occupies(...lane.map([4, 0.5]), f))
})

test('the fronts of 25–30 Bridge Street meet at the joints of the roofs', () => {
  const { west, middle, east } = joints()
  const run = (a: readonly number[], b: readonly number[]) => Math.hypot(a[0] - b[0], a[1] - b[1])
  assert.ok(Math.abs(run(west[0], middle[0]) - 5.1) < 0.1)
  assert.ok(Math.abs(run(middle[0], east[0]) - 9.3) < 0.1)
})

test('the row and the lane are finite, closed above and within their budget', () => {
  const roofs: T.Vector3[][] = []
  for (const model of models) {
    const { id } = model,
      k = new Kit('building')
    const base = () => (k as unknown as { base: T.Matrix4 }).base
    let triangles = 0,
      top = 0
    const reach = (x: number, y: number, z: number) => {
      const p = new T.Vector3(x, y, z).applyMatrix4(base())
      if (!p.toArray().every(Number.isFinite)) assert.fail(id + ' has a point that is not finite')
      top = Math.max(top, p.y)
      return p
    }
    k.tri = (...corners) => {
      const face = corners.slice(0, 3).map((p) => reach(...(p as [number, number, number])))
      triangles++
      const [a, b, c] = face
      // Faces that look up can close a roof.
      if (b.clone().sub(a).cross(c.clone().sub(a)).y > 0.02) roofs.push(face)
    }
    k.box = (x, y, z, w, h, d) => {
      if (!(Math.min(w, h, d) > 0)) assert.fail(id + ' has a box without a size at ' + [x, y, z])
      reach(x, y, z)
      triangles += 12
    }
    k.cyl = (x, y, z, _t, _b, _h, _c, sides = 12) => {
      reach(x, y, z)
      triangles += sides * 4
    }
    k.ball = (x, y, z) => {
      reach(x, y, z)
      triangles += 80
    }
    k.sign = () => {
      triangles += 2
    }
    assert.ok(model.mass!(k, site(id)), id)
    assert.ok(top > 7 && top < 14.5, id + ' height ' + top)
    assert.ok(triangles < 25000, id + ' has ' + triangles)
  }
  for (const { id } of models) {
    const f = site(id),
      n = f.points.length
    const [mx, mz] = f.points.reduce(([a, b], [x, z]) => [a + x / n, b + z / n], [0, 0])
    for (const [x, z] of f.points)
      for (const t of [0.15, 0.4, 0.7]) {
        const [u, v] = [x + (mx - x) * t, z + (mz - z) * t]
        if (!occupies(u, v, f)) continue
        const over = roofs.some(([a, b, c]) => {
          const side = (p: T.Vector3, q: T.Vector3) => (q.x - p.x) * (v - p.z) - (q.z - p.z) * (u - p.x)
          const [i, j, l] = [side(a, b), side(b, c), side(c, a)]
          return Math.max(a.y, b.y, c.y) > 2.9 && (Math.max(i, j, l) <= 1e-6 || Math.min(i, j, l) >= -1e-6)
        })
        if (!over) assert.fail(id + ' is open above ' + u.toFixed(1) + ', ' + v.toFixed(1))
      }
  }
})

test('the setts, kerb and lines of the lane stay clear of the walls', () => {
  const k = new Kit(),
    seen = new Set<string>()
  // A front can stand out from its outline on the map, but not by five metres.
  const buildings = boxIndex(region.buildings, (f) => box(f.points, 5))
  k.tri = (...corners) => {
    const kind = String(corners[3]).split(':')[0]
    seen.add(kind)
    for (const [x, y, z] of corners.slice(0, 3) as [number, number, number][]) {
      assert.ok([x, y, z].every(Number.isFinite), 'finite')
      // The flags of the west footway end at the walls.
      const wall = kind !== 'flags' && [...buildings([x, z, x, z])].find((f) => occupies(x, z, f))
      if (wall) assert.fail(`paint at ${x.toFixed(1)}, ${z.toFixed(1)} is inside ${wall.id}`)
    }
  }
  laneMouth(k)
  assert.deepEqual([...seen].sort(), ['flags', 'marking', 'setts', 'stone'])
})
