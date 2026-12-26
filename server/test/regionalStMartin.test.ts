import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../client/src/geo/region'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import church from '../../client/src/three/blocks/w165213144'
import home from '../../client/src/three/blocks/w172640758'
import vicarage from '../../client/src/three/blocks/w172640764'
import flats from '../../client/src/three/blocks/w172640773'
import { foundationLevel } from '../../client/src/three/foundations'
import { Kit } from '../../client/src/three/kit'
import { aisles, court, floor, recess, stMartinSolids } from '../../client/src/three/regional/stMartinPlan'
import { suezHomesSolids } from '../../client/src/three/regional/suezHomesPlan'
import { streetClear } from '../../client/src/three/streetPlan'

const kinds: [BuildingDetail, limit: number, low: number, high: number][] = [
  [church, 60000, 14.3, 14.7],
  [vicarage, 25000, 7.4, 7.9],
  [home, 25000, 7.9, 8.4],
  [flats, 25000, 5.2, 5.7],
]

test('St Martin’s and the homes opposite are sound, light and as high as the survey says', () => {
  for (const [model, limit, low, high] of kinds)
    for (const scope of ['building', 'district'] as const) {
      const site = region.buildings.find((f) => f.id === model.id)!
      const k = new Kit(scope)
      let size = 0,
        top = 0
      const { tri, box } = k
      k.tri = (...args) => {
        const [a, b, c, tint] = args
        for (const p of [a, b, c]) assert.ok(p.every(Number.isFinite), model.id)
        assert.doesNotMatch(tint, /NaN|undefined/)
        if (tint.startsWith('slate')) {
          // Tiles face the sky or stand upright. The height is that of the ridge.
          const up = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2])
          assert.ok(up > -1e-3, model.id + ' has a roof which faces down')
          top = Math.max(top, a[1], b[1], c[1])
        }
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
      assert.ok(size > 500 && size < limit, model.id + ' has ' + size)
      assert.ok(top > low && top < high, model.id + ' is ' + top)
    }
})

test('People can stand where each view is taken from', () => {
  for (const [{ id, view }] of kinds) assert.ok(streetClear(view[0], view[1], 0.45), id)
})

test('Garages, fences and bollards are solid and leave the ways open', () => {
  const solids = [...stMartinSolids, ...suezHomesSolids]
  assert.equal(new Set(solids.map((f) => f.id)).size, solids.length)
  for (const { id, centre } of solids) assert.ok(!streetClear(...centre, 0.1), id)
  const ways: [number, number][] = [
    // Gap in the picket fence, the way in beside it, the court and the covered way to the garden.
    court(-8.85, 1.03),
    court(-8.85, 7.6),
    court(-5, 3),
    court(3, 1),
    court(9, 1.5),
    court(13, 1.2),
    court(17.5, 0.4),
    // Car park of no. 128 and the way on to the flats.
    [2186, 1214],
    [2176, 1213],
    [2166, 1212.4],
    [2161.4, 1211.5],
    [2150, 1213],
  ]
  // The garden up to the north wall of the church, and the recess of its main doors.
  for (const u of [20, 30, 40]) {
    ways.push(court(u, aisles.v[0] - 0.5))
    assert.ok(!streetClear(...court(u, aisles.v[0] + 0.1), 0.1), 'Open wall at ' + u)
  }
  ways.push(court(13.5, recess.v[0] + 0.45))
  for (const [x, z] of ways) assert.ok(streetClear(x, z, 0.3), x.toFixed(1) + ' ' + z.toFixed(1))
  const site = region.buildings.find((f) => f.id === church.id)!
  assert.ok(Math.abs(foundationLevel(site) - floor) < 0.7)
})
