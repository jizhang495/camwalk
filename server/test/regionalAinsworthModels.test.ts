import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../client/src/geo/region'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import garages from '../../client/src/three/blocks/w435193948'
import workshops from '../../client/src/three/blocks/w1183799945'
import rivarHouse from '../../client/src/three/blocks/w37843273'
import chancellors from '../../client/src/three/blocks/w37652071'
import maltHops from '../../client/src/three/blocks/w37654923'
import white from '../../client/src/three/blocks/w37654910'
import yardB from '../../client/src/three/blocks/w37654926'
import yardC from '../../client/src/three/blocks/w37654930'
import beeHive from '../../client/src/three/blocks/w37655515'
import shop from '../../client/src/three/blocks/w37799369'
import flat from '../../client/src/three/blocks/w37799370'
import geldart from '../../client/src/three/blocks/w67665889'
import buryCourt from '../../client/src/three/blocks/w134440046'
import { Kit } from '../../client/src/three/kit'
import {
  ainsworthEdges,
  courtFront,
  pubFront,
  rivarFront,
} from '../../client/src/three/regional/ainsworthModelsPlan'
import { before } from '../../client/src/three/regional/sturtonCornersPlan'
import { streetClear } from '../../client/src/three/streetPlan'

const models: BuildingDetail[] = [
  geldart,
  rivarHouse,
  maltHops,
  yardB,
  yardC,
  beeHive,
  shop,
  flat,
  white,
  workshops,
  garages,
  chancellors,
]

test('The buildings round Ainsworth Street are sound and light', () => {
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
      assert.ok(size > 200 && size < 25000, model.id + ' has ' + size)
      assert.ok(high > 2.5 && high < 14, model.id + ' is ' + high)
    }
})

test('People can stand where each view is taken from', () => {
  for (const { id, view } of [...models, buryCourt]) assert.ok(streetClear(view[0], view[1], 0.45), id)
})

test('Walls, railings and beds are solid and leave the ways open', () => {
  assert.equal(new Set(ainsworthEdges.map((f) => f.id)).size, ainsworthEdges.length)
  for (const { id, points } of ainsworthEdges) {
    const mid = (i: 0 | 1) => points.reduce((sum, p) => sum + p[i], 0) / points.length
    assert.ok(!streetClear(mid(0), mid(1), 0.2), id)
  }
  const walks = [
    // Pavement round the pub, across the front of Rivar House and down Rivar Place.
    ...[-12, -6, -1, 3, 6].map((x) => before(pubFront, [x, 0.8])),
    ...[0, 3, 6, 9].map((x) => before(rivarFront, [x, 1.6])),
    ...[-1, -5, -9].map((z) => before(rivarFront, [10.4, z])),
    // Way to the entrance of Chancellors Court.
    ...[3, 2, 1].map((z) => before(courtFront, [0.8, z])),
  ]
  for (const [x, z] of walks) assert.ok(streetClear(x, z, 0.3), x.toFixed(1) + ' ' + z.toFixed(1))
})

test('Planting and yards leave the pavements, paths and doors beside them free', () => {
  for (const [name, x, z] of [
    ['side garden of 101 Ainsworth Street', 1661.5, 286.4],
    ['Sleaford Street before the open corner', 1721.4, 21.9],
    ['path to the south door of Bury Court', 1768, 152.2],
    ['path to the west door of Bury Court', 1771, 140],
    ['way into the car court', 1748, 148.5],
    ['garden door of Chancellors Court', 1757.6, 210],
    ['bend of Ainsworth Place', 1737.6, 218.2],
  ] as const)
    assert.ok(streetClear(x, z, 0.33), name)
  assert.ok(!streetClear(1730, 225, 0.33), 'boards beside 72A')
})
