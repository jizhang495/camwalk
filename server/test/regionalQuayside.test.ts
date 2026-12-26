import assert from 'node:assert/strict'
import test from 'node:test'
import * as T from 'three'
import { region } from '../../client/src/geo/region'
import quay from '../../client/src/three/blocks/w500913818'
import east from '../../client/src/three/blocks/w500913666'
import arch from '../../client/src/three/blocks/w191541524'
import house from '../../client/src/three/blocks/w137983082'
import bicycles from '../../client/src/three/blocks/w137983104'
import benson from '../../client/src/three/blocks/w137992306'
import pickerel from '../../client/src/three/blocks/w137992313'
import corner from '../../client/src/three/blocks/w137992362'
import oBlock from '../../client/src/three/blocks/w23694484'
import { Kit } from '../../client/src/three/kit'
import { quaysideOpen, ways } from '../../client/src/three/regional/quaysidePlan'
import { occupies } from '../../client/src/three/streetPlan'

const site = (id: string) => region.buildings.find((b) => b.id === id)!
const models = [quay, east, arch, house, bicycles, benson, pickerel, corner, oBlock]

test('the three ways under the Quayside houses stay open from end to end', () => {
  assert.equal(quaysideOpen.size, 3)
  for (const id of Object.keys(ways)) {
    const f = site(id),
      [[a, b]] = quaysideOpen.get(f)!.walks
    for (let t = 0; t <= 1.0001; t += 0.05) {
      const [x, z] = [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]
      assert.ok(!occupies(x, z, f, 0.45), id + ' is blocked at ' + t.toFixed(2))
    }
    // Both jambs are solid.
    const { solid } = quaysideOpen.get(f)!
    for (const ring of solid) assert.ok(ring.length >= 4)
  }
  // The mapped paths run through the same openings.
  for (const [way, id] of [
    ['w1019985988', 'w500913666'],
    ['w1019985986', 'w191541524'],
    ['w1065710034', 'w137992313'],
  ]) {
    const [a, b] = region.roads.find((r) => r.id === way)!.points
    assert.ok(!occupies((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, site(id), 0.4), way)
  }
})

test('the Quayside models are finite, closed above and within their budget', () => {
  for (const model of models) {
    const { id } = model,
      f = site(id),
      k = new Kit('building')
    const base = () => (k as unknown as { base: T.Matrix4 }).base
    let triangles = 0,
      top = 0
    const roofs: T.Vector3[][] = []
    const reach = (x: number, y: number, z: number) => {
      const p = new T.Vector3(x, y, z).applyMatrix4(base())
      assert.ok(p.toArray().every(Number.isFinite), id + ' has a point that is not finite')
      return p
    }
    k.tri = (...corners) => {
      const face = corners.slice(0, 3).map((p) => reach(...(p as [number, number, number])))
      triangles++
      for (const { y } of face) top = Math.max(top, y)
      const [a, b, c] = face
      // Faces that look up can close a roof.
      if (b.clone().sub(a).cross(c.clone().sub(a)).y > 0.02) roofs.push(face)
    }
    k.box = (x, y, z, w, h, d) => {
      assert.ok(Math.min(w, h, d) > 0, id + ' has a box without a size')
      top = Math.max(top, reach(x, y, z).y)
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
    assert.ok(model.mass!(k, f), id)
    assert.ok(top > 2 && top < 20.5, id + ' height ' + top)
    assert.ok(triangles < (id === quay.id ? 60000 : 25000), id + ' has ' + triangles)
    const middle = f.points.reduce(
      (m, p) => [m[0] + p[0] / f.points.length, m[1] + p[1] / f.points.length],
      [0, 0]
    )
    for (const [x, z] of f.points)
      for (const t of [0.15, 0.4]) {
        const [u, v] = [x + (middle[0] - x) * t, z + (middle[1] - z) * t]
        if (!occupies(u, v, f)) continue
        const over = roofs.some(([a, b, c]) => {
          const side = (p: T.Vector3, q: T.Vector3) => (q.x - p.x) * (v - p.z) - (q.z - p.z) * (u - p.x)
          const [i, j, l] = [side(a, b), side(b, c), side(c, a)]
          return Math.max(a.y, b.y, c.y) > 2 && (Math.max(i, j, l) <= 1e-6 || Math.min(i, j, l) >= -1e-6)
        })
        assert.ok(over, id + ' is open above ' + u.toFixed(1) + ', ' + v.toFixed(1))
      }
  }
})
