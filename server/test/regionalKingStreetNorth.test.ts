import assert from 'node:assert/strict'
import test from 'node:test'
import { terrainHeight } from '@camwalk/shared'
import * as T from 'three'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import court from '../../client/src/three/blocks/r2298535'
import homes from '../../client/src/three/blocks/w136342051'
import row from '../../client/src/three/blocks/w136342053'
import shops from '../../client/src/three/blocks/w172317135'
import pub from '../../client/src/three/blocks/w172320765'
import { Kit } from '../../client/src/three/kit'
import {
  arcade,
  homesFront,
  niche,
  parties,
  piers,
  porches,
  porchLevel,
  pubFront,
  rampWall,
  rowCorner,
  rowEnd,
  rowLong,
  shopFront,
} from '../../client/src/three/regional/kingStreetNorthPlan'
import { frameOf } from '../../client/src/three/regional/solidSpans'
import { occupies, streetClear } from '../../client/src/three/streetPlan'

const site = (id: string) => region.buildings.find((b) => b.id === id)!
// Two notches of the outlines have no roof: the strip behind the railing and the low yard of the court.
const open = (id: string, [x, z]: Vec2) => {
  if (id === homes.id) {
    const [[a, b], [c, d]] = homesFront,
      w = Math.hypot(c - a, d - b)
    return ((z - b) * (c - a) - (x - a) * (d - b)) / w > -1.3
  }
  return id === court.id && (x < 517.8 || z > -381.3 || (x > 555.5 && z > -384))
}

test('King Street from Cromwell Court to the St Radegund is finite, roofed and within its budget', (t) => {
  for (const [model, limit] of [
    [shops, 25000],
    [court, 25000],
    [row, 25000],
    [homes, 25000],
    [pub, 8000],
  ] as const) {
    const { id } = model,
      f = site(id),
      k = new Kit('building'),
      base = () => (k as unknown as { base: T.Matrix4 }).base,
      roofs: T.Vector3[][] = []
    let triangles = 0
    const reach = (x: number, y: number, z: number) => {
      const p = new T.Vector3(x, y, z).applyMatrix4(base())
      if (!p.toArray().every(Number.isFinite)) assert.fail(id + ' has a point that is not finite')
      return p
    }
    k.tri = (...corners) => {
      const face = corners.slice(0, 3).map((p) => reach(...(p as [number, number, number])))
      triangles++
      const [a, b, c] = face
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
    assert.ok(model.mass(k, f), id)
    t.diagnostic(id + ' ' + triangles)
    assert.ok(triangles < limit, id + ' has ' + triangles)
    const xs = f.points.map((p) => p[0]),
      zs = f.points.map((p) => p[1]),
      bare: string[] = []
    for (let u = Math.min(...xs) + 0.4; u < Math.max(...xs); u += 0.7)
      for (let v = Math.min(...zs) + 0.4; v < Math.max(...zs); v += 0.7) {
        if (open(id, [u, v])) continue
        // Leave out the skin of the walls.
        if (![-0.15, 0.15].every((s) => occupies(u + s, v, f, -0.2) && occupies(u, v + s, f, -0.2))) continue
        const over = roofs.some(([a, b, c]) => {
          const side = (p: T.Vector3, q: T.Vector3) => (q.x - p.x) * (v - p.z) - (q.z - p.z) * (u - p.x)
          const [i, j, l] = [side(a, b), side(b, c), side(c, a)]
          return Math.max(a.y, b.y, c.y) > 2 && (Math.max(i, j, l) <= 1e-6 || Math.min(i, j, l) >= -1e-6)
        })
        if (!over) bare.push(u.toFixed(1) + ',' + v.toFixed(1))
      }
    assert.deepEqual(bare, [], id + ' is open to the sky')
  }
})

test('walkers follow the arcade and the porches and stop at the walls', () => {
  const front = frameOf(...shopFront)
  for (let i = 0; i < arcade.bays; i++) {
    const u = (piers[i] + piers[i + 1]) / 2
    assert.ok(streetClear(...front(u, -0.7), 0.33), 'the arcade is open in bay ' + i)
    assert.ok(!streetClear(...front(u, -arcade.deep - 0.2), 0.33), 'the shop is solid in bay ' + i)
  }
  for (const u of piers) assert.ok(!streetClear(...front(u, -0.23), 0.33), 'a pier is solid')
  const [[a, b], [c, d]] = rampWall
  assert.ok(!streetClear((a + c) / 2, (b + d) / 2, 0.33), 'the wall of the ramp is solid')

  const street = frameOf(rowCorner, rowEnd),
    u = parties[3] - rowLong / 2 + (niche.doorL + niche.doorR) / 2
  assert.ok(streetClear(...street(u, -0.25), 0.33), 'the recess of No. 111 is open')
  assert.ok(!streetClear(...street(u, -niche.deep - 0.1), 0.33), 'its door is solid')
  assert.ok(!streetClear(...street(u - 2, -0.1), 0.33), 'the wall beside it is solid')

  const alms = frameOf(...homesFront)
  for (const x of porches) {
    for (const v of [0.1, -0.5, -1.1, -1.6])
      assert.ok(streetClear(...alms(x, v), 0.33), 'the porch is open at ' + v)
    assert.ok(!streetClear(...alms(x, -2.3), 0.33), 'its doors are solid')
    assert.ok(!streetClear(...alms(x + 2, -0.12), 0.33), 'the railing is solid')
    assert.ok(!streetClear(...alms(x + 2, -1.2), 0.33), 'the wall is solid')
    const rise = porchLevel - terrainHeight(...alms(x, 0.4))
    assert.ok(rise > 0.15 && rise < 0.5, 'two steps lead to the porch, not ' + rise)
  }
  const end = frameOf(...pubFront)
  assert.ok(!streetClear(...end(5, -0.2), 0.33), 'the lean-to is solid')
  assert.ok(streetClear(...end(5, 0.6), 0.33), 'the pavement passes the lean-to')
})
