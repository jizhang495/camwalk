import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../client/src/geo/region'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import eightB from '../../client/src/three/blocks/w171783415'
import nine from '../../client/src/three/blocks/w171783429'
import eightA from '../../client/src/three/blocks/w171783438'
import nineA from '../../client/src/three/blocks/w171784223'
import cottage from '../../client/src/three/blocks/w172294604'
import garage from '../../client/src/three/blocks/w346505419'
import { Kit } from '../../client/src/three/kit'
import * as coniston from '../../client/src/three/regional/places/plans/conistonEnd'
import * as yard from '../../client/src/three/regional/places/plans/hintonYard'
import { streetClear } from '../../client/src/three/streetPlan'

const { spot } = coniston
/** Range of each ridge, as in the survey of December 2019. */
const kinds: [BuildingDetail, low: number, high: number][] = [
  [nine, 8.2, 8.5],
  [nineA, 7.5, 7.8],
  [eightA, 6.2, 6.5],
  [eightB, 6.5, 6.8],
  [cottage, 6.6, 6.9],
  [garage, 2.8, 3],
]

test('The houses at the end of Coniston Road and in the yard are sound, light and as high as the survey says', () => {
  for (const [model, low, high] of kinds)
    for (const scope of ['building', 'district'] as const) {
      const site = region.buildings.find((f) => f.id === model.id)!
      const k = new Kit(scope)
      const cover = scope === 'building' ? 'slate:' : model === nine ? 'plainClay:' : 'concreteTile:'
      let size = 0,
        top = 0
      const { tri, box } = k
      k.tri = (...args) => {
        const [a, b, c, tint] = args
        for (const p of [a, b, c]) assert.ok(p.every(Number.isFinite), model.id)
        assert.doesNotMatch(tint, /NaN|undefined/)
        if (tint.startsWith(cover) || model === garage) top = Math.max(top, a[1], b[1], c[1])
        size++
        tri.apply(k, args)
      }
      k.box = (...args) => {
        assert.ok(Math.min(args[3], args[4], args[5]) > 0, model.id)
        assert.doesNotMatch(args[6], /NaN|undefined/)
        size += 12
        box.apply(k, args)
      }
      assert.equal(model.mass!(k, site), true)
      assert.ok(size > 100 && size < 25000, model.id + ' has ' + size)
      assert.ok(top > low && top < high, model.id + ' is ' + top)
    }
})

test('People can stand where each view is taken from', () => {
  for (const [{ id, view }] of kinds) assert.ok(streetClear(view[0], view[1], 0.45), id)
})

test('Walls and hedges are solid and the ways to the doors stay open', () => {
  for (const [name, line] of coniston.hedges) assert.ok(!streetClear(...line[1], 0.1), name)
  // The flat-roofed room of 9 is outside the mapped outline.
  assert.ok(!streetClear(...spot(coniston.nine, 2.4, 1), 0.1))
  const ways: [number, number][] = [
    // The end of the road, the garage and the door of 9.
    [2024.5, 1677],
    spot(coniston.nine, 16.2, 2.6),
    spot(coniston.nine, 11.45, -0.9),
    // Both doors behind the tall hedge.
    spot(coniston.eightB, 5.3, 1.6),
    spot(coniston.eightA, 1.8, 4.2),
    // Round to 9a.
    [2009.6, 1672.6],
    spot(coniston.nineA, 11.6, -1),
  ]
  for (const [x, z] of ways) assert.ok(streetClear(x, z, 0.3), x.toFixed(1) + ' ' + z.toFixed(1))
})

test('The yard is open where the map has garages, and its houses are solid', () => {
  const { spot, lane, pair, pairs, fences, cottage: home, garage: old, garageAt } = yard
  for (const [u, v] of pairs)
    for (const s of [0.1, 0.5, 0.9])
      for (const t of [0.2, pair.low - 0.2])
        assert.ok(!streetClear(...spot(lane, u + pair.wide * s, v + t), 0.1), u + ' ' + s + ' ' + t)
  for (const [i, [a, b]] of fences.entries())
    assert.ok(!streetClear((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0.1), 'Fence ' + i)
  assert.ok(!streetClear(...garageAt(2.6, 2.2), 0.1))
  // The corner of the house which the map leaves out.
  assert.ok(!streetClear(...spot(home, 7, 0.4), 0.1))
  const ways: [number, number][] = [
    [1953.5, 1717.6],
    [1955, 1724],
    [1945, 1726],
    [1960, 1732],
    // Doors of the new houses, of the garage and of the house.
    ...pairs.flatMap(([u, v]) => [spot(lane, u + 0.85, v - 0.5), spot(lane, u + pair.wide - 0.85, v - 0.5)]),
    garageAt(old.wide + 0.6, 1.8),
    spot(home, 8.4, 3.2),
  ]
  for (const [x, z] of ways) assert.ok(streetClear(x, z, 0.3), x.toFixed(1) + ' ' + z.toFixed(1))
})
