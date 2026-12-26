import assert from 'node:assert/strict'
import test from 'node:test'
import * as T from 'three'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import pub from '../../client/src/three/blocks/w171887778'
import studio from '../../client/src/three/blocks/w1038004143'
import flats from '../../client/src/three/blocks/w1038004144'
import substation from '../../client/src/three/blocks/w921518304'
import comics from '../../client/src/three/blocks/w1037936459'
import row from '../../client/src/three/blocks/w1037936460'
import fazeley from '../../client/src/three/blocks/w3987107'
import amblecote from '../../client/src/three/blocks/w106102734'
import { Kit } from '../../client/src/three/kit'
import { gate, hoarding, rear, walls } from '../../client/src/three/regional/places/plans/eastRoadSnug'
import { streetClear } from '../../client/src/three/streetPlan'

const site = (id: string) => region.buildings.find((b) => b.id === id)!
const models = [pub, studio, flats, substation, comics, row, fazeley, amblecote]

test('the boards close the cleared site, and the paths round it stay open', () => {
  for (const { id, view } of models) assert.ok(streetClear(view[0], view[1], 0.45), id)
  for (const line of [hoarding, rear, gate, ...walls])
    line.slice(1).forEach((b, i) => {
      const a = line[i],
        n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) * 2)
      for (let j = 0; j <= n; j++) {
        const p: Vec2 = [a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n]
        assert.ok(!streetClear(p[0], p[1], 0.33), 'no solid at ' + p)
      }
    })
  // Both arms of Burleigh Place, Crispin Place and the footway.
  for (const id of ['w3986872', 'w3986873', 'w3986874', 'w54624707', 'w1115336362', 'w135053157']) {
    const { points } = region.roads.find((r) => r.id === id)!
    points.slice(1).forEach((b, i) => {
      const a = points[i],
        n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]))
      for (let j = 0; j <= n; j++) {
        const p: Vec2 = [a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n]
        assert.ok(streetClear(p[0], p[1], 0.33), id + ' is blocked at ' + p)
      }
    })
  }
})

test('the eight buildings are finite, of the right height and within their budget', () => {
  const tops = [11.7, 6.3, 11.8, 3.3, 11.9, 6.3, 12.75, 12.75]
  models.forEach((model, i) => {
    const { id } = model,
      k = new Kit('building')
    const base = () => (k as unknown as { base: T.Matrix4 }).base
    let triangles = 0,
      top = 0
    const reach = (x: number, y: number, z: number) => {
      const p = new T.Vector3(x, y, z).applyMatrix4(base())
      if (!p.toArray().every(Number.isFinite)) assert.fail(id + ' has a point that is not finite')
      top = Math.max(top, p.y)
    }
    k.tri = (...corners) => {
      for (const p of corners.slice(0, 3)) reach(...(p as [number, number, number]))
      triangles++
    }
    k.box = (x, y, z, w, h, d, tint) => {
      if (!(Math.min(w, h, d) > 0)) assert.fail(id + ' has a box without a size at ' + [x, y, z, w, h, d])
      assert.equal(typeof tint, 'string', id + ' has a box without a colour')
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
    assert.ok(model.mass!(k, site(id)), id)
    assert.ok(Math.abs(top - tops[i]) < 0.4, id + ' height ' + top.toFixed(2))
    assert.ok(triangles < 25000, id + ' has ' + triangles)
  })
})
