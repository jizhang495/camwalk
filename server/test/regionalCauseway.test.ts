import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import row28 from '../../client/src/three/blocks/w137144555'
import buddhist from '../../client/src/three/blocks/w137144582'
import villas from '../../client/src/three/blocks/w137144584'
import offices from '../../client/src/three/blocks/w137144586'
import mansion from '../../client/src/three/blocks/w171900534'
import sixtyEight from '../../client/src/three/blocks/w171900554'
import zebra from '../../client/src/three/blocks/w171900563'
import corner from '../../client/src/three/blocks/w171900564'
import west from '../../client/src/three/blocks/w171900566'
import sixtySix from '../../client/src/three/blocks/w171900568'
import east from '../../client/src/three/blocks/w171900570'
import row10 from '../../client/src/three/blocks/w972910236'
import pair from '../../client/src/three/blocks/w972910240'
import { region } from '../../client/src/geo/region'
import { Kit } from '../../client/src/three/kit'
import * as plan from '../../client/src/three/regional/causewayPlan'
import { on } from '../../client/src/three/regional/napierPlan'
import { streetClear } from '../../client/src/three/streetPlan'

/** Triangles allowed, and the lowest and highest top with chimneys, in metres over the pavement. */
const models: [BuildingDetail, limit: number, low: number, high: number][] = [
  [buddhist, 60000, 11, 13],
  [mansion, 25000, 12, 14.5],
  [villas, 25000, 14, 15.5],
  [offices, 25000, 11.5, 13],
  [row28, 25000, 8, 9.5],
  [corner, 25000, 11, 12],
  [zebra, 25000, 9, 13],
  [pair, 25000, 10, 13],
  [row10, 25000, 9.5, 12],
  [sixtySix, 25000, 9.5, 11.5],
  [sixtyEight, 25000, 8, 10],
  [east, 25000, 7.5, 9],
  [west, 25000, 7, 9],
]

test('The buildings from Fitzroy Lane to Wellington Street are sound, light and as high as surveyed', () => {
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
    model.mass!(k, site as never)
    assert.ok(size > 500 && size < limit, `${model.id} has ${size} triangles`)
    // Stacks are drawn as boxes, so the slates give the least height.
    assert.ok(top > low - 3 && top < high, `${model.id} is ${top} m high`)
  }
})

const walk = (from: Vec2, to: Vec2, radius = 0.33) => {
  const n = Math.ceil(Math.hypot(to[0] - from[0], to[1] - from[1]) / 0.25)
  return Array.from({ length: n + 1 }, (_, i) =>
    [0, 1].map((a) => from[a] + ((to[a] - from[a]) * i) / n)
  ).every(([x, z]) => streetClear(x, z, radius))
}

test('Doors of Newmarket Road can be reached between the area rails', () => {
  const reach = (lot: plan.Lot, u: number, out: number) =>
    assert.ok(walk(on(lot, u, -out - 1.6), on(lot, u, -out - 0.36)), `${lot.id} at ${u} is closed`)
  for (const f of plan.pairFlights) reach(plan.pair, f.x, plan.reach(f))
  for (const f of plan.rowFlights) reach(plan.terrace, f.x, plan.reach(f))
  for (const f of plan.villaFlights) reach(plan.villas, f.x, plan.reach(f))
  reach(plan.buddhist, 7.2, 0.05)
  reach(plan.buddhist, 11.6, 0.1)
  reach(plan.sixtySix, 1.05, plan.sixtySixWall - 0.6)
  reach(plan.mansion, plan.porch.x, plan.porch.out + 0.4)
})

test('Rails, garden walls and the ramp stop the walker', () => {
  const closed = (lot: plan.Lot, u: number, v: number) =>
    assert.ok(!streetClear(...on(lot, u, v), 0.33), `${lot.id} at ${u}, ${v} is open`)
  closed(plan.buddhist, 3, -plan.houseArea.out)
  closed(plan.buddhist, plan.ramp.from, -4)
  closed(plan.pair, 5, -plan.pairArea.out)
  closed(plan.corner, 8, -plan.cornerArea.out)
  closed(plan.villas, plan.turret.u, plan.turret.v - plan.turret.r + 0.2)
  closed(plan.sixtySix, 5, -plan.sixtySixWall)
  for (const s of [-1, 1]) closed(plan.mansion, plan.porch.x + s * 1.77, -plan.porch.out + 0.28)
})
