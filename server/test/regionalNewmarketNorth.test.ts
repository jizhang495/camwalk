import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import society from '../../client/src/three/blocks/w137011882'
import row from '../../client/src/three/blocks/w172145683'
import last from '../../client/src/three/blocks/w172145681'
import trio from '../../client/src/three/blocks/w172145685'
import pub from '../../client/src/three/blocks/w171887754'
import house from '../../client/src/three/blocks/w171887756'
import hostel from '../../client/src/three/blocks/w171887760'
import annexe from '../../client/src/three/blocks/w171887762'
import terrace from '../../client/src/three/blocks/w171887768'
import darwin from '../../client/src/three/blocks/w204519911'
import { region } from '../../client/src/geo/region'
import { Kit } from '../../client/src/three/kit'
import { courtHouse } from '../../client/src/three/regional/eveningCourt'
import { on } from '../../client/src/three/regional/napierPlan'
import * as plan from '../../client/src/three/regional/newmarketNorthPlan'
import { streetClear } from '../../client/src/three/streetPlan'

/** Triangles allowed, and the lowest and highest top of the roofs in metres over the foundation. */
const models: [BuildingDetail, limit: number, low: number, high: number][] = [
  [row, 25000, 8.5, 11.5],
  [pub, 25000, 9.5, 12.5],
  [house, 40000, 13.5, 17],
  [trio, 25000, 11, 14.5],
  [last, 25000, 11.8, 15.5],
  [terrace, 42000, 12, 16],
  [hostel, 30000, 11.5, 14.5],
  [annexe, 30000, 11, 14],
  [society, 30000, 14.5, 16],
  [darwin, 60000, 13.5, 15.5],
  ...plan.eveningCourt.map(({ n }): [BuildingDetail, number, number, number] => [courtHouse(n), 7000, 11.5, 13.8]),
]

test('The buildings north of Newmarket Road are sound, light and as high as surveyed', () => {
  const sizes: string[] = []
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
      assert.ok(args.slice(0, 6).every((n) => Number.isFinite(n)) && args[3] > 0 && args[4] > 0 && args[5] > 0, `${model.id} ${args.slice(0, 6)}`) // prettier-ignore
      size += 12
      return box.apply(k, args)
    }
    model.mass!(k, site as never)
    sizes.push(`${model.id} ${size} ${top.toFixed(1)}`)
    assert.ok(size > 500 && size < limit, `${model.id} has ${size} triangles`)
    assert.ok(top > low - 0.5 && top < high, `${model.id} is ${top} m high`)
  }
  if (process.env.SIZES) console.log(sizes.join('\n'))
})

const walk = (from: Vec2, to: Vec2, radius = 0.33) => {
  const n = Math.ceil(Math.hypot(to[0] - from[0], to[1] - from[1]) / 0.25)
  return Array.from({ length: n + 1 }, (_, i) =>
    [0, 1].map((a) => from[a] + ((to[a] - from[a]) * i) / n)
  ).every(([x, z]) => streetClear(x, z, radius))
}

test('Front paths and the way into the orchard stay open, and bays and walls stop the walker', () => {
  const reach = (lot: plan.Court | typeof plan.trio, u: number, near: number, far: number) =>
    assert.ok(walk(on(lot, u, near), on(lot, u, far)), `${lot.id} at ${u} is closed`)
  for (const x of plan.trioDoors) reach(plan.trio, x, -4, plan.trioFront - 1.5)
  reach(plan.twentyThree, plan.lastDoor.x, -4, plan.lastFront - 1.4)
  for (const x of plan.rowDoors) reach(plan.terrace, x, -2.6, plan.rowFront - 1.4)
  reach(plan.pub, 5.1, -2, -0.45)
  reach(plan.society, 20.6, -7.5, 1.9)
  assert.ok(walk([1185.7, -481.6], [1161.2, -548.4], 0.6), 'the orchard path is closed')
  const closed = (lot: typeof plan.trio, u: number, v: number) =>
    assert.ok(!streetClear(...on(lot, u, v), 0.33), `${lot.id} at ${u}, ${v} is open`)
  for (const b of plan.trioBays) closed(plan.trio, b.x, plan.trioFront - 0.4)
  for (const b of plan.rowBays) closed(plan.terrace, b.x, plan.rowFront - 0.4)
  closed(plan.mansion, plan.houseArea.from, plan.gableFront - 1)
  for (const x of plan.trioDoors) closed(plan.trio, x, plan.trioFront - 0.5)
  closed(plan.annexe, 7, -1)
  // The ground floor of Darwin House stands back at the corner, and one walks in up to its curve.
  assert.ok(walk(on(plan.darwin, 2.4, -2), on(plan.darwin, 2.4, 3.2)), 'the corner of Darwin House is closed')
})
