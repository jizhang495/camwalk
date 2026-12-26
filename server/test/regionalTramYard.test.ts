import assert from 'node:assert/strict'
import test from 'node:test'
import * as T from 'three'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import depotModel from '../../client/src/three/blocks/w148827006'
import shedModel from '../../client/src/three/blocks/w171285874'
import anastasia from '../../client/src/three/blocks/w171285875'
import brandonPlace from '../../client/src/three/blocks/w171285877'
import offices from '../../client/src/three/blocks/w171285878'
import eastings from '../../client/src/three/blocks/w171285881'
import brandon from '../../client/src/three/blocks/w171285873'
import adam from '../../client/src/three/blocks/w172029474'
import garden from '../../client/src/three/blocks/w172029475'
import { Kit } from '../../client/src/three/kit'
import {
  bay,
  court,
  courtSet,
  depot,
  gateway,
  porch,
  shed,
  shedWide,
  verandaWall,
} from '../../client/src/three/regional/tramYardPlan'
import { occupies, streetClear } from '../../client/src/three/streetPlan'

const site = (id: string) => region.buildings.find((b) => b.id === id)!
const models = [depotModel, shedModel, offices, anastasia, eastings, adam, garden, brandon, brandonPlace]

test('the yard is open from Dover Street to the porch and through the gates to East Road', () => {
  const walk = (line: Vec2[]) => {
    for (let i = 1; i < line.length; i++) {
      const [a, b] = [line[i - 1], line[i]]
      for (let t = 0; t <= 1.0001; t += 0.1) {
        const [x, z] = [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]
        assert.ok(streetClear(x, z, 0.33), 'blocked at ' + x.toFixed(1) + ', ' + z.toFixed(1))
      }
    }
  }
  const mid = (porch.l + porch.r) / 2,
    [a, b] = gateway,
    gate: Vec2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
  walk(
    [
      [0.2, -5.4],
      [8, -5.4],
      [mid, -4],
      [mid, -porch.out - 0.5],
    ].map((p) => depot.map(p as Vec2))
  )
  walk([shed.map([9, -1.6]), gate, shed.map([7.6, 2]), shed.map([7.6, 9]), depot.map([24.8, -4.4])])
})

test('drawn walls beside the yard stop a walker', () => {
  const [start, corner, end] = verandaWall
  for (const [p, q] of [
    [start, corner],
    [corner, end],
  ])
    assert.ok(!streetClear((p[0] + q[0]) / 2, (p[1] + q[1]) / 2, 0.33))
  assert.ok(!streetClear(...depot.map([porch.l + 0.4, -porch.out - 0.2]), 0.33))
  // The Tram Shed is narrower than its outline, and Garden Court fills the notch beside it.
  assert.ok(!occupies(...shed.map([shedWide + 0.5, 6]), site(shedModel.id), 0.3))
  assert.ok(occupies(...shed.map([shedWide - 0.2, 6]), site(shedModel.id)))
  assert.ok(occupies(...court.map([-5, 1]), site(garden.id)))
  assert.ok(!occupies(...court.map([(bay.l + bay.r) / 2, courtSet / 2]), site(garden.id), 0.3))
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
      if (Math.abs(b.clone().sub(a).cross(c.clone().sub(a)).y) > 0.02) roofs.push([a, b, c])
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
    assert.ok(top > 6 && top < 17, id + ' height ' + top)
    assert.ok(triangles < (id === depotModel.id ? 40000 : 25000), id + ' has ' + triangles)
    const n = f.points.length,
      [mx, mz] = f.points.reduce(([a, b], [x, z]) => [a + x / n, b + z / n], [0, 0])
    for (const [x, z] of f.points)
      for (const t of [0.12, 0.3, 0.5, 0.75]) {
        const [u, v] = [x + (mx - x) * t, z + (mz - z) * t]
        if (!occupies(u, v, f)) continue
        const over = roofs.some(([a, b, c]) => {
          const side = (p: T.Vector3, q: T.Vector3) => (q.x - p.x) * (v - p.z) - (q.z - p.z) * (u - p.x)
          const [i, j, l] = [side(a, b), side(b, c), side(c, a)]
          return Math.max(a.y, b.y, c.y) > 4 && (Math.max(i, j, l) <= 1e-6 || Math.min(i, j, l) >= -1e-6)
        })
        if (!over) assert.fail(id + ' is open above ' + u.toFixed(1) + ', ' + v.toFixed(1))
      }
  }
})
