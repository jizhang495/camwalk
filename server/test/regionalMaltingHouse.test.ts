import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import house from '../../client/src/three/blocks/w143469265'
import oast from '../../client/src/three/blocks/w143469259'
import { Kit } from '../../client/src/three/kit'
import {
  gableKerbOut,
  gardenWall,
  onGable,
  porchColumnOut,
  porchColumns,
} from '../../client/src/three/regional/maltingPlan'
import { besideWall, streetClear } from '../../client/src/three/streetPlan'

test('The Malting House and the Old Oast House are finite and inside the budget', () => {
  for (const [model, limit] of [
    [house, 40_000],
    [oast, 12_000],
  ] as const)
    for (const scope of ['building', 'district'] as const) {
      const k = new Kit(scope)
      const site = region.buildings.find((f) => f.id === model.id)!
      let triangles = 0
      const finite = (n: number[]) => assert.ok(n.every(Number.isFinite), model.id + ': ' + n.join(' '))
      const { tri, box, cyl, rod } = k
      k.tri = (...a) => {
        triangles++
        finite([...a[0], ...a[1], ...a[2], ...(a[4]?.flat() ?? [])])
        tri.apply(k, a)
      }
      k.box = (...a) => {
        triangles += 12
        finite(a.slice(0, 6) as number[])
        assert.ok(Math.min(a[3], a[4], a[5]) > 0, 'a box without size: ' + a.join(' '))
        box.apply(k, a)
      }
      k.cyl = (...a) => {
        triangles += 4 * (a[7] ?? 12)
        finite(a.slice(0, 6) as number[])
        assert.ok(a[5] > 0)
        cyl.apply(k, a)
      }
      k.rod = (...a) => {
        triangles += 4 * (a[8] ?? 8)
        finite(a.slice(0, 7) as number[])
        rod.apply(k, a)
      }
      assert.equal(model.mass!(k, site), true)
      assert.ok(triangles > 2_000 && triangles < limit, `${model.id} ${scope}: ${triangles}`)
    }
})

test('The garden wall is closed, the pavement beside it is open and the porch can be reached', () => {
  const [a, b] = gardenWall
  for (let t = 0.05; t < 1; t += 0.1) {
    const at: Vec2 = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
    assert.ok(besideWall([at[0] - 0.17, at[1]]))
    assert.ok(streetClear(at[0] + 1.1, at[1], 0.35), 'pavement at ' + at.join(', '))
  }
  // Between the two columns, up to the door.
  for (const out of [0.6, 1, 1.5, 2.2]) assert.ok(streetClear(...onGable(0.23, out), 0.35), 'porch at ' + out)
  // Nobody walks through a column, a kerb or the shrubs behind it.
  for (const x of porchColumns) assert.ok(!streetClear(...onGable(x, porchColumnOut), 0.33))
  for (const x of [-4, -3.35, -2, 2.6, 3.75]) assert.ok(!streetClear(...onGable(x, gableKerbOut), 0.33))
  for (const { view } of [house, oast]) assert.ok(streetClear(view[0], view[1], 0.35))
})
