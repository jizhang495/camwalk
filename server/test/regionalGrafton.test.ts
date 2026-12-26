import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../client/src/geo/region'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import parking from '../../client/src/three/blocks/r546315'
import tea from '../../client/src/three/blocks/w137144590'
import centre from '../../client/src/three/blocks/w172147515'
import roof from '../../client/src/three/blocks/w93900112'
import { Kit } from '../../client/src/three/kit'
import {
  along,
  chapel,
  flats,
  flatsFrame,
  flatsLong,
  graftonMapped,
  graftonRing,
  lane,
  north,
  point,
  square,
} from '../../client/src/three/regional/graftonPlan'
import { streetClear } from '../../client/src/three/streetPlan'

const models: [BuildingDetail, limit: number, low: number, high: number][] = [
  [centre, 60000, 16.9, 17.8],
  [parking, 25000, 12.6, 12.9],
  [roof, 25000, 11.7, 12.9],
  [tea, 25000, 8.5, 8.8],
]

test('The Grafton Centre and its neighbours are sound, light and as high as the survey says', () => {
  assert.ok(graftonMapped, 'the map has a new outline')
  for (const [model, limit, low, high] of models)
    for (const scope of ['building', 'district'] as const) {
      const site = region.buildings.find((f) => f.id === model.id)!
      const k = new Kit(scope)
      let size = 0,
        top = 0
      const { tri, box, cyl, rod } = k
      k.tri = (...args) => {
        const [a, b, c, tint] = args
        for (const p of [a, b, c]) assert.ok(p.every(Number.isFinite), model.id)
        assert.doesNotMatch(tint, /NaN|undefined/)
        if (tint.startsWith('slate')) {
          const up = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2])
          assert.ok(up > -1e-3, model.id + ' has a roof which faces down')
        }
        top = Math.max(top, a[1], b[1], c[1])
        size++
        tri.apply(k, args)
      }
      k.box = (...args) => {
        assert.ok(Math.min(args[3], args[4], args[5]) > 0, model.id + ' ' + args.join())
        size += 12
        box.apply(k, args)
      }
      k.cyl = (...args) => {
        size += 4 * (args[7] ?? 12)
        cyl.apply(k, args)
      }
      k.rod = (...args) => {
        size += 4 * (args[8] ?? 8)
        rod.apply(k, args)
      }
      assert.equal(model.mass!(k, site), true)
      assert.ok(size > 1000 && size < limit, model.id + ' has ' + size)
      assert.ok(top > low && top < high, model.id + ' is ' + top)
    }
})

test('People can stand where each view is taken from', () => {
  for (const [{ id, view }] of models) assert.ok(streetClear(view[0], view[1], 0.45), id)
})

test('Walkers can go below the first floor at both corners and round the drawn walls', () => {
  assert.equal(new Set(graftonRing.map(String)).size, graftonRing.length)
  // Open ground between the columns and the set-back shop windows.
  assert.ok(streetClear(...along(0, 5.2, -0.8), 0.33))
  assert.ok(!streetClear(...along(0, 5.2, -1.95), 0.33))
  assert.ok(streetClear(...along(100, 4.6, -0.8), 0.33))
  for (const c of [...square.columns, ...lane.columns]) assert.ok(!streetClear(...c, 0.2))
  // The canted corner of the café is open, its front is not.
  assert.ok(streetClear(...along(3, 0.6, -0.3), 0.3) || chapel.length === 4)
  assert.ok(!streetClear(...along(3, 6.5, -0.2), 0.3))
  // The brown ranges stand 4 m in front of the mapped line.
  const mid = [(north.east[0] + north.west[0]) / 2, (north.east[1] + north.west[1]) / 2] as const
  assert.ok(!streetClear(mid[0], mid[1] + 0.2, 0.33))
  assert.ok(streetClear(mid[0], mid[1] - 0.9, 0.33))
  // Posts of the roofs over the doors of the flats.
  for (const s of flats.hoods)
    assert.ok(!streetClear(...flatsFrame(s + 0.12 - flatsLong / 2, flats.reach - 0.12), 0.1))
  // Both main entrances meet open paving.
  assert.ok(streetClear(...along(1, 4.3, 1.4), 0.4))
  const [a, b] = [point(43), point(45)]
  assert.ok(streetClear((a[0] + b[0]) / 2 + 1.6, (a[1] + b[1]) / 2 + 1.2, 0.4))
})
