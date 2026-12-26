import assert from 'node:assert/strict'
import test from 'node:test'
import * as T from 'three'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import run from '../../client/src/three/blocks/w1037990952'
import shops from '../../client/src/three/blocks/w1037990953'
import store from '../../client/src/three/blocks/w104584576'
import alms from '../../client/src/three/blocks/w136341489'
import milton from '../../client/src/three/blocks/w172397691'
import { Kit } from '../../client/src/three/kit'
import { pikesGate, pillarBox, runEntry, runFront } from '../../client/src/three/regional/kingStreetEastPlan'
import { frameOf } from '../../client/src/three/regional/solidSpans'
import { occupies, streetClear } from '../../client/src/three/streetPlan'

const site = (id: string) => region.buildings.find((b) => b.id === id)!
// Yards behind Nos 70 and 76 and the notch in the map at the corner of Pike's Walk stay open.
const open = ([x, z]: Vec2) =>
  (x < 485.5 && z > -359.5) || (x > 488 && x < 496 && z > -362) || (x > 555.6 && z < -356)

test('King Street Nos 70 to 94 are finite, roofed and within their budget', (t) => {
  for (const [model, limit] of [
    [shops, 25000],
    [run, 14000],
    [alms, 16000],
    [milton, 6000],
    [store, 6000],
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
    k.mountSign = () => {
      triangles += 2
    }
    assert.ok(model.mass(k, f), id)
    t.diagnostic(id + ' ' + triangles)
    assert.ok(triangles < limit, id + ' has ' + triangles)
    const xs = f.points.map((p) => p[0]),
      zs = f.points.map((p) => p[1])
    const bare: string[] = []
    for (let u = Math.min(...xs) + 0.4; u < Math.max(...xs); u += 0.7)
      for (let v = Math.min(...zs) + 0.4; v < Math.max(...zs); v += 0.7) {
        if (!occupies(u, v, f, -0.3) || open([u, v])) continue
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

test('walkers reach the doors of the King Street Run and stop at the Pike’s Walk gate', () => {
  const porch = frameOf(...runFront),
    mid = (runEntry.l + runEntry.r) / 2
  assert.ok(streetClear(...porch(mid, -0.3), 0.33), 'the porch is open')
  assert.ok(!streetClear(...porch(mid, -runEntry.deep - 0.1), 0.33), 'the doors are solid')
  assert.ok(!streetClear(...porch(-4, -0.2), 0.33), 'the bar windows are solid')
  for (const t of [0.1, 0.5, 0.9]) {
    const [[a, b], [c, d]] = pikesGate
    assert.ok(!streetClear(a + t * (c - a), b + t * (d - b), 0.33), 'the gate is shut')
  }
  assert.ok(!streetClear(...pillarBox, 0.33), 'the pillar box is solid')
  assert.ok(streetClear(536.6, -365.3, 0.33), 'the pavement passes the pillar box')
  // The straight gable leaves the mapped corner to the lane.
  assert.ok(streetClear(557.1, -362.6, 0.33), 'the corner of Pike’s Walk is open')
})
