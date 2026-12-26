import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../client/src/geo/region'
import swanModel from '../../client/src/three/blocks/w134381428'
import schoolModel from '../../client/src/three/blocks/w134381438'
import flatsModel from '../../client/src/three/blocks/w48472492'
import walesModel from '../../client/src/three/blocks/w52114032'
import yard from '../../client/src/three/blocks/w52114926'
import workshop from '../../client/src/three/blocks/w52114928'
import matthewModel from '../../client/src/three/blocks/w52115107'
import saxon from '../../client/src/three/blocks/w865475140'
import bakeryModel from '../../client/src/three/blocks/w865475141'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import { Kit } from '../../client/src/three/kit'
import {
  bakery,
  flats,
  fronts,
  matthew,
  norfolkCornerEdges,
  school,
  swan,
  wales,
} from '../../client/src/three/regional/norfolkCornersPlan'
import { before } from '../../client/src/three/regional/sturtonCornersPlan'
import { streetClear } from '../../client/src/three/streetPlan'

const models: BuildingDetail[] = [
  schoolModel,
  walesModel,
  bakeryModel,
  swanModel,
  matthewModel,
  workshop,
  yard,
  saxon,
  flatsModel,
]

test('The corners of Norfolk Street are sound and light', (t) => {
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
      t.diagnostic(`${model.name} ${scope}: ${size}`)
      assert.ok(size > 300 && size < 25000, model.id + ' has ' + size)
      assert.ok(high > 4 && high < 10.5, model.id + ' is ' + high)
    }
})

test('Walkers stop at the drawn walls and can stand on the pavement before them', () => {
  const plots = [
    [fronts.wales, wales.ring],
    [fronts.bakery, bakery.ring],
    [fronts.school, school.ring],
    [fronts.matthew, matthew.ring],
    [fronts.flats, flats.ring],
    [fronts.swan, swan.ring],
  ] as const
  // A third of a metre inside each drawn wall is solid.
  for (const [front, ring] of plots)
    ring.forEach((p, i) => {
      const q = ring[(i + 1) % ring.length]
      const d = Math.hypot(q[0] - p[0], q[1] - p[1])
      const at = (out: number) =>
        before(front, [
          (p[0] + q[0]) / 2 - ((q[1] - p[1]) / d) * out,
          (p[1] + q[1]) / 2 + ((q[0] - p[0]) / d) * out,
        ])
      assert.ok(!streetClear(...at(-0.05), 0.33), front[0] + ' wall ' + i)
    })
  const walks = [
    ...[0.5, 3, 5.8].map((x) => before(fronts.wales, [x, -0.9])),
    ...[0.6, 2.2].map((x) => before(fronts.bakery, [x, -0.8])),
    ...[-5, -3, -1].map((x) => before(fronts.school, [x, 5.6])),
    ...[-1, 2, 5].map((x) => before(fronts.matthew, [x, -0.9])),
    ...[1, 6, 10, 15, 19].map((x) => before(fronts.flats, [x, 2.5])),
    before(fronts.swan, [9.25, 0.2]),
    // Through the gap in the hedge to the boys' porch.
    ...[6.2, 5.3, 4, 2.9].map((z) => before(fronts.school, [16.4, z])),
  ]
  for (const [x, z] of walks) assert.ok(streetClear(x, z, 0.33), x.toFixed(1) + ' ' + z.toFixed(1))
  for (const { id, view } of models) assert.ok(streetClear(view[0], view[1], 0.45), id)
  for (const { id, centre } of norfolkCornerEdges) assert.ok(!streetClear(...centre, 0.1), id)
})
