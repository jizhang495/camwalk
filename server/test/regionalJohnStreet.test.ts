import assert from 'node:assert/strict'
import test from 'node:test'
import * as T from 'three'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import corner from '../../client/src/three/blocks/w171282497'
import detached from '../../client/src/three/blocks/w171282511'
import terrace from '../../client/src/three/blocks/w172029470'
import grafton from '../../client/src/three/blocks/w172021734'
import villa from '../../client/src/three/blocks/w171282503'
import seventeen from '../../client/src/three/blocks/w171282504'
import stables from '../../client/src/three/blocks/w171282510'
import eighteen from '../../client/src/three/blocks/w335084963'
import twenty from '../../client/src/three/blocks/w172022953'
import { Kit } from '../../client/src/three/kit'
import { at, cars, edges, island } from '../../client/src/three/regional/places/plans/johnStreet'
import { backAt, kerbAt } from '../../client/src/three/regional/sturtonEdges'
import { occupies, streetClear } from '../../client/src/three/streetPlan'

const site = (id: string) => region.buildings.find((b) => b.id === id)!
const models = [corner, detached, terrace, grafton, villa, seventeen, stables, eighteen, twenty]

test('the street, its north pavement and the cameras stay clear, and the cars and the island do not', () => {
  for (const { id, view } of models) assert.ok(streetClear(view[0], view[1], 0.45), id)
  for (let s = 4; s < 125; s += 0.5) assert.ok(streetClear(...at(s, 0.6), 0.33), 'road at ' + s)
  for (let s = 8; s < 124; s += 2) {
    const r = (kerbAt(edges[-1], s) + backAt(edges[-1], s)) / 2
    // Past a pole or a lamp there is room beside it.
    assert.ok(
      [r, r + 0.2, r - 0.7].some((v) => streetClear(...at(s, -v), 0.33)),
      'pavement at ' + s
    )
  }
  for (const { centre } of cars) assert.ok(!streetClear(...centre, 0.33))
  const middle = [0, 1].map((i) => island.reduce((sum, p) => sum + p[i], 0) / island.length)
  assert.ok(!streetClear(middle[0], middle[1], 0.33))
})

test('the doorway of 15 is open to its splay, the bay of 16 is solid and so are the walls beside 12', () => {
  const [p] = site(corner.id).points
  const inward: Vec2 = [-0.36, -0.93]
  assert.ok(streetClear(p[0] + 0.2, p[1] + 0.35, 0.33))
  assert.ok(!occupies(p[0] + inward[0] * 0.3, p[1] + inward[1] * 0.3, site(corner.id)))
  assert.ok(occupies(p[0] + inward[0] * 1.3, p[1] + inward[1] * 1.3, site(corner.id)))
  assert.ok(!streetClear(1012.85, -70.6, 0.2))
  for (const x of [987, 996.1]) assert.ok(!streetClear(x, x < 990 ? -92.75 : -88.95, 0.3), 'gap at ' + x)
})

test('the nine buildings are finite, closed above and within their budget', () => {
  for (const model of models) {
    const { id } = model,
      k = new Kit('building'),
      roofs: T.Vector3[][] = []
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
      const [a, b, c] = corners.slice(0, 3).map((p) => reach(...(p as [number, number, number])))
      triangles++
      if (b.clone().sub(a).cross(c.clone().sub(a)).y > 0.002) roofs.push([a, b, c])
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
    k.rod = (x, y, z, X, Y, Z, _r, _c, sides = 8) => {
      reach(x, y, z)
      reach(X, Y, Z)
      triangles += sides * 4
    }
    k.ball = (x, y, z) => {
      reach(x, y, z)
      triangles += 80
    }
    k.sign = () => {
      triangles += 2
    }
    const f = site(id)
    assert.ok(model.mass!(k, f), id)
    assert.ok(top > 7 && top < 12.5, id + ' height ' + top)
    if (process.env.COUNT) console.log(id, triangles, top.toFixed(1))
    assert.ok(triangles < (id === grafton.id ? 32000 : 25000), id + ' has ' + triangles)
    // Every point of a grid over the plan has a roof that faces up above it.
    const open: string[] = []
    const xs = f.points.map((p) => p[0]),
      zs = f.points.map((p) => p[1])
    for (let x = Math.min(...xs) + 0.37; x < Math.max(...xs); x += 0.9)
      for (let z = Math.min(...zs) + 0.37; z < Math.max(...zs); z += 0.9) {
        if (![-0.25, 0.25].every((s) => occupies(x + s, z, f) && occupies(x, z + s, f))) continue
        const over = roofs.some(([a, b, c]) => {
          const side = (p: T.Vector3, q: T.Vector3) => (q.x - p.x) * (z - p.z) - (q.z - p.z) * (x - p.x)
          const [i, j, l] = [side(a, b), side(b, c), side(c, a)]
          return a.y > 2 && (Math.max(i, j, l) <= 1e-6 || Math.min(i, j, l) >= -1e-6)
        })
        if (!over) open.push(x.toFixed(1) + ', ' + z.toFixed(1))
      }
    // The yard behind the gate of 3 and the garden before 4 have no roof.
    const allowed = id === terrace.id ? 40 : 0
    assert.ok(open.length <= allowed, id + ' is open above ' + open.slice(0, 8).join(' / '))
  }
})
