import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import parking from '../../client/src/three/blocks/w3986814'
import fair from '../../client/src/three/blocks/w171900574'
import chapel from '../../client/src/three/blocks/w93900094'
import frame from '../../client/src/three/blocks/w972910235'
import lattice from '../../client/src/three/blocks/w972910237'
import store from '../../client/src/three/blocks/w972910238'
import west from '../../client/src/three/blocks/w972913151'
import east from '../../client/src/three/blocks/w972913153'
import { Kit } from '../../client/src/three/kit'
import { bollards, lamps, stands } from '../../client/src/three/regional/places/plans/fitzroyStreet'
import { streetClear } from '../../client/src/three/streetPlan'

test('The north side of Fitzroy Street is finite and inside its budgets', () => {
  for (const [model, limit] of [
    [store, 60_000],
    [chapel, 25_000],
    [west, 25_000],
    [frame, 25_000],
    [east, 40_000],
    [lattice, 25_000],
    [fair, 12_000],
    [parking, 12_000],
  ] as const)
    for (const scope of ['building', 'district'] as const) {
      const k = new Kit(scope),
        site = region.buildings.find((f) => f.id === model.id)!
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
      assert.equal(model.mass!(k, site), true)
      assert.ok(triangles > 1_500 && triangles < limit, `${model.id} ${scope}: ${triangles}`)
    }
})

test('Stands and posts are solid, and a walker can pass on both sides of them', () => {
  for (const [name, a, b] of stands) {
    const mid: Vec2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
    assert.ok(!streetClear(...mid, 0.33), name)
    for (const dz of [-1.6, 1.6]) assert.ok(streetClear(mid[0], mid[1] + dz, 0.33), name + ' ' + dz)
  }
  for (const [x, z] of [...lamps, ...bollards]) {
    assert.ok(!streetClear(x, z, 0.1), `${x} ${z}`)
    assert.ok(streetClear(x + 0.8, z, 0.33), `beside ${x} ${z}`)
  }
})

test('Nothing stands in front of a shop door', () => {
  // Distance of each door along the front, from the first corner of the building.
  for (const [id, edge, doors] of [
    ['w972913151', 0, [5.7, 8.9]],
    ['w972910235', 0, [6.1, 12, 19.6, 25.9]],
    ['w972910238', 3, [9.15]],
    ['w972913153', 0, [17.6, 27.1, 33.7]],
    ['w972910237', 0, [8.9, 12.1, 21.5]],
  ] as const) {
    const ring = region.buildings.find((f) => f.id === id)!.points,
      [a, b] = [ring[edge], ring[edge + 1]],
      l = Math.hypot(b[0] - a[0], b[1] - a[1]),
      [u, v] = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
    for (const s of doors)
      for (let out = 0.6; out < 6.2; out += 0.2)
        assert.ok(streetClear(a[0] + u * s - v * out, a[1] + v * s + u * out, 0.33), `${id} door ${s}, ${out.toFixed(1)} m out`)
  }
})
