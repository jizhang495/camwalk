import assert from 'node:assert/strict'
import test from 'node:test'
import * as T from 'three'
import { region } from '../../client/src/geo/region'
import hotel from '../../client/src/three/blocks/w151527567'
import range from '../../client/src/three/blocks/w698217901'
import { Kit } from '../../client/src/three/kit'
import { front, varsityEdges, varsityOpen, varsityPlan } from '../../client/src/three/regional/varsityPlan'
import { occupies, streetClear } from '../../client/src/three/streetPlan'

const site = (id: string) => region.buildings.find((b) => b.id === id)!

test('walkers meet the drawn walls of the Varsity Hotel, and the alley stays open', () => {
  const f = site(hotel.id),
    { at } = varsityPlan(f)!
  assert.ok(varsityOpen.get(f))
  // The straight front stands behind the outline beside the pavilion.
  for (const s of [1, 5, 9.5, front - 0.3]) {
    const [x, z] = at(s, -0.38),
      [u, v] = at(s, 0.1)
    assert.ok(!occupies(x, z, f, 0.33), 'open pavement at ' + s)
    assert.ok(occupies(u, v, f, 0.33), 'solid front at ' + s)
  }
  const [low] = varsityEdges
  const [x, z] = low.points.reduce((m, p) => [m[0] + p[0] / 4, m[1] + p[1] / 4], [0, 0])
  assert.ok(!streetClear(x, z, 0.33), 'the low range in the yard is solid')
  // Middle of the alley between the warehouse and Beaufort Place.
  for (const [a, b] of [
    [28.9, -726.3],
    [23.6, -726.2],
  ])
    assert.ok(streetClear(a, b, 0.33), a + ' ' + b)
})

test('the Varsity Hotel and the Quayside range are finite, closed above and within budget', () => {
  for (const [model, tallest, budget] of [
    [hotel, 24.5, 60000],
    [range, 17.5, 26000],
  ] as const) {
    const f = site(model.id),
      k = new Kit('building')
    const base = () => (k as unknown as { base: T.Matrix4 }).base
    let triangles = 0,
      top = 0
    const roofs: T.Vector3[][] = []
    const reach = (x: number, y: number, z: number) => {
      const p = new T.Vector3(x, y, z).applyMatrix4(base())
      assert.ok(p.toArray().every(Number.isFinite), model.id + ' has a point that is not finite')
      top = Math.max(top, p.y)
      return p
    }
    k.tri = (...corners) => {
      triangles++
      const face = corners.slice(0, 3).map((p) => reach(...(p as [number, number, number])))
      const n = face[1].clone().sub(face[0]).cross(face[2].clone().sub(face[0]))
      if (n.y > 0.02) roofs.push(face)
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
    k.ball = (x, y, z) => {
      reach(x, y, z)
      triangles += 80
    }
    k.sign = () => {
      triangles += 2
    }
    assert.ok(model.mass!(k, f), model.id)
    assert.ok(top > 14 && top < tallest, model.id + ' height ' + top)
    assert.ok(triangles < budget, model.id + ' has ' + triangles)
    console.log(model.id, triangles, top.toFixed(1))
    // Every point well inside the outline has a roof over it.
    const xs = f.points.map((p) => p[0]),
      zs = f.points.map((p) => p[1])
    const under = (x: number, z: number) =>
      roofs.some(([a, b, c]) => {
        const s = (p: T.Vector3, q: T.Vector3) => (q.x - p.x) * (z - p.z) - (q.z - p.z) * (x - p.x)
        const [i, j, l] = [s(a, b), s(b, c), s(c, a)]
        return (i <= 0 && j <= 0 && l <= 0) || (i >= 0 && j >= 0 && l >= 0)
      })
    const open: string[] = []
    for (let x = Math.min(...xs); x < Math.max(...xs); x += 0.7)
      for (let z = Math.min(...zs); z < Math.max(...zs); z += 0.7) {
        const deep = [-0.45, 0.45].every((d) => occupies(x + d, z, f) && occupies(x, z + d, f))
        if (deep && !under(x, z)) open.push(x.toFixed(1) + ',' + z.toFixed(1))
      }
    assert.deepEqual(open, [], model.id)
  }
})
