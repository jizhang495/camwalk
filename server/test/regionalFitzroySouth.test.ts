import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import four from '../../client/src/three/blocks/w1037979573'
import pent from '../../client/src/three/blocks/w1037979574'
import level from '../../client/src/three/blocks/w1037979575'
import corner from '../../client/src/three/blocks/w1037979576'
import shops from '../../client/src/three/blocks/w104589293'
import thirty from '../../client/src/three/blocks/w104589294'
import court from '../../client/src/three/blocks/w171152270'
import office from '../../client/src/three/blocks/w172019942'
import kiosk from '../../client/src/three/blocks/w266532309'
import reston from '../../client/src/three/blocks/w93900073'
import bank from '../../client/src/three/blocks/w972913154'
import { Kit } from '../../client/src/three/kit'
import { bankCorner, cuts, toward } from '../../client/src/three/regional/fitzroySouthPlan'
import { Roof } from '../../client/src/three/regional/fitzroySouthParts'
import { streetClear } from '../../client/src/three/streetPlan'

const site = (id: string) => region.buildings.find((f) => f.id === id)!

test('The south side of Fitzroy Street is finite and inside its budgets', () => {
  for (const model of [reston, four, kiosk, shops, thirty, pent, level, corner, bank, office, court])
    for (const scope of ['building', 'district'] as const) {
      const k = new Kit(scope)
      let triangles = 0
      const finite = (n: number[]) => {
        if (!n.every(Number.isFinite)) assert.fail(model.id + ': ' + n.join(' '))
      }
      const { tri, box, cyl, rod } = k
      k.tri = (...a) => {
        triangles++
        finite([...a[0], ...a[1], ...a[2], ...(a[4]?.flat() ?? [])])
        tri.apply(k, a)
      }
      k.box = (...a) => {
        triangles += 12
        finite(a.slice(0, 6) as number[])
        if (Math.min(a[3], a[4], a[5]) <= 0) assert.fail(model.id + ' has a box without size: ' + a.join(' '))
        box.apply(k, a)
      }
      k.cyl = (...a) => {
        triangles += 4 * (a[7] ?? 12)
        finite(a.slice(0, 6) as number[])
        cyl.apply(k, a)
      }
      k.rod = (...a) => {
        triangles += 4 * (a[8] ?? 8)
        finite(a.slice(0, 7) as number[])
        rod.apply(k, a)
      }
      assert.equal(model.mass!(k, site(model.id)), true, model.id)
      assert.ok(triangles > 300 && triangles < 25_000, `${model.id} ${scope}: ${triangles}`)
    }
})

test('A walker reaches the doors in the open corners and stops at the glass', () => {
  for (const [id, corners] of Object.entries(cuts))
    for (const [index, [before, after]] of Object.entries(corners)) {
      const p = site(id).points,
        i = Number(index),
        [a, b] = [toward(p[i], p[i - 1], before), toward(p[i], p[(i + 1) % p.length], after)],
        mid: Vec2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
      const out = toward(mid, p[i], 0.45),
        inside = toward(mid, p[i], -0.3)
      assert.ok(streetClear(...out, 0.33), `${id} ${index} door`)
      assert.ok(!streetClear(...inside, 0.1), `${id} ${index} glass`)
    }
  const { from, to, tip } = bankCorner(site(bank.id).points),
    mid: Vec2 = [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2]
  assert.ok(streetClear(...toward(mid, tip, 0.45), 0.33), 'bank door')
  assert.ok(!streetClear(...toward(mid, tip, -0.3), 0.1), 'bank wall')
})

test('A hipped roof of four equal slopes meets in one closed ridge', () => {
  const same = { h: 6, slope: 0.5, out: 0.5 }
  const roof = new Roof([
    { a: [0, 0], b: [12, 0], ...same },
    { a: [12, 0], b: [12, 8], ...same },
    { a: [12, 8], b: [0, 8], ...same },
    { a: [0, 8], b: [0, 0], ...same },
  ])
  assert.equal(roof.height([6, 4]), 8)
  assert.equal(roof.height([4, 4]), 8)
  assert.equal(roof.height([0, 4]), 6)
  assert.equal(roof.height([-0.4, 4]), 5.8)
  assert.equal(roof.height([-0.6, 4]), undefined)
  const k = new Kit('building')
  let area = 0
  k.tri = (a, b, c) => {
    // Plan area of all faces that look up. The four slopes must cover the outline once.
    const n = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2])
    if (n > 0) area += n / 2
  }
  roof.paint(k)
  assert.ok(Math.abs(area - 13 * 9) < 1e-6, String(area))
})
