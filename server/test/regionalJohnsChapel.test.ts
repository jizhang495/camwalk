import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Vector3, type Matrix4 } from 'three'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import chapel from '../../client/src/three/blocks/w158913949'
import { Kit } from '../../client/src/three/kit'
import { chapelAt, plan, porch, turret } from '../../client/src/three/regional/johnsChapelPlan'
import { tower } from '../../client/src/three/regional/johnsChapelTower'
import { streetClear } from '../../client/src/three/streetPlan'

const site = region.buildings.find((b) => b.id === 'w158913949')!
type Sheet = { p: Vector3[]; tint: string }
/** Sheets in map space and the triangles of the whole model. */
function measure() {
  const k = new Kit('building'),
    sheets: Sheet[] = []
  let triangles = 0
  const at = (x: number, y: number, z: number) => {
    const p = new Vector3(x, y, z).applyMatrix4((k as unknown as { base: Matrix4 }).base)
    assert.ok(p.toArray().every(Number.isFinite))
    return p
  }
  k.box = (x, y, z, w, h, d, tint) => {
    assert.ok(Math.min(w, h, d) > 0, 'empty box of ' + tint)
    triangles += 12
    at(x, y, z)
  }
  k.cyl = (x, y, z, _a, _b, h, _t, sides = 12) => {
    assert.ok(h > 0)
    triangles += 4 * sides
    at(x, y, z)
  }
  k.rod = (x, y, z, _u, _v, _w, _r, _t, sides = 8) => {
    triangles += 4 * sides
    at(x, y, z)
  }
  k.tri = (a, b, c, tint) => {
    triangles++
    sheets.push({ p: [a, b, c].map((v) => at(...v)), tint })
  }
  assert.equal(chapel.mass!(k, site), true)
  return { sheets, triangles }
}
const model = measure()
const highest = (list: Sheet[]) => list.reduce((y, s) => Math.max(y, ...s.p.map((p) => p.y)), 0)

/** Highest sheet over a point of the plan, or nothing. */
function above([x, z]: Vec2) {
  let top = -Infinity
  for (const { p } of model.sheets) {
    const [a, b, c] = p,
      d = (b.z - c.z) * (a.x - c.x) + (c.x - b.x) * (a.z - c.z)
    if (Math.abs(d) < 1e-6) continue
    const s = ((b.z - c.z) * (x - c.x) + (c.x - b.x) * (z - c.z)) / d,
      t = ((c.z - a.z) * (x - c.x) + (a.x - c.x) * (z - c.z)) / d
    if (s >= 0 && t >= 0 && s + t <= 1) top = Math.max(top, s * a.y + t * b.y + (1 - s - t) * c.y)
  }
  return top
}

test('The chapel keeps to its surveyed ridge, to 163 ft at the tower and to its cost', () => {
  assert.ok(model.triangles < 60000, model.triangles + ' triangles')
  const slates = model.sheets.filter((s) => s.tint.startsWith('slate:'))
  assert.equal(highest(slates), 23.9)
  const top = highest(model.sheets)
  assert.ok(Math.abs(top - tower.tip) < 0.3, 'the tower is ' + top + ' m high')
})

test('The chapel is roofed from the tower to the apse and over both transepts and the organ', () => {
  const { half, apse, west, south, north, organ } = plan
  const parts: [string, number, number, number, number][] = [
    ['choir', 0.4, apse, -half + 0.2, half - 0.2],
    ['apse', apse, apse + 5.6, -2, 2],
    ['tower', west + 0.4, south.east - 0.4, -5.5, 5.5],
    ['south transept', west + 0.3, south.east - 0.3, 6.2, south.front - 0.8],
    ['north transept', west + 0.3, north.east - 0.3, north.front + 0.8, -6.2],
    ['organ chamber', organ.west + 0.3, organ.east - 0.3, organ.front + 0.3, -half],
  ]
  for (const [name, l, r, n, s] of parts)
    for (let i = 0; i <= 8; i++)
      for (let j = 0; j <= 8; j++) {
        const u = l + ((r - l) * i) / 8 + 0.013,
          v = n + ((s - n) * j) / 8 + 0.017
        assert.ok(above(chapelAt(u, v)) > 15, `${name} is open at ${u.toFixed(1)}, ${v.toFixed(1)}`)
      }
})

test('The turret and the porch stop walkers, and the lawn beside them stays clear', () => {
  assert.equal(streetClear(...chapelAt(turret.u, turret.v), 0.3), false)
  assert.equal(streetClear(...chapelAt(turret.u + 1.5, turret.v), 0.2), false)
  // All eight sides, also the one with the low door, and room to pass before it
  for (let i = 0; i < 8; i++) {
    const [s, c] = [Math.sin((i * Math.PI) / 4), Math.cos((i * Math.PI) / 4)]
    assert.equal(streetClear(...chapelAt(turret.u + 1.5 * s, turret.v + 1.5 * c), 0.1), false, 'side ' + i)
  }
  assert.ok(streetClear(...chapelAt(turret.u + 1.7, turret.v + 1.7), 0.35))
  assert.equal(streetClear(...chapelAt(porch.east - 0.2, 10), 0.3), false)
  assert.ok(streetClear(...chapelAt(porch.east + 2.5, 10), 0.4))
  const [x, z] = chapel.view as number[]
  assert.ok(streetClear(x, z, 0.42))
})
