import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../client/src/geo/region'
import { Kit } from '../../client/src/three/kit'
import garages from '../../client/src/three/blocks/w1015929672'
import hart from '../../client/src/three/blocks/w1165393321'
import veranda from '../../client/src/three/blocks/w1165393322'
import workshop from '../../client/src/three/blocks/w166374888'
import studio from '../../client/src/three/blocks/w170216452'
import clad from '../../client/src/three/blocks/w312255974'
import shop from '../../client/src/three/blocks/w36130112'
import midwinter from '../../client/src/three/blocks/w885686566'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import {
  gateway,
  kimberleyCornerSolids,
  onMap,
  plots,
  workshopWalls,
  type Site,
} from '../../client/src/three/regional/kimberleyCorners'
import { nearest, streetClear } from '../../client/src/three/streetPlan'

/** Models with the most triangles each may use. */
const models: [BuildingDetail, number][] = [
  [shop, 25000],
  [midwinter, 60000],
  [hart, 25000],
  [veranda, 25000],
  [studio, 25000],
  [garages, 25000],
  [clad, 25000],
  [workshop, 25000],
]

/** Draw a model without a browser: count the triangles and check that every part has a finite size. */
function count(model: BuildingDetail) {
  const k = new Kit('district')
  let n = 0
  k.at = (x, y, z, yaw, inner) => {
    assert.ok([x, y, z, yaw].every(Number.isFinite))
    inner()
  }
  k.place = (_level, inner) => inner()
  k.ground = () => 0
  k.box = (x, y, z, w, h, d, finish) => {
    assert.ok(
      [x, y, z, w, h, d].every(Number.isFinite) && Math.min(w, h, d) > 0,
      `${model.name}: ${finish} ${[x, y, z, w, h, d]}`
    )
    n += 12
  }
  k.cyl = (x, y, z, a, b, h, _tint, sides = 8) => {
    assert.ok([x, y, z].every(Number.isFinite) && Math.max(a, b) > 0 && h > 0)
    n += 4 * sides
  }
  k.ball = () => (n += 80)
  k.rod = (...p) => {
    assert.ok(p.slice(0, 7).every(Number.isFinite))
    n += 4 * (p[8] ?? 8)
  }
  k.sign = () => (n += 2)
  k.tri = (a, b, c, finish) => {
    assert.ok([...a, ...b, ...c].every(Number.isFinite), finish)
    n++
  }
  assert.equal(model.mass!(k, region.buildings.find((b) => b.id === model.id)!), true)
  return n
}

test('The corner houses of Kimberley Road and Midwinter Place keep to their budgets', () => {
  for (const [m, most] of models) {
    const n = count(m)
    if (process.env.COUNT) console.log(m.name, n)
    assert.ok(n < most, `${m.name}: ${n}`)
  }
})

test('Their garden walls leave the mapped ways open and stop a walker elsewhere', () => {
  const near = region.roads.filter((r) =>
    r.points.some(([x, z]) => x > 740 && x < 1100 && z > -1230 && z < -820)
  )
  assert.ok(near.length > 6)
  for (const solid of kimberleyCornerSolids)
    for (const [x, z] of solid.points)
      for (const road of near)
        for (let i = 1; i < road.points.length; i++) {
          const gap = Math.sqrt(nearest(x, z, road.points[i - 1], road.points[i]))
          assert.ok(gap > 1, `${solid.id} stands ${gap.toFixed(2)} m from ${road.id}`)
        }
  for (const site of Object.keys(plots) as Site[])
    for (const { line } of plots[site].boundaries)
      for (let i = 1; i < line.length; i++) {
        const [a, b] = [line[i - 1], line[i]]
        assert.ok(!streetClear(...onMap(site)((a[0] + b[0]) / 2, (a[1] + b[1]) / 2), 0.3), site)
      }
})

test('The drive under Midwinter Place is open between its side walls', () => {
  const at = onMap('midwinter')
  const middle = (gateway.from + gateway.to) / 2
  for (let v = gateway.front - 1; v < gateway.back + 1; v += 0.5)
    assert.ok(streetClear(...at(middle, v), 0.4), `closed ${v} m from the front`)
  for (const u of [gateway.from - 0.3, gateway.to + 0.3]) assert.ok(!streetClear(...at(u, 4), 0.3))
})

test('The corner shop leaves its paved forecourt free', () => {
  const at = onMap('shop')
  for (const v of [-1, 2, 5]) assert.ok(streetClear(...at(1.8, v), 0.4), `forecourt at ${v}`)
  assert.ok(!streetClear(...at(4.2, 2), 0.3))
})

test('Open ground inside the mapped outlines is free up to the drawn walls', () => {
  const free: [string, number, number][] = [
    ['before the red door of 92 Kimberley Road', 862.8, -870.3],
    ['before the east stair of Midwinter Place', 876.3, -1174.9],
    ['west of Midwinter Place', 824.1, -1173.8],
  ]
  for (const [where, x, z] of free) assert.ok(streetClear(x, z, 0.33), where)
  const at = onMap('workshop')
  const { step, west, front } = workshopWalls
  assert.ok(streetClear(...at((west + step) / 2, front - 0.4), 0.33), 'court of 21 Aylestone Road')
  assert.ok(!streetClear(...at((west + step) / 2, front + 0.2), 0.1), 'studio of 21 Aylestone Road')
})
