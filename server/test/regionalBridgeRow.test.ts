import assert from 'node:assert/strict'
import { test } from 'node:test'
import * as T from 'three'
import { region } from '../../client/src/geo/region'
import hall from '../../client/src/three/blocks/w1288750538'
import timber from '../../client/src/three/blocks/w1288750539'
import cream from '../../client/src/three/blocks/w1288750540'
import bridgeHouse from '../../client/src/three/blocks/w1288750541'
import corner from '../../client/src/three/blocks/w1288750542'
import grey from '../../client/src/three/blocks/w1288750543'
import { Kit } from '../../client/src/three/kit'
import { jetty, rails, timberId } from '../../client/src/three/regional/bridgeRowPlan'
import { axes } from '../../client/src/three/regional/quaysidePlan'
import { streetClear } from '../../client/src/three/streetPlan'

const site = (id: string) => region.buildings.find((b) => b.id === id)!

test('the shops of 15 and 16 Bridge Street stand back and the way to Jordan’s Yard is open', () => {
  const p = site(timberId).points,
    { map } = axes(p[5], p[0]),
    mid = (jetty.l + jetty.r) / 2
  for (let d = -1; d < jetty.end - 0.4; d += 0.2) assert.ok(streetClear(...map([mid, d])), 'passage at ' + d)
  assert.ok(!streetClear(...map([mid, jetty.end - 0.1])), 'its doors')
  for (const s of [1, 3, 7, 8.5]) {
    assert.ok(streetClear(...map([s, 0.1])), 'under the jetty at ' + s)
    assert.ok(!streetClear(...map([s, jetty.plinth])), 'shopfront at ' + s)
  }
})

test('walkers stop at the area railings in Round Church Street and the door beside them is free', () => {
  for (const { id, a, b, l, r, out } of rails) {
    const { map } = axes(a, b)
    for (let s = l; s <= r; s += 0.5) assert.ok(!streetClear(...map([s, -out])), id + ' at ' + s)
    assert.ok(streetClear(...map([(l + r) / 2, -out - 0.45])), id + ' leaves the pavement open')
  }
  const { map } = axes(rails[1].a, rails[1].b)
  assert.ok(streetClear(...map([6.75, -0.4])), 'door of Bridge House')
})

test('the models are finite, face outdoors and keep to their budget', () => {
  for (const model of [hall, timber, cream, bridgeHouse, corner, grey]) {
    const f = site(model.id),
      k = new Kit('building'),
      base = () => (k as unknown as { base: T.Matrix4 }).base
    let triangles = 0
    const reach = (x: number, y: number, z: number) => {
      const p = new T.Vector3(x, y, z).applyMatrix4(base())
      assert.ok(p.toArray().every(Number.isFinite), model.id + ' has a point that is not finite')
      return p
    }
    const roofs: T.Vector3[][] = []
    k.tri = (...corners) => {
      const [a, b, c] = corners.slice(0, 3).map((p) => reach(...(p as [number, number, number])))
      triangles++
      if (b.clone().sub(a).cross(c.clone().sub(a)).y > 0.02) roofs.push([a, b, c])
    }
    k.box = (x, y, z, w, h, d) => {
      assert.ok(Math.min(w, h, d) > 0, model.id + ' has a box without a size')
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
    assert.ok(model.mass!(k, f), model.id)
    assert.ok(triangles < 25000, model.id + ' has ' + triangles)
    // Rain cannot fall through: a roof covers the plan on a grid of half a metre.
    const xs = f.points.map((p) => p[0]),
      zs = f.points.map((p) => p[1])
    const within = (x: number, z: number, ring: number[][]) => {
      let odd = false
      ring.forEach(([u, v], i) => {
        const [s, t] = ring[(i + 1) % ring.length]
        if (v > z !== t > z && x < u + ((z - v) / (t - v)) * (s - u)) odd = !odd
      })
      return odd
    }
    const holes: string[] = []
    for (let x = Math.min(...xs) + 0.23; x < Math.max(...xs); x += 0.5)
      for (let z = Math.min(...zs) + 0.23; z < Math.max(...zs); z += 0.5)
        if (
          within(x, z, f.points) &&
          !roofs.some((r) =>
            within(
              x,
              z,
              r.map((p) => [p.x, p.z])
            )
          )
        )
          holes.push(x.toFixed(1) + ',' + z.toFixed(1))
    assert.ok(holes.length <= 1, model.id + ' has open places in its roof: ' + holes.join(' '))
  }
})
