import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../client/src/geo/region'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import shop from '../../client/src/three/blocks/w50926430'
import flats from '../../client/src/three/blocks/w50926473'
import end from '../../client/src/three/blocks/w52115599'
import dobblers from '../../client/src/three/blocks/w52115600'
import bakehouse from '../../client/src/three/blocks/w134271464'
import hanley from '../../client/src/three/blocks/w134377740'
import { Kit } from '../../client/src/three/kit'
import { before, cornerEdges, fronts } from '../../client/src/three/regional/sturtonCornersPlan'
import { streetClear } from '../../client/src/three/streetPlan'

const models: BuildingDetail[] = [dobblers, end, shop, hanley, flats, bakehouse]

test('The corner buildings of Sturton Street are sound and light', () => {
  for (const model of models)
    for (const scope of ['building', 'district'] as const) {
      const site = region.buildings.find((f) => f.id === model.id)!
      const k = new Kit(scope)
      let size = 0,
        high = 0
      const { tri, box } = k
      k.tri = (...args) => {
        for (const p of args.slice(0, 3) as [number, number, number][]) {
          assert.ok(p.every(Number.isFinite), model.id)
          high = Math.max(high, p[1])
        }
        assert.doesNotMatch(args[3], /NaN|undefined/)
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
      assert.ok(size > 500 && size < 25000, model.id + ' has ' + size)
      assert.ok(high > 5 && high < 11, model.id + ' is ' + high)
    }
})

test('People can stand where each view is taken from', () => {
  for (const { id, view } of models) assert.ok(streetClear(view[0], view[1], 0.45), id)
})

test('Walls, gates and railings are solid and leave the pavement open', () => {
  assert.equal(new Set(cornerEdges.map((f) => f.id)).size, cornerEdges.length)
  for (const { id, points } of cornerEdges) {
    const mid = (i: 0 | 1) => points.reduce((sum, p) => sum + p[i], 0) / points.length
    assert.ok(!streetClear(mid(0), mid(1), 0.2), id)
  }
  // Pavement before the planters, the garden wall, the yard gate and the pub.
  const walks = [
    ...[1.1, 4, 8.6, 14, 16].map((x) => before(fronts.flats, [x, 1.6])),
    ...[0, 5, 10, 15].map((x) => before(fronts.hanley, [x, 5.2])),
    ...[2, 4.5, 7, 9].map((x) => before(fronts.bakehouse, [x, 1.6])),
    ...[-1, 1.5, 4].map((x) => before(fronts.end, [x, 0.7])),
  ]
  for (const [x, z] of walks) assert.ok(streetClear(x, z, 0.3), x.toFixed(1) + ' ' + z.toFixed(1))
})
