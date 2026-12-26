import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import nineteen from '../../client/src/three/blocks/w158060963'
import eighteen from '../../client/src/three/blocks/w158060961'
import cottages from '../../client/src/three/blocks/w158060964'
import terrace from '../../client/src/three/blocks/w171887757'
import brewery from '../../client/src/three/blocks/w171887759'
import south from '../../client/src/three/blocks/w171887764'
import limes from '../../client/src/three/blocks/w171887766'
import vicarage from '../../client/src/three/blocks/w171900552'
import thirtyFive from '../../client/src/three/blocks/w171900553'
import twentyFive from '../../client/src/three/blocks/w171900556'
import thirtyThree from '../../client/src/three/blocks/w171900578'
import row from '../../client/src/three/blocks/w171900579'
import twentyThree from '../../client/src/three/blocks/w172149248'
import four from '../../client/src/three/blocks/w485472602'
import three from '../../client/src/three/blocks/w485472603'
import two from '../../client/src/three/blocks/w485472604'
import { Kit } from '../../client/src/three/kit'
import { on } from '../../client/src/three/regional/napierPlan'
import * as plan from '../../client/src/three/regional/parsonagePlan'
import { streetClear } from '../../client/src/three/streetPlan'

/** Triangles allowed for each model, and its height in metres. */
const models: [BuildingDetail, limit: number, high: number][] = [
  [terrace, 40000, 10.2],
  [south, 30000, 10.2],
  [brewery, 20000, 9.8],
  [vicarage, 12000, 8.9],
  [twentyThree, 6000, 12.4],
  [twentyFive, 6000, 12.4],
  [row, 16000, 9.7],
  [thirtyThree, 6000, 8.8],
  [thirtyFive, 8000, 8.4],
  [nineteen, 16000, 8.5],
  [eighteen, 8000, 8.5],
  [cottages, 22000, 9.3],
  [limes, 12000, 9.3],
  [four, 8000, 6.6],
  [three, 8000, 6.6],
  [two, 10000, 9],
]

test('The houses round Parsonage Street are sound, light and as high as surveyed', () => {
  for (const [model, limit, high] of models) {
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
    assert.ok(top > high - 1.3 && top < high + 0.7, `${model.id} is ${top} m high`)
  }
})

const middle = ([a, b]: Vec2, [c, d]: Vec2): Vec2 => [(a + c) / 2, (b + d) / 2]
test('Walls and gardens round Parsonage Street stop a walker, and its paths stay open', () => {
  const inside: [string, Vec2][] = [
    ['glazed room', on(plan.terrace, -0.8, 3)],
    ['yard of No 42', on(plan.terrace, 0.2, 12)],
    ['steps of No 6', on(plan.south, plan.six.door, -0.5)],
    ['rails of No 8', on(plan.south, 25, -plan.area.out)],
    ['brewery hedge', on(plan.brewery, 2.5, -4.6)],
    ['vicarage wall', middle(plan.vicarageWall[0], plan.vicarageWall[1])],
    ['retaining wall', plan.bankAt(20)],
    ['wall before the cottages', plan.bankAt(45)],
    ['wall by the lane', on(plan.nineteen, 0.12, -1.4)],
  ]
  for (const [name, at] of inside) assert.equal(streetClear(...at, 0.33), false, name)
  // Middle of the street, both paths by the common and the way to the doors.
  for (let i = 0; i <= 40; i++) {
    const t = i / 40
    const street: Vec2 = [960.1 + 38.6 * t * 0.95, -595.4 + 140.7 * t * 0.95]
    assert.ok(streetClear(...street, 0.33), 'street at ' + street)
    const path: Vec2 = [960.1 + 31.1 * t, -595.4 + 2.3 * t]
    assert.ok(streetClear(...path, 0.33), 'path at ' + path)
    const along: Vec2 = [991.2 + 70.4 * t, -593.1 - 13.9 * t]
    assert.ok(streetClear(...along, 0.33), 'path at ' + along)
  }
  const doors: [string, Vec2][] = [
    ['No 38', on(plan.terrace, 12, -0.6)],
    ['No 27', on(plan.row, 0.99, -0.6)],
    ['No 8', on(plan.south, 27.3, -0.6)],
    ['brewery', on(plan.brewery, 5.95, -0.8)],
    ['No 23', on(plan.twentyThree, 5.5, -0.8)],
    ['No 35', on(plan.thirtyFive, 1.1, -0.7)],
    ['No 3', on(plan.three, 4.2, -0.8)],
  ]
  for (const [name, at] of doors) assert.ok(streetClear(...at, 0.33), name)
})
