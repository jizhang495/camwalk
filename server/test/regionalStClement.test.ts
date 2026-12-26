import assert from 'node:assert/strict'
import test from 'node:test'
import * as T from 'three'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import church from '../../client/src/three/blocks/w172399445'
import no20 from '../../client/src/three/blocks/w191541099'
import mitre from '../../client/src/three/blocks/w191541100'
import baron from '../../client/src/three/blocks/w191541101'
import row from '../../client/src/three/blocks/w172399434'
import no4 from '../../client/src/three/blocks/w172399444'
import showroom from '../../client/src/three/blocks/w172399436'
import no8 from '../../client/src/three/blocks/w172399435'
import range from '../../client/src/three/blocks/w217907764'
import garages from '../../client/src/three/blocks/w1019985998'
import lockUps from '../../client/src/three/blocks/w1019985991'
import { Kit } from '../../client/src/three/kit'
import {
  clementSolids,
  door,
  gate,
  kiosk,
  nave,
  pillar,
  rails,
  tombs,
  tower,
} from '../../client/src/three/regional/clementPlan'
import { joints, mitreId, mitreOpen, portugalSolids } from '../../client/src/three/regional/mitrePlan'
import { regionalWalls } from '../../client/src/three/regional/regionalWalls'
import { occupies } from '../../client/src/three/streetPlan'

const site = (id: string) => region.buildings.find((b) => b.id === id)!
const blocked = ([x, z]: Vec2, r = 0.3) => clementSolids.some((s) => occupies(x, z, s, r))

test('the covered way beside the Mitre leads to the yard between solid walls', () => {
  const f = site(mitreId),
    { solid, walks } = mitreOpen.get(f)!
  for (const [a, b] of walks)
    for (let t = 0; t <= 1.0001; t += 0.05) {
      const [x, z] = [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]
      assert.ok(!occupies(x, z, f, 0.3), 'blocked at ' + [x.toFixed(1), z.toFixed(1)])
    }
  for (const ring of solid) assert.ok(ring.length >= 4)
})

test('railings, tombs and street furniture of St Clement’s stop walkers, and its west door is free', () => {
  assert.ok(blocked(nave((tower.l + tower.r) / 2 - 1.4, tower.front + 0.2), 0))
  for (const line of rails) for (const p of line) assert.ok(blocked(p, 0.05), 'open railing at ' + p)
  assert.ok(blocked([(gate[0][0] + gate[1][0]) / 2, (gate[0][1] + gate[1][1]) / 2], 0))
  for (const p of [kiosk.at, pillar, ...tombs.map(([x, z]): Vec2 => [x, z])])
    assert.ok(blocked(p, 0), 'open at ' + p)
  assert.ok(!blocked(nave(door.s, tower.front - 0.5)), 'the west door is closed off')
  // The pavement of Bridge Street in front of the church stays free.
  for (let s = 0; s < 17; s += 1) assert.ok(!blocked(nave(s, -2)), 'pavement at ' + s)
  for (const { id } of [...clementSolids, ...portugalSolids])
    assert.ok(
      regionalWalls.some((w) => w.id === id),
      id
    )
})

test('the joints of 1–3 Portugal Place run from left to right', () => {
  for (let i = 1; i < joints.length; i++)
    assert.ok(joints[i] - joints[i - 1] > 4.5 && joints[i] - joints[i - 1] < 6.6)
})

test('the church and its neighbours are finite, closed above and within their budget', () => {
  for (const [model, low, high, budget] of [
    [church, 14, 21, 60000],
    [no20, 9, 14, 25000],
    [mitre, 13, 18, 25000],
    [baron, 9, 13, 25000],
    [row, 9, 14, 25000],
    [no4, 9, 14, 25000],
    [showroom, 7, 9, 25000],
    [no8, 6, 11, 25000],
    [range, 6, 10, 25000],
    [lockUps, 3, 5, 25000],
    [garages, 3, 5, 25000],
  ] as const) {
    const { id } = model,
      k = new Kit('building'),
      roofs: T.Vector3[][] = []
    let triangles = 0,
      top = 0
    const reach = (x: number, y: number, z: number) => {
      const p = new T.Vector3(x, y, z).applyMatrix4((k as unknown as { base: T.Matrix4 }).base)
      if (!p.toArray().every(Number.isFinite)) assert.fail(id + ' has a point that is not finite')
      top = Math.max(top, p.y)
      return p
    }
    k.tri = (...corners) => {
      const face = corners.slice(0, 3).map((p) => reach(...(p as [number, number, number])))
      triangles++
      const [a, b, c] = face
      if (Math.abs(b.clone().sub(a).cross(c.clone().sub(a)).y) > 0.02) roofs.push(face)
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
    assert.ok(top > low && top < high, id + ' height ' + top)
    assert.ok(triangles < budget, id + ' has ' + triangles)
    // Every place in the outline lies under a roof. The garages have an open yard with a floor.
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
          return (
            Math.max(a.y, b.y, c.y) > (model === garages ? 0.05 : 2.3) &&
            (Math.max(i, j, l) <= 1e-6 || Math.min(i, j, l) >= -1e-6)
          )
        })
        if (!over) assert.fail(id + ' is open above ' + u.toFixed(1) + ', ' + v.toFixed(1))
      }
  }
})
