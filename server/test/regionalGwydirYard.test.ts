import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../client/src/geo/region'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import alex from '../../client/src/three/blocks/w50928339'
import blue from '../../client/src/three/blocks/w108166186'
import tapes from '../../client/src/three/blocks/w134417227'
import brewers from '../../client/src/three/blocks/w860363266'
import gwydirArms from '../../client/src/three/blocks/w860363290'
import bakery from '../../client/src/three/blocks/w134412942'
import workshop from '../../client/src/three/blocks/w860363289'
import centre from '../../client/src/three/blocks/w134420139'
import jubilee from '../../client/src/three/blocks/w134420140'
import offices from '../../client/src/three/blocks/w134420141'
import { Kit } from '../../client/src/three/kit'
import { gwydirEdges } from '../../client/src/three/regional/gwydirPlan'
import { streetClear } from '../../client/src/three/streetPlan'

const models: BuildingDetail[] = [
  alex,
  blue,
  tapes,
  brewers,
  gwydirArms,
  bakery,
  workshop,
  centre,
  jubilee,
  offices,
]

test('The pubs, shops and workshops of Gwydir Street are sound and light', () => {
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
      assert.ok(size > 500 && size < 20000, model.id + ' has ' + size)
      assert.ok(high > 3 && high < 10, model.id + ' is ' + high)
    }
})

test('People can stand where each view is taken from', () => {
  for (const { id, view } of models) assert.ok(streetClear(view[0], view[1], 0.45), id)
})

test('The yard of the Enterprise Centre stays open between its gates', () => {
  assert.equal(new Set(gwydirEdges.map((f) => f.id)).size, gwydirEdges.length)
  // From the street past the gates to the double doors of the long range.
  for (const [x, z] of [
    [1462, 32.6],
    [1455, 34.6],
    [1450, 36],
    [1444, 36.6],
    [1438, 40],
  ])
    assert.ok(streetClear(x, z, 0.45), x + ' ' + z)
  for (const { points } of gwydirEdges) {
    const mid = (i: 0 | 1) => points.reduce((sum, p) => sum + p[i], 0) / points.length
    assert.ok(!streetClear(mid(0), mid(1), 0.2))
  }
})
