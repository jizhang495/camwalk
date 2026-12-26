import assert from 'node:assert/strict'
import test from 'node:test'
import * as T from 'three'
import { region } from '../../client/src/geo/region'
import twin from '../../client/src/three/blocks/w171285872'
import batim from '../../client/src/three/blocks/w171285882'
import duke from '../../client/src/three/blocks/w171285870'
import takeaway from '../../client/src/three/blocks/w171285879'
import unit from '../../client/src/three/blocks/w171152276'
import corner from '../../client/src/three/blocks/w171152271'
import terrace from '../../client/src/three/blocks/w1037950900'
import flats from '../../client/src/three/blocks/w1037950899'
import { Kit } from '../../client/src/three/kit'
import { splayEnds } from '../../client/src/three/regional/eastRoadPlan'
import { cars, pavement, park, space, rows } from '../../client/src/three/regional/places/plans/eastRoadShops'
import { crossesWall, occupies, streetClear } from '../../client/src/three/streetPlan'

const site = (id: string) => region.buildings.find((b) => b.id === id)!
const models = [twin, batim, duke, takeaway, unit, corner, terrace, flats]

test('the cameras, the drive of the car park and the pavement stay clear, and the cars and the trough do not', () => {
  for (const { id, view } of models) assert.ok(streetClear(view[0], view[1], 0.45), id)
  for (let s = 1; s < 85; s += 0.5) assert.ok(streetClear(...park(s, 7), 0.33), 'drive at ' + s)
  for (const { s, d } of cars) {
    assert.ok(!streetClear(...park(s, d), 0.33), 'car at ' + s)
    assert.ok(!crossesWall(park(s, d - 2.2), park(s, d + 2.2)), 'car at ' + s)
    const row = rows.find((r) => s > r.from && s < r.from + r.count * space && d > r.d[0] && d < r.d[1])
    assert.ok(row, 'no space for the car at ' + s)
  }
  assert.ok(!streetClear(1096, -94.5, 0.33))
  // Halfway between the shops and the road, from the public house to the corner.
  const at = pavement.findIndex(([x]) => x === 1105.8)
  assert.ok(streetClear(...pavement[at], 0.33) && streetClear(...pavement[at + 2], 0.33))
})

test('the doorway of 44–45 Burleigh Street is open to its splay, and the wall behind it is solid', () => {
  const p = site(flats.id).points,
    [a, b] = splayEnds(p),
    mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2],
    out = [(p[4][0] - mid[0]) / 0.95, (p[4][1] - mid[1]) / 0.95]
  assert.ok(streetClear(mid[0] + out[0] * 0.5, mid[1] + out[1] * 0.5, 0.33))
  assert.ok(occupies(mid[0] - out[0] * 0.2, mid[1] - out[1] * 0.2, site(flats.id)))
})

test('the eight buildings are finite, closed above and within their budget', () => {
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
    assert.ok(top > 7 && top < 14, id + ' height ' + top)
    assert.ok(triangles < 25000, id + ' has ' + triangles)
    // Every point of a grid over the plan has a roof that faces up above it.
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
        if (!over) assert.fail(id + ' is open above ' + x.toFixed(1) + ', ' + z.toFixed(1))
      }
  }
})
