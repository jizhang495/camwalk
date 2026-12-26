import assert from 'node:assert/strict'
import test from 'node:test'
import * as T from 'three'
import { region } from '../../client/src/geo/region'
import champion from '../../client/src/three/blocks/w1037990956'
import sixtySix from '../../client/src/three/blocks/w1037990954'
import low from '../../client/src/three/blocks/w1037990955'
import pair from '../../client/src/three/blocks/w1038025914'
import shops from '../../client/src/three/blocks/w1038025915'
import { Kit } from '../../client/src/three/kit'
import { championCorner, championRing } from '../../client/src/three/regional/kingStreetPlan'
import { occupies } from '../../client/src/three/streetPlan'

const site = (id: string) => region.buildings.find((b) => b.id === id)!

test('King Street Nos 50 to 68 are finite, roofed and within their budget', () => {
  for (const model of [champion, sixtySix, low, pair, shops]) {
    const { id } = model,
      f = site(id),
      k = new Kit('building')
    const base = () => (k as unknown as { base: T.Matrix4 }).base
    let triangles = 0
    const roofs: T.Vector3[][] = []
    const reach = (x: number, y: number, z: number) => {
      const p = new T.Vector3(x, y, z).applyMatrix4(base())
      assert.ok(p.toArray().every(Number.isFinite), id + ' has a point that is not finite')
      // Milton's Walk is 1.9 m wide, so nothing may stand out far into it at head height.
      if (id === champion.id && p.y < 2.2 && p.z > -369)
        assert.ok(p.x < 479.5, 'the walk is narrowed at ' + p.x)
      return p
    }
    k.tri = (...corners) => {
      const face = corners.slice(0, 3).map((p) => reach(...(p as [number, number, number])))
      triangles++
      const [a, b, c] = face
      if (b.clone().sub(a).cross(c.clone().sub(a)).y > 0.02) roofs.push(face)
    }
    k.box = (x, y, z, w, h, d) => {
      assert.ok(Math.min(w, h, d) > 0, id + ' has a box without a size')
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
      triangles += 40
    }
    assert.ok(model.mass(k, f), id)
    assert.ok(triangles < 25000, id + ' has ' + triangles)
    // Every part of the plan has a roof over it.
    const xs = f.points.map((p) => p[0]),
      zs = f.points.map((p) => p[1])
    for (let u = Math.min(...xs) + 0.4; u < Math.max(...xs); u += 0.9)
      for (let v = Math.min(...zs) + 0.4; v < Math.max(...zs); v += 0.9) {
        if (!occupies(u, v, f, -0.3)) continue
        const over = roofs.some(([a, b, c]) => {
          const side = (p: T.Vector3, q: T.Vector3) => (q.x - p.x) * (v - p.z) - (q.z - p.z) * (u - p.x)
          const [i, j, l] = [side(a, b), side(b, c), side(c, a)]
          return Math.max(a.y, b.y, c.y) > 2 && (Math.max(i, j, l) <= 1e-6 || Math.min(i, j, l) >= -1e-6)
        })
        assert.ok(over, id + ' is open above ' + u.toFixed(1) + ', ' + v.toFixed(1))
      }
  }
})

test('the corner door of the Champion of the Thames can be reached', () => {
  const f = site(champion.id)
  assert.equal(championRing(f.points).length, f.points.length + 1)
  const [x, z] = championCorner
  assert.ok(!occupies(x - 0.1, z + 0.1, f), 'the corner is open')
  assert.ok(occupies(x - 0.8, z + 0.8, f), 'the wall behind the door is solid')
})
