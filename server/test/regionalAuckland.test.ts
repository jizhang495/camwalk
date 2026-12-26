import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import shalom from '../../client/src/three/blocks/w171887755'
import court from '../../client/src/three/blocks/w171887758'
import forty from '../../client/src/three/blocks/w171887770'
import north from '../../client/src/three/blocks/w171887771'
import corner from '../../client/src/three/blocks/w171887773'
import common from '../../client/src/three/blocks/w171887775'
import cottages from '../../client/src/three/blocks/w171887779'
import courtSouth from '../../client/src/three/blocks/w171887783'
import shelter from '../../client/src/three/blocks/w171887784'
import hairy from '../../client/src/three/blocks/w1226229355'
import fortyFive from '../../client/src/three/blocks/w877670321'
import fortyTwo from '../../client/src/three/blocks/w877670324'
import courtNorth from '../../client/src/three/blocks/w877670338'
import { Kit } from '../../client/src/three/kit'
import * as plan from '../../client/src/three/regional/aucklandPlan'
import { on } from '../../client/src/three/regional/napierPlan'
import { streetClear } from '../../client/src/three/streetPlan'

/** Triangles allowed, and the lowest and highest top. */
const models: [BuildingDetail, limit: number, low: number, high: number][] = [
  [north, 25000, 12.5, 13.5],
  [corner, 16000, 12.5, 13.5],
  [common, 20000, 12.5, 13.5],
  [forty, 4000, 11.2, 12.4],
  [fortyTwo, 4000, 11, 12],
  [fortyFive, 4000, 10.4, 11.4],
  [shelter, 3000, 5.8, 6.4],
  [court, 60000, 10.4, 11.2],
  [courtNorth, 25000, 11.6, 12.4],
  [courtSouth, 25000, 8.9, 9.5],
  [shalom, 16000, 9.6, 10.3],
  [hairy, 25000, 5.6, 6.6],
  [cottages, 25000, 9.6, 10.6],
]

test('Bailey Mews, Auckland Court and their neighbours are sound, light and as high as surveyed', () => {
  for (const [model, limit, low, high] of models) {
    const site = region.buildings.find((f) => f.id === model.id)!
    const k = new Kit('building')
    let size = 0,
      top = 0
    const { tri, box } = k
    k.tri = (...args) => {
      for (const p of args.slice(0, 3) as number[][]) {
        assert.ok(p.every(Number.isFinite), model.id)
        top = Math.max(top, p[1])
      }
      assert.doesNotMatch(args[3], /NaN|undefined/)
      size++
      return tri.apply(k, args)
    }
    k.box = (...args) => {
      assert.ok(args.slice(0, 6).every((n) => Number.isFinite(n)), model.id) // prettier-ignore
      size += 12
      return box.apply(k, args)
    }
    // Lettering needs a page to draw on.
    k.sign = () => {}
    model.mass!(k, site as never)
    assert.ok(size > 250 && size < limit, `${model.id} has ${size} triangles`)
    assert.ok(top > low - 0.7 && top < high, `${model.id} is ${top} m high`)
  }
})

const walk = (from: Vec2, to: Vec2, radius = 0.33) => {
  const n = Math.ceil(Math.hypot(to[0] - from[0], to[1] - from[1]) / 0.25)
  return Array.from({ length: n + 1 }, (_, i) =>
    [0, 1].map((a) => from[a] + ((to[a] - from[a]) * i) / n)
  ).every(([x, z]) => streetClear(x, z, radius))
}

test('The ways through the flats and the court are open between solid walls', () => {
  const mews = (u: number, v: number) => on(plan.north, u, v),
    yard = (u: number, v: number) => on(plan.court, u, v)
  const way = (plan.way.from + plan.way.to) / 2
  assert.ok(walk(mews(way, -4), mews(way, 12.5)), 'the way through Bailey Mews is closed')
  for (const [u, v] of [[25.8, 5], [28.2, 5], [12, 0.8], [40, 0.8], [6, -3.2], [34, -3], [47, -3.5], [12, -2.95]]) // prettier-ignore
    assert.ok(!streetClear(...mews(u, v), 0.33), `one walks through the flats at ${u}, ${v}`)
  const through = (plan.link.from + plan.link.to) / 2
  assert.ok(walk(yard(8, through), yard(-6, through)), 'the way out of Auckland Court is closed')
  assert.ok(walk(yard(8, 18), yard(8, 34)), 'the court is closed')
  for (const [u, v] of [plan.ball, [0, 30], [0, 38], [13, 12]]) assert.ok(!streetClear(...yard(u, v), 0.33)) // prettier-ignore
  const cars = (u: number, v: number) => on(plan.courtSouth, u, v)
  assert.ok(walk(cars(-1, 11.5), cars(3, 11.5)), 'the place for cars is closed')
  const shed = (u: number, v: number) => on(plan.shelter, u, v)
  assert.ok(walk(shed(7, -1), shed(7, 3.5)), 'the shelter is closed')
})
