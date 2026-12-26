import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import white from '../../client/src/three/blocks/w1023982432'
import grey from '../../client/src/three/blocks/w1023982436'
import corner from '../../client/src/three/blocks/w143469302'
import flats from '../../client/src/three/blocks/w143469303'
import { Kit } from '../../client/src/three/kit'
import { bend, flatsRing, lobby, red, tables } from '../../client/src/three/regional/millCornerPlan'
import { frameOf } from '../../client/src/three/regional/solidSpans'
import { streetClear } from '../../client/src/three/streetPlan'

test('Nos. 26, 28, 31 and 35 Newnham Road are finite and inside the budget', () => {
  for (const [model, limit] of [
    [flats, 40_000],
    [corner, 8_000],
    [grey, 12_000],
    [white, 8_000],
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
      assert.ok(triangles > 1_000 && triangles < limit, `${model.id} ${scope}: ${triangles}`)
    }
})

test('The recessed lobby of the flats is open to a walker and its walls are solid', () => {
  const clear = ([x, z]: Vec2) => streetClear(x, z, 0.33)
  // Under the overhanging corner as far as both doors.
  assert.ok(clear(red(0.5, 1.2)))
  assert.ok(clear(red(0.6, lobby.front - 0.45)))
  assert.ok(clear(frameOf(bend, red(lobby.left, 0))(1.6, 0.5)))
  // The walls are the drawn ones, also where they leave the map.
  flatsRing.forEach((a, i) => {
    const b = flatsRing[(i + 1) % flatsRing.length]
    const inside = frameOf(b, a)(0, 0.1)
    assert.ok(!clear(inside), 'wall ' + i)
  })
  // The porch of India House has gone.
  assert.ok(clear([-253.5, 526.25]))
})

test('The café tables leave the pavement open on both sides', () => {
  for (const { at, yaw } of tables) {
    assert.ok(!streetClear(...at, 0.1))
    const out: Vec2 = [at[0] + 1.1 * Math.sin(yaw - 2.5), at[1] + 1.1 * Math.cos(yaw - 2.5)]
    assert.ok(streetClear(...out, 0.33), 'beside ' + at.map((v) => v.toFixed(1)).join())
  }
})
