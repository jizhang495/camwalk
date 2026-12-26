import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import shop from '../../client/src/three/blocks/w132851012'
import court from '../../client/src/three/blocks/w132830976'
import courtBack from '../../client/src/three/blocks/w132837262'
import mill from '../../client/src/three/blocks/w651715777'
import range from '../../client/src/three/blocks/w651715778'
import { Kit } from '../../client/src/three/kit'
import * as plan from '../../client/src/three/regional/montrealMewsPlan'
import { streetClear } from '../../client/src/three/streetPlan'

/** Triangles allowed, and the lowest and highest top. */
const models: [BuildingDetail, limit: number, low: number, high: number][] = [
  [mill, 25000, 10.2, 10.8],
  [range, 25000, 10.1, 10.6],
  [shop, 20000, 8.8, 9.5],
  [court, 25000, 10.9, 11.7],
  [courtBack, 25000, 7.2, 7.8],
]

test('Montreal Mews, the corner shop and Ashtead Court are sound, light and as high as surveyed', () => {
  for (const [model, limit, low, high] of models) {
    const site = region.buildings.find((f) => f.id === model.id)!
    const k = new Kit('building')
    let size = 0,
      top = 0
    const { tri, box, cyl } = k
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
      if (!args[7] && !args[9]) top = Math.max(top, args[1] + args[4] / 2)
      size += 12
      return box.apply(k, args)
    }
    k.cyl = (...args) => {
      if (!args[8]) top = Math.max(top, args[1] + args[5] / 2)
      size += 40
      return cyl.apply(k, args)
    }
    // Lettering needs a page to draw on.
    k.sign = () => {}
    model.mass!(k, site as never)
    assert.ok(size > 1500 && size < limit, `${model.id} has ${size} triangles`)
    assert.ok(top > low && top < high, `${model.id} is ${top} m high`)
  }
})

const walk = (from: Vec2, to: Vec2, radius = 0.33) => {
  const n = Math.ceil(Math.hypot(to[0] - from[0], to[1] - from[1]) / 0.25)
  return Array.from({ length: n + 1 }, (_, i) =>
    [0, 1].map((a) => from[a] + ((to[a] - from[a]) * i) / n)
  ).every(([x, z]) => streetClear(x, z, radius))
}

test('Three ways lead under the houses between solid walls', () => {
  const at = (site: Parameters<typeof plan.on>[0]) => (u: number, v: number) => plan.on(site, u, v)
  const mews = at(plan.range),
    front = at(plan.mill),
    flats = at(plan.court),
    rear = at(plan.back)
  const { way, drive, houses, under } = plan
  const carriage = (way.from + way.to) / 2,
    middle = (drive.from + drive.wall + houses.from) / 2
  assert.ok(walk(mews(carriage, -1.2), mews(carriage, 12)), 'the carriage way of the Mews is closed')
  assert.ok(walk(mews(middle, 0), mews(middle, 13)), 'the drive under the south room is closed')
  assert.ok(walk(flats((under.from + under.to) / 2, -1.2), flats((under.from + under.to) / 2, 14)), 'the way under Ashtead Court is closed') // prettier-ignore
  for (const [u, v] of [[way.to + 0.7, 1], [way.to + 0.7, 5], [way.from - 0.4, 4], [10, 5], [drive.from + 0.15, 7], [houses.from + 0.2, 5]]) // prettier-ignore
    assert.ok(!streetClear(...mews(u, v), 0.33), `one walks through the range at ${u}, ${v}`)
  for (const [u, v] of [[5, 5], [17, 5], [under.from - 0.2, 6], [under.to + 0.2, 6]])
    assert.ok(!streetClear(...flats(u, v), 0.33), `one walks through the flats at ${u}, ${v}`)
  for (const [u, v] of [[2, 3], [4, 11]]) assert.ok(!streetClear(...front(u, v), 0.33))
  assert.ok(!streetClear(...rear(14, 10.5), 0.33), 'one walks through the stair')
})
