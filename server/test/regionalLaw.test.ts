import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../client/src/geo/region'
import type { Vec2 } from '../../client/src/geo'
import law from '../../client/src/three/blocks/w26378138'
import { Kit } from '../../client/src/three/kit'
import { lawAt, lawColumn, lawSolids } from '../../client/src/three/regional/lawPlan'
import { nearest, occupies, streetClear } from '../../client/src/three/streetPlan'

const building = region.buildings.find((b) => b.id === law.id)!
type V = [number, number, number]

/** Every triangle of the model in its own metres, by finish. */
function drawn() {
  const k = new Kit('building')
  const faces: { finish: string; at: V[] }[] = [],
    signs: string[] = []
  let boxes = 0,
    turned = { x: 0, z: 0, c: 1, s: 0 }
  k.at = (x, _y, z, yaw, paint) => {
    const before = turned,
      { c, s } = before
    turned = {
      x: before.x + x * c + z * s,
      z: before.z - x * s + z * c,
      c: Math.cos(yaw) * c - Math.sin(yaw) * s,
      s: Math.sin(yaw) * c + Math.cos(yaw) * s,
    }
    paint()
    turned = before
  }
  k.tri = (...args) => {
    const at = args.slice(0, 3).map((p): V => {
      const [x, y, z] = p as V,
        { c, s } = turned
      const [u, v] = [turned.x + x * c + z * s, turned.z - x * s + z * c]
      for (const n of [u, y, v]) assert.ok(Number.isFinite(n))
      return [u, y, v]
    })
    faces.push({ finish: args[3], at })
  }
  k.box = (_x, _y, _z, w, h, d) => {
    assert.ok(Math.min(w, h, d) > 0, 'box ' + [w, h, d])
    boxes++
  }
  k.rod = (...n) => {
    assert.ok(n.slice(0, 7).every((v) => Number.isFinite(v)))
    boxes += 2
  }
  k.sign = (_x, _y, _z, _w, _h, text) => {
    signs.push(text)
  }
  assert.equal(law.mass!(k, building), true)
  return { faces, signs, boxes }
}

test('The vault of the Faculty of Law is closed from the lawn to the crown and on to the south eave', () => {
  const { faces, signs, boxes } = drawn()
  assert.ok(faces.length + boxes * 12 < 60_000, 'triangles ' + (faces.length + boxes * 12))
  assert.deepEqual(signs, ['The David Williams Building', 'Faculty of Law', 'Squire Law Library'])
  // Look straight down at every metre of the mapped outline.
  const height = (x: number, z: number) => {
    let best = -Infinity
    for (const { at } of faces) {
      const [a, b, c] = at
      const d = (b[2] - c[2]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[2] - c[2])
      if (Math.abs(d) < 1e-6) continue
      const s = ((b[2] - c[2]) * (x - c[0]) + (c[0] - b[0]) * (z - c[2])) / d,
        t = ((c[2] - a[2]) * (x - c[0]) + (a[0] - c[0]) * (z - c[2])) / d
      if (s < 0 || t < 0 || s + t > 1) continue
      best = Math.max(best, s * a[1] + t * b[1] + (1 - s - t) * c[1])
    }
    return best
  }
  for (let u = -70; u < 0; u += 2.3)
    for (let v = 0.6; v < 32; v += 2.1) {
      const [x, z] = lawAt(u, v)
      if (!occupies(x, z, building)) continue
      const h = height(x, z)
      // The survey: 15.2 m six metres in, 19 m at the crown, 15.8 m at the eave.
      if (v < 1) assert.ok(h > 5, `open lattice at ${u} ${v}: ${h}`)
      else if (v > 7) assert.ok(h > 15.3 && h < 19.1, `open roof at ${u} ${v}: ${h}`)
      else assert.ok(h > 6.5, `open slope at ${u} ${v}: ${h}`)
    }
  // The point of the roof stands over the column, outside the walls.
  const tip = lawAt(...lawColumn)
  assert.ok(!occupies(...tip, building, 0.5))
  assert.ok(height(...tip) > 15)
})

test('Column, trees and stands leave the public ways and the view beside the Faculty of Law open', () => {
  const [x, z] = law.view
  assert.ok(streetClear(x, z, 0.45))
  assert.ok(!streetClear(...lawAt(...lawColumn), 0.1))
  // A walker 0.33 m to either side can keep to the middle of both ways.
  for (const id of ['w627449977', 'w132558196']) {
    const line = region.roads.find((f) => f.id === id)!.points
    for (const s of lawSolids)
      for (const p of [...s.points, s.centre] as Vec2[])
        for (let i = 1; i < line.length; i++)
          assert.ok(nearest(p[0], p[1], line[i - 1], line[i]) > 0.75 ** 2, s.id + ' on ' + id)
  }
})
